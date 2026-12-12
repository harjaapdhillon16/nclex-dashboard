import { getCurrentUser } from "@/lib/auth";
import { can } from "@/lib/permissions";
import { financeRows } from "@/lib/finance-query";
import { getBillingConfig } from "@/lib/billing";

const csv = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
const amt = (c: number) => (c / 100).toFixed(2);

/** CSV downloads: ?report=transactions (default) or ?report=gst (paid invoices with tax split). */
export async function GET(req: Request) {
  const user = await getCurrentUser();
  if (!(await can(user, "finance", "view"))) return new Response("Forbidden", { status: 403 });
  const url = new URL(req.url);
  const f = { status: url.searchParams.get("status") ?? undefined, from: url.searchParams.get("from") ?? undefined, to: url.searchParams.get("to") ?? undefined, q: url.searchParams.get("q") ?? undefined };
  const report = url.searchParams.get("report") ?? "transactions";
  const rows = await financeRows(report === "gst" ? { ...f, status: undefined } : f, 20000);
  const cfg = await getBillingConfig();
  let lines: string[];
  if (report === "gst") {
    lines = [["invoice_no", "invoice_date", "customer", "email", "customer_gstin", "place_of_supply", "plan", "currency", "taxable_value", "cgst", "sgst", "igst", "total", "refunded"].join(",")];
    for (const r of rows.filter((r) => r.p.invoiceNo)) {
      const p = r.p;
      const taxable = p.totalCents - p.taxCents;
      const same = cfg.companyState && p.billingState && cfg.companyState.toLowerCase() === p.billingState.toLowerCase();
      const half = Math.round(p.taxCents / 2);
      lines.push([p.invoiceNo, (p.paidAt ?? p.createdAt).toISOString().slice(0, 10), p.billingName || r.name, r.email, p.billingGstin, p.billingState, r.plan, p.currency, amt(taxable), same ? amt(half) : "0.00", same ? amt(p.taxCents - half) : "0.00", same ? "0.00" : amt(p.taxCents), amt(p.totalCents), amt(p.refundedCents)].map(csv).join(","));
    }
  } else {
    lines = [["created", "paid", "status", "name", "email", "plan", "coupon", "currency", "list", "discount", "tax", "total", "refunded", "method", "order_id", "payment_id", "invoice_no", "error"].join(",")];
    for (const r of rows) {
      const p = r.p;
      lines.push([p.createdAt.toISOString(), p.paidAt?.toISOString(), p.status, r.name, r.email, r.plan, r.coupon, p.currency, amt(p.amountCents), amt(p.discountCents), amt(p.taxCents), amt(p.totalCents), amt(p.refundedCents), p.method, p.orderId, p.paymentId, p.invoiceNo, p.errorReason].map(csv).join(","));
    }
  }
  return new Response(lines.join("\n"), { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="${report}-report.csv"` } });
}
