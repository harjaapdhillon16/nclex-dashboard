import Link from "next/link";
import { sql } from "drizzle-orm";
import { CheckCircle2, Download, FileText, RefreshCw, Save, XCircle } from "lucide-react";
import { db } from "@/lib/db";
import { can, requirePermission } from "@/lib/permissions";
import { formatMoney, getBillingConfig, razorpayConfigured } from "@/lib/billing";
import { financeRows, type FinanceFilter } from "@/lib/finance-query";
import { reconcileAction, refundPaymentAction, saveBillingSettingsAction } from "../billing-actions";

export const metadata = { title: "Finance · Admin" };

const TONE: Record<string, string> = {
  paid: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  created: "bg-slate-500/15 text-slate-600 dark:text-slate-300",
  failed: "bg-rose-500/15 text-rose-700 dark:text-rose-300",
  refunded: "bg-amber-500/15 text-amber-700",
  partially_refunded: "bg-amber-500/15 text-amber-700",
};
const LABEL: Record<string, string> = { created: "pending", paid: "paid", failed: "failed", refunded: "refunded", partially_refunded: "part refunded" };

export default async function FinancePage({
  searchParams,
}: {
  searchParams: Promise<FinanceFilter & { tab?: string; saved?: string; refunded?: string; error?: string; reconciled?: string; settled?: string; failedNow?: string }>;
}) {
  const sp = await searchParams;
  const user = await requirePermission("finance", "view");
  const canEdit = await can(user, "finance", "edit");
  const tab = sp.tab ?? "transactions";
  const cfg = await getBillingConfig();
  const filter: FinanceFilter = { status: sp.status, from: sp.from, to: sp.to, q: sp.q };
  const qs = new URLSearchParams(Object.entries(filter).filter(([, v]) => v) as [string, string][]).toString();

  const totals = await db.execute<{ currency: string; revenue: number; discounts: number; tax: number; refunds: number; paid: number; failed: number; pending: number }>(sql`
    select currency,
      coalesce(sum(total_cents) filter (where status in ('paid','refunded','partially_refunded')), 0)::int as revenue,
      coalesce(sum(discount_cents) filter (where status in ('paid','refunded','partially_refunded')), 0)::int as discounts,
      coalesce(sum(tax_cents) filter (where status in ('paid','refunded','partially_refunded')), 0)::int as tax,
      coalesce(sum(refunded_cents), 0)::int as refunds,
      count(*) filter (where status in ('paid','refunded','partially_refunded'))::int as paid,
      count(*) filter (where status = 'failed')::int as failed,
      count(*) filter (where status = 'created')::int as pending
    from payments group by currency order by revenue desc`);
  const monthly = await db.execute<{ month: string; currency: string; revenue: number; n: number }>(sql`
    select to_char(date_trunc('month', paid_at), 'YYYY-MM') as month, currency, sum(total_cents - refunded_cents)::int as revenue, count(*)::int as n
    from payments where paid_at is not null and paid_at > now() - interval '12 months'
    group by 1, 2 order by 1 desc`);
  const byPlan = await db.execute<{ plan: string; currency: string; revenue: number; n: number }>(sql`
    select coalesce(pl.name, 'Unknown') as plan, p.currency, sum(p.total_cents - p.refunded_cents)::int as revenue, count(*)::int as n
    from payments p left join plans pl on pl.id = p.plan_id where p.paid_at is not null group by 1, 2 order by 3 desc`);
  const rows = tab === "transactions" ? await financeRows(filter) : [];

  const tabs = [["transactions", "Transactions"], ["reports", "Reports"], ["settings", "Payment & GST settings"]] as const;

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Finance</h1>
          <p className="max-w-2xl text-sm muted">Razorpay payments, refunds, invoices and GST records.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className={`chip ${razorpayConfigured() ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-rose-500/15 text-rose-700"}`}>
            {razorpayConfigured() ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />} Razorpay keys {razorpayConfigured() ? "set" : "missing"}
          </span>
          <span className={`chip ${cfg.enabled ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : ""}`}>Checkout {cfg.enabled ? "on" : "off"}</span>
        </div>
      </header>

      {sp.refunded && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">Refund sent to Razorpay. Money reaches the student in 5–7 working days.</div>}
      {sp.saved && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">Settings saved.</div>}
      {sp.reconciled && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">Checked {sp.reconciled} pending orders with Razorpay: {sp.settled} confirmed paid, {sp.failedNow} marked failed.</div>}
      {sp.error && <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">{sp.error === "keys" ? "Razorpay keys are not set on the server." : sp.error === "refund" ? "That payment cannot be refunded." : sp.error}</div>}

      {/* Totals per currency */}
      <section className="grid gap-3 lg:grid-cols-2">
        {(totals.rows.length ? totals.rows : [{ currency: "INR", revenue: 0, discounts: 0, tax: 0, refunds: 0, paid: 0, failed: 0, pending: 0 }]).map((t) => (
          <div key={t.currency} className="panel grid grid-cols-2 gap-3 p-4 sm:grid-cols-4">
            {([
              ["Revenue", formatMoney(t.revenue, t.currency)],
              ["Net of refunds", formatMoney(t.revenue - t.refunds, t.currency)],
              ["GST collected", formatMoney(t.tax, t.currency)],
              ["Discounts given", formatMoney(t.discounts, t.currency)],
              ["Paid", t.paid],
              ["Failed", t.failed],
              ["Pending", t.pending],
              ["Refunded", formatMoney(t.refunds, t.currency)],
            ] as const).map(([l, v]) => (
              <div key={l}>
                <div className="text-lg font-extrabold tabular-nums">{v}</div>
                <div className="text-[11px] muted">{l} · {t.currency}</div>
              </div>
            ))}
          </div>
        ))}
      </section>

      <nav className="flex gap-1 border-b border-border">
        {tabs.map(([k, l]) => (
          <Link key={k} href={`/admin/finance?tab=${k}`} className={`-mb-px border-b-2 px-4 py-2 text-sm font-semibold ${tab === k ? "border-accent text-accent" : "border-transparent muted hover:text-foreground"}`}>
            {l}
          </Link>
        ))}
      </nav>

      {tab === "transactions" && (
        <section className="space-y-3">
          <form className="flex flex-wrap items-end gap-2 text-xs">
            <input type="hidden" name="tab" value="transactions" />
            <div><label className="label text-xs">Search</label><input name="q" defaultValue={sp.q} placeholder="Email, name, order, payment or invoice" className="field w-64 text-sm" /></div>
            <div><label className="label text-xs">Status</label><select name="status" defaultValue={sp.status ?? "all"} className="field text-sm"><option value="all">All</option><option value="paid">Paid</option><option value="created">Pending</option><option value="failed">Failed</option><option value="refunded">Refunded</option><option value="partially_refunded">Part refunded</option></select></div>
            <div><label className="label text-xs">From</label><input type="date" name="from" defaultValue={sp.from} className="field text-sm" /></div>
            <div><label className="label text-xs">To</label><input type="date" name="to" defaultValue={sp.to} className="field text-sm" /></div>
            <button className="btn btn-primary btn-sm">Filter</button>
            <a href={`/admin/finance/export?report=transactions&${qs}`} className="btn btn-secondary btn-sm"><Download className="h-3.5 w-3.5" /> CSV</a>
            {canEdit && (
              <button formAction={reconcileAction} className="btn btn-secondary btn-sm" title="Ask Razorpay about orders still pending after 10 minutes">
                <RefreshCw className="h-3.5 w-3.5" /> Reconcile with Razorpay
              </button>
            )}
          </form>
          {rows.length === 0 ? (
            <div className="panel panel-pad text-sm muted">No transactions match.</div>
          ) : (
            <div className="panel table-wrapper" tabIndex={0} role="region" aria-label="Transactions">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface-muted text-left text-xs muted">
                    <th className="px-3 py-2">Date</th><th className="px-3 py-2">Student</th><th className="px-3 py-2">Plan</th><th className="px-3 py-2">Status</th>
                    <th className="px-3 py-2 text-right">Total</th><th className="px-3 py-2">IDs</th><th className="px-3 py-2" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {rows.map(({ p, name, email, plan, coupon }) => (
                    <tr key={p.id} className="align-top">
                      <td className="whitespace-nowrap px-3 py-2 text-xs">{p.createdAt.toLocaleString()}</td>
                      <td className="px-3 py-2"><Link href={`/admin/people/${p.userId}`} className="font-semibold hover:text-accent">{name}</Link><div className="text-xs muted">{email}</div></td>
                      <td className="px-3 py-2 text-xs">{plan}{coupon && <div className="font-mono muted">{coupon}</div>}</td>
                      <td className="px-3 py-2"><span className={`chip text-[11px] ${TONE[p.status] ?? ""}`}>{LABEL[p.status] ?? p.status}</span>{p.errorReason && p.status === "failed" && <div className="mt-1 max-w-[14rem] text-[11px] text-rose-600">{p.errorReason}</div>}</td>
                      <td className="whitespace-nowrap px-3 py-2 text-right font-bold tabular-nums">
                        {formatMoney(p.totalCents, p.currency)}
                        {p.discountCents > 0 && <div className="text-[11px] font-normal muted">−{formatMoney(p.discountCents, p.currency)} off</div>}
                        {p.refundedCents > 0 && <div className="text-[11px] font-normal text-amber-700">−{formatMoney(p.refundedCents, p.currency)} refunded</div>}
                      </td>
                      <td className="px-3 py-2 font-mono text-[11px] muted"><div>{p.orderId}</div><div>{p.paymentId}</div><div>{p.invoiceNo}</div></td>
                      <td className="px-3 py-2">
                        <div className="flex flex-col items-end gap-1.5">
                          {p.invoiceNo && <Link href={`/billing/invoice/${p.id}`} className="btn btn-secondary btn-sm"><FileText className="h-3.5 w-3.5" /> Invoice</Link>}
                          {canEdit && ["paid", "partially_refunded"].includes(p.status) && p.provider === "razorpay" && (
                            <details className="relative">
                              <summary className="btn btn-secondary btn-sm list-none">Refund</summary>
                              <form action={refundPaymentAction} className="absolute right-0 z-10 mt-2 w-72 space-y-2 rounded-xl border border-border bg-surface p-3 text-xs shadow-lg">
                                <input type="hidden" name="id" value={p.id} />
                                <label className="block">Amount (blank = full {formatMoney(p.totalCents - p.refundedCents, p.currency)})<input name="amount" type="number" step="0.01" min={0} className="field mt-1 text-sm" /></label>
                                <label className="block">Reason<input name="reason" className="field mt-1 text-sm" /></label>
                                <label className="flex items-center gap-2"><input type="checkbox" name="revoke" defaultChecked className="h-3.5 w-3.5" /> End the student&apos;s access now</label>
                                <button type="submit" className="btn btn-sm w-full border-0 bg-rose-600 text-white hover:bg-rose-700">Send refund</button>
                              </form>
                            </details>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {tab === "reports" && (
        <section className="grid gap-4 lg:grid-cols-2">
          <div className="panel panel-pad space-y-3">
            <h2 className="h-section">Revenue by month (net of refunds)</h2>
            <table className="w-full text-sm">
              <tbody className="divide-y divide-border">
                {monthly.rows.map((m) => (
                  <tr key={m.month + m.currency}><td className="py-1.5">{m.month}</td><td className="py-1.5 text-xs muted">{m.n} payments</td><td className="py-1.5 text-right font-bold tabular-nums">{formatMoney(m.revenue, m.currency)}</td></tr>
                ))}
                {monthly.rows.length === 0 && <tr><td className="py-2 muted">No paid orders yet.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="panel panel-pad space-y-3">
            <h2 className="h-section">Revenue by plan</h2>
            <table className="w-full text-sm">
              <tbody className="divide-y divide-border">
                {byPlan.rows.map((m) => (
                  <tr key={m.plan + m.currency}><td className="py-1.5">{m.plan}</td><td className="py-1.5 text-xs muted">{m.n} sold</td><td className="py-1.5 text-right font-bold tabular-nums">{formatMoney(m.revenue, m.currency)}</td></tr>
                ))}
                {byPlan.rows.length === 0 && <tr><td className="py-2 muted">No paid orders yet.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="panel panel-pad space-y-3 lg:col-span-2">
            <h2 className="h-section">Downloads</h2>
            <div className="flex flex-wrap gap-2">
              <a href="/admin/finance/export?report=transactions" className="btn btn-secondary btn-sm"><Download className="h-3.5 w-3.5" /> All transactions (CSV)</a>
              <a href="/admin/finance/export?report=gst" className="btn btn-secondary btn-sm"><Download className="h-3.5 w-3.5" /> GST invoice register (CSV)</a>
            </div>
            <p className="text-xs muted">The GST register lists every invoice with taxable value and the CGST/SGST or IGST split, ready for your accountant.</p>
          </div>
        </section>
      )}

      {tab === "settings" && (
        <form action={saveBillingSettingsAction} className="panel panel-pad grid gap-4 text-sm sm:grid-cols-2">
          <label className="flex items-start gap-3 rounded-xl border border-border p-3 sm:col-span-2">
            <input type="checkbox" name="enabled" defaultChecked={cfg.enabled} className="mt-0.5 h-4 w-4" disabled={!canEdit} />
            <span><span className="font-semibold">Open online checkout</span><span className="block text-xs muted">Students can buy plans with Razorpay. Needs the Razorpay keys set on the server.</span></span>
          </label>
          <div><label className="label text-xs">Business name on invoices</label><input name="companyName" defaultValue={cfg.companyName} className="field" /></div>
          <div><label className="label text-xs">Your GSTIN</label><input name="companyGstin" defaultValue={cfg.companyGstin} className="field uppercase" /></div>
          <div className="sm:col-span-2"><label className="label text-xs">Business address</label><textarea name="companyAddress" rows={2} defaultValue={cfg.companyAddress} className="field" /></div>
          <div><label className="label text-xs">Your state (for CGST+SGST vs IGST)</label><input name="companyState" defaultValue={cfg.companyState} placeholder="Punjab" className="field" /></div>
          <div><label className="label text-xs">GST rate %</label><input name="gstPercent" type="number" min={0} max={50} step="0.5" defaultValue={cfg.gstPercent} className="field" /></div>
          <label className="flex items-center gap-2"><input type="checkbox" name="pricesIncludeGst" defaultChecked={cfg.pricesIncludeGst} className="h-4 w-4" /> Plan prices already include GST</label>
          <div><label className="label text-xs">Invoice number prefix</label><input name="invoicePrefix" defaultValue={cfg.invoicePrefix} className="field uppercase" /></div>
          <div className="rounded-xl bg-muted/40 p-3 text-xs leading-relaxed sm:col-span-2">
            <strong>Razorpay setup.</strong> Keys are secrets, so they are set on the server, not here: <code>RAZORPAY_KEY_ID</code>, <code>RAZORPAY_KEY_SECRET</code> and{" "}
            <code>RAZORPAY_WEBHOOK_SECRET</code>. In the Razorpay dashboard, add a webhook to <code>/api/razorpay/webhook</code> on this site with the events payment.captured,
            payment.failed, order.paid and refund.processed.
          </div>
          {canEdit && <div><button type="submit" className="btn btn-primary"><Save className="h-4 w-4" /> Save</button></div>}
        </form>
      )}
    </div>
  );
}
