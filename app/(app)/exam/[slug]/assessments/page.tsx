import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq, sql } from "drizzle-orm";
import { ArrowRight, BrainCircuit, CheckCircle2, Clock, Info, Layers3, Play, ShieldCheck, Target, Timer, TrendingDown, TrendingUp } from "lucide-react";
import { db } from "@/lib/db";
import { exams, questions } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import {
  READINESS_EXAMS,
  READINESS_CAT_EXAM,
  ASSESSMENTS,
  ASSESSMENT_DISCLAIMER,
  assessmentHistory,
  bucketPct,
  preparationLevel,
  type AssessmentRow,
} from "@/lib/assessments";
import { subjectLabel } from "@/lib/labels";
import { getExamInstructionConfig, getReadinessConfig } from "@/lib/access";
import { ExamInstructions } from "@/components/exam-instructions";
import { startCustomTestAction } from "../../../actions";
import { Bar, SectionHeading, accTone } from "../_ui";

const LEVEL_STYLE = {
  strong: "text-emerald-600 dark:text-emerald-400",
  moderate: "text-amber-600 dark:text-amber-400",
  weak: "text-rose-600 dark:text-rose-400",
} as const;

export default async function AssessmentsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const user = await requireUser();

  const [exam] = await db.select().from(exams).where(eq(exams.slug, slug)).limit(1);
  if (!exam) notFound();
  const readiness = await getReadinessConfig();
  const instructions = await getExamInstructionConfig();

  const [{ bankSize }] = await db
    .select({ bankSize: sql<number>`count(*)::int` })
    .from(questions)
    .where(and(eq(questions.examId, exam.id), eq(questions.status, "published")));
  const setCounts = await db.execute<{ tag: string; n: number }>(
    sql`SELECT t AS tag, count(*)::int AS n FROM questions, unnest(tags) t WHERE exam_id = ${exam.id} AND status = 'published' AND case_study_id IS NULL AND t LIKE 'readiness-exam-%' GROUP BY t`,
  );
  const setSize = new Map(setCounts.rows.map((r) => [r.tag, Number(r.n)]));
  const history = await assessmentHistory(user.id, exam.id);
  const latest = history.at(-1);
  const previous = history.at(-2);
  const level = latest ? preparationLevel(latest.percent) : null;
  const delta = latest && previous ? latest.percent - previous.percent : null;

  // Strongest / weakest areas from the latest assessment. Prefer subjects (Medical-Surgical, Pediatrics…) when present.
  const areaSource = latest && Object.keys(latest.subject).length >= 2 ? latest.subject : (latest?.category ?? {});
  const areas = Object.entries(areaSource)
    .filter(([, b]) => b.total >= 2)
    .map(([name, b]) => ({ name: subjectLabel(name), pct: bucketPct(b), total: b.total }))
    .sort((a, b) => a.pct - b.pct);
  const weakest = areas.slice(0, 3);
  const strongest = [...areas].reverse().slice(0, 3);

  const lastByKind = new Map<string, AssessmentRow>();
  for (const h of history) lastByKind.set(h.kind, h);

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Readiness assessments</h1>
        <p className="max-w-2xl text-sm muted">
          A realistic NCLEX-style examination that adapts to every answer, followed by a detailed score report, content-area
          breakdown and next-step plan.
        </p>
      </header>

      {/* The flagship CAT readiness examination (NCLEX-RN) */}
      {exam.slug === "nclex-rn" && (
      <section className="relative overflow-hidden rounded-3xl border border-[#1b5ea8]/30 bg-gradient-to-br from-[#0b2447] via-[#123a6b] to-[#1b5ea8] p-6 text-white shadow-[0_24px_60px_-30px_rgba(11,36,71,.75)] sm:p-8">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#7fb3ff]/15 blur-2xl" />
        <div className="relative grid gap-7 lg:grid-cols-[1.35fr_1fr] lg:items-center">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider">
              <BrainCircuit className="h-3.5 w-3.5" />
              Computerized adaptive test · CAT
            </span>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{READINESS_CAT_EXAM.title}</h2>
              <p className="max-w-xl text-sm leading-relaxed text-white/75">{READINESS_CAT_EXAM.description}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: Layers3, value: `${readiness.min}–${readiness.max}`, label: "adaptive items" },
                { icon: Timer, value: `${(readiness.minutes / 60).toFixed(readiness.minutes % 60 === 0 ? 0 : 1)} hours`, label: "exam clock" },
                { icon: Target, value: "8", label: "client-needs areas" },
                { icon: ShieldCheck, value: "3", label: "NGN case studies" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2.5">
                  <s.icon className="mb-1 h-4 w-4 text-[#9cc4ff]" />
                  <div className="text-lg font-bold leading-tight">{s.value}</div>
                  <div className="text-[10px] text-white/55">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <Link
                href={`/exam/${exam.slug}/assessments/cat`}
                aria-disabled={bankSize < readiness.min}
                className={`btn w-full bg-white font-bold text-[#0b2447] hover:bg-[#eaf2ff] sm:w-auto ${bankSize < readiness.min ? "pointer-events-none opacity-60" : ""}`}
              >
                <Play className="h-4 w-4 fill-current" />
                Review rules &amp; start the {readiness.minutes / 60}-hour exam
              </Link>
              <span className="inline-flex items-center gap-2 text-[11px] text-white/60">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                No feedback until the end · result report with rationales
              </span>
            </div>
            {bankSize < readiness.min && (
              <p className="text-[11px] text-amber-200">
                This bank has {bankSize} questions. At least {readiness.min} are needed to launch the CAT.
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-white/15 bg-[#071a33]/55 p-5 backdrop-blur">
            <div className="flex items-center justify-between text-xs font-semibold text-white/80">
              <span>How the adaptive engine works</span>
              <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] text-emerald-200">Live</span>
            </div>
            <ol className="mt-4 space-y-3 text-xs text-white/70">
              {[
                ["01", "Every item is chosen from your previous answer and targets your estimated ability."],
                ["02", `It never ends before ${readiness.min} items. After that it stops once you are 95% confident above or below the passing standard, at ${readiness.max} items, or when ${readiness.minutes / 60} hours are up.`],
                ["03", "Three NGN case studies open the exam, then items rotate across all eight client-needs categories, with 15 unscored pretest items hidden in the mix."],
                ["04", "At the end you get a pass-likelihood estimate, category scores and a 7-day study plan."],
              ].map(([n, text]) => (
                <li key={n} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-[10px] font-bold text-[#9cc4ff]">{n}</span>
                  <span className="leading-relaxed">{text}</span>
                </li>
              ))}
            </ol>
            <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 text-[10px] text-white/45">
              <Info className="h-3.5 w-3.5 shrink-0" />
              Educational CAT simulation, not the official NCSBN scoring algorithm.
            </div>
          </div>
        </div>
      </section>
      )}

      {exam.slug === "nclex-rn" && (
        <ExamInstructions
          title="Readiness examination instructions"
          items={`${readiness.min}–${readiness.max} adaptive items, including opening NGN case studies`}
          minutes={readiness.minutes}
          adaptive
          notes={instructions.readiness}
        />
      )}

      {exam.slug === "nclex-rn" && (
        <section className="grid gap-4 lg:grid-cols-5" aria-label="How the real NCLEX-RN works">
          <div className="panel panel-pad space-y-4 lg:col-span-3">
            <SectionHeading title="How an NCLEX-RN appointment works" caption="The simulation follows the same flow, minus the testing centre" />
            <ol className="relative space-y-4 border-l border-border pl-5">
              {[
                ["Tutorial and rules", "You read how the exam works, then start. Our rules page asks you to confirm before the clock begins."],
                ["Case studies", "Three unfolding NGN cases appear, six linked items each, with new chart tabs revealed as the patient changes."],
                ["Adaptive items", `Each answer selects the next item. After ${readiness.min} items the engine checks, after every answer, whether you are clearly above or below the standard.`],
                ["The decision", `The exam stops at 95% confidence, at ${readiness.max} items, or when ${readiness.minutes / 60} hours are up. Running to ${readiness.max} items just means your ability was close to the standard.`],
                ["Your report", "You get the outcome, why it stopped, an ability chart, category scores, rationales and a 7-day plan."],
              ].map(([t, d], i) => (
                <li key={t} className="relative">
                  <span className="absolute -left-[1.85rem] flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">{i + 1}</span>
                  <div className="text-sm font-bold">{t}</div>
                  <p className="text-xs leading-relaxed muted">{d}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="panel panel-pad space-y-3 lg:col-span-2">
            <SectionHeading title="Real exam vs. this simulation" />
            <div className="grid grid-cols-[6.5rem_1fr_1fr] gap-2 border-b border-border pb-2 text-[10px] font-bold uppercase tracking-wide faint">
              <span />
              <span>Real NCLEX-RN</span>
              <span>Simulation</span>
            </div>
            <dl className="divide-y divide-border text-xs">
              {[
                ["Length", `85–150 items`, `${readiness.min}–${readiness.max} items`],
                ["Unscored pretest", "15 items", "15 items"],
                ["Case studies", "3 unfolding cases", "3 unfolding cases"],
                ["Time limit", "5 hours", `${readiness.minutes / 60} hours`],
                ["Changing answers", "Not allowed", "Not allowed"],
                ["Stopping rules", "95% confidence, max length, time", "Same three rules"],
                ["Scoring engine", "NCSBN algorithm (private)", "Educational Rasch model"],
              ].map(([k, a, b]) => (
                <div key={k} className="grid grid-cols-[6.5rem_1fr_1fr] gap-2 py-2">
                  <dt className="font-semibold">{k}</dt>
                  <dd className="muted">{a}</dd>
                  <dd className="font-medium">{b}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* Where you stand */}
      {latest && level ? (
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="panel panel-pad space-y-3 lg:col-span-1">
            <SectionHeading title="Your preparation level" caption={`From your ${latest.name.toLowerCase()}`} />
            <div className={`text-3xl font-bold ${LEVEL_STYLE[level.tone]}`}>{level.label}</div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <span className="font-semibold tabular-nums">{Math.round(latest.percent)}% correct</span>
              {delta !== null && (
                <span className={`inline-flex items-center gap-1 text-xs font-semibold ${delta >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
                  {delta >= 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                  {delta >= 0 ? "+" : ""}
                  {delta.toFixed(0)} pts vs. previous
                </span>
              )}
            </div>
            <p className="text-sm muted">{level.advice}</p>
            <Link href={`/test/${latest.testId}/results`} className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline">
              Open full report <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="panel panel-pad space-y-3 lg:col-span-1">
            <SectionHeading title="Needs the most work" caption="Lowest scores in your latest assessment" />
            {weakest.length === 0 ? (
              <p className="text-xs muted">Answer a few more questions to see a breakdown.</p>
            ) : (
              <ul className="space-y-2.5">
                {weakest.map((a) => {
                  const tone = accTone(a.pct / 100);
                  return (
                    <li key={a.name} className="space-y-1 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium">{a.name}</span>
                        <span className={`font-bold tabular-nums ${tone.text}`}>{Math.round(a.pct)}%</span>
                      </div>
                      <Bar value={a.pct} className={tone.bar} />
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="panel panel-pad space-y-3 lg:col-span-1">
            <SectionHeading title="Strongest areas" caption="Keep these fresh with occasional review" />
            {strongest.length === 0 ? (
              <p className="text-xs muted">Answer a few more questions to see a breakdown.</p>
            ) : (
              <ul className="space-y-2.5">
                {strongest.map((a) => {
                  const tone = accTone(a.pct / 100);
                  return (
                    <li key={a.name} className="space-y-1 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium">{a.name}</span>
                        <span className={`font-bold tabular-nums ${tone.text}`}>{Math.round(a.pct)}%</span>
                      </div>
                      <Bar value={a.pct} className={tone.bar} />
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>
      ) : (
        <section className="panel panel-pad flex flex-col gap-3 border-accent/40 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-accent">Start here</div>
            <h2 className="text-lg font-bold">Find out where you stand</h2>
            <p className="max-w-2xl text-sm muted">
              Take the diagnostic check first. It is short, and it tells you which subjects to study first.
            </p>
          </div>
        </section>
      )}

      {/* The three assessments */}
      <section className="space-y-3">
        <SectionHeading title="Choose an assessment" caption="Timed like the real thing, with answers and reasoning after you submit" />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {ASSESSMENTS.map((a) => {
            const count = Math.min(a.questions, bankSize);
            const short = bankSize < a.questions;
            const last = lastByKind.get(a.kind);
            const disabled = bankSize < 10;
            return (
              <div key={a.kind} className="panel panel-pad flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <span className="chip font-semibold">
                    <Target className="h-3.5 w-3.5 text-accent" />
                    {a.tagline}
                  </span>
                  <h2 className="text-lg font-bold">{a.title}</h2>
                  <p className="text-sm muted">{a.description}</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs muted">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {count} questions{a.minutes ? ` · ${a.minutes} min` : ""}
                    </span>
                    {last && (
                      <span>
                        Last: <strong className="text-foreground">{Math.round(last.percent)}%</strong>
                      </span>
                    )}
                  </div>
                  {short && (
                    <p className="flex gap-1.5 text-[11px] text-amber-700 dark:text-amber-300">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      This course has {bankSize} questions so far, so the assessment is shorter than the {a.questions} planned.
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <form action={startCustomTestAction}>
                    <input type="hidden" name="examSlug" value={exam.slug} />
                    <input type="hidden" name="kind" value={a.kind} />
                    <input type="hidden" name="mode" value={a.mode} />
                    <input type="hidden" name="count" value={String(count)} />
                    {a.minutes && <input type="hidden" name="timeLimitMin" value={String(a.minutes)} />}
                    <button type="submit" disabled={disabled} className="btn btn-primary">
                      <Play className="h-4 w-4 fill-current" />
                      Start timed
                    </button>
                  </form>
                  <form action={startCustomTestAction}>
                    <input type="hidden" name="examSlug" value={exam.slug} />
                    <input type="hidden" name="kind" value={a.kind} />
                    <input type="hidden" name="mode" value="tutor" />
                    <input type="hidden" name="count" value={String(count)} />
                    <button type="submit" disabled={disabled} className="btn btn-secondary">
                      Untimed practice
                    </button>
                  </form>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* The six readiness exams */}
      <section className="space-y-3">
        <SectionHeading
          title="Focused readiness checkpoints"
          caption="Six fixed 50-item checkpoints for shorter practice sessions. Use the 85–150 item CAT above for the full five-hour simulation."
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {READINESS_EXAMS.map((r) => {
            const size = setSize.get(`readiness-exam-${r.n}`) ?? 0;
            const attempts = history.filter((h) => h.name === r.title);
            const best = attempts.length ? Math.max(...attempts.map((h) => h.percent)) : null;
            const last = attempts.at(-1);
            const ready = size >= 10;
            return (
              <div key={r.n} className="panel panel-pad flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="chip font-semibold">
                      <Target className="h-3.5 w-3.5 text-accent" />
                      {r.level}
                    </span>
                    {best !== null && (
                      <span className="text-[11px] muted">
                        Best <strong className="text-foreground">{Math.round(best)}%</strong>
                        {attempts.length > 1 ? ` · ${attempts.length} attempts` : ""}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold">
                    {r.title}
                    <span className="block text-xs font-semibold text-accent">{r.theme}</span>
                  </h3>
                  <p className="text-sm muted">{r.description}</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs muted">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {size || r.questions} questions · {r.minutes} min
                    </span>
                    {last && (
                      <span>
                        Last: <strong className="text-foreground">{Math.round(last.percent)}%</strong>
                      </span>
                    )}
                  </div>
                  {!ready && (
                    <p className="flex gap-1.5 text-[11px] text-amber-700 dark:text-amber-300">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      This exam&apos;s questions have not been loaded into the bank yet.
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <form action={startCustomTestAction}>
                    <input type="hidden" name="examSlug" value={exam.slug} />
                    <input type="hidden" name="kind" value="readiness" />
                    <input type="hidden" name="readinessSet" value={String(r.n)} />
                    <input type="hidden" name="mode" value="exam" />
                    <input type="hidden" name="count" value={String(size || r.questions)} />
                    <input type="hidden" name="timeLimitMin" value={String(r.minutes)} />
                    <button type="submit" disabled={!ready} className="btn btn-primary">
                      <Play className="h-4 w-4 fill-current" />
                      Start timed
                    </button>
                  </form>
                  <form action={startCustomTestAction}>
                    <input type="hidden" name="examSlug" value={exam.slug} />
                    <input type="hidden" name="kind" value="readiness" />
                    <input type="hidden" name="readinessSet" value={String(r.n)} />
                    <input type="hidden" name="mode" value="tutor" />
                    <input type="hidden" name="count" value={String(size || r.questions)} />
                    <button type="submit" disabled={!ready} className="btn btn-secondary">
                      Tutor mode
                    </button>
                  </form>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* History */}
      <section className="space-y-3">
        <SectionHeading title="Your assessment history" caption={history.length ? `${history.length} completed` : undefined} />
        {history.length === 0 ? (
          <div className="panel panel-pad text-sm muted">Nothing here yet. Your finished assessments and their scores will show up in this list.</div>
        ) : (
          <>
            {history.length >= 2 && <ScoreTrend rows={history.slice(-8)} />}
            <div className="panel overflow-hidden">
              <div className="table-wrapper" tabIndex={0} role="region" aria-label="Assessment history">
                <table className="table text-xs">
                  <thead>
                    <tr>
                      <th>Assessment</th>
                      <th>Date</th>
                      <th className="text-right">Score</th>
                      <th>Level</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {[...history].reverse().slice(0, 10).map((h) => {
                      const lv = preparationLevel(h.percent);
                      return (
                        <tr key={h.testId}>
                          <th className="text-left font-semibold">{h.name}</th>
                          <td className="muted whitespace-nowrap">{h.completedAt.toLocaleDateString()}</td>
                          <td className="whitespace-nowrap text-right tabular-nums">
                            <span className="font-bold">{Math.round(h.percent)}%</span>{" "}
                            <span className="muted">
                              ({h.correct}/{h.total})
                            </span>
                          </td>
                          <td className={`font-semibold ${LEVEL_STYLE[lv.tone]}`}>{lv.label}</td>
                          <td className="text-right">
                            <Link href={`/test/${h.testId}/results`} className="btn btn-secondary btn-sm whitespace-nowrap">
                              Report <ArrowRight className="h-3 w-3" />
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </section>

      <p className="flex gap-2 text-[11px] leading-snug faint">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        {ASSESSMENT_DISCLAIMER}
      </p>
    </div>
  );
}

/** Small score-over-time chart (pure SVG). The history table below carries the same data for screen readers. */
function ScoreTrend({ rows }: { rows: AssessmentRow[] }) {
  const W = 300;
  const H = 90;
  const px = (i: number) => 24 + (i / Math.max(1, rows.length - 1)) * (W - 36);
  const py = (v: number) => H - 14 - (Math.min(100, Math.max(0, v)) / 100) * (H - 26);
  const line = rows.map((r, i) => `${i ? "L" : "M"}${px(i).toFixed(1)} ${py(r.percent).toFixed(1)}`).join("");
  return (
    <div className="panel panel-pad">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Assessment scores over time: ${rows.map((r) => `${Math.round(r.percent)}%`).join(", ")}`} className="h-auto w-full">
        {[50, 65, 75].map((v) => (
          <g key={v}>
            <line x1="24" x2={W - 8} y1={py(v)} y2={py(v)} stroke="currentColor" strokeOpacity=".15" strokeDasharray="3 3" />
            <text x="20" y={py(v) + 2.5} textAnchor="end" fontSize="7" fill="currentColor" opacity=".6">{v}%</text>
          </g>
        ))}
        <path d={line} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" />
        {rows.map((r, i) => (
          <g key={r.testId}>
            <circle cx={px(i)} cy={py(r.percent)} r="3.5" fill="var(--accent)" />
            <text x={px(i)} y={py(r.percent) - 7} textAnchor="middle" fontSize="7.5" fontWeight="700" fill="currentColor">{Math.round(r.percent)}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}
