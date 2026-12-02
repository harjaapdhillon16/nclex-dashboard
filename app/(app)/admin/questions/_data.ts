import "server-only";
import { asc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { exams, questions, taxonomy } from "@/lib/db/schema";
import { FIGURES } from "@/lib/medical-figures/registry";
import type { QuestionType } from "@/lib/questions/types";
import type { EditorQuestion } from "./question-editor";

export async function loadEditorData(questionId?: number) {
  const allExams = await db.select({ slug: exams.slug, name: exams.name }).from(exams).orderBy(asc(exams.displayOrder));
  const nodes = await db.select().from(taxonomy).orderBy(asc(taxonomy.name));
  const byName = new Map(nodes.map((n) => [n.id, n.name]));
  const names = (kind: string[]) => [...new Set(nodes.filter((n) => kind.includes(n.kind)).map((n) => n.name))].sort((a, b) => a.localeCompare(b));
  const taxonomies = {
    categories: names(["category", "section"]),
    subjects: names(["subject"]),
    systems: names(["system"]),
    topics: names(["topic"]),
  };
  const figureKeys = FIGURES.map((f) => f.key);

  let question: EditorQuestion | undefined;
  if (questionId) {
    const [q] = await db.select().from(questions).where(eq(questions.id, questionId)).limit(1);
    if (!q) return { allExams, taxonomies, figureKeys, question: undefined };
    const [examRow] = await db.select({ slug: exams.slug }).from(exams).where(eq(exams.id, q.examId)).limit(1);
    question = {
      id: q.id,
      examId: q.examId,
      examSlug: examRow?.slug ?? "nclex-rn",
      code: q.code,
      type: q.type as QuestionType,
      difficulty: q.difficulty,
      status: q.status,
      stem: q.stem,
      scenario: q.scenario,
      rationale: q.rationale,
      imageUrl: q.imageUrl,
      imageUrls: q.imageUrls ?? [],
      tags: q.tags,
      references: q.references,
      category: q.categoryId ? byName.get(q.categoryId) ?? null : null,
      subject: q.subjectId ? byName.get(q.subjectId) ?? null : null,
      system: q.systemId ? byName.get(q.systemId) ?? null : null,
      topic: q.topicId ? byName.get(q.topicId) ?? null : null,
      subtopic: q.subtopicId ? byName.get(q.subtopicId) ?? null : null,
      clinicalConcept: q.clinicalConcept,
      clinicalSetting: q.clinicalSetting,
      patient: q.patient,
      exhibit: q.exhibit,
      content: q.content,
      answer: q.answer,
      optionExplanations: q.optionExplanations,
      extras: (q.extras as Record<string, unknown> | null) ?? null,
    };
  }

  return { allExams, taxonomies, figureKeys, question };
}
