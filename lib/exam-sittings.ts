import "server-only";
import { and, asc, eq, inArray, isNull, notInArray, or, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { questions, taxonomy, tests } from "@/lib/db/schema";
import { EXAM_FORMATS, MIN_SECTION_SHARE, type ExamFormat, type FormatSection } from "@/lib/exam-formats";
import { createFixedTest, type Exam, type TestConfig } from "@/lib/tests";

/** A section as it can be taken today: real size, how many questions we can fill, and the matching time. */
export type PlannedSection = { name: string; realCount: number; realMinutes: number; count: number; minutes: number; available: boolean };
export type PlannedFormat = { key: string; title: string; note: string; sections: PlannedSection[] };

type Group = { categoryId: number | null; subjectId: number | null; n: number };

async function unitsAndCounts(examId: number) {
  const [units, groups] = await Promise.all([
    db.select({ id: taxonomy.id, name: taxonomy.name }).from(taxonomy).where(and(eq(taxonomy.examId, examId), inArray(taxonomy.kind, ["category", "section", "subject"]))),
    db
      .select({ categoryId: questions.categoryId, subjectId: questions.subjectId, n: sql<number>`count(*)::int` })
      .from(questions)
      .where(and(eq(questions.examId, examId), eq(questions.status, "published"), isNull(questions.caseStudyId)))
      .groupBy(questions.categoryId, questions.subjectId),
  ]);
  return { units, groups: groups as Group[] };
}
const unitIdsFor = (s: FormatSection, units: { id: number; name: string }[]) => (s.match ? units.filter((u) => s.match!.test(u.name)).map((u) => u.id) : null);

function plan(format: ExamFormat, units: { id: number; name: string }[], groups: Group[]): PlannedSection[] {
  const left = new Map<string, number>();
  return format.sections.map((s) => {
    const ids = unitIdsFor(s, units);
    const key = ids ? ids.join(",") : "*";
    if (!left.has(key)) {
      const set = ids && new Set(ids);
      left.set(key, groups.reduce((a, g) => a + (!set || (g.categoryId != null && set.has(g.categoryId)) || (g.subjectId != null && set.has(g.subjectId)) ? g.n : 0), 0));
    }
    const count = Math.min(s.count, left.get(key)!);
    const available = count > 0 && count >= s.count * MIN_SECTION_SHARE;
    if (available) left.set(key, left.get(key)! - count);
    return { name: s.name, realCount: s.count, realMinutes: s.minutes, count, minutes: Math.max(1, Math.ceil((s.minutes * count) / s.count)), available };
  });
}

export async function plannedFormats(exam: { id: number; slug: string }): Promise<PlannedFormat[]> {
  const formats = EXAM_FORMATS[exam.slug];
  if (!formats) return [];
  const { units, groups } = await unitsAndCounts(exam.id);
  return formats.map((f) => ({ key: f.key, title: f.title, note: f.note, sections: plan(f, units, groups) }));
}

export async function sittingTests(userId: string, examId: number, sittingId: string) {
  return db
    .select({ id: tests.id, status: tests.status, config: tests.config, questionIds: tests.questionIds })
    .from(tests)
    .where(and(eq(tests.userId, userId), eq(tests.examId, examId), sql`${tests.config}->'sitting'->>'id' = ${sittingId}`))
    .orderBy(asc(tests.id));
}

/** Where a sitting stands: its sections, the tests already taken, and the next section to open. */
export async function sittingState(userId: string, exam: { id: number; slug: string }, sitting: NonNullable<TestConfig["sitting"]>) {
  const [formats, taken] = await Promise.all([plannedFormats(exam), sittingTests(userId, exam.id, sitting.id)]);
  const format = formats.find((f) => f.key === sitting.format);
  if (!format) return null;
  const byIndex = new Map(taken.map((t) => [(t.config as TestConfig).sitting!.section, t]));
  const nextIndex = format.sections.findIndex((s, i) => s.available && !byIndex.has(i));
  return { format, byIndex, nextIndex };
}

/** Opens the next section of a sitting (or its unfinished one). Returns the test id, or null when the sitting is over. */
export async function openNextSection(userId: string, exam: Exam, formatKey: string, sittingId: string): Promise<number | null> {
  const state = await sittingState(userId, exam, { id: sittingId, format: formatKey, section: 0 });
  if (!state) return null;
  const open = [...state.byIndex.values()].find((t) => t.status === "in_progress");
  if (open) return open.id;
  if (state.nextIndex < 0) return null;
  const spec = EXAM_FORMATS[exam.slug]!.find((f) => f.key === formatKey)!.sections[state.nextIndex]!;
  const planned = state.format.sections[state.nextIndex]!;
  const { units } = await unitsAndCounts(exam.id);
  const ids = unitIdsFor(spec, units);
  const used = [...state.byIndex.values()].flatMap((t) => t.questionIds);
  const rows = await db
    .select({ id: questions.id })
    .from(questions)
    .where(
      and(
        eq(questions.examId, exam.id),
        eq(questions.status, "published"),
        isNull(questions.caseStudyId),
        ids ? or(inArray(questions.categoryId, ids), inArray(questions.subjectId, ids)) : undefined,
        used.length ? notInArray(questions.id, used) : undefined,
      ),
    )
    .orderBy(sql`random()`)
    .limit(planned.count);
  if (!rows.length) return null;
  const test = await createFixedTest(
    userId,
    exam,
    { count: rows.length, mode: "exam", pool: "all", randomizeOptions: true, timeLimitMin: planned.minutes, sitting: { id: sittingId, format: formatKey, section: state.nextIndex } },
    `${state.format.title}: ${planned.name}`,
    rows.map((r) => r.id),
    planned.minutes * 60,
  );
  return test.id;
}
