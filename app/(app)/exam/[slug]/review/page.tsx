import Link from "next/link";
import { notFound } from "next/navigation";
import { and, asc, desc, eq, ilike, inArray, or, sql } from "drizzle-orm";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { db } from "@/lib/db";
import { bookmarks, exams, notes, questions, testAnswers } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { taxonomyNames } from "@/lib/tests";
import type { QuestionExtras, QuestionType } from "@/lib/questions/types";
import { ReviewBankClient } from "./review-client";

const PAGE_SIZE = 200;

export default async function ExamReviewPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string; q?: string; saved?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const [user, [exam]] = await Promise.all([requireUser(), db.select().from(exams).where(eq(exams.slug, slug)).limit(1)]);
  if (!exam) notFound();

  const parsedPage = Number(sp.page);
  const page = Number.isFinite(parsedPage) && parsedPage >= 1 ? Math.floor(parsedPage) : 1;
  const search = sp.q?.trim();

  const conds = [eq(questions.examId, exam.id), eq(questions.status, "published")];
  if (search) conds.push(or(ilike(questions.stem, `%${search}%`), ilike(questions.code, `%${search}%`))!);
  // "Saved Questions" in the sidebar: only the questions this learner bookmarked.
  const savedOnly = sp.saved === "1";
  if (savedOnly) conds.push(inArray(questions.id, db.select({ id: bookmarks.questionId }).from(bookmarks).where(eq(bookmarks.userId, user.id))));
  const where = and(...conds);

  // Paginated so large banks (50k–150k+ questions) stay well within Worker memory limits.
  const [taxMap, [{ total }], pageQuestions] = await Promise.all([
    taxonomyNames(exam.id),
    db.select({ total: sql<number>`count(*)::int` }).from(questions).where(where),
    db
      .select({
        id: questions.id,
        code: questions.code,
        stem: questions.stem,
        type: questions.type,
        difficulty: questions.difficulty,
        categoryId: questions.categoryId,
        subjectId: questions.subjectId,
        systemId: questions.systemId,
        topicId: questions.topicId,
        clinicalConcept: questions.clinicalConcept,
        caseStudyId: questions.caseStudyId,
        tags: questions.tags,
        // Only what the list needs; explanations load when a question is opened.
        extras: sql<QuestionExtras | null>`jsonb_build_object('keyTakeaway', ${questions.extras}->'keyTakeaway')`,
      })
      .from(questions)
      .where(where)
      .orderBy(asc(questions.id))
      .limit(PAGE_SIZE)
      .offset((page - 1) * PAGE_SIZE),
  ]);

  const pageIds = pageQuestions.map((q) => q.id);
  const [userAnswers, userBookmarks, userNotes] = pageIds.length
    ? await Promise.all([
        db
          .select({ questionId: testAnswers.questionId, response: testAnswers.response, isCorrect: testAnswers.isCorrect, marked: testAnswers.marked })
          .from(testAnswers)
          .where(and(eq(testAnswers.userId, user.id), eq(testAnswers.submitted, true), inArray(testAnswers.questionId, pageIds)))
          .orderBy(desc(testAnswers.answeredAt)),
        db.select({ questionId: bookmarks.questionId }).from(bookmarks).where(and(eq(bookmarks.userId, user.id), inArray(bookmarks.questionId, pageIds))),
        db.select({ questionId: notes.questionId, body: notes.body }).from(notes).where(and(eq(notes.userId, user.id), inArray(notes.questionId, pageIds))),
      ])
    : [[], [], []];

  const latestByQ = new Map<number, (typeof userAnswers)[number]>();
  for (const a of userAnswers) {
    if (!latestByQ.has(a.questionId)) latestByQ.set(a.questionId, a);
  }

  const bmSet = new Set(userBookmarks.map((b) => b.questionId));
  const noteMap = new Map(userNotes.map((n) => [n.questionId, n.body]));

  const rows = pageQuestions.map((q) => {
    const attempt = latestByQ.get(q.id);
    const extras = (q.extras ?? {}) as QuestionExtras;
    return {
      id: q.id,
      code: q.code,
      stem: q.stem,
      type: q.type as QuestionType,
      difficulty: q.difficulty,
      category: q.categoryId ? taxMap.get(q.categoryId)?.name ?? "" : "",
      subject: q.subjectId ? taxMap.get(q.subjectId)?.name ?? "" : "",
      system: q.systemId ? taxMap.get(q.systemId)?.name ?? "" : "",
      topic: q.topicId ? taxMap.get(q.topicId)?.name ?? "" : "",
      topicId: q.topicId,
      clinicalConcept: q.clinicalConcept ?? extras.keyTakeaway ?? "",
      isCaseStudy: q.caseStudyId !== null,
      isNgn: ["multiple_response", "ordered", "matrix", "bowtie", "highlight", "cloze", "trend"].includes(q.type) || q.caseStudyId !== null,
      tags: q.tags,
      attempted: !!attempt && attempt.response !== null,
      isCorrect: attempt?.isCorrect ?? null,
      marked: bmSet.has(q.id) || !!attempt?.marked,
      bookmarked: bmSet.has(q.id),
      note: noteMap.get(q.id) ?? "",
    };
  });

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const rangeEnd = Math.min(total, page * PAGE_SIZE);
  const pageHref = (p: number) => {
    const qs = new URLSearchParams();
    if (search) qs.set("q", search);
    if (savedOnly) qs.set("saved", "1");
    if (p > 1) qs.set("page", String(p));
    const s = qs.toString();
    return `/exam/${exam.slug}/review${s ? `?${s}` : ""}`;
  };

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
        <h1 className="text-2xl font-bold tracking-tight">{savedOnly ? `${exam.name} — Saved Questions` : <>{exam.name} — Question Bank &amp; Review System</>}</h1>
        <p className="text-xs sm:text-sm muted">
          {savedOnly
            ? "Questions you saved with the bookmark button. Open one to study its rationale, or remove the bookmark to take it off this list."
            : "Search and filter by keyword, question ID, topic, subject, body system, difficulty, question type, clinical concept, answered status, or NGN format."}
        </p>
      </div>

      {savedOnly && total === 0 ? (
        <div className="panel panel-pad space-y-2 text-center">
          <p className="text-base font-bold">No saved questions yet</p>
          <p className="text-sm muted">Tap the bookmark on any question in the Question Bank or during a test to save it here.</p>
          <Link href={`/exam/${exam.slug}/review`} className="btn btn-primary btn-sm">Open the Question Bank</Link>
        </div>
      ) : null}

      {total > PAGE_SIZE && (
        <div className="panel panel-pad flex flex-wrap items-center justify-between gap-3 text-xs">
          <form method="get" className="flex flex-1 items-center gap-2 min-w-[220px]">
            <input
              name="q"
              defaultValue={search ?? ""}
              placeholder={`Search all ${total.toLocaleString()} questions by keyword or code…`}
              className="field text-xs flex-1"
            />
            <button type="submit" className="btn btn-primary btn-sm">
              Search bank
            </button>
            {savedOnly && <input type="hidden" name="saved" value="1" />}
            {search && (
              <Link href={`/exam/${exam.slug}/review${savedOnly ? "?saved=1" : ""}`} className="btn btn-secondary btn-sm">
                Clear
              </Link>
            )}
          </form>
          <div className="flex items-center gap-2">
            <span className="muted">
              {rangeStart.toLocaleString()}–{rangeEnd.toLocaleString()} of {total.toLocaleString()} (page {page.toLocaleString()} / {totalPages.toLocaleString()})
            </span>
            {page > 1 && (
              <Link href={pageHref(page - 1)} className="btn btn-secondary btn-sm">
                <ChevronLeft className="h-3.5 w-3.5" /> Prev
              </Link>
            )}
            {page < totalPages && (
              <Link href={pageHref(page + 1)} className="btn btn-secondary btn-sm">
                Next <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>
      )}

      <ReviewBankClient examSlug={exam.slug} items={rows} />

      {totalPages > 1 && (
        <nav aria-label="Question bank pages" className="panel panel-pad flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="muted">
            Page {page.toLocaleString()} of {totalPages.toLocaleString()} ({total.toLocaleString()} questions)
          </span>
          <div className="flex items-center gap-2">
            {page > 1 && (
              <Link href={pageHref(page - 1)} className="btn btn-secondary btn-sm">
                <ChevronLeft className="h-3.5 w-3.5" /> Previous
              </Link>
            )}
            {page < totalPages && (
              <Link href={pageHref(page + 1)} className="btn btn-secondary btn-sm">
                Next <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </nav>
      )}
    </div>
  );
}
