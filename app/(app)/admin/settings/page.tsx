import Link from "next/link";
import { requirePermission } from "@/lib/permissions";
import { asc, eq } from "drizzle-orm";
import { CalendarClock, CreditCard, ListOrdered, Save, ShieldCheck } from "lucide-react";
import { db } from "@/lib/db";
import { plans, settings } from "@/lib/db/schema";
import { updateAccessSettingsAction } from "../content-actions";
import { READINESS_CAT, TRIAL_DAYS, FREE_QUESTIONS_PER_DAY, READINESS_ORDER_MAX_STAGES, getReadinessOrder } from "@/lib/access";
import { DIFFICULTY_LEVELS } from "@/lib/adaptive";

export const metadata = { title: "Settings · Admin" };

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const sp = await searchParams;
  await requirePermission("settings", "view");
  const [rows, , payRows, , instructionRows] = await Promise.all([
    db.select().from(settings).where(eq(settings.key, "access")).limit(1),
    db.select().from(settings).where(eq(settings.key, "readiness")).limit(1),
    db.select().from(settings).where(eq(settings.key, "payments")).limit(1),
    db.select().from(plans).orderBy(asc(plans.displayOrder)),
    db.select().from(settings).where(eq(settings.key, "instructions")).limit(1),
  ]);
  const access = (rows[0]?.value ?? {}) as { trialDays?: number; freeQuestionsPerDay?: number };
  const paySetting = payRows[0];
  const paymentsEnabled = Boolean((paySetting?.value as { enabled?: boolean } | undefined)?.enabled);
  const trialDays = Number(access.trialDays) || TRIAL_DAYS;
  const freeQuestions = Number(access.freeQuestionsPerDay) || FREE_QUESTIONS_PER_DAY;
  // The CAT rules are fixed (85–150 items, five hours); stored values are no longer used.
  const catMin = READINESS_CAT.min;
  const catMax = READINESS_CAT.max;
  const catMinutes = READINESS_CAT.minutes;
  const instructionValue = (instructionRows[0]?.value ?? {}) as { readiness?: string; mock?: string };
  const order = await getReadinessOrder();
  const orderRows = Array.from({ length: READINESS_ORDER_MAX_STAGES }, (_, i) => order.stages[i] ?? { difficulty: "", count: 0 });
  const orderTotal = order.stages.reduce((a, x) => a + x.count, 0);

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
        <section id="access" className="scroll-mt-20 panel panel-pad space-y-4">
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

        <section id="payments" className="scroll-mt-20 panel panel-pad space-y-4">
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
            Razorpay keys, GST details and invoices are managed in <a href="/admin/finance?tab=settings" className="font-semibold text-accent hover:underline">Payments → Razorpay &amp; GST</a>.
          </div>
        </section>

        <section id="readiness" className="scroll-mt-20 panel panel-pad space-y-3 lg:col-span-2">
          <h2 className="h-section">Readiness CAT rules <span className="text-xs font-normal muted">(fixed)</span></h2>
          <div className="grid gap-3 text-xs sm:grid-cols-3">
            <div>
              <label className="label text-xs" htmlFor="readinessMin">Minimum items (85–150)</label>
              <input id="readinessMin" name="readinessMin" type="number" min={85} max={150} value={catMin} disabled readOnly className="field text-sm opacity-70" />
            </div>
            <div>
              <label className="label text-xs" htmlFor="readinessMax">Maximum items (85–150)</label>
              <input id="readinessMax" name="readinessMax" type="number" min={85} max={150} value={catMax} disabled readOnly className="field text-sm opacity-70" />
            </div>
            <div>
              <label className="label text-xs" htmlFor="readinessMinutes">Exam clock (minutes, 60–480)</label>
              <input id="readinessMinutes" name="readinessMinutes" type="number" min={60} max={480} value={catMinutes} disabled readOnly className="field text-sm opacity-70" />
            </div>
          </div>
          <p className="text-[11px] muted">The CAT engine still stops when the ability estimate is stable after the minimum, or at the maximum. Every CAT Readiness Exam is fixed at 85–150 items and a five-hour (300-minute) clock, like the real NCLEX-RN; these values cannot be changed.</p>
          <p className="text-[11px] muted">
            The CAT uses a Rasch ability estimate and a simulated passing standard. It is an educational simulation, not the official
            NCSBN scoring algorithm. Configure the question bank for the exam via{" "}
            <Link href="/admin/questions" className="font-semibold text-accent underline">Questions</Link>.
          </p>
        </section>

        <section id="readiness-order" className="scroll-mt-20 panel panel-pad space-y-4 lg:col-span-2">
          <h2 className="h-section flex items-center gap-2"><ListOrdered className="h-4 w-4 text-accent" /> Readiness exam question order</h2>
          <p className="text-xs muted">
            Choose how the readiness exam opens: for example 5 easy questions, then 5 moderate, then 5 difficult. Stages run top to
            bottom. When the last stage ends, the adaptive engine picks questions by the learner&apos;s ability as usual. The three
            opening case studies are not affected. If a level runs out of unused questions, the next best question is used.
          </p>
          <label className="flex items-start gap-3 rounded-xl border border-border p-3 text-sm">
            <input type="checkbox" name="orderEnabled" defaultChecked={order.enabled} className="mt-0.5 h-4 w-4" />
            <span>
              <span className="font-semibold">Use this question order</span>
              <span className="mt-0.5 block text-xs muted">Off = fully adaptive from the first standalone question.</span>
            </span>
          </label>
          <div className="space-y-2">
            {orderRows.map((st, i) => (
              <div key={i} className="grid grid-cols-[2.5rem_1fr_8rem] items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-accent-subtle text-sm font-bold text-accent">{i + 1}</span>
                <select name={`orderDifficulty${i}`} defaultValue={st.difficulty} className="field text-sm capitalize" aria-label={`Stage ${i + 1} difficulty`}>
                  <option value="">— not used —</option>
                  {DIFFICULTY_LEVELS.map((d) => (
                    <option key={d} value={d} className="capitalize">{d}</option>
                  ))}
                </select>
                <input name={`orderCount${i}`} type="number" min={0} max={50} defaultValue={st.count || ""} placeholder="Questions" className="field text-sm" aria-label={`Stage ${i + 1} question count`} />
              </div>
            ))}
          </div>
          <p className="text-[11px] muted">
            Current order: {order.enabled && order.stages.length ? order.stages.map((x) => `${x.count} ${x.difficulty}`).join(" → ") + ` (${orderTotal} questions), then adaptive` : "fully adaptive"}.
          </p>
        </section>

        <section id="instructions" className="scroll-mt-20 panel panel-pad space-y-3 lg:col-span-2">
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

      <section id="plans" className="scroll-mt-20 panel panel-pad text-sm">
        Plans, prices, validity and coupons now have their own pages: <a href="/admin/plans" className="font-semibold text-accent hover:underline">Plans</a> and{" "}
        <a href="/admin/coupons" className="font-semibold text-accent hover:underline">Coupons</a>.
      </section>
    </div>
  );
}
