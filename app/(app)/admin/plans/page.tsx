import { asc, eq, sql } from "drizzle-orm";
import { Plus, Save } from "lucide-react";
import { db } from "@/lib/db";
import { exams, plans, subscriptions } from "@/lib/db/schema";
import { can, requirePermission } from "@/lib/permissions";
import { formatMoney, planDays, planPrice, type Plan } from "@/lib/billing";
import { savePlanFullAction } from "../billing-actions";

export const metadata = { title: "Plans · Admin" };

const KINDS = [
  ["free", "Free"],
  ["single", "Single exam"],
  ["bundle", "Bundle"],
  ["all_access", "All access"],
  ["institution", "Institution (quote only)"],
] as const;
const FEATURES = [
  ["mockExams", "Mock tests"],
  ["readiness", "Readiness exams"],
  ["caseStudies", "Case studies"],
  ["flashcards", "Flashcards"],
  ["videos", "Videos"],
  ["analytics", "Analytics"],
  ["ai", "AI tutor"],
  ["downloads", "PDF downloads"],
] as const;

function PlanForm({ p, examOptions }: { p?: Plan; examOptions: { id: number; shortName: string }[] }) {
  const lim = (p?.limits ?? {}) as Record<string, unknown>;
  return (
    <form action={savePlanFullAction} className="grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
      {p && <input type="hidden" name="id" value={p.id} />}
      <div className="sm:col-span-2"><label className="label text-xs">Plan name</label><input name="name" required defaultValue={p?.name} className="field text-sm" /></div>
      <div><label className="label text-xs">URL name</label><input name="slug" defaultValue={p?.slug} placeholder="auto from name" className="field text-sm" /></div>
      <div><label className="label text-xs">Type</label><select name="kind" defaultValue={p?.kind ?? "all_access"} className="field text-sm">{KINDS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div>
      <div className="sm:col-span-2 lg:col-span-4"><label className="label text-xs">Description</label><input name="description" defaultValue={p?.description ?? ""} className="field text-sm" /></div>
      <div><label className="label text-xs">Currency</label><select name="currency" defaultValue={p?.currency ?? "INR"} className="field text-sm">{["INR", "USD", "AED", "GBP", "EUR", "CAD", "AUD", "SAR", "QAR"].map((c) => <option key={c}>{c}</option>)}</select></div>
      <div><label className="label text-xs">Price</label><input name="price" type="number" step="0.01" min={0} defaultValue={p ? p.priceCents / 100 : ""} className="field text-sm" /></div>
      <div><label className="label text-xs">Sale price (optional)</label><input name="discountPrice" type="number" step="0.01" min={0} defaultValue={p?.discountPriceCents != null ? p.discountPriceCents / 100 : ""} className="field text-sm" /></div>
      <div><label className="label text-xs">Validity (days)</label><input name="validityDays" type="number" min={1} defaultValue={p?.validityDays ?? ""} placeholder={p ? String(planDays(p)) : "30"} className="field text-sm" /></div>
      <div><label className="label text-xs">Billing label</label><select name="interval" defaultValue={p?.interval ?? "month"} className="field text-sm"><option value="month">month</option><option value="quarter">quarter</option><option value="year">year</option><option value="one-time">one-time</option></select></div>
      <div><label className="label text-xs">Questions per day (blank = unlimited)</label><input name="questionsPerDay" type="number" min={0} defaultValue={Number(lim.questionsPerDay) || ""} className="field text-sm" /></div>
      <div><label className="label text-xs">Mock tests per month (blank = unlimited)</label><input name="mockTestsPerMonth" type="number" min={0} defaultValue={Number(lim.mockTestsPerMonth) || ""} className="field text-sm" /></div>
      <div><label className="label text-xs">Seats (institutions)</label><input name="seats" type="number" min={0} defaultValue={Number(lim.seats) || ""} className="field text-sm" /></div>
      <fieldset className="sm:col-span-2 lg:col-span-4">
        <legend className="label text-xs">Included</legend>
        <div className="flex flex-wrap gap-2">
          {FEATURES.map(([k, l]) => (
            <label key={k} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5"><input type="checkbox" name={k} defaultChecked={p ? Boolean(lim[k]) : true} className="h-3.5 w-3.5" /> {l}</label>
          ))}
        </div>
      </fieldset>
      <fieldset className="sm:col-span-2 lg:col-span-4">
        <legend className="label text-xs">Exams included (none ticked = every exam)</legend>
        <div className="flex flex-wrap gap-2">
          {examOptions.map((e) => (
            <label key={e.id} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5"><input type="checkbox" name="examIds" value={e.id} defaultChecked={p?.examIds?.includes(e.id)} className="h-3.5 w-3.5" /> {e.shortName}</label>
          ))}
        </div>
      </fieldset>
      <div><label className="label text-xs">Order on page</label><input name="displayOrder" type="number" defaultValue={p?.displayOrder ?? 0} className="field text-sm" /></div>
      <label className="flex items-center gap-2 self-end pb-2 text-sm"><input type="checkbox" name="active" defaultChecked={p ? p.active : true} className="h-4 w-4" /> Shown to students</label>
      <div className="flex items-end sm:col-span-2"><button type="submit" className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" /> {p ? "Save plan" : "Create plan"}</button></div>
    </form>
  );
}

export default async function PlansAdminPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const sp = await searchParams;
  const user = await requirePermission("plans", "view");
  const canAdd = await can(user, "plans", "add");
  const [rows, examRows, subCounts] = await Promise.all([
    db.select().from(plans).orderBy(asc(plans.displayOrder), asc(plans.id)),
    db.select({ id: exams.id, shortName: exams.shortName }).from(exams).where(eq(exams.status, "published")).orderBy(asc(exams.displayOrder)),
    db.select({ planId: subscriptions.planId, n: sql<number>`count(*)::int` }).from(subscriptions).where(eq(subscriptions.status, "active")).groupBy(subscriptions.planId),
  ]);
  const subs = new Map(subCounts.map((r) => [r.planId, r.n]));
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Subscription plans</h1>
        <p className="max-w-2xl text-sm muted">Create and price plans, set how long they last and what they include. Hide a plan to stop selling it; people who bought it keep access until it ends.</p>
      </header>
      {sp.saved && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">Plan saved. The plans page is updated.</div>}
      {sp.error && <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">{sp.error === "slug" ? "Another plan already uses that URL name." : "Give the plan a name."}</div>}
      {canAdd && (
        <details className="panel panel-pad" open={rows.length === 0}>
          <summary className="flex cursor-pointer list-none items-center gap-2 font-bold"><Plus className="h-4 w-4 text-accent" /> New plan</summary>
          <div className="mt-4"><PlanForm examOptions={examRows} /></div>
        </details>
      )}
      <div className="space-y-2">
        {rows.map((p) => (
          <details key={p.id} className="panel overflow-hidden">
            <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2 p-3.5 text-sm hover:bg-muted/40">
              <span className="font-semibold">{p.name}</span>
              <span className="chip text-[10px]">{p.kind.replace("_", " ")}</span>
              <span className="chip text-[10px]">{subs.get(p.id) ?? 0} active</span>
              <span className="ml-auto text-sm font-bold tabular-nums">
                {planPrice(p) < p.priceCents && <span className="mr-1.5 text-xs font-normal line-through muted">{formatMoney(p.priceCents, p.currency)}</span>}
                {formatMoney(planPrice(p), p.currency)} · {planDays(p)} days
              </span>
              <span className={`chip text-[10px] ${p.active ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/15 text-amber-700"}`}>{p.active ? "shown" : "hidden"}</span>
            </summary>
            <div className="border-t border-border bg-muted/20 p-4"><PlanForm p={p} examOptions={examRows} /></div>
          </details>
        ))}
      </div>
    </div>
  );
}
