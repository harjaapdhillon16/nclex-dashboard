import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { ArrowRight, BookOpen, CheckCircle2, Info, Layers, PenLine, Trophy } from "lucide-react";
import { solidFor } from "@/lib/pastel";
import { db } from "@/lib/db";
import { exams } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { STAGE_LABEL, STAGE_RULES, STAGE_STYLE, getLearningPath, pct, type UnitStage } from "@/lib/learning-path";

export default async function LearnPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [user, [exam]] = await Promise.all([requireUser(), db.select().from(exams).where(eq(exams.slug, slug)).limit(1)]);
  if (!exam) notFound();

  const path = await getLearningPath(user.id, exam);
  const { units, totals, nextStep } = path;

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Learn {exam.name}</h1>
        <p className="text-sm muted max-w-3xl">
          {exam.shortName} is split into <strong>{units.length} units</strong>. Work through them in order, or jump to any one.
          Each unit has the same three steps:
        </p>
      </header>

      {/* The 3-step method, stated once, plainly */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { n: 1, icon: BookOpen, title: "Read", text: "Short lessons that explain the topic and the traps the exam sets." },
          { n: 2, icon: Layers, title: "Memorise", text: "Flashcards for the facts you have to recall instantly (labs, drugs, doses)." },
          { n: 3, icon: PenLine, title: "Practice", text: "Exam-style questions with the answer and reasoning after each one. This is what tracks your progress." },
        ].map((s) => (
          <div key={s.n} className="panel p-4 flex gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-white text-sm font-bold">
              {s.n}
            </span>
            <div>
              <div className="flex items-center gap-1.5 font-semibold text-sm">
                <s.icon className="h-4 w-4 text-accent" />
                {s.title}
              </div>
              <p className="mt-0.5 text-xs muted">{s.text}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Recommended next step */}
      <section className="panel panel-pad flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-accent/40">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-accent">Recommended next</div>
          <h2 className="text-lg font-bold">{nextStep.title}</h2>
          <p className="text-sm muted">{nextStep.detail}</p>
        </div>
        <Link href={nextStep.href} className="btn btn-primary shrink-0">
          {nextStep.cta}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {path.isEarlyAccess && (
        <div className="flex gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs">
          <Info className="h-4 w-4 shrink-0 text-amber-600" />
          <p>
            <strong>{exam.shortName} is an early-access course.</strong> It currently has {totals.lessons} lesson
            {totals.lessons === 1 ? "" : "s"} and {totals.questions} practice question{totals.questions === 1 ? "" : "s"}. More are
            being added. NCLEX-RN is the most complete course today.
          </p>
        </div>
      )}

      {/* Units */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 rounded-2xl bg-[#1f1d2e] p-5 text-white sm:flex-row sm:items-center sm:justify-between dark:ring-1 dark:ring-white/10">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10">
              <Trophy className="h-5 w-5 text-amber-300" />
            </span>
            <div>
              <h2 className="text-lg font-bold">Units</h2>
              <p className="text-sm text-white/70">
                <span className="font-bold text-white">{totals.unitsStrong}</span> of {units.length} strong · reach 75% correct to master a unit
              </p>
            </div>
          </div>
          <div className="w-full sm:w-64">
            <div className="flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full bg-white/10">
              {(Object.keys(STAGE_LABEL) as UnitStage[]).map((st) => {
                const n = units.filter((u) => u.stage === st).length;
                const colour = ({ strong: "#10b981", in_progress: "#f59e0b", needs_work: "#f43f5e", not_started: "transparent" } as const)[st];
                return n ? <div key={st} style={{ width: `${(n / Math.max(1, units.length)) * 100}%`, background: colour }} title={`${STAGE_LABEL[st]}: ${n}`} /> : null;
              })}
            </div>
            <div className="mt-1.5 flex justify-between text-[11px] text-white/60">
              {(Object.keys(STAGE_LABEL) as UnitStage[]).map((st) => (
                <span key={st}>
                  {STAGE_LABEL[st]} {units.filter((u) => u.stage === st).length}
                </span>
              ))}
            </div>
          </div>
        </div>

        <ol className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {units.map((u, i) => {
            const covered = u.questionTotal ? Math.min(100, Math.round((u.answered / u.questionTotal) * 100)) : 0;
            const colour = solidFor(i);
            const acc = u.accuracy == null ? null : pct(u.accuracy);
            const r = 22;
            const c = 2 * Math.PI * r;
            return (
              <li key={u.id}>
                <Link
                  href={`/exam/${exam.slug}/learn/${u.id}`}
                  className="panel group relative flex h-full flex-col gap-3 overflow-hidden p-4 pl-5 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span className="absolute inset-y-0 left-0 w-1.5" style={{ background: colour }} />
                  <div className="flex items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-base font-bold text-white shadow-sm" style={{ background: colour }}>
                      {u.stage === "strong" ? <CheckCircle2 className="h-5 w-5" /> : i + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[15px] font-bold leading-snug">{u.name}</h3>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <span title={STAGE_RULES[u.stage]} className={`chip border text-[11px] font-semibold ${STAGE_STYLE[u.stage]}`}>
                          {STAGE_LABEL[u.stage]}
                        </span>
                        {u.weight != null && <span className="text-[11px] muted">{u.weight}% of the real exam</span>}
                      </div>
                    </div>
                    {/* Accuracy ring */}
                    <div className="relative h-14 w-14 shrink-0" title="Correct answers in this unit">
                      <svg viewBox="0 0 56 56" className="h-full w-full -rotate-90">
                        <circle cx="28" cy="28" r={r} fill="none" strokeWidth="6" className="stroke-muted" />
                        {acc != null && <circle cx="28" cy="28" r={r} fill="none" strokeWidth="6" strokeLinecap="round" stroke={acc >= 75 ? "#10b981" : acc >= 60 ? "#f59e0b" : "#f43f5e"} strokeDasharray={`${(acc / 100) * c} ${c}`} />}
                      </svg>
                      <span className="absolute inset-0 grid place-items-center text-[11px] font-bold tabular-nums">{acc == null ? "–" : `${acc}%`}</span>
                    </div>
                  </div>

                  <div>
                    <div className="mb-1 flex justify-between text-xs muted">
                      <span>
                        {u.answered} of {u.questionTotal} questions answered
                      </span>
                      <span className="font-semibold tabular-nums">{covered}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full" style={{ width: `${Math.max(covered, u.answered > 0 ? 3 : 0)}%`, background: colour }} />
                    </div>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1">
                      <BookOpen className="h-3.5 w-3.5" /> {u.lessons.length} lesson{u.lessons.length === 1 ? "" : "s"}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1">
                      <Layers className="h-3.5 w-3.5" /> {u.cardTotal} card{u.cardTotal === 1 ? "" : "s"}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1">
                      <PenLine className="h-3.5 w-3.5" /> {u.questionTotal} questions
                    </span>
                    <ArrowRight className="ml-auto h-4 w-4 muted transition group-hover:translate-x-0.5 group-hover:text-accent" />
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>

        {units.length === 0 && (
          <div className="panel panel-pad text-sm muted">
            No units have been published for {exam.shortName} yet. You can still{" "}
            <Link className="text-accent underline" href={`/exam/${exam.slug}/create`}>
              practice with questions
            </Link>
            .
          </div>
        )}
      </section>

      {path.looseLessons.length > 0 && (
        <section className="panel panel-pad space-y-2">
          <h2 className="text-sm font-bold">More reading, not tied to one unit</h2>
          <ul className="space-y-1 text-sm">
            {path.looseLessons.map((l) => (
              <li key={l.id}>
                <Link href={`/exam/${exam.slug}/study`} className="text-accent hover:underline">
                  {l.title}
                </Link>
                <span className="muted"> · {l.kind}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Legend: what the labels mean */}
      <section className="panel panel-pad space-y-2">
        <h2 className="text-sm font-bold">What the labels mean</h2>
        <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2 text-xs">
          {(Object.keys(STAGE_LABEL) as UnitStage[]).map((s) => (
            <div key={s} className="flex gap-2">
              <dt className={`chip border text-[11px] font-semibold h-fit shrink-0 ${STAGE_STYLE[s]}`}>{STAGE_LABEL[s]}</dt>
              <dd className="muted">{STAGE_RULES[s]}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
