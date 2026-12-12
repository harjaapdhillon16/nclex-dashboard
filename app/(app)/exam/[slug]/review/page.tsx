import Link from "next/link";
import { notFound } from "next/navigation";
import { and, asc, desc, eq, sql } from "drizzle-orm";
import { ArrowLeft } from "lucide-react";
import { db } from "@/lib/db";
import { bookmarks, exams, notes, questions, testAnswers } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { taxonomyNames } from "@/lib/tests";
import type { QuestionExtras, QuestionType } from "@/lib/questions/types";
import { ReviewBankClient } from "./review-client";

export default async function ExamReviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [user, [exam]] = await Promise.all([requireUser(), db.select().from(exams).where(eq(exams.slug, slug)).limit(1)]);
  if (!exam) notFound();

  // All lookups at once, and only the columns this page shows (full question rows are ~15 MB).
  const [taxMap, allQuestions, userAnswers, userBookmarks, userNotes] = await Promise.all([
    taxonomyNames(exam.id),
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
      .where(and(eq(questions.examId, exam.id), eq(questions.status, "published")))
      .orderBy(asc(questions.id)),
    db
      .select({ questionId: testAnswers.questionId, response: testAnswers.response, isCorrect: testAnswers.isCorrect, marked: testAnswers.marked })
      .from(testAnswers)
      .where(and(eq(testAnswers.userId, user.id), eq(testAnswers.submitted, true)))
      .orderBy(desc(testAnswers.answeredAt)),
    db.select({ questionId: bookmarks.questionId }).from(bookmarks).where(eq(bookmarks.userId, user.id)),
    db.select({ questionId: notes.questionId, body: notes.body }).from(notes).where(eq(notes.userId, user.id)),
  ]);

  const latestByQ = new Map<number, (typeof userAnswers)[number]>();
  for (const a of userAnswers) {
    if (!latestByQ.has(a.questionId)) latestByQ.set(a.questionId, a);
  }

  const bmSet = new Set(userBookmarks.map((b) => b.questionId));

  const noteMap = new Map(userNotes.map((n) => [n.questionId, n.body]));

  const rows = allQuestions.map((q) => {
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
        <h1 className="text-2xl font-bold tracking-tight">{exam.name} — Question Bank &amp; Review System</h1>
        <p className="text-xs sm:text-sm muted">
          Search and filter by keyword, question ID, topic, subject, body system, difficulty, question type, clinical concept, answered status, or NGN format.
        </p>
      </div>

      <ReviewBankClient examSlug={exam.slug} items={rows} />
    </div>
  );
}
