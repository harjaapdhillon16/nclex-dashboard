import Link from "next/link";
import { notFound } from "next/navigation";
import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import { ArrowLeft, CheckCircle2, FlaskConical, Play, RotateCcw, Sparkles } from "lucide-react";
import { Bar } from "../_ui";
import { db } from "@/lib/db";
import { caseStudies, exams, results, taxonomy, testAnswers, tests } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { NCJMM_LABELS, NCJMM_STEPS, type PatientInfo } from "@/lib/questions/types";
import { startCustomTestAction } from "../../../actions";

export default async function ExamCaseStudiesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [user, [exam]] = await Promise.all([requireUser(), db.select().from(exams).where(eq(exams.slug, slug)).limit(1)]);
  if (!exam) notFound();

  const cases = await db
    .select()
    .from(caseStudies)
    .where(and(eq(caseStudies.examId, exam.id), eq(caseStudies.status, "published")))
    .orderBy(asc(caseStudies.id));

  // Your latest attempt at each case (any mode).
  const attempts = await db
    .select({ id: tests.id, status: tests.status, config: tests.config, percent: results.percent })
    .from(tests)
    .leftJoin(results, eq(results.testId, tests.id))
    .where(and(eq(tests.userId, user.id), eq(tests.examId, exam.id), eq(tests.kind, "case_study")))
    .orderBy(desc(tests.startedAt));
  const latestByCase = new Map<number, (typeof attempts)[number]>();
  for (const a of attempts) {
    const cid = (a.config as { caseStudyId?: number } | null)?.caseStudyId;
    if (cid && !latestByCase.has(cid)) latestByCase.set(cid, a);
  }
  const doneCount = [...latestByCase.values()].filter((a) => a.status === "completed").length;

  // Questions answered in your latest attempt at each case.
  const latestIds = [...latestByCase.values()].map((a) => a.id);
  const answeredRows = latestIds.length
    ? await db
        .select({ testId: testAnswers.testId, n: sql<number>`count(*) filter (where ${testAnswers.submitted})::int` })
        .from(testAnswers)
        .where(inArray(testAnswers.testId, latestIds))
        .groupBy(testAnswers.testId)
    : [];
  const answeredByTest = new Map(answeredRows.map((r) => [r.testId, r.n]));

  // Subject of each case (subject, else category/section), and cases listed subject by subject.
  const tax = await db.select({ id: taxonomy.id, name: taxonomy.name, order: taxonomy.displayOrder }).from(taxonomy).where(eq(taxonomy.examId, exam.id));
  const taxById = new Map(tax.map((t) => [t.id, t]));
  const subjectOf = (cs: (typeof cases)[number]) => taxById.get(cs.subjectId ?? -1) ?? taxById.get(cs.categoryId ?? -1) ?? null;
  const ordered = [...cases].sort((a, b) => (subjectOf(a)?.order ?? 999) - (subjectOf(b)?.order ?? 999) || (subjectOf(a)?.name ?? "").localeCompare(subjectOf(b)?.name ?? "") || a.id - b.id);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href={`/exam/${exam.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium muted hover:text-foreground mb-1.5"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to {exam.shortName} Dashboard
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Case Studies</h1>
            <p className="text-sm sm:text-base muted">
              NGN unfolding case studies. Each one has 6 linked questions that follow the NCSBN Clinical Judgment Measurement Model.
            </p>
          </div>
          <span className="chip bg-accent-subtle text-accent border-accent/25 text-sm">
            {doneCount} of {cases.length} cases completed
          </span>
        </div>
      </div>

      {/* 6-Step NCJMM Banner */}
      <div className="panel panel-pad space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent">
          <Sparkles className="h-3.5 w-3.5" />
          NCSBN Clinical Judgment Measurement Model (6 Connected Steps per Case)
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs">
          {NCJMM_STEPS.map((step, i) => (
            <div key={step} className="rounded-xl border border-border bg-muted/40 p-2.5">
              <div className="text-[10px] font-bold text-accent">Step {i + 1}</div>
              <div className="font-semibold mt-0.5">{NCJMM_LABELS[step]}</div>
            </div>
          ))}
        </div>
      </div>

      {cases.length === 0 ? (
        <div className="panel panel-pad text-center space-y-2 py-10">
          <FlaskConical className="mx-auto h-8 w-8 faint" />
          <div className="font-bold">No unfolding case studies configured for {exam.name}</div>
          <p className="text-xs muted">
            Switch to NCLEX-RN to practice all 8 progressive 6-step NGN clinical judgment case studies.
          </p>
          <Link href="/exam/nclex-rn/cases" className="btn btn-primary btn-sm mt-2">
            Open NCLEX-RN Case Studies
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {ordered.map((cs, i) => {
            const patient = (cs.patient ?? {}) as PatientInfo & { setting?: string };
            const subject = subjectOf(cs);
            const att = latestByCase.get(cs.id);
            const done = att?.status === "completed";
            const answered = att ? Math.min(6, answeredByTest.get(att.id) ?? 0) : 0;
            return (
              <div key={cs.id} className="panel flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:gap-6">
                <span className="w-8 shrink-0 text-2xl font-bold tabular-nums faint">{i + 1}</span>
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {subject && <span className="chip bg-accent-subtle text-accent border-accent/25 text-xs font-semibold">{subject.name}</span>}
                    <span className="chip text-xs capitalize bg-muted/60">{cs.difficulty}</span>
                    {patient.setting && <span className="text-xs muted">{patient.setting}</span>}
                  </div>
                  <h2 className="text-lg font-bold leading-snug">Case Study: {cs.title}</h2>
                  <Bar height="h-2" value={(answered / 6) * 100} className={done ? "bg-emerald-500" : "bg-accent"} />
                  <div className="flex flex-wrap items-center gap-x-3 text-sm muted tabular-nums">
                    <span>
                      <span className="font-bold text-foreground">{answered}</span> of 6 questions used
                    </span>
                    {att && (
                      <span className="inline-flex items-center gap-1">
                        {done ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : <RotateCcw className="h-4 w-4 text-amber-500" />}
                        {done ? `Completed · ${Math.round(att.percent ?? 0)}%` : "In progress"}
                      </span>
                    )}
                    {done && (
                      <Link href={`/test/${att!.id}/results`} className="font-semibold text-accent hover:underline">
                        Review
                      </Link>
                    )}
                  </div>
                </div>
                {att && !done ? (
                  <Link href={`/test/${att.id}`} className="btn btn-primary shrink-0 rounded-full px-8 py-3 text-base">
                    <Play className="h-4 w-4" /> Resume
                  </Link>
                ) : (
                  <form action={startCustomTestAction} className="shrink-0">
                    <input type="hidden" name="examSlug" value={exam.slug} />
                    <input type="hidden" name="kind" value="case_study" />
                    <input type="hidden" name="mode" value="tutor" />
                    <input type="hidden" name="caseStudyId" value={cs.id} />
                    <input type="hidden" name="count" value="6" />
                    <input type="hidden" name="name" value={`Case Study: ${cs.title}`} />
                    <button type="submit" className="btn btn-primary w-full rounded-full px-8 py-3 text-base sm:w-auto">
                      <Play className="h-4 w-4" /> {done ? "Retake" : "Start"}
                    </button>
                  </form>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
