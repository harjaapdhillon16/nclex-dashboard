/* One-off loader for the expansion starter pack. Run:
 * node --env-file=.env.local --import tsx lib/seed/run-expansion.ts
 */
import { and, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { exams, flashcards, studyMaterials } from "@/lib/db/schema";
import { importQuestions, TaxonomyResolver } from "./importer";
import {
  STARTER_QUESTIONS_EXPANSION,
  STARTER_MATERIALS_EXPANSION,
  STARTER_FLASHCARDS_EXPANSION,
} from "./content/starter/expansion";
import {
  STARTER_QUESTIONS_EXPANSION_2,
  STARTER_MATERIALS_EXPANSION_2,
  STARTER_FLASHCARDS_EXPANSION_2,
} from "./content/starter/expansion2";

const ALL_QUESTIONS = [...STARTER_QUESTIONS_EXPANSION, ...STARTER_QUESTIONS_EXPANSION_2];
const ALL_MATERIALS = [...STARTER_MATERIALS_EXPANSION, ...STARTER_MATERIALS_EXPANSION_2];
const ALL_FLASHCARDS = [...STARTER_FLASHCARDS_EXPANSION, ...STARTER_FLASHCARDS_EXPANSION_2];

async function main() {
  const allExams = await db.select().from(exams);
  const bySlug = new Map(allExams.map((e) => [e.slug, e]));
  const byExam = new Map<string, typeof ALL_QUESTIONS>();
  for (const q of ALL_QUESTIONS) byExam.set(q.exam, [...(byExam.get(q.exam) ?? []), q]);
  for (const [slug, items] of byExam) {
    const exam = bySlug.get(slug);
    if (!exam) {
      console.warn(`unknown exam ${slug}`);
      continue;
    }
    const r = await importQuestions(exam, items, { status: "published", source: "seed" });
    console.log(`${slug}: +${r.created} (dupes ${r.duplicates}, invalid ${r.invalid.length})`);
    if (r.invalid.length) console.log(JSON.stringify(r.invalid.slice(0, 3)));
  }

  const resolvers = new Map<string, TaxonomyResolver>();
  const resolver = (slug: string) => {
    if (!resolvers.has(slug)) {
      const exam = bySlug.get(slug);
      if (!exam) return null;
      resolvers.set(slug, new TaxonomyResolver(exam));
    }
    return resolvers.get(slug)!;
  };

  for (const m of ALL_MATERIALS) {
    const exam = bySlug.get(m.exam);
    const r = resolver(m.exam);
    if (!exam || !r) continue;
    const [exists] = await db.select({ id: studyMaterials.id }).from(studyMaterials).where(and(eq(studyMaterials.examId, exam.id), eq(studyMaterials.title, m.title))).limit(1);
    if (exists) continue;
    const { topicId } = await r.resolve({ category: m.category, topic: m.topic });
    await db.insert(studyMaterials).values({ examId: exam.id, topicId, kind: m.kind, title: m.title, summary: m.summary, body: m.body, durationMinutes: m.durationMinutes });
    console.log(`material: ${m.exam} — ${m.title}`);
  }

  for (const f of ALL_FLASHCARDS) {
    const exam = bySlug.get(f.exam);
    const r = resolver(f.exam);
    if (!exam || !r) continue;
    const [exists] = await db.select({ id: flashcards.id }).from(flashcards).where(and(eq(flashcards.examId, exam.id), eq(flashcards.front, f.front))).limit(1);
    if (exists) continue;
    const { topicId } = await r.resolve({ category: f.category, topic: f.topic });
    await db.insert(flashcards).values({ examId: exam.id, topicId, front: f.front, back: f.back });
  }
  console.log("Expansion pack imported.");
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
