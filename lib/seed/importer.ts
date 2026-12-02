/**
 * Shared import pipeline used by the seeder, the admin CSV/JSON/XLSX importer and the AI generator.
 * Resolves taxonomy names to ids (creating topics on demand), validates structure,
 * detects duplicates by content hash and writes questions with a version snapshot.
 */
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { exams, questions, questionVersions, taxonomy, caseStudies } from "@/lib/db/schema";
import type { QuestionStatus } from "@/lib/db/schema";
import { NCJMM_STEPS, type SeedQuestion, type SeedCaseStudy } from "@/lib/questions/types";
import { contentHash, validateQuestion } from "@/lib/questions/validate";

type Exam = typeof exams.$inferSelect;

export { contentHash, validateQuestion };

export class TaxonomyResolver {
  private cache = new Map<string, number>();
  constructor(private exam: Exam) {}

  private async find(kind: string, name: string, parentId: number | null, create: boolean) {
    const key = `${kind}|${name.toLowerCase()}|${parentId ?? ""}`;
    if (this.cache.has(key)) return this.cache.get(key)!;
    const conds = [eq(taxonomy.examId, this.exam.id), eq(taxonomy.kind, kind), sql`lower(${taxonomy.name}) = ${name.toLowerCase()}`];
    if (parentId != null) conds.push(eq(taxonomy.parentId, parentId));
    let [row] = await db.select({ id: taxonomy.id }).from(taxonomy).where(and(...conds)).limit(1);
    if (!row && parentId != null && kind === "topic") {
      // fall back: topic with same name anywhere in this exam
      [row] = await db.select({ id: taxonomy.id }).from(taxonomy).where(and(eq(taxonomy.examId, this.exam.id), eq(taxonomy.kind, kind), sql`lower(${taxonomy.name}) = ${name.toLowerCase()}`)).limit(1);
    }
    if (!row && create) {
      [row] = await db.insert(taxonomy).values({ examId: this.exam.id, kind, name, parentId }).returning({ id: taxonomy.id });
    }
    if (row) this.cache.set(key, row.id);
    return row?.id ?? null;
  }

  async resolve(q: { category?: string; subject?: string; system?: string; topic?: string; subtopic?: string }) {
    const axes = this.exam.axes;
    const catKind = axes.includes("category") ? "category" : "section";
    let categoryId = q.category ? await this.find(catKind, q.category, null, false) : null;
    let subjectName = q.subject;
    if (q.category && !categoryId) {
      // a subject name supplied as category (e.g. "Maternal and Newborn") — treat it as the subject
      const asSubject = await this.find("subject", q.category, null, false);
      if (asSubject && !subjectName) subjectName = q.category;
      else if (!asSubject) categoryId = await this.find(catKind, q.category, null, true);
    }
    const subjectId = subjectName ? await this.find("subject", subjectName, null, true) : null;
    const systemId = q.system ? await this.find("system", q.system, null, true) : null;
    const topicParent = categoryId ?? subjectId ?? systemId;
    const topicId = q.topic ? await this.find("topic", q.topic, topicParent, true) : null;
    const subtopicId = q.subtopic && topicId ? await this.find("subtopic", q.subtopic, topicId, true) : null;
    return { categoryId, subjectId, systemId, topicId, subtopicId };
  }
}

async function nextCode(exam: Exam) {
  const [{ n }] = await db.select({ n: sql<number>`count(*)::int` }).from(questions).where(eq(questions.examId, exam.id));
  const prefix = exam.shortName.toUpperCase().replace(/[^A-Z0-9]+/g, "");
  return (offset: number) => `${prefix}-${String(n + offset + 1).padStart(5, "0")}`;
}

export type ImportOutcome = { created: number; duplicates: number; invalid: { index: number; errors: string[] }[]; ids: number[] };

