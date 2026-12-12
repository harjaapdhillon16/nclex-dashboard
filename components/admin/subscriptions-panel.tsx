import { nowMs } from "@/lib/time";
import Link from "next/link";
import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { payments, plans, subscriptions } from "@/lib/db/schema";
import { formatMoney } from "@/lib/billing";
import { changeSubscriptionAction, grantSubscriptionAction } from "@/app/(app)/admin/billing-actions";

/** Subscriptions and payments for one student, with grant, extend, change-plan and cancel controls. */
export async function SubscriptionsPanel({ userId, canEdit, canSeeFinance }: { userId: string; canEdit: boolean; canSeeFinance: boolean }) {
  const [subs, planRows, pays] = await Promise.all([
    db.select().from(subscriptions).where(eq(subscriptions.userId, userId)).orderBy(desc(subscriptions.startedAt)).limit(30),
    db.select().from(plans).orderBy(asc(plans.displayOrder)),
    canSeeFinance ? db.select().from(payments).where(eq(payments.userId, userId)).orderBy(desc(payments.createdAt)).limit(30) : Promise.resolve([]),
  ]);
  const name = new Map(planRows.map((p) => [p.id, p.name]));
  const now = nowMs();
  return (
    <section id="subscriptions" className="panel panel-pad scroll-mt-20 space-y-4">
      <h2 className="h-section">Subscriptions & payments</h2>
      {subs.length === 0 ? (
        <p className="text-xs muted">No subscriptions yet.</p>
      ) : (
        <div className="divide-y divide-border rounded-xl border border-border">
          {subs.map((s) => {
            const live = s.status === "active" && (!s.endsAt || s.endsAt.getTime() > now);
            return (
              <div key={s.id} className="flex flex-wrap items-center gap-2 px-3 py-2.5 text-sm">
                <span className="font-semibold">{name.get(s.planId) ?? "Plan"}</span>
                <span className={`chip text-[10px] ${live ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : ""}`}>{live ? "active" : s.status}</span>
                <span className="chip text-[10px]">{s.source}</span>
                <span className="text-xs muted">{s.startedAt.toLocaleDateString()} → {s.endsAt?.toLocaleDateString() ?? "no end"}</span>
                {s.note && <span className="text-xs muted">· {s.note}</span>}
                {canEdit && live && (
                  <div className="ml-auto flex flex-wrap gap-1.5">
                    <form action={changeSubscriptionAction} className="flex gap-1">
                      <input type="hidden" name="subId" value={s.id} /><input type="hidden" name="op" value="extend" />
                      <input name="days" type="number" min={1} defaultValue={30} className="field w-16 py-1 text-xs" aria-label="Days" />
                      <button className="btn btn-secondary btn-sm">Extend</button>
                    </form>
                    <form action={changeSubscriptionAction} className="flex gap-1">
                      <input type="hidden" name="subId" value={s.id} /><input type="hidden" name="op" value="plan" />
                      <select name="planId" defaultValue={s.planId} className="field py-1 text-xs" aria-label="Plan">{planRows.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
                      <button className="btn btn-secondary btn-sm">Change plan</button>
                    </form>
                    <form action={changeSubscriptionAction}>
                      <input type="hidden" name="subId" value={s.id} /><input type="hidden" name="op" value="cancel" />
                      <button className="btn btn-sm border-0 bg-rose-600 text-white hover:bg-rose-700">Cancel</button>
                    </form>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
      {canEdit && (
        <form action={grantSubscriptionAction} className="flex flex-wrap items-end gap-2 rounded-xl bg-muted/40 p-3 text-xs">
          <input type="hidden" name="userId" value={userId} />
          <div><label className="label text-xs">Give a plan</label><select name="planId" className="field text-sm">{planRows.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
          <div><label className="label text-xs">Days (blank = plan default)</label><input name="days" type="number" min={1} className="field w-28 text-sm" /></div>
          <div className="flex-1"><label className="label text-xs">Note</label><input name="note" placeholder="e.g. paid by bank transfer" className="field text-sm" /></div>
          <button className="btn btn-primary btn-sm">Give access</button>
        </form>
      )}
      {canSeeFinance && pays.length > 0 && (
        <div className="space-y-1.5">
          <h3 className="text-xs font-bold uppercase tracking-wider muted">Payments</h3>
          {pays.map((p) => (
            <div key={p.id} className="flex flex-wrap items-center gap-2 text-xs">
              <span>{p.createdAt.toLocaleString()}</span>
              <span className="chip text-[10px]">{p.status}</span>
              <span className="font-bold">{formatMoney(p.totalCents, p.currency)}</span>
              {p.invoiceNo && <Link href={`/billing/invoice/${p.id}`} className="text-accent hover:underline">{p.invoiceNo}</Link>}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
