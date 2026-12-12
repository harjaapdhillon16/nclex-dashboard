import { nowMs } from "@/lib/time";
import { asc, desc, eq } from "drizzle-orm";
import { Plus, Save } from "lucide-react";
import { db } from "@/lib/db";
import { coupons, exams, plans } from "@/lib/db/schema";
import { can, requirePermission } from "@/lib/permissions";
import { formatMoney } from "@/lib/billing";
import { saveCouponAction, toggleCouponAction } from "../billing-actions";

export const metadata = { title: "Coupons · Admin" };
type C = typeof coupons.$inferSelect;
const d = (x: Date | null) => (x ? new Date(x.getTime() - x.getTimezoneOffset() * 60000).toISOString().slice(0, 16) : "");

function CouponForm({ c, planOptions, examOptions }: { c?: C; planOptions: { id: number; name: string }[]; examOptions: { id: number; shortName: string }[] }) {
  return (
    <form action={saveCouponAction} className="grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
      {c && <input type="hidden" name="id" value={c.id} />}
      <div><label className="label text-xs">Code</label><input name="code" required defaultValue={c?.code} placeholder="NURSE20" className="field font-mono text-sm uppercase" /></div>
      <div><label className="label text-xs">Discount type</label><select name="kind" defaultValue={c?.kind ?? "percent"} className="field text-sm"><option value="percent">Percent off</option><option value="fixed">Fixed amount off</option></select></div>
      <div><label className="label text-xs">Value (% or amount)</label><input name="value" type="number" step="0.01" min={0} required defaultValue={c ? (c.kind === "fixed" ? c.value / 100 : c.value) : ""} className="field text-sm" /></div>
      <div><label className="label text-xs">Currency (fixed only)</label><select name="currency" defaultValue={c?.currency ?? "INR"} className="field text-sm">{["INR", "USD", "AED", "GBP", "EUR"].map((x) => <option key={x}>{x}</option>)}</select></div>
      <div className="sm:col-span-2 lg:col-span-4"><label className="label text-xs">Note (internal)</label><input name="description" defaultValue={c?.description ?? ""} className="field text-sm" /></div>
      <div><label className="label text-xs">Starts</label><input name="startsAt" type="datetime-local" defaultValue={d(c?.startsAt ?? null)} className="field text-sm" /></div>
      <div><label className="label text-xs">Expires</label><input name="endsAt" type="datetime-local" defaultValue={d(c?.endsAt ?? null)} className="field text-sm" /></div>
      <div><label className="label text-xs">Total uses (blank = unlimited)</label><input name="maxUses" type="number" min={1} defaultValue={c?.maxUses ?? ""} className="field text-sm" /></div>
      <div><label className="label text-xs">Uses per student</label><input name="perUserLimit" type="number" min={1} defaultValue={c?.perUserLimit ?? 1} className="field text-sm" /></div>
      <fieldset className="sm:col-span-2">
        <legend className="label text-xs">Only for these plans (none = all)</legend>
        <div className="flex flex-wrap gap-2">{planOptions.map((p) => <label key={p.id} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5"><input type="checkbox" name="planIds" value={p.id} defaultChecked={c?.planIds?.includes(p.id)} className="h-3.5 w-3.5" /> {p.name}</label>)}</div>
      </fieldset>
      <fieldset className="sm:col-span-2">
        <legend className="label text-xs">Only for these exams (none = all)</legend>
        <div className="flex flex-wrap gap-2">{examOptions.map((e) => <label key={e.id} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5"><input type="checkbox" name="examIds" value={e.id} defaultChecked={c?.examIds?.includes(e.id)} className="h-3.5 w-3.5" /> {e.shortName}</label>)}</div>
      </fieldset>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="firstOrderOnly" defaultChecked={c?.firstOrderOnly} className="h-4 w-4" /> First purchase only</label>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="active" defaultChecked={c ? c.active : true} className="h-4 w-4" /> Active</label>
      <div className="sm:col-span-2"><button type="submit" className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" /> {c ? "Save coupon" : "Create coupon"}</button></div>
    </form>
  );
}

export default async function CouponsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const sp = await searchParams;
  const user = await requirePermission("plans", "view");
  const [canAdd, canEdit] = await Promise.all([can(user, "plans", "add"), can(user, "plans", "edit")]);
  const [rows, planRows, examRows] = await Promise.all([
    db.select().from(coupons).orderBy(desc(coupons.active), desc(coupons.createdAt)),
    db.select({ id: plans.id, name: plans.name }).from(plans).orderBy(asc(plans.displayOrder)),
    db.select({ id: exams.id, shortName: exams.shortName }).from(exams).where(eq(exams.status, "published")).orderBy(asc(exams.displayOrder)),
  ]);
  const now = nowMs();
  const state = (c: C) =>
    !c.active ? ["Off", "bg-slate-500/15 text-slate-600"] :
    c.endsAt && c.endsAt.getTime() < now ? ["Expired", "bg-rose-500/15 text-rose-700"] :
    c.startsAt && c.startsAt.getTime() > now ? ["Scheduled", "bg-sky-500/15 text-sky-700"] :
    c.maxUses != null && c.usedCount >= c.maxUses ? ["Used up", "bg-amber-500/15 text-amber-700"] :
    ["Live", "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"];
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Coupons</h1>
        <p className="max-w-2xl text-sm muted">Discount codes students enter at checkout. Limit them by date, number of uses, plan, exam or first purchase.</p>
      </header>
      {sp.saved && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">Coupon saved.</div>}
      {sp.error && <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">{sp.error === "duplicate" ? "That code already exists." : "Use 3–30 letters, numbers, - or _ and a value above zero."}</div>}
      {canAdd && (
        <details className="panel panel-pad" open={rows.length === 0}>
          <summary className="flex cursor-pointer list-none items-center gap-2 font-bold"><Plus className="h-4 w-4 text-accent" /> New coupon</summary>
          <div className="mt-4"><CouponForm planOptions={planRows} examOptions={examRows} /></div>
        </details>
      )}
      <div className="space-y-2">
        {rows.map((c) => {
          const [label, tone] = state(c);
          return (
            <details key={c.id} className="panel overflow-hidden">
              <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2 p-3.5 text-sm hover:bg-muted/40">
                <span className="font-mono font-bold">{c.code}</span>
                <span className="chip text-[11px]">{c.kind === "percent" ? `${c.value}% off` : `${formatMoney(c.value, c.currency ?? "INR")} off`}</span>
                <span className="text-xs muted">{c.usedCount}{c.maxUses != null ? ` / ${c.maxUses}` : ""} used</span>
                {c.endsAt && <span className="text-xs muted">until {c.endsAt.toLocaleDateString()}</span>}
                <span className={`chip ml-auto text-[11px] ${tone}`}>{label}</span>
              </summary>
              <div className="space-y-3 border-t border-border bg-muted/20 p-4">
                {canEdit && <CouponForm c={c} planOptions={planRows} examOptions={examRows} />}
                {canEdit && (
                  <form action={toggleCouponAction}>
                    <input type="hidden" name="id" value={c.id} />
                    <input type="hidden" name="active" value={c.active ? "0" : "1"} />
                    <button type="submit" className="btn btn-secondary btn-sm">{c.active ? "Deactivate" : "Activate"}</button>
                  </form>
                )}
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