export async function importQuestions(
  exam: Exam,
  items: (SeedQuestion & { caseStudyId?: number; caseStep?: number; ncjmmStep?: string })[],
  opts: { status: QuestionStatus; source: "seed" | "import" | "ai" | "manual"; createdBy?: string | null; skipDuplicates?: boolean },
): Promise<ImportOutcome> {
  const resolver = new TaxonomyResolver(exam);
  const code = await nextCode(exam);
  const out: ImportOutcome = { created: 0, duplicates: 0, invalid: [], ids: [] };
  let offset = 0;
  for (const [index, q] of items.entries()) {
    const errors = validateQuestion(q);
    if (errors.length) {
      out.invalid.push({ index, errors });
      continue;
    }
    const hash = contentHash(q);
    if (opts.skipDuplicates !== false) {
      const [dup] = await db.select({ id: questions.id }).from(questions).where(and(eq(questions.examId, exam.id), eq(questions.contentHash, hash))).limit(1);
      if (dup) {
        out.duplicates++;
        continue;
      }
    }
    const tax = await resolver.resolve(q);
    const values = {
      code: code(offset++),
      examId: exam.id,
      ...tax,
      caseStudyId: q.caseStudyId ?? null,
      caseStep: q.caseStep ?? null,
      ncjmmStep: q.ncjmmStep ?? null,
      type: q.type,
      difficulty: q.difficulty ?? "moderate",
      stem: q.stem,
      scenario: q.scenario ?? null,
      patient: q.patient ?? null,
      exhibit: q.exhibit ?? null,
      content: q.content,
      answer: q.answer,
      rationale: q.rationale ?? "",
      optionExplanations: q.optionExplanations ?? null,
      extras: q.extras ?? null,
      clinicalConcept: q.clinicalConcept ?? null,
      clinicalSetting: q.clinicalSetting ?? null,
      tags: q.tags ?? [],
      references: q.references ?? null,
      imageUrl: (q as { imageUrl?: string }).imageUrl ?? null,
      imageUrls: (q as { imageUrls?: string[] }).imageUrls ?? [],
      status: opts.status,
      source: opts.source,
      contentHash: hash,
      createdBy: opts.createdBy ?? null,
      approvedAt: opts.status === "published" ? new Date() : null,
    };
    const [row] = await db.insert(questions).values(values).returning({ id: questions.id });
    await db.insert(questionVersions).values({ questionId: row.id, version: 1, snapshot: values, editedBy: opts.createdBy ?? null, note: `Created via ${opts.source}` });
    out.created++;
    out.ids.push(row.id);
  }
  return out;
}

export async function importCaseStudy(exam: Exam, cs: SeedCaseStudy, opts: { status: QuestionStatus; source: "seed" | "import" | "ai" | "manual"; createdBy?: string | null }) {
  const [existing] = await db.select({ id: caseStudies.id }).from(caseStudies).where(and(eq(caseStudies.examId, exam.id), eq(caseStudies.title, cs.title))).limit(1);
  if (existing) return { id: existing.id, created: false };
  if (cs.questions.length < 1 || cs.questions.length > 6) throw new Error(`Invalid case-study structure: ${cs.title} must have 1–6 questions`);
  const resolver = new TaxonomyResolver(exam);
  const tax = await resolver.resolve(cs);
  const [row] = await db.insert(caseStudies).values({
    examId: exam.id, title: cs.title, summary: cs.summary, categoryId: tax.categoryId, subjectId: tax.subjectId, systemId: tax.systemId, topicId: tax.topicId,
    difficulty: cs.difficulty, patient: cs.patient, sections: cs.sections, status: opts.status, createdBy: opts.createdBy ?? null,
  }).returning({ id: caseStudies.id });
  const qs = cs.questions.map((q, i) => ({
    ...q, exam: cs.exam, topic: q.topic ?? cs.topic, category: q.category ?? cs.category, subject: q.subject ?? cs.subject, system: q.system ?? cs.system,
    caseStudyId: row.id, caseStep: i + 1, ncjmmStep: q.step ?? NCJMM_STEPS[i], tags: [...new Set([...(q.tags ?? []), "case_study", "clinical_judgment"])],
  }));
  const res = await importQuestions(exam, qs, { ...opts, skipDuplicates: false });
  if (res.invalid.length) console.warn(`case ${cs.title}: invalid`, JSON.stringify(res.invalid));
  return { id: row.id, created: true, questions: res.created };
}
