import Link from "next/link";
import { notFound } from "next/navigation";
import { and, desc, eq, sql } from "drizzle-orm";
import { ChevronRight, Clock, Info, Layers3, Lock, Play, Plus, RotateCcw } from "lucide-react";
import { db } from "@/lib/db";
import { exams, questions, results, tests } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { ASSESSMENT_DISCLAIMER } from "@/lib/assessments";
import { getAccess, READINESS_CAT } from "@/lib/access";
import { CAT_EXAM_COUNT, CAT_EXAM_NUMBERS, catExamTitle, FREE_CAT_EXAMS, isFreeCatExam } from "@/lib/cat-exams";

const HOURS = READINESS_CAT.minutes / 60;

const FAQS: { q: string; a: string }[] = [
  {
    q: "What are the CAT Readiness Exams?",
    a: `${CAT_EXAM_COUNT} full-length practice exams built to feel like the Next Gen NCLEX-RN. Each one is a computerized adaptive test with ${READINESS_CAT.min}–${READINESS_CAT.max} questions and a ${HOURS}-hour clock, and each draws from its own set of questions, so no two exams repeat items.`,
  },
  {
    q: "How does computerized adaptive testing work?",
    a: "Every question is chosen from your previous answers. Answer correctly and the next item is usually harder; answer incorrectly and it is usually easier. Three NGN unfolding case studies open the exam, then items rotate across all eight client-needs categories, with 15 unscored pretest items mixed in.",
  },
  {
    q: `Why did my exam shut off at ${READINESS_CAT.min} questions?`,
    a: `The exam never ends before ${READINESS_CAT.min} questions. After that it stops as soon as it is 95% confident you are clearly above or below the passing standard. It also stops at ${READINESS_CAT.max} questions or when the ${HOURS}-hour clock runs out. Stopping early is not a bad sign on its own; read the result.`,
  },
  {
    q: "What does my Chance of Passing result mean?",
    a: "It is the probability, from your final ability estimate, that your ability sits above the passing standard. It is a practice estimate from an educational Rasch model, not the official NCSBN algorithm and not a guarantee.",
  },
  {
    q: "Can I go back or change an answer?",
    a: "No. As on the real exam, once you submit an answer it is final. No right or wrong feedback is shown until the exam ends; then you get a full report with rationales and a 7-day study plan.",
  },
  {
    q: "Can I pause or resume an exam?",
    a: `You can leave and come back with Resume, but the ${HOURS}-hour clock keeps running and the exam submits itself at zero. Restart abandons the unfinished attempt and begins a new one.`,
  },
];

type Attempt = { id: number; status: string; percent: number | null; headline: string | null };

