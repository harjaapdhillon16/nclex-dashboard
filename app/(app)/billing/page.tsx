import { nowMs } from "@/lib/time";
import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { CheckCircle2, FileText, Receipt } from "lucide-react";
import { db } from "@/lib/db";
import { payments, plans, subscriptions } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { formatMoney } from "@/lib/billing";

export const metadata = { title: "Billing" };

const STATUS: Record<string, string> = {
  paid: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  created: "bg-slate-500/15 text-slate-600",
  failed: "bg-rose-500/15 text-rose-700 dark:text-rose-300",
  refunded: "bg-amber-500/15 text-amber-700",
  partially_refunded: "bg-amber-500/15 text-amber-700",
};

export default async function BillingPage({ searchParams }: { searchParams: Promise<{ paid?: string }> }) {
  const sp = await searchParams;
  const user = await requireUser();
  const [subs, pays, allPlans] = await Promise.all([
    db.select().from(subscriptions).where(eq(subscriptions.userId, user.id)).orderBy(desc(subscriptions.endsAt)).limit(20),
    db.select().from(payments).where(eq(payments.userId, user.id)).orderBy(desc(payments.createdAt)).limit(50),
    db.select().from(plans),
  ]);
  const planName = new Map(allPlans.map((p) => [p.id, p.name]));
  const active = subs.find((s) => s.status === "active" && (!s.endsAt || s.endsAt.getTime() > nowMs()));

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Billing</h1>
          <p className="text-sm muted">Your plan, payments and invoices.</p>
        </div>
        <Link href="/plans" className="btn btn-primary btn-sm">{active ? "Renew or upgrade" : "Choose a plan"}</Link>
      </header>
      {sp.paid && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">
          <CheckCircle2 className="h-4 w-4" /> Payment successful. Your plan is active.
        </div>
      )}
      <section className="panel panel-pad">
        <h2 className="h-section">Current plan</h2>
        {active ? (
          <p className="mt-2 text-sm">
            <strong>{planName.get(active.planId) ?? "Plan"}</strong> · active until {active.endsAt?.toLocaleDateString() ?? "no end date"}
          </p>
        ) : (
          <p className="mt-2 text-sm muted">You are on the free plan.</p>
        )}
      </section>
      <section className="space-y-2">
        <h2 className="h-section flex items-center gap-2"><Receipt className="h-4 w-4 text-accent" /> Payments</h2>
        {pays.length === 0 ? (
          <div className="panel panel-pad text-sm muted">No payments yet.</div>
        ) : (
          <div className="panel divide-y divide-border">
            {pays.map((p) => (
              <div key={p.id} className="flex flex-wrap items-center gap-3 px-4 py-3 text-sm">
                <div className="min-w-0 flex-1">
                  <div className="font-semibold">{p.planId ? planName.get(p.planId) : "Payment"}</div>
                  <div className="text-xs muted">{p.createdAt.toLocaleString()} {p.errorReason && p.status === "failed" ? `· ${p.errorReason}` : ""}</div>
                </div>
                <span className={`chip text-[11px] ${STATUS[p.status] ?? ""}`}>{p.status.replace("_", " ")}</span>
                <span className="font-bold tabular-nums">{formatMoney(p.totalCents, p.currency)}</span>
                {p.invoiceNo && (
                  <Link href={`/billing/invoice/${p.id}`} className="btn btn-secondary btn-sm">
                    <FileText className="h-3.5 w-3.5" /> Invoice
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
