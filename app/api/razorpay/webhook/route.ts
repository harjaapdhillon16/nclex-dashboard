import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { auditLogs, payments } from "@/lib/db/schema";
import { fulfilPayment, markPaymentFailed, verifyWebhookSignature } from "@/lib/billing";

/**
 * Razorpay webhook. Set it up in the Razorpay dashboard to
 * https://<site>/api/razorpay/webhook with events payment.captured, payment.failed, order.paid and refund.processed,
 * and store the same secret as RAZORPAY_WEBHOOK_SECRET.
 */
export async function POST(req: Request) {
  const raw = await req.text();
  const sig = req.headers.get("x-razorpay-signature") ?? "";
  if (!verifyWebhookSignature(raw, sig)) return new Response("bad signature", { status: 400 });

  type Ent = { id: string; order_id?: string; status?: string; method?: string; error_description?: string; payment_id?: string; amount?: number };
  const body = JSON.parse(raw) as { event: string; payload: { payment?: { entity: Ent }; order?: { entity: Ent }; refund?: { entity: Ent } } };
  const pay = body.payload.payment?.entity;
  const orderId = pay?.order_id ?? body.payload.order?.entity.id;

  if ((body.event === "payment.captured" || body.event === "order.paid") && orderId && pay) {
    await fulfilPayment(orderId, pay.id, pay.method);
  } else if (body.event === "payment.failed" && orderId) {
    await markPaymentFailed(orderId, pay?.error_description ?? "Payment failed", pay?.id);
  } else if (body.event === "refund.processed") {
    const ref = body.payload.refund?.entity;
    if (ref?.payment_id) {
      const [p] = await db.select().from(payments).where(eq(payments.paymentId, ref.payment_id)).limit(1);
      // Refunds started from the admin already updated the row; this keeps refunds made in the Razorpay dashboard in sync.
      if (p && p.refundedCents < (ref.amount ?? 0)) {
        const refunded = Math.min(p.totalCents, ref.amount ?? 0);
        await db.update(payments).set({ refundedCents: refunded, status: refunded >= p.totalCents ? "refunded" : "partially_refunded" }).where(eq(payments.id, p.id));
      }
    }
  }
  await db.insert(auditLogs).values({ action: `razorpay.${body.event}`, entity: "payment", entityId: orderId ?? null, meta: { paymentId: pay?.id } });
  return Response.json({ ok: true });
}
