"use server";

import { randomUUID } from "node:crypto";
import { and, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { payments, plans } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { audit } from "@/lib/security";
import {
  formatMoney,
  fulfilPayment,
  getBillingConfig,
  markPaymentFailed,
  quote,
  razorpayConfigured,
  razorpayKeyId,
  rzpCreateOrder,
  verifyCheckoutSignature,
} from "@/lib/billing";

export type QuoteView = { list: string; discount: string | null; tax: string | null; total: string; totalCents: number; couponError?: string; couponApplied?: string; taxNote: string };

async function loadPlan(planId: number) {
  const [plan] = await db.select().from(plans).where(and(eq(plans.id, planId), eq(plans.active, true))).limit(1);
  if (!plan || plan.kind === "institution") throw new Error("This plan cannot be bought online.");
  return plan;
}

/** Price preview for the checkout box, including coupon and GST. */
export async function previewQuoteAction(planId: number, couponCode: string): Promise<QuoteView> {
  const user = await requireUser();
  const plan = await loadPlan(planId);
  const cfg = await getBillingConfig();
  const q = await quote(plan, user.id, couponCode, cfg);
  return {
    list: formatMoney(q.listCents, q.currency),
    discount: q.discountCents ? formatMoney(q.discountCents, q.currency) : null,
    tax: q.taxCents ? formatMoney(q.taxCents, q.currency) : null,
    total: formatMoney(q.totalCents, q.currency),
    totalCents: q.totalCents,
    couponError: q.couponError,
    couponApplied: q.coupon?.code,
    taxNote: cfg.gstPercent ? (cfg.pricesIncludeGst ? `Includes ${cfg.gstPercent}% GST` : `Plus ${cfg.gstPercent}% GST`) : "",
  };
}

export type OrderResult =
  | { ok: true; free: true }
  | { ok: true; free: false; keyId: string; orderId: string; amount: number; currency: string; planName: string; name: string; email: string }
  | { ok: false; error: string };

export async function createOrderAction(input: { planId: number; coupon?: string; billingName?: string; gstin?: string; state?: string }): Promise<OrderResult> {
  const user = await requireUser();
  const cfg = await getBillingConfig();
  if (!cfg.enabled) return { ok: false, error: "Online payment is switched off right now." };
  let plan;
  try {
    plan = await loadPlan(Number(input.planId));
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
  const q = await quote(plan, user.id, input.coupon, cfg);
  if (input.coupon?.trim() && q.couponError) return { ok: false, error: q.couponError };
  const gstin = (input.gstin ?? "").trim().toUpperCase();
  if (gstin && !/^[0-9]{2}[A-Z0-9]{13}$/.test(gstin)) return { ok: false, error: "That GSTIN does not look right (15 characters)." };
  const base = {
    userId: user.id,
    planId: plan.id,
    couponId: q.coupon?.id ?? null,
    currency: q.currency,
    amountCents: q.listCents,
    discountCents: q.discountCents,
    taxCents: q.taxCents,
    totalCents: q.totalCents,
    billingName: (input.billingName ?? "").trim().slice(0, 120) || user.name,
    billingGstin: gstin || null,
    billingState: (input.state ?? "").trim().slice(0, 60) || null,
  };

  // A 100% coupon needs no gateway.
  if (q.totalCents <= 0) {
    const orderId = `free_${randomUUID()}`;
    await db.insert(payments).values({ ...base, provider: "coupon", orderId, status: "created" });
    await fulfilPayment(orderId, "coupon", "coupon");
    await audit(user.id, "payment.free", "payment", orderId, { plan: plan.slug, coupon: q.coupon?.code });
    return { ok: true, free: true };
  }
  if (!razorpayConfigured()) return { ok: false, error: "Payments are not set up yet. Please try again later." };

  try {
    const receipt = `u${user.id.slice(0, 8)}-${Date.now()}`;
    const order = await rzpCreateOrder({ amount: q.totalCents, currency: q.currency, receipt, notes: { plan: plan.slug, user: user.id, coupon: q.coupon?.code ?? "" } });
    await db.insert(payments).values({ ...base, provider: "razorpay", orderId: order.id, status: "created", meta: { receipt } });
    return { ok: true, free: false, keyId: razorpayKeyId(), orderId: order.id, amount: order.amount, currency: order.currency, planName: plan.name, name: user.name, email: user.email };
  } catch (e) {
    return { ok: false, error: `Could not start the payment: ${(e as Error).message}` };
  }
}

export async function verifyPaymentAction(input: { orderId: string; paymentId: string; signature: string }): Promise<{ ok: boolean; error?: string }> {
  const user = await requireUser();
  const [p] = await db.select().from(payments).where(and(eq(payments.orderId, input.orderId), eq(payments.userId, user.id))).limit(1);
  if (!p) return { ok: false, error: "Order not found." };
  if (!verifyCheckoutSignature(input.orderId, input.paymentId, input.signature)) {
    await audit(user.id, "payment.bad_signature", "payment", p.id, { orderId: input.orderId });
    return { ok: false, error: "We could not verify this payment. If money was taken, it will be confirmed automatically within a few minutes." };
  }
  await fulfilPayment(input.orderId, input.paymentId);
  await audit(user.id, "payment.paid", "payment", p.id, { orderId: input.orderId });
  return { ok: true };
}

export async function paymentFailedAction(input: { orderId: string; reason: string; paymentId?: string }) {
  const user = await requireUser();
  const [p] = await db.select({ id: payments.id }).from(payments).where(and(eq(payments.orderId, input.orderId), eq(payments.userId, user.id))).limit(1);
  if (!p) return;
  await markPaymentFailed(input.orderId, input.reason || "Payment failed", input.paymentId);
}
