import type { payments, plans, users } from "@/lib/db/schema";
import { formatMoney, type BillingConfig } from "@/lib/billing";

type P = typeof payments.$inferSelect;

/** A GST tax invoice for one paid order. Prints cleanly on A4. */
export function Invoice({ p, plan, user, cfg }: { p: P; plan: typeof plans.$inferSelect | null; user: Pick<typeof users.$inferSelect, "name" | "email">; cfg: BillingConfig }) {
  const taxable = p.totalCents - p.taxCents;
  const sameState = cfg.companyState && p.billingState && cfg.companyState.trim().toLowerCase() === p.billingState.trim().toLowerCase();
  const half = Math.round(p.taxCents / 2);
  const m = (c: number) => formatMoney(c, p.currency);
  return (
    <article className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-border bg-white p-8 text-slate-900 print:border-0 print:p-0">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="text-2xl font-extrabold text-[#2747c9]">{cfg.companyName || "QREXq"}</div>
          {cfg.companyAddress && <p className="mt-1 whitespace-pre-line text-xs text-slate-600">{cfg.companyAddress}</p>}
          {cfg.companyGstin && <p className="text-xs text-slate-600">GSTIN: {cfg.companyGstin}</p>}
        </div>
        <div className="text-right">
          <div className="text-lg font-bold">{p.taxCents ? "Tax invoice" : "Receipt"}</div>
          <div className="text-sm">No. {p.invoiceNo ?? "—"}</div>
          <div className="text-sm text-slate-600">Date: {(p.paidAt ?? p.createdAt).toLocaleDateString("en-IN")}</div>
        </div>
      </header>
      <section className="grid gap-4 text-sm sm:grid-cols-2">
        <div>
          <div className="text-xs font-semibold uppercase text-slate-500">Billed to</div>
          <div className="font-semibold">{p.billingName || user.name}</div>
          <div className="text-slate-600">{user.email}</div>
          {p.billingGstin && <div className="text-slate-600">GSTIN: {p.billingGstin}</div>}
          {p.billingState && <div className="text-slate-600">State: {p.billingState}</div>}
        </div>
        <div className="sm:text-right">
          <div className="text-xs font-semibold uppercase text-slate-500">Payment</div>
          <div>Razorpay {p.method ? `· ${p.method}` : ""}</div>
          <div className="break-all text-xs text-slate-600">{p.paymentId}</div>
          <div className="break-all text-xs text-slate-600">Order {p.orderId}</div>
        </div>
      </section>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-y border-slate-200 text-left text-xs uppercase text-slate-500">
            <th className="py-2">Description</th>
            <th className="py-2 text-right">Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-2">{plan?.name ?? "Subscription"} (SAC 999293, online education)</td>
            <td className="py-2 text-right">{m(p.amountCents)}</td>
          </tr>
          {p.discountCents > 0 && (
            <tr>
              <td className="py-1 text-slate-600">Discount</td>
              <td className="py-1 text-right">−{m(p.discountCents)}</td>
            </tr>
          )}
          {p.taxCents > 0 && (
            <>
              <tr className="border-t border-slate-200">
                <td className="py-1 text-slate-600">Taxable value</td>
                <td className="py-1 text-right">{m(taxable)}</td>
              </tr>
              {sameState ? (
                <>
                  <tr><td className="py-1 text-slate-600">CGST ({cfg.gstPercent / 2}%)</td><td className="py-1 text-right">{m(half)}</td></tr>
                  <tr><td className="py-1 text-slate-600">SGST ({cfg.gstPercent / 2}%)</td><td className="py-1 text-right">{m(p.taxCents - half)}</td></tr>
                </>
              ) : (
                <tr><td className="py-1 text-slate-600">IGST ({cfg.gstPercent}%)</td><td className="py-1 text-right">{m(p.taxCents)}</td></tr>
              )}
            </>
          )}
          <tr className="border-t-2 border-slate-900 text-base font-bold">
            <td className="py-2">Total paid</td>
            <td className="py-2 text-right">{m(p.totalCents)}</td>
          </tr>
          {p.refundedCents > 0 && (
            <tr className="text-rose-700">
              <td className="py-1">Refunded</td>
              <td className="py-1 text-right">−{m(p.refundedCents)}</td>
            </tr>
          )}
        </tbody>
      </table>
      <p className="text-[11px] text-slate-500">This is a computer-generated invoice and needs no signature.</p>
    </article>
  );
}
