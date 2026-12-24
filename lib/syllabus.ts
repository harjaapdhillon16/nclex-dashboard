import "server-only";
import { and, asc, eq, ilike, inArray, or, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { questions, studyNotes, syllabusProgress, syllabusTopics, taxonomy } from "@/lib/db/schema";

export type SyllabusSubject = { subject: string; order: number; topics: number; notes: number; studied: number };

/** Subjects of a course's syllabus, with how many topics have a published note and how many the learner has studied. */
export async function syllabusSubjects(examId: number, userId: string): Promise<SyllabusSubject[]> {
  return db
    .select({
      subject: syllabusTopics.subject,
      order: sql<number>`min(${syllabusTopics.subjectOrder})::int`,
      topics: sql<number>`count(*)::int`,
      notes: sql<number>`count(${studyNotes.id})::int`,
      studied: sql<number>`count(${syllabusProgress.topicId})::int`,
    })
    .from(syllabusTopics)
    .leftJoin(studyNotes, and(eq(studyNotes.id, syllabusTopics.noteId), eq(studyNotes.status, "published")))
    .leftJoin(syllabusProgress, and(eq(syllabusProgress.topicId, syllabusTopics.id), eq(syllabusProgress.userId, userId)))
    .where(eq(syllabusTopics.examId, examId))
    .groupBy(syllabusTopics.subject)
    .orderBy(sql`min(${syllabusTopics.subjectOrder})`);
}

/** Topics of one subject, or topics matching a search (first 100). */
export async function syllabusTopicList(examId: number, userId: string, by: { subject: string } | { search: string }) {
  const like = "search" in by ? `%${by.search.replace(/[\\%_]/g, "\\$&")}%` : "";
  const rows = db
    .select({
      id: syllabusTopics.id,
      name: syllabusTopics.name,
      subject: syllabusTopics.subject,
      minutes: studyNotes.readMinutes,
      hasNote: sql<boolean>`(${studyNotes.id} is not null)`,
      studied: sql<boolean>`(${syllabusProgress.topicId} is not null)`,
    })
    .from(syllabusTopics)
    .leftJoin(studyNotes, and(eq(studyNotes.id, syllabusTopics.noteId), eq(studyNotes.status, "published")))
    .leftJoin(syllabusProgress, and(eq(syllabusProgress.topicId, syllabusTopics.id), eq(syllabusProgress.userId, userId)))
    .where(and(eq(syllabusTopics.examId, examId), "subject" in by ? eq(syllabusTopics.subject, by.subject) : or(ilike(syllabusTopics.name, like), ilike(syllabusTopics.subject, like))))
    .orderBy(asc(syllabusTopics.subjectOrder), asc(syllabusTopics.topicOrder));
  return "search" in by ? rows.limit(100) : rows;
}

/** One topic with its note. Drafts are only returned when `includeDrafts` is set (staff preview). */
export async function syllabusTopic(examId: number, userId: string, topicId: number, includeDrafts: boolean) {
  const [topic] = await db
    .select({ id: syllabusTopics.id, name: syllabusTopics.name, subject: syllabusTopics.subject, html: studyNotes.html, status: studyNotes.status, studied: sql<boolean>`(${syllabusProgress.topicId} is not null)` })
    .from(syllabusTopics)
    .leftJoin(studyNotes, eq(studyNotes.id, syllabusTopics.noteId))
    .leftJoin(syllabusProgress, and(eq(syllabusProgress.topicId, syllabusTopics.id), eq(syllabusProgress.userId, userId)))
    .where(and(eq(syllabusTopics.id, topicId), eq(syllabusTopics.examId, examId)))
    .limit(1);
  if (!topic) return null;
  const visible = topic.status === "published" || includeDrafts;
  const [siblings, matches] = await Promise.all([
    db
      .select({ id: syllabusTopics.id, name: syllabusTopics.name })
      .from(syllabusTopics)
      .where(and(eq(syllabusTopics.examId, examId), eq(syllabusTopics.subject, topic.subject)))
      .orderBy(asc(syllabusTopics.topicOrder)),
    // The question bank has its own topic list, so practice is offered when a topic there has the same name.
    db
      .select({ id: taxonomy.id, n: sql<number>`count(${questions.id})::int` })
      .from(taxonomy)
      .innerJoin(questions, and(eq(questions.topicId, taxonomy.id), eq(questions.status, "published")))
      .where(and(eq(taxonomy.examId, examId), inArray(taxonomy.kind, ["topic", "subtopic"]), sql`lower(${taxonomy.name}) = lower(${topic.name})`))
      .groupBy(taxonomy.id),
  ]);
  const at = siblings.findIndex((s) => s.id === topic.id);
  return {
    ...topic,
    html: visible ? topic.html : null,
    inReview: !!topic.status && topic.status !== "published",
    position: at + 1,
    total: siblings.length,
    prev: siblings[at - 1],
    next: siblings[at + 1],
    practice: { topicIds: matches.map((m) => m.id), questions: matches.reduce((a, m) => a + m.n, 0) },
  };
}
