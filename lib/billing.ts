import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { and, count, desc, eq, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { couponRedemptions, coupons, notifications, payments, plans, settings, subscriptions, users } from "@/lib/db/schema";

/* ---------------- configuration ---------------- */
export type BillingConfig = {
  enabled: boolean;
  companyName: string;
  companyAddress: string;
  companyGstin: string;
  companyState: string; // e.g. "Punjab" — decides CGST+SGST vs IGST on invoices
  gstPercent: number; // e.g. 18
  pricesIncludeGst: boolean;
  invoicePrefix: string; // e.g. "QX"
};
export const DEFAULT_BILLING: BillingConfig = {
  enabled: false,
  companyName: "",
  companyAddress: "",
  companyGstin: "",
  companyState: "",
  gstPercent: 18,
  pricesIncludeGst: true,
  invoicePrefix: "QX",
};
export async function getBillingConfig(): Promise<BillingConfig> {
  const [row] = await db.select().from(settings).where(eq(settings.key, "payments")).limit(1);
  const v = (row?.value ?? {}) as Partial<BillingConfig>;
  return {
    ...DEFAULT_BILLING,
    ...Object.fromEntries(Object.entries(v).filter(([, x]) => x !== undefined && x !== null)),
    enabled: Boolean(v.enabled),
    gstPercent: Math.min(50, Math.max(0, Number(v.gstPercent ?? DEFAULT_BILLING.gstPercent))),
    pricesIncludeGst: v.pricesIncludeGst !== false,
  } as BillingConfig;
}

export const razorpayConfigured = () => Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
export const razorpayKeyId = () => process.env.RAZORPAY_KEY_ID ?? "";

/* ---------------- money ---------------- */
const ZERO_DECIMAL = new Set(["JPY", "KRW", "VND", "CLP", "UGX", "XAF", "XOF"]);
export function formatMoney(cents: number, currency: string) {
  const amount = ZERO_DECIMAL.has(currency) ? cents : cents / 100;
  try {
    return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", { style: "currency", currency, maximumFractionDigits: amount % 1 ? 2 : 0 }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

export type Plan = typeof plans.$inferSelect;
export type Coupon = typeof coupons.$inferSelect;
export const planPrice = (p: Plan) => (p.discountPriceCents != null && p.discountPriceCents < p.priceCents ? p.discountPriceCents : p.priceCents);
export const planDays = (p: Plan) => p.validityDays ?? (p.interval === "year" ? 365 : p.interval === "month" ? 30 : p.interval === "quarter" ? 90 : 365);

export type Quote = { listCents: number; discountCents: number; totalCents: number; taxCents: number; currency: string; coupon: Coupon | null; couponError?: string };

/** Checks a coupon for a user and plan. Returns a reason when it cannot be used. */
export async function checkCoupon(code: string, userId: string, plan: Plan): Promise<{ coupon?: Coupon; error?: string }> {
  const clean = code.trim().toUpperCase();
  if (!clean) return {};
  const [c] = await db.select().from(coupons).where(eq(coupons.code, clean)).limit(1);
  if (!c || !c.active) return { error: "This coupon code is not valid." };
  const now = Date.now();
  if (c.startsAt && c.startsAt.getTime() > now) return { error: "This coupon is not active yet." };
  if (c.endsAt && c.endsAt.getTime() < now) return { error: "This coupon has expired." };
  if (c.maxUses != null && c.usedCount >= c.maxUses) return { error: "This coupon has been fully used." };
  if (c.planIds?.length && !c.planIds.includes(plan.id)) return { error: "This coupon does not apply to this plan." };
  if (c.examIds?.length && !(plan.examIds ?? []).some((e) => c.examIds!.includes(e))) return { error: "This coupon is for a different exam." };
  if (c.kind === "fixed" && c.currency && c.currency !== plan.currency) return { error: "This coupon is for a different currency." };
  const [{ n: mine }] = await db.select({ n: count() }).from(couponRedemptions).where(and(eq(couponRedemptions.couponId, c.id), eq(couponRedemptions.userId, userId)));
  if (mine >= c.perUserLimit) return { error: "You have already used this coupon." };
  if (c.firstOrderOnly) {
    const [{ n: paid }] = await db.select({ n: count() }).from(payments).where(and(eq(payments.userId, userId), eq(payments.status, "paid")));
    if (paid > 0) return { error: "This coupon is for first purchases only." };
  }
  return { coupon: c };
}

export function taxOf(totalCents: number, cfg: BillingConfig) {
  if (!cfg.gstPercent) return { totalCents, taxCents: 0 };
  if (cfg.pricesIncludeGst) return { totalCents, taxCents: Math.round(totalCents - totalCents / (1 + cfg.gstPercent / 100)) };
  const taxCents = Math.round((totalCents * cfg.gstPercent) / 100);
  return { totalCents: totalCents + taxCents, taxCents };
}

export async function quote(plan: Plan, userId: string, couponCode: string | null | undefined, cfg?: BillingConfig): Promise<Quote> {
  const config = cfg ?? (await getBillingConfig());
  const listCents = planPrice(plan);
  let coupon: Coupon | null = null;
  let couponError: string | undefined;
  let discountCents = 0;
  if (couponCode?.trim()) {
    const r = await checkCoupon(couponCode, userId, plan);
    if (r.error) couponError = r.error;
    if (r.coupon) {
      coupon = r.coupon;
      discountCents = r.coupon.kind === "percent" ? Math.round((listCents * Math.min(100, r.coupon.value)) / 100) : Math.min(listCents, r.coupon.value);
    }
  }
  const t = taxOf(Math.max(0, listCents - discountCents), config);
  return { listCents, discountCents, totalCents: t.totalCents, taxCents: t.taxCents, currency: plan.currency, coupon, couponError };
}

/* ---------------- Razorpay REST (no SDK: works on Cloudflare Workers) ---------------- */
async function rzp<T>(path: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  const auth = btoa(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`);
  const res = await fetch(`https://api.razorpay.com/v1${path}`, {
    method: init.method ?? "GET",
    headers: { authorization: `Basic ${auth}`, "content-type": "application/json" },
    body: init.body ? JSON.stringify(init.body) : undefined,
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: { description?: string } };
  if (!res.ok) throw new Error(data.error?.description ?? `Razorpay error ${res.status}`);
  return data;
}
export const rzpCreateOrder = (p: { amount: number; currency: string; receipt: string; notes: Record<string, string> }) =>
  rzp<{ id: string; amount: number; currency: string; status: string }>("/orders", { method: "POST", body: p });
export const rzpOrderPayments = (orderId: string) =>
  rzp<{ items: { id: string; status: string; method?: string; error_description?: string | null; amount: number }[] }>(`/orders/${orderId}/payments`);
export const rzpRefund = (paymentId: string, amount: number, notes: Record<string, string>) =>
  rzp<{ id: string; amount: number; status: string }>(`/payments/${paymentId}/refund`, { method: "POST", body: { amount, notes } });

function safeEqualHex(a: string, b: string) {
  const x = Buffer.from(a, "hex");
  const y = Buffer.from(b, "hex");
  return x.length === y.length && x.length > 0 && timingSafeEqual(x, y);
}
export function verifyCheckoutSignature(orderId: string, paymentId: string, signature: string) {
  const expected = createHmac("sha256", process.env.RAZORPAY_KEY_SECRET ?? "").update(`${orderId}|${paymentId}`).digest("hex");
  return safeEqualHex(expected, signature);
}
export function verifyWebhookSignature(rawBody: string, signature: string) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) return false;
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  return safeEqualHex(expected, signature);
}

/* ---------------- fulfilment ---------------- */
async function nextInvoiceNo(prefix: string) {
  const fy = (() => {
    const d = new Date();
    const y = d.getMonth() >= 3 ? d.getFullYear() : d.getFullYear() - 1; // Indian financial year starts in April
    return `${String(y).slice(2)}${String(y + 1).slice(2)}`;
  })();
  const res = await db.execute<{ n: number }>(sql`select count(*)::int + 1 as n from payments where invoice_no like ${`${prefix}/${fy}/%`}`);
  return `${prefix}/${fy}/${String(res.rows[0]?.n ?? 1).padStart(5, "0")}`;
}

/** Grants (or extends) access for a plan. Used by payments and by admins assigning plans by hand. */
export async function grantPlan(userId: string, plan: Plan, opts: { days?: number; source: "payment" | "manual"; paymentId?: number; note?: string }) {
  const days = opts.days ?? planDays(plan);
  // Extend from the end of the current active subscription so renewals stack.
  const [current] = await db
    .select()
    .from(subscriptions)
    .where(and(eq(subscriptions.userId, userId), eq(subscriptions.status, "active")))
    .orderBy(desc(subscriptions.endsAt))
    .limit(1);
  const base = current?.endsAt && current.endsAt.getTime() > Date.now() ? current.endsAt.getTime() : Date.now();
  const endsAt = new Date(base + days * 86_400_000);
  const [sub] = await db
    .insert(subscriptions)
    .values({ userId, planId: plan.id, status: "active", source: opts.source, startedAt: new Date(), endsAt, paymentId: opts.paymentId ?? null, note: opts.note ?? null })
    .returning();
  const status = plan.kind === "free" ? "free" : plan.kind;
  await db.update(users).set({ subscriptionStatus: status }).where(eq(users.id, userId));
  return sub;
}

/** Marks an order paid and grants access. Safe to call twice (checkout callback and webhook). */
export async function fulfilPayment(orderId: string, providerPaymentId: string, method?: string | null) {
  const [p] = await db.select().from(payments).where(eq(payments.orderId, orderId)).limit(1);
  if (!p) return null;
  if (p.status === "paid" || p.status === "refunded" || p.status === "partially_refunded") return p;
  const cfg = await getBillingConfig();
  const invoiceNo = await nextInvoiceNo(cfg.invoicePrefix || "QX");
  const [updated] = await db
    .update(payments)
    .set({ status: "paid", paymentId: providerPaymentId, paidAt: new Date(), invoiceNo, method: method ?? p.method, errorReason: null })
    .where(and(eq(payments.id, p.id), sql`${payments.status} not in ('paid','refunded','partially_refunded')`))
    .returning();
  if (!updated) return p; // another request fulfilled it first
  const [plan] = p.planId ? await db.select().from(plans).where(eq(plans.id, p.planId)).limit(1) : [];
  if (plan) await grantPlan(p.userId, plan, { source: "payment", paymentId: p.id });
  if (p.couponId) {
    await db.insert(couponRedemptions).values({ couponId: p.couponId, userId: p.userId, paymentId: p.id });
    await db.update(coupons).set({ usedCount: sql`${coupons.usedCount} + 1` }).where(eq(coupons.id, p.couponId));
  }
  await db.insert(notifications).values({
    userId: p.userId,
    kind: "payment",
    title: `Payment received: ${plan?.name ?? "plan"}`,
    body: `Thank you. ${formatMoney(p.totalCents, p.currency)} was paid. Your invoice ${invoiceNo} is in Billing.`,
    href: "/billing",
  });
  return updated;
}

export async function markPaymentFailed(orderId: string, reason: string, providerPaymentId?: string | null) {
  await db
    .update(payments)
    .set({ status: "failed", errorReason: reason.slice(0, 300), paymentId: providerPaymentId ?? undefined })
    .where(and(eq(payments.orderId, orderId), eq(payments.status, "created")));
}

/** Drops users whose last subscription has ended back to the free plan. */
export async function expireSubscriptionIfNeeded(user: { id: string; role: string; subscriptionStatus: string }) {
  if (user.role !== "student" || ["free", "trial"].includes(user.subscriptionStatus)) return user.subscriptionStatus;
  const [latest] = await db
    .select({ endsAt: subscriptions.endsAt })
    .from(subscriptions)
    .where(and(eq(subscriptions.userId, user.id), eq(subscriptions.status, "active")))
    .orderBy(desc(subscriptions.endsAt))
    .limit(1);
  if (!latest) return user.subscriptionStatus; // access set by hand without a subscription row: leave it
  if (latest.endsAt && latest.endsAt.getTime() < Date.now()) {
    await db.update(subscriptions).set({ status: "expired" }).where(and(eq(subscriptions.userId, user.id), eq(subscriptions.status, "active"), sql`${subscriptions.endsAt} < now()`));
    await db.update(users).set({ subscriptionStatus: "free" }).where(eq(users.id, user.id));
    await db.insert(notifications).values({ userId: user.id, kind: "subscription_expired", title: "Your plan has ended", body: "Renew any time to unlock timed exams and unlimited practice again.", href: "/plans" });
    return "free";
  }
  return user.subscriptionStatus;
}
