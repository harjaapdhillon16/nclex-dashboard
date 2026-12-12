"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, inArray, lt } from "drizzle-orm";
import { db } from "@/lib/db";
import { coupons, payments, plans, settings, subscriptions, users } from "@/lib/db/schema";
import { audit } from "@/lib/security";
import { requirePermission } from "@/lib/permissions";
import { fulfilPayment, getBillingConfig, grantPlan, markPaymentFailed, razorpayConfigured, rzpOrderPayments, rzpRefund } from "@/lib/billing";

const toCents = (v: FormDataEntryValue | null) => Math.max(0, Math.round(Number(v ?? 0) * 100) || 0);
const optCents = (v: FormDataEntryValue | null) => (String(v ?? "").trim() === "" ? null : toCents(v));
const optDate = (v: FormDataEntryValue | null) => (String(v ?? "").trim() ? new Date(String(v)) : null);
const ids = (formData: FormData, name: string) => {
  const list = formData.getAll(name).map(Number).filter((n) => Number.isFinite(n) && n > 0);
  return list.length ? list : null;
};

/* ---------------- plans ---------------- */
export async function savePlanFullAction(formData: FormData) {
  const user = await requirePermission("plans", formData.get("id") ? "edit" : "add");
  const id = Number(formData.get("id")) || 0;
  const name = String(formData.get("name") ?? "").trim();
  if (!name) redirect("/admin/plans?error=name");
  const slug = (String(formData.get("slug") ?? "").trim() || name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const values = {
    name,
    slug,
    kind: String(formData.get("kind") ?? "all_access"),
    description: String(formData.get("description") ?? "").trim() || null,
    priceCents: toCents(formData.get("price")),
    discountPriceCents: optCents(formData.get("discountPrice")),
    currency: String(formData.get("currency") ?? "INR").toUpperCase().slice(0, 3),
    interval: String(formData.get("interval") ?? "month"),
    validityDays: Number(formData.get("validityDays")) || null,
    examIds: ids(formData, "examIds"),
    limits: {
      questionsPerDay: Number(formData.get("questionsPerDay")) || undefined,
      mockExams: formData.get("mockExams") === "on",
      mockTestsPerMonth: Number(formData.get("mockTestsPerMonth")) || undefined,
      readiness: formData.get("readiness") === "on",
      caseStudies: formData.get("caseStudies") === "on",
      flashcards: formData.get("flashcards") === "on",
      videos: formData.get("videos") === "on",
      analytics: formData.get("analytics") === "on",
      ai: formData.get("ai") === "on",
      downloads: formData.get("downloads") === "on",
      seats: Number(formData.get("seats")) || undefined,
    },
    active: formData.get("active") === "on",
    displayOrder: Number(formData.get("displayOrder")) || 0,
  };
  try {
    if (id) await db.update(plans).set(values).where(eq(plans.id, id));
    else await db.insert(plans).values(values);
  } catch {
    redirect("/admin/plans?error=slug");
  }
  await audit(user.id, id ? "plan.update" : "plan.create", "plan", id || slug, { name, price: values.priceCents });
  revalidatePath("/plans");
  revalidatePath("/admin/plans");
  redirect("/admin/plans?saved=1");
}

/* ---------------- coupons ---------------- */
export async function saveCouponAction(formData: FormData) {
  const user = await requirePermission("plans", formData.get("id") ? "edit" : "add");
  const id = Number(formData.get("id")) || 0;
  const code = String(formData.get("code") ?? "").trim().toUpperCase().replace(/\s+/g, "");
  const kind = formData.get("kind") === "fixed" ? "fixed" : "percent";
  const raw = Number(formData.get("value") ?? 0);
  const value = kind === "percent" ? Math.min(100, Math.max(1, Math.round(raw))) : toCents(formData.get("value"));
  if (!/^[A-Z0-9_-]{3,30}$/.test(code) || !value) redirect("/admin/coupons?error=invalid");
  const values = {
    code,
    description: String(formData.get("description") ?? "").trim() || null,
    kind,
    value,
    currency: kind === "fixed" ? String(formData.get("currency") ?? "INR").toUpperCase() : null,
    startsAt: optDate(formData.get("startsAt")),
    endsAt: optDate(formData.get("endsAt")),
    maxUses: Number(formData.get("maxUses")) || null,
    perUserLimit: Math.max(1, Number(formData.get("perUserLimit")) || 1),
    firstOrderOnly: formData.get("firstOrderOnly") === "on",
    planIds: ids(formData, "planIds"),
    examIds: ids(formData, "examIds"),
    active: formData.get("active") === "on",
  };
  try {
    if (id) await db.update(coupons).set(values).where(eq(coupons.id, id));
    else await db.insert(coupons).values(values);
  } catch {
    redirect("/admin/coupons?error=duplicate");
  }
  await audit(user.id, id ? "coupon.update" : "coupon.create", "coupon", id || code, { kind, value });
  revalidatePath("/admin/coupons");
  redirect("/admin/coupons?saved=1");
}

export async function toggleCouponAction(formData: FormData) {
  const user = await requirePermission("plans", "edit");
  const id = Number(formData.get("id"));
  const active = formData.get("active") === "1";
  await db.update(coupons).set({ active }).where(eq(coupons.id, id));
  await audit(user.id, active ? "coupon.activate" : "coupon.deactivate", "coupon", id, {});
  revalidatePath("/admin/coupons");
  redirect("/admin/coupons");
}

/* ---------------- finance ---------------- */
export async function refundPaymentAction(formData: FormData) {
  const user = await requirePermission("finance", "edit");
  const id = Number(formData.get("id"));
  const [p] = await db.select().from(payments).where(eq(payments.id, id)).limit(1);
  if (!p || !["paid", "partially_refunded"].includes(p.status) || !p.paymentId) redirect("/admin/finance?error=refund");
  const remaining = p.totalCents - p.refundedCents;
  const amount = Math.min(remaining, toCents(formData.get("amount")) || remaining);
  const revoke = formData.get("revoke") === "on";
  if (p.provider === "razorpay") {
    if (!razorpayConfigured()) redirect("/admin/finance?error=keys");
    try {
      await rzpRefund(p.paymentId, amount, { reason: String(formData.get("reason") ?? "").slice(0, 200), by: user.email });
    } catch (e) {
      redirect(`/admin/finance?error=${encodeURIComponent((e as Error).message)}`);
    }
  }
  const refunded = p.refundedCents + amount;
  await db.update(payments).set({ refundedCents: refunded, status: refunded >= p.totalCents ? "refunded" : "partially_refunded" }).where(eq(payments.id, p.id));
  if (revoke) {
    await db.update(subscriptions).set({ status: "cancelled", endsAt: new Date() }).where(eq(subscriptions.paymentId, p.id));
    await db.update(users).set({ subscriptionStatus: "free" }).where(eq(users.id, p.userId));
  }
  await audit(user.id, "payment.refund", "payment", p.id, { amount, revoke });
  revalidatePath("/admin/finance");
  redirect("/admin/finance?refunded=1");
}

/** Asks Razorpay about orders still waiting, so payments missed by the browser and webhook get settled. */
export async function reconcileAction() {
  const user = await requirePermission("finance", "edit");
  if (!razorpayConfigured()) redirect("/admin/finance?error=keys");
  const stale = await db
    .select()
    .from(payments)
    .where(and(eq(payments.provider, "razorpay"), inArray(payments.status, ["created"]), lt(payments.createdAt, new Date(Date.now() - 10 * 60_000))))
    .limit(50);
  let paid = 0;
  let failed = 0;
  for (const p of stale) {
    if (!p.orderId) continue;
    try {
      const res = await rzpOrderPayments(p.orderId);
      const ok = res.items.find((i) => i.status === "captured");
      if (ok) {
        await fulfilPayment(p.orderId, ok.id, ok.method);
        paid++;
      } else if (res.items.length && res.items.every((i) => i.status === "failed")) {
        await markPaymentFailed(p.orderId, res.items[0]?.error_description ?? "Payment failed", res.items[0]?.id);
        failed++;
      } else if (Date.now() - p.createdAt.getTime() > 24 * 3600_000) {
        await markPaymentFailed(p.orderId, "Abandoned: no payment was made");
        failed++;
      }
    } catch {
      /* try again next time */
    }
  }
  await audit(user.id, "finance.reconcile", "payment", "", { checked: stale.length, paid, failed });
  revalidatePath("/admin/finance");
  redirect(`/admin/finance?reconciled=${stale.length}&settled=${paid}&failedNow=${failed}`);
}

export async function saveBillingSettingsAction(formData: FormData) {
  const user = await requirePermission("finance", "edit");
  const cur = await getBillingConfig();
  const value = {
    ...cur,
    companyName: String(formData.get("companyName") ?? "").trim(),
    companyAddress: String(formData.get("companyAddress") ?? "").trim(),
    companyGstin: String(formData.get("companyGstin") ?? "").trim().toUpperCase(),
    companyState: String(formData.get("companyState") ?? "").trim(),
    gstPercent: Math.min(50, Math.max(0, Number(formData.get("gstPercent")) || 0)),
    pricesIncludeGst: formData.get("pricesIncludeGst") === "on",
    invoicePrefix: String(formData.get("invoicePrefix") ?? "QX").trim().toUpperCase().slice(0, 8) || "QX",
    enabled: formData.get("enabled") === "on",
    provider: "razorpay",
  };
  await db.insert(settings).values({ key: "payments", value, updatedAt: new Date() }).onConflictDoUpdate({ target: settings.key, set: { value, updatedAt: new Date() } });
  await audit(user.id, "finance.settings", "settings", "payments", { enabled: value.enabled, gst: value.gstPercent });
  revalidatePath("/plans");
  redirect("/admin/finance?tab=settings&saved=1");
}

/* ---------------- student subscriptions ---------------- */
export async function grantSubscriptionAction(formData: FormData) {
  const user = await requirePermission("people", "edit");
  const userId = String(formData.get("userId"));
  const [plan] = await db.select().from(plans).where(eq(plans.id, Number(formData.get("planId")))).limit(1);
  if (!plan) redirect(`/admin/people/${userId}?error=plan`);
  const days = Number(formData.get("days")) || undefined;
  await grantPlan(userId, plan, { source: "manual", days, note: String(formData.get("note") ?? "").trim() || `Granted by ${user.name}` });
  await audit(user.id, "subscription.grant", "user", userId, { plan: plan.slug, days });
  revalidatePath(`/admin/people/${userId}`);
  redirect(`/admin/people/${userId}?granted=1#subscriptions`);
}

export async function changeSubscriptionAction(formData: FormData) {
  const user = await requirePermission("people", "edit");
  const subId = Number(formData.get("subId"));
  const op = String(formData.get("op"));
  const [sub] = await db.select().from(subscriptions).where(eq(subscriptions.id, subId)).limit(1);
  if (!sub) redirect("/admin/people");
  if (op === "cancel") {
    await db.update(subscriptions).set({ status: "cancelled", endsAt: new Date() }).where(eq(subscriptions.id, subId));
    const still = await db.select({ id: subscriptions.id }).from(subscriptions).where(and(eq(subscriptions.userId, sub.userId), eq(subscriptions.status, "active"))).limit(1);
    if (!still.length) await db.update(users).set({ subscriptionStatus: "free" }).where(eq(users.id, sub.userId));
  } else if (op === "extend") {
    const days = Number(formData.get("days")) || 30;
    const from = sub.endsAt && sub.endsAt.getTime() > Date.now() ? sub.endsAt.getTime() : Date.now();
    await db.update(subscriptions).set({ endsAt: new Date(from + days * 86_400_000), status: "active" }).where(eq(subscriptions.id, subId));
  } else if (op === "plan") {
    // Upgrade or downgrade: keep the end date, switch the plan.
    const [plan] = await db.select().from(plans).where(eq(plans.id, Number(formData.get("planId")))).limit(1);
    if (plan) {
      await db.update(subscriptions).set({ planId: plan.id }).where(eq(subscriptions.id, subId));
      if (sub.status === "active") await db.update(users).set({ subscriptionStatus: plan.kind === "free" ? "free" : plan.kind }).where(eq(users.id, sub.userId));
    }
  }
  await audit(user.id, `subscription.${op}`, "subscription", subId, {});
  revalidatePath(`/admin/people/${sub.userId}`);
  redirect(`/admin/people/${sub.userId}#subscriptions`);
}
