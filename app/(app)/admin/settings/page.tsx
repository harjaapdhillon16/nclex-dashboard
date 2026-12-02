import Link from "next/link";
import { asc, eq } from "drizzle-orm";
import { CalendarClock, CreditCard, Save, ShieldCheck } from "lucide-react";
import { db } from "@/lib/db";
import { plans, settings } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { savePlanAction, updateAccessSettingsAction } from "../content-actions";
import { READINESS_CAT, TRIAL_DAYS, FREE_QUESTIONS_PER_DAY } from "@/lib/access";

export const metadata = { title: "Settings · Admin" };

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const sp = await searchParams;
  await requireUser(["admin"]);
  const [rows, readinessRows, payRows, planRows, instructionRows] = await Promise.all([
    db.select().from(settings).where(eq(settings.key, "access")).limit(1),
    db.select().from(settings).where(eq(settings.key, "readiness")).limit(1),
    db.select().from(settings).where(eq(settings.key, "payments")).limit(1),
    db.select().from(plans).orderBy(asc(plans.displayOrder)),
    db.select().from(settings).where(eq(settings.key, "instructions")).limit(1),
  ]);
  const access = (rows[0]?.value ?? {}) as { trialDays?: number; freeQuestionsPerDay?: number };
  const cat = (readinessRows[0]?.value ?? {}) as { min?: number; max?: number; minutes?: number };
  const paySetting = payRows[0];
  const paymentsEnabled = Boolean((paySetting?.value as { enabled?: boolean } | undefined)?.enabled);
  const trialDays = Number(access.trialDays) || TRIAL_DAYS;
  const freeQuestions = Number(access.freeQuestionsPerDay) || FREE_QUESTIONS_PER_DAY;
  const catMin = Number(cat.min) || READINESS_CAT.min;
  const catMax = Number(cat.max) || READINESS_CAT.max;
  const catMinutes = Number(cat.minutes) || READINESS_CAT.minutes;
  const instructionValue = (instructionRows[0]?.value ?? {}) as { readiness?: string; mock?: string };

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Settings</h1>
        <p className="max-w-2xl text-sm muted">
          Configure the free study pass, the free-plan question allowance and the payment gateway. Exam lengths are fixed in
          code and shown below for reference.
        </p>
      </header>

      {sp.saved && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">Settings saved. New trials and free-plan limits use these values immediately.</div>}
      {sp.error && <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-800 dark:text-rose-200">Check the plan name and fields.</div>}

      <form action={updateAccessSettingsAction} className="grid gap-5 lg:grid-cols-2">
        <section className="panel panel-pad space-y-4">
          <h2 className="h-section flex items-center gap-2"><CalendarClock className="h-4 w-4 text-accent" /> Free study pass</h2>
          <div>
            <label className="label text-sm" htmlFor="trialDays">Trial length (days)</label>
            <input id="trialDays" name="trialDays" type="number" min={1} max={60} defaultValue={trialDays} className="field" />
            <p className="mt-1 text-[11px] muted">Every guest and newly registered account receives full access for this many days. Existing passes can be extended from People &amp; access.</p>
          </div>
          <div>
            <label className="label text-sm" htmlFor="freeQuestionsPerDay">Free-plan questions per day</label>
            <input id="freeQuestionsPerDay" name="freeQuestionsPerDay" type="number" min={5} max={500} defaultValue={freeQuestions} className="field" />
            <p className="mt-1 text-[11px] muted">After the pass ends, the free plan can still answer this many new questions each day. Lessons, cheat sheets and flashcards stay free.</p>
          </div>
        </section>

        <section className="panel panel-pad space-y-4">
          <h2 className="h-section flex items-center gap-2"><CreditCard className="h-4 w-4 text-accent" /> Payments</h2>
          <label className="flex items-start gap-3 rounded-xl border border-border p-3 text-sm">
            <input type="checkbox" name="paymentsEnabled" defaultChecked={paymentsEnabled} className="mt-0.5 h-4 w-4" />
            <span>
              <span className="font-semibold">Enable live checkout</span>
              <span className="mt-0.5 block text-xs muted">Leave off for evaluation. Plans remain visible and admins can assign access manually.</span>
            </span>
          </label>
          <div className="rounded-xl bg-muted/40 p-3 text-[11px] leading-relaxed muted">
            <ShieldCheck className="mb-1 h-3.5 w-3.5 text-emerald-600" />
            The payment provider is not configured in this environment. Enabling checkout without provider keys will show the
            plans but will not charge anyone.
          </div>
        </section>

        <section className="panel panel-pad space-y-3 lg:col-span-2">
          <h2 className="h-section">Readiness CAT rules</h2>
          <div className="grid gap-3 text-xs sm:grid-cols-3">
            <div>
              <label className="label text-xs" htmlFor="readinessMin">Minimum items (85–150)</label>
              <input id="readinessMin" name="readinessMin" type="number" min={85} max={150} defaultValue={catMin} className="field text-sm" />
            </div>
            <div>
              <label className="label text-xs" htmlFor="readinessMax">Maximum items (85–150)</label>
              <input id="readinessMax" name="readinessMax" type="number" min={85} max={150} defaultValue={catMax} className="field text-sm" />
            </div>
            <div>
              <label className="label text-xs" htmlFor="readinessMinutes">Exam clock (minutes, 60–480)</label>
              <input id="readinessMinutes" name="readinessMinutes" type="number" min={60} max={480} defaultValue={catMinutes} className="field text-sm" />
            </div>
          </div>
          <p className="text-[11px] muted">The CAT engine still stops when the ability estimate is stable after the minimum, or at the maximum. Defaults are 85–150 items and 300 minutes.</p>
          <p className="text-[11px] muted">
            The CAT uses a Rasch ability estimate and a simulated passing standard. It is an educational simulation, not the official
            NCSBN scoring algorithm. Configure the question bank for the exam via{" "}
            <Link href="/admin/questions" className="font-semibold text-accent underline">Questions</Link>.
          </p>
        </section>

        <section className="panel panel-pad space-y-3 lg:col-span-2">
          <h2 className="h-section">Examination instructions</h2>
          <p className="text-xs muted">Shown in the expandable instructions on the assessments and mock-exam pages. Leave blank to use the built-in wording.</p>
          <div>
            <label className="label text-xs" htmlFor="readinessInstructions">Readiness CAT instructions</label>
            <textarea id="readinessInstructions" name="readinessInstructions" rows={4} defaultValue={instructionValue.readiness ?? ""} className="field text-sm" />
          </div>
          <div>
            <label className="label text-xs" htmlFor="mockInstructions">Mock exam instructions</label>
            <textarea id="mockInstructions" name="mockInstructions" rows={4} defaultValue={instructionValue.mock ?? ""} className="field text-sm" />
          </div>
        </section>

        <div className="lg:col-span-2">
          <button type="submit" className="btn btn-primary"><Save className="h-4 w-4" /> Save settings</button>
        </div>
      </form>

      <section className="space-y-3">
        <div>
          <h2 className="h-section">Subscription plans</h2>
          <p className="text-xs muted">Edit plan names, prices, billing interval and visibility. Changes appear on the learner plans page immediately.</p>
        </div>
        <div className="space-y-2">
          {planRows.map((p) => (
            <details key={p.id} className="panel overflow-hidden">
              <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2 p-3.5 text-sm hover:bg-muted/40">
                <span className="font-semibold">{p.name}</span>
                <span className="chip text-[10px]">{p.kind}</span>
                <span className="ml-auto text-xs font-bold tabular-nums">${(p.priceCents / 100).toFixed(0)} / {p.interval}</span>
                <span className={`chip text-[10px] ${p.active ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/15 text-amber-700"}`}>{p.active ? "active" : "hidden"}</span>
              </summary>
              <form action={savePlanAction} className="grid gap-3 border-t border-border bg-muted/20 p-4 text-xs sm:grid-cols-2 lg:grid-cols-5">
                <input type="hidden" name="id" value={p.id} />
                <div><label className="label text-xs">Name</label><input name="name" defaultValue={p.name} required className="field text-sm" /></div>
                <div><label className="label text-xs">Price (USD)</label><input name="priceDollars" type="number" step="1" min={0} defaultValue={(p.priceCents / 100).toFixed(0)} className="field text-sm" /></div>
                <div><label className="label text-xs">Interval</label><select name="interval" defaultValue={p.interval} className="field text-sm"><option value="month">month</option><option value="year">year</option><option value="one-time">one-time</option></select></div>
                <div className="sm:col-span-2"><label className="label text-xs">Description</label><input name="description" defaultValue={p.description ?? ""} className="field text-sm" /></div>
                <label className="flex items-center gap-2 text-xs sm:col-span-1"><input type="checkbox" name="active" defaultChecked={p.active} className="h-4 w-4" /> Active</label>
                <div className="flex items-end sm:col-span-4"><button type="submit" className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" /> Save plan</button></div>
              </form>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