export default async function CatReadinessExamsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [user, [exam]] = await Promise.all([requireUser(), db.select().from(exams).where(eq(exams.slug, slug)).limit(1)]);
  if (!exam) notFound();
  const access = await getAccess(user);

  // Standalone questions available to each exam (each exam owns question ids with id % 6 = n - 1).
  const sizes = await db.execute<{ slot: number; n: number }>(
    sql`SELECT (id % ${CAT_EXAM_COUNT})::int AS slot, count(*)::int AS n FROM ${questions} WHERE exam_id = ${exam.id} AND status = 'published' AND case_study_id IS NULL GROUP BY 1`,
  );
  const poolBySlot = new Map(sizes.rows.map((r) => [Number(r.slot), Number(r.n)]));

  // Latest attempt per exam number (in progress or completed).
  const rows = await db
    .select({ id: tests.id, status: tests.status, config: tests.config, percent: results.percent, estimate: results.estimate })
    .from(tests)
    .leftJoin(results, eq(results.testId, tests.id))
    .where(and(eq(tests.userId, user.id), eq(tests.examId, exam.id), eq(tests.kind, "readiness"), sql`${tests.config}->>'catExam' IS NOT NULL`, sql`${tests.status} <> 'abandoned'`))
    .orderBy(desc(tests.startedAt));
  const latest = new Map<number, Attempt>();
  for (const r of rows) {
    const n = Number((r.config as { catExam?: number }).catExam);
    if (!latest.has(n)) {
      latest.set(n, { id: r.id, status: r.status, percent: r.percent, headline: ((r.estimate ?? {}) as { headline?: string }).headline ?? null });
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">CAT Readiness Exams</h1>
        <p className="max-w-2xl text-sm muted">
          These readiness exams simulate the look, feel and content of the real Next Gen NCLEX-RN. Use them to gauge your readiness to pass.
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-1 pt-1 text-xs muted">
          <span className="inline-flex items-center gap-1.5"><Layers3 className="h-3.5 w-3.5" /> {READINESS_CAT.min}–{READINESS_CAT.max} adaptive questions</span>
          <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {HOURS} hours per exam</span>
          {!access.hasFullAccess ? <span className="font-semibold text-emerald-700 dark:text-emerald-300">Exams 1–{FREE_CAT_EXAMS} are free</span> : null}
        </div>
      </header>

      <ol className="space-y-3" aria-label="CAT Readiness Exams">
        {CAT_EXAM_NUMBERS.map((n) => {
          const attempt = latest.get(n);
          const pool = poolBySlot.get(n - 1) ?? 0;
          const notReady = pool < READINESS_CAT.min;
          const startHref = `/exam/${exam.slug}/assessments/cat?n=${n}`;
          const free = isFreeCatExam(n);
          const locked = !access.hasFullAccess && !free;
          return (
            <li key={n} className="panel flex flex-wrap items-center gap-x-4 gap-y-3 px-5 py-4">
              <span className="w-5 text-sm font-semibold tabular-nums faint">{n}</span>
              <div className="min-w-0 flex-1">
                <h2 className="flex flex-wrap items-center gap-2 text-base font-bold">
                  {catExamTitle(n)}
                  {free && !access.hasFullAccess ? <span className="chip bg-emerald-500/15 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">Free</span> : null}
                </h2>
                {attempt?.status === "completed" && attempt.percent !== null ? (
                  <p className="text-xs muted">
                    Last result: <strong className="text-foreground">{attempt.headline ?? `${Math.round(attempt.percent)}%`}</strong>
                  </p>
                ) : attempt?.status === "in_progress" ? (
                  <p className="text-xs muted">In progress · the clock keeps running</p>
                ) : notReady ? (
                  <p className="text-xs text-amber-700 dark:text-amber-300">Not enough questions loaded yet ({pool} of {READINESS_CAT.min}).</p>
                ) : null}
              </div>

              <div className="flex items-center gap-2">
                {locked ? (
                  <Link href="/plans?locked=readiness" className="btn btn-secondary">
                    <Lock className="h-4 w-4" />
                    Upgrade
                  </Link>
                ) : attempt?.status === "in_progress" ? (
                  <>
                    <Link href={startHref} className="btn btn-ghost px-2.5" aria-label={`Restart ${catExamTitle(n)}`} title="Restart">
                      <RotateCcw className="h-4 w-4" />
                    </Link>
                    <Link href={`/test/${attempt.id}`} className="btn btn-primary">
                      <Play className="h-4 w-4 fill-current" />
                      Resume
                    </Link>
                  </>
                ) : attempt?.status === "completed" ? (
                  <>
                    <Link href={`/test/${attempt.id}/results`} className="btn btn-secondary">
                      Report <ChevronRight className="h-4 w-4" />
                    </Link>
                    <Link href={startHref} className={`btn btn-primary ${notReady ? "pointer-events-none opacity-50" : ""}`} aria-disabled={notReady}>
                      <RotateCcw className="h-4 w-4" />
                      Retake
                    </Link>
                  </>
                ) : (
                  <Link href={startHref} className={`btn btn-primary ${notReady ? "pointer-events-none opacity-50" : ""}`} aria-disabled={notReady}>
                    <Play className="h-4 w-4 fill-current" />
                    Start
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      <section className="space-y-3">
        <h2 className="text-xl font-bold tracking-tight">FAQs</h2>
        <div className="space-y-2">
          {FAQS.map((f) => (
            <details key={f.q} className="panel group px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold">
                {f.q}
                <Plus className="h-4 w-4 shrink-0 transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <p className="flex gap-2 text-[11px] leading-snug faint">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        {ASSESSMENT_DISCLAIMER} Educational CAT simulation, not the official NCSBN scoring algorithm.
      </p>
    </div>
  );
}
