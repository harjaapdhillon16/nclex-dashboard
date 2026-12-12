"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CreditCard, Loader2, Tag, X } from "lucide-react";
import { createOrderAction, paymentFailedAction, previewQuoteAction, verifyPaymentAction, type QuoteView } from "@/app/(app)/billing-actions";

type RzpResponse = { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string };
type RzpFailure = { error?: { description?: string; metadata?: { order_id?: string; payment_id?: string } } };
declare global {
  interface Window {
    Razorpay?: new (opts: Record<string, unknown>) => { open: () => void; on: (ev: string, cb: (r: RzpFailure) => void) => void };
  }
}

function loadScript(): Promise<boolean> {
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

export function CheckoutButton({ planId, planName, label = "Buy now", disabled }: { planId: number; planName: string; label?: string; disabled?: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [billingName, setBillingName] = useState("");
  const [gstin, setGstin] = useState("");
  const [state, setState] = useState("");
  const [q, setQ] = useState<QuoteView | null>(null);
  const [error, setError] = useState("");
  const [busy, start] = useTransition();

  const refresh = (code: string) =>
    start(async () => {
      try {
        setQ(await previewQuoteAction(planId, code));
      } catch (e) {
        setError((e as Error).message);
      }
    });

  useEffect(() => {
    if (open && !q) refresh("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const pay = () =>
    start(async () => {
      setError("");
      const res = await createOrderAction({ planId, coupon, billingName, gstin, state });
      if (!res.ok) return setError(res.error);
      if (res.free) {
        router.push("/billing?paid=1");
        return;
      }
      if (!(await loadScript()) || !window.Razorpay) return setError("Could not load the payment window. Check your connection and try again.");
      const rzp = new window.Razorpay({
        key: res.keyId,
        order_id: res.orderId,
        amount: res.amount,
        currency: res.currency,
        name: "QREXq",
        description: res.planName,
        prefill: { name: res.name, email: res.email },
        theme: { color: "#2747c9" },
        handler: async (r: RzpResponse) => {
          const v = await verifyPaymentAction({ orderId: r.razorpay_order_id, paymentId: r.razorpay_payment_id, signature: r.razorpay_signature });
          if (v.ok) router.push("/billing?paid=1");
          else setError(v.error ?? "Payment could not be verified.");
        },
        modal: { ondismiss: () => setError("Payment window closed. You have not been charged.") },
      });
      rzp.on("payment.failed", (r) => {
        void paymentFailedAction({ orderId: res.orderId, reason: r.error?.description ?? "Payment failed", paymentId: r.error?.metadata?.payment_id });
        setError(r.error?.description ?? "The payment failed. You can try again.");
      });
      rzp.open();
    });

  return (
    <>
      <button type="button" disabled={disabled} onClick={() => setOpen(true)} className="btn btn-primary btn-sm w-full disabled:opacity-50">
        <CreditCard className="h-3.5 w-3.5" /> {label}
      </button>
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" role="dialog" aria-modal="true" aria-label={`Buy ${planName}`}>
          <div className="w-full max-w-md space-y-4 rounded-2xl bg-surface p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider muted">Checkout</div>
                <h2 className="text-lg font-bold">{planName}</h2>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="rounded-lg p-1 hover:bg-muted">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 muted" />
                <input value={coupon} onChange={(e) => setCoupon(e.target.value.toUpperCase())} placeholder="Coupon code" className="field pl-9 text-sm uppercase" />
              </div>
              <button type="button" onClick={() => refresh(coupon)} className="btn btn-secondary btn-sm" disabled={busy}>
                Apply
              </button>
            </div>
            {q?.couponError && <p className="text-xs text-rose-600">{q.couponError}</p>}
            {q?.couponApplied && <p className="text-xs text-emerald-600">Coupon {q.couponApplied} applied.</p>}

            <dl className="space-y-1.5 rounded-xl bg-muted/50 p-3 text-sm">
              <div className="flex justify-between"><dt className="muted">Price</dt><dd>{q?.list ?? "…"}</dd></div>
              {q?.discount && <div className="flex justify-between text-emerald-700 dark:text-emerald-400"><dt>Discount</dt><dd>−{q.discount}</dd></div>}
              {q?.tax && <div className="flex justify-between text-xs muted"><dt>{q.taxNote}</dt><dd>{q.tax}</dd></div>}
              <div className="flex justify-between border-t border-border pt-1.5 text-base font-bold"><dt>Total</dt><dd>{q?.total ?? "…"}</dd></div>
            </dl>

            <details className="text-xs">
              <summary className="cursor-pointer font-semibold text-accent">Add GST details for a business invoice</summary>
              <div className="mt-2 grid gap-2">
                <input value={billingName} onChange={(e) => setBillingName(e.target.value)} placeholder="Name on invoice" className="field text-sm" />
                <input value={gstin} onChange={(e) => setGstin(e.target.value.toUpperCase())} placeholder="GSTIN (optional)" className="field text-sm uppercase" />
                <input value={state} onChange={(e) => setState(e.target.value)} placeholder="State (e.g. Punjab)" className="field text-sm" />
              </div>
            </details>

            {error && <p className="rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-700 dark:text-rose-300">{error}</p>}
            <button type="button" onClick={pay} disabled={busy || !q} className="btn btn-primary w-full">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <CreditCard className="h-4 w-4" />}
              {q && q.totalCents <= 0 ? "Activate plan" : `Pay ${q?.total ?? ""}`}
            </button>
            <p className="text-center text-[11px] muted">Secure payment by Razorpay: UPI, cards, netbanking and wallets.</p>
          </div>
        </div>
      )}
    </>
  );
}
