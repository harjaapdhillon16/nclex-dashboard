import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq, sql } from "drizzle-orm";
import { ChevronRight, ClipboardCheck, Clock, FileCheck2, Layers3, Lock, Play } from "lucide-react";
import { db } from "@/lib/db";
import { examCategories, exams, questions } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { getAccess, PREMIUM_TEST_KINDS } from "@/lib/access";
import { publishedPapers } from "@/lib/papers";
import { examMenuType } from "@/components/exam-menu";
import type { TestKind } from "@/lib/db/schema";
import { startCustomTestAction } from "../../../actions";
import { plannedFormats } from "@/lib/exam-sittings";
import { ExamFormats } from "./_formats";

export const metadata = { title: "Practice tests" };

type TestFormat = { title: string; text: string; kind: TestKind; mode: "tutor" | "timed" | "exam"; count: number; minutes: number | null };

/**
 * "Practice Tests" / "Quizzes" / "Practice Sets" (default) and "Full-Length Tests" / "Mock Tests" (?full=1)
 * from the course sidebar. Each row starts a real test from this course's question bank.
 */
export default async function PracticeTestsPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ full?: string }> }) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const user = await requireUser();
  const [row] = await db
    .select({ exam: exams, categorySlug: examCategories.slug })
    .from(exams)
    .innerJoin(examCategories, eq(examCategories.id, exams.categoryId))
    .where(eq(exams.slug, slug))
    .limit(1);
  if (!row) notFound();
  const { exam } = row;
  const full = sp.full === "1";
  const type = examMenuType({ slug, categorySlug: row.categorySlug });

  const [[{ bank }], access, papers, realFormats] = await Promise.all([
    db.select({ bank: sql<number>`count(*)::int` }).from(questions).where(and(eq(questions.examId, exam.id), eq(questions.status, "published"))),
    getAccess(user),
    full ? publishedPapers(exam.id) : Promise.resolve([]),
    full ? plannedFormats(exam) : Promise.resolve([]),
  ]);

  const mock = { count: exam.mockQuestionCount, minutes: exam.durationMinutes };
  const formats: TestFormat[] = full
    ? [
        {
          title: type === "english" ? "Full Mock Test" : type === "coursework" ? "Final Assessment" : "Full-Length Test",
          text: `Simulates the real ${exam.shortName}: one sitting, timed, answers and rationales at the end.`,
          kind: "mock",
          mode: "exam",
          ...mock,
        },
      ]
    : type === "coursework"
      ? [
          { title: "Chapter Quiz", text: "A short quiz with the answer and rationale after every question.", kind: "tutorial", mode: "tutor", count: 10, minutes: null },
          { title: "Subject Test", text: "A timed test across the subjects you choose to revise.", kind: "custom", mode: "timed", count: 25, minutes: 30 },
        ]
      : type === "english"
        ? [
            { title: "Skill Practice Set", text: "Mixed practice items with feedback after every question.", kind: "tutorial", mode: "tutor", count: 20, minutes: null },
            { title: "Timed Practice Set", text: "The same mix against the clock, feedback at the end.", kind: "custom", mode: "timed", count: 20, minutes: 30 },
          ]
        : [
            { title: "Practice Test", text: "Study mode: the answer and rationale appear after every question.", kind: "tutorial", mode: "tutor", count: 25, minutes: null },
            { title: "Timed Block", text: "A timed block of exam-style questions, rationales at the end.", kind: "custom", mode: "timed", count: 40, minutes: 60 },
          ];

  const heading = full
    ? type === "english" ? "Mock Tests" : "Full-Length Tests"
    : type === "english" ? "Practice Sets" : type === "coursework" ? "Quizzes" : "Practice Tests";

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{heading}</h1>
        <p className="text-sm muted">
          {exam.name} only. {bank.toLocaleString()} questions in this bank; every test is drawn at random and no question repeats inside one test.
        </p>
      </header>

      {realFormats.length > 0 && <ExamFormats slug={exam.slug} formats={realFormats} hasFullAccess={access.hasFullAccess} />}

      <ol className="space-y-3" aria-label={heading}>
        {formats.map((f) => {
          const count = Math.max(1, Math.min(f.count, bank));
          const locked = PREMIUM_TEST_KINDS.has(f.kind) && !access.hasFullAccess;
          return (
            <li key={f.title} className="panel flex flex-wrap items-center gap-x-4 gap-y-3 px-5 py-4">
              <div className="min-w-0 flex-1 space-y-0.5">
                <h2 className="text-base font-bold">{f.title}</h2>
                <p className="text-xs muted">{f.text}</p>
                <p className="flex flex-wrap gap-x-4 text-xs muted">
                  <span className="inline-flex items-center gap-1"><Layers3 className="h-3.5 w-3.5" /> {count} questions</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {f.minutes ? `${f.minutes} min` : "Untimed"}</span>
                </p>
              </div>
              <span className="chip text-[11px]">{exam.shortName}</span>
              {locked ? (
                <Link href={`/plans?locked=${f.kind}`} className="btn btn-secondary">
                  <Lock className="h-4 w-4" /> Upgrade
                </Link>
              ) : (
                <form action={startCustomTestAction}>
                  <input type="hidden" name="examSlug" value={exam.slug} />
                  <input type="hidden" name="kind" value={f.kind} />
                  <input type="hidden" name="mode" value={f.mode} />
                  <input type="hidden" name="pool" value="all" />
                  <input type="hidden" name="count" value={String(count)} />
                  {f.minutes ? <input type="hidden" name="timeLimitMin" value={String(f.minutes)} /> : null}
                  <button type="submit" disabled={bank === 0} className="btn btn-primary">
                    <Play className="h-4 w-4 fill-current" /> Start
                  </button>
                </form>
              )}
            </li>
          );
        })}

        {full && type === "licensing" ? (
          <li className="panel flex flex-wrap items-center gap-x-4 gap-y-3 px-5 py-4">
            <div className="min-w-0 flex-1 space-y-0.5">
              <h2 className="text-base font-bold">Readiness Exam</h2>
              <p className="text-xs muted">Adaptive exams that estimate your chance of passing.</p>
            </div>
            <Link href={`/exam/${exam.slug}/assessments`} className="btn btn-secondary">
              <ClipboardCheck className="h-4 w-4" /> Open <ChevronRight className="h-4 w-4" />
            </Link>
          </li>
        ) : null}

        {papers.map((p) => (
          <li key={p.id} className="panel flex flex-wrap items-center gap-x-4 gap-y-3 px-5 py-4">
            <div className="min-w-0 flex-1 space-y-0.5">
              <h2 className="text-base font-bold">{p.title}</h2>
              <p className="text-xs muted">{p.description || "An exam set by your institute."}</p>
            </div>
            <Link href={`/exam/${exam.slug}/papers`} className="btn btn-secondary">
              <FileCheck2 className="h-4 w-4" /> Open <ChevronRight className="h-4 w-4" />
            </Link>
          </li>
        ))}
      </ol>

      {bank === 0 ? <p className="text-sm text-amber-700 dark:text-amber-300">No questions are published for this course yet.</p> : null}
      <p className="text-xs muted">
        Want to choose subjects, difficulty or question types?{" "}
        <Link href={`/exam/${exam.slug}/create`} className="font-semibold text-accent underline">Create a custom test</Link>.
      </p>
    </div>
  );
}
