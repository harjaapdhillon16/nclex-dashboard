import "server-only";
import { and, eq, inArray, isNull, notInArray, sql, desc, asc, type SQL } from "drizzle-orm";
import { db } from "@/lib/db";
import { exams, questions, tests, testAnswers, results, taxonomy, caseStudies, bookmarks, enrollments, notes } from "@/lib/db/schema";
import type { TestKind } from "@/lib/db/schema";
import { grade, isAnswered, shuffleContent } from "@/lib/questions/grade";
import type { QuestionResponse, QuestionType, CaseSection } from "@/lib/questions/types";
import { estimate, type Bucket, type Breakdown } from "@/lib/scoring";
import { DIFFICULTY_B, initCat, updateCat, pickNext, rampDifficulty, readinessFromTheta, nextIsPretest, askedCount, seenIds, pickPretestPositions, timeoutDecision, type CatState } from "@/lib/adaptive";
import { getReadinessConfig, getReadinessOrder, expandReadinessOrder, READINESS_CAT } from "@/lib/access";
import { CAT_EXAM_COUNT, catExamTitle } from "@/lib/cat-exams";
import type { ScoringModel } from "@/lib/seed/catalog";
import { pinVersions, withPinnedVersions } from "@/lib/question-pins";
import { FOCUS_TAGS } from "@/lib/labels";

export type Exam = typeof exams.$inferSelect;
type Q = typeof questions.$inferSelect;

export type TestConfig = {
  categoryIds?: number[];
  subjectIds?: number[];
  systemIds?: number[];
  topicIds?: number[];
  difficulties?: string[];
  types?: string[];
  tags?: string[];
  count: number;
  mode: "tutor" | "timed" | "exam";
  pool?: "all" | "unused" | "incorrect" | "marked" | "unanswered";
  includeCases?: boolean;
  randomizeOptions?: boolean;
  timeLimitMin?: number | null;
  adaptive?: boolean;
  caseStudyId?: number;
  /** Spread the questions evenly across the selected subjects instead of drawing at random. */
  perSubject?: boolean;
  /** 1–6: run the fixed readiness exam with this number (questions tagged `readiness-exam-N`). */
  readinessSet?: number;
  /** 1–6: which CAT Readiness Exam this is. Each exam draws from its own slice of the bank (question id mod 6). */
  catExam?: number;
  /* Exam papers built by an admin */
  paperId?: number;
  negativeMark?: number;
  passPercent?: number | null;
  showResults?: "immediately" | "after_close" | "never";
  closesAt?: string | null;
  showRationale?: boolean;
  /** Set when this test is one section of a real-format exam (see lib/exam-sittings.ts). */
  sitting?: { id: string; format: string; section: number };
};

/** True while a paper's results are held back from the student. */
export function resultsHidden(cfg: TestConfig, now = Date.now()) {
  if (!cfg.paperId) return false;
  if (cfg.showResults === "never") return true;
  if (cfg.showResults === "after_close") return !cfg.closesAt || new Date(cfg.closesAt).getTime() > now;
  return false;
}

/* ------------------------------------------------------------------ */
/* Pool selection                                                      */
/* ------------------------------------------------------------------ */
function poolFilter(userId: string, pool: TestConfig["pool"]): SQL | undefined {
  switch (pool) {
    case "unused":
      return sql`${questions.id} NOT IN (SELECT question_id FROM test_answers WHERE user_id = ${userId} AND response IS NOT NULL)`;
    case "incorrect":
      return sql`${questions.id} IN (SELECT DISTINCT ON (question_id) question_id FROM test_answers WHERE user_id = ${userId} AND is_correct IS NOT NULL ORDER BY question_id, answered_at DESC NULLS LAST) AND ${questions.id} IN (SELECT question_id FROM (SELECT DISTINCT ON (question_id) question_id, is_correct FROM test_answers WHERE user_id = ${userId} AND is_correct IS NOT NULL ORDER BY question_id, answered_at DESC NULLS LAST) t WHERE t.is_correct = false)`;
    case "marked":
      return sql`(${questions.id} IN (SELECT question_id FROM bookmarks WHERE user_id = ${userId}) OR ${questions.id} IN (SELECT question_id FROM test_answers WHERE user_id = ${userId} AND marked = true))`;
    case "unanswered":
      return sql`${questions.id} IN (SELECT question_id FROM test_answers ta JOIN tests t ON t.id = ta.test_id WHERE ta.user_id = ${userId} AND ta.response IS NULL AND t.status = 'completed') AND ${questions.id} NOT IN (SELECT question_id FROM test_answers WHERE user_id = ${userId} AND response IS NOT NULL)`;
    default:
      return undefined;
  }
}

function baseConds(exam: Exam, cfg: TestConfig, userId: string, standalone = true) {
  const c: (SQL | undefined)[] = [eq(questions.examId, exam.id), eq(questions.status, "published")];
  if (standalone) c.push(isNull(questions.caseStudyId));
  if (cfg.categoryIds?.length) c.push(inArray(questions.categoryId, cfg.categoryIds));
  if (cfg.subjectIds?.length) c.push(inArray(questions.subjectId, cfg.subjectIds));
  if (cfg.systemIds?.length) c.push(inArray(questions.systemId, cfg.systemIds));
  if (cfg.topicIds?.length) c.push(inArray(questions.topicId, cfg.topicIds));
  if (cfg.difficulties?.length) c.push(inArray(questions.difficulty, cfg.difficulties));
  if (cfg.types?.length) c.push(inArray(questions.type, cfg.types));
  if (cfg.tags?.length) c.push(sql`${questions.tags} && ${sql.raw(`ARRAY[${cfg.tags.map((t) => `'${t.replace(/[^a-z0-9_]/gi, "")}'`).join(",")}]::text[]`)}`);
  if (cfg.catExam) c.push(sql`${questions.id} % ${CAT_EXAM_COUNT} = ${cfg.catExam - 1}`);
  c.push(poolFilter(userId, cfg.pool));
  return and(...c.filter(Boolean));
}

async function pickCaseQuestionIds(exam: Exam, cfg: TestConfig, n: number): Promise<number[][]> {
  if (n <= 0) return [];
  const conds: SQL[] = [eq(caseStudies.examId, exam.id), eq(caseStudies.status, "published")];
  if (cfg.categoryIds?.length) conds.push(inArray(caseStudies.categoryId, cfg.categoryIds));
  // A case study belongs to one subject / system / topic, so honour those filters too.
  if (cfg.subjectIds?.length) conds.push(inArray(caseStudies.subjectId, cfg.subjectIds));
  if (cfg.systemIds?.length) conds.push(inArray(caseStudies.systemId, cfg.systemIds));
  if (cfg.topicIds?.length) conds.push(inArray(caseStudies.topicId, cfg.topicIds));
  if (cfg.caseStudyId) conds.push(eq(caseStudies.id, cfg.caseStudyId));
  if (cfg.catExam) conds.push(sql`${caseStudies.id} % ${CAT_EXAM_COUNT} = ${cfg.catExam - 1}`);
  const cs = await db.select({ id: caseStudies.id }).from(caseStudies).where(and(...conds)).orderBy(sql`random()`).limit(n);
  const out: number[][] = [];
  for (const c of cs) {
    const qs = await db.select({ id: questions.id }).from(questions).where(and(eq(questions.caseStudyId, c.id), eq(questions.status, "published"))).orderBy(asc(questions.caseStep));
    if (qs.length) out.push(qs.map((q) => q.id));
  }
  return out;
}

const shuffle = <T,>(a: T[]) => {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
};

/** Interleave case-study blocks (kept contiguous) among standalone ids. */
function interleave(standalone: number[], blocks: number[][]) {
  const out = [...standalone];
  for (const b of blocks) {
    const at = Math.floor(Math.random() * (out.length + 1));
    out.splice(at, 0, ...b);
  }
  return out;
}

export async function availableCount(exam: Exam, cfg: TestConfig, userId: string) {
  const [{ n }] = await db.select({ n: sql<number>`count(*)::int` }).from(questions).where(baseConds(exam, cfg, userId));
  return n;
}

/* ------------------------------------------------------------------ */
/* Test creation                                                       */
/* ------------------------------------------------------------------ */
export async function createTest(userId: string, exam: Exam, kind: TestKind, cfg: TestConfig, name?: string) {
  let ids: number[] = [];
  let timeLimitSec: number | null = cfg.mode === "tutor" ? null : cfg.timeLimitMin ? cfg.timeLimitMin * 60 : null;
  let adaptive: CatState | null = null;

  if (kind === "case_study") {
    const blocks = await pickCaseQuestionIds(exam, { ...cfg, categoryIds: undefined }, 1);
    ids = blocks.flat();
  } else if (kind === "assessment") {
    ids = await buildBalanced(exam, userId, 100, true);
    timeLimitSec = cfg.mode === "tutor" ? null : (cfg.timeLimitMin ?? 150) * 60;
  } else if (kind === "mock" && cfg.adaptive && exam.questionTypes.length) {
    const cond = baseConds(exam, { ...cfg, count: 0 }, userId);
    const [[{ n: poolCount }], pool] = await Promise.all([
      db.select({ n: sql<number>`count(*)::int` }).from(questions).where(cond),
      db.select({ id: questions.id, difficulty: questions.difficulty, categoryId: questions.categoryId }).from(questions).where(cond).orderBy(sql`random()`).limit(500),
    ]);
    const maxQ = Math.min(exam.mockQuestionCount, poolCount);
    const minQ = Math.min(Math.max(Math.round(maxQ * 0.55), 10), maxQ);
    adaptive = initCat(minQ, maxQ, (exam.scoring as { passingStandard?: number }).passingStandard ?? 0);
    const weights = await categoryWeights(exam);
    const first = pickNext(adaptive, pool, weights);
    ids = first ? [first.id] : [];
    timeLimitSec = exam.durationMinutes * 60;
  } else if (kind === "mock") {
    ids = await buildBalanced(exam, userId, exam.mockQuestionCount, !!exam.features?.caseStudies);
    timeLimitSec = exam.durationMinutes * 60;
  } else if (kind === "readiness" && cfg.adaptive) {
    // The flagship readiness examination: a five-hour CAT that runs 85–150 items.
    // Like the real NCLEX-RN it contains three NGN unfolding case studies (6 linked items each) and 15 unscored
    // pretest items; the case studies open the exam and the adaptive engine then selects standalone items.
    const readiness = await getReadinessConfig();
    const caseBlocks = await pickCaseQuestionIds(exam, { count: 0, mode: "exam" }, 3);
    const caseIds = caseBlocks.flat();
    const cond = baseConds(exam, { ...cfg, count: 0 }, userId);
    const [[{ n: poolCount }], pool] = await Promise.all([
      db.select({ n: sql<number>`count(*)::int` }).from(questions).where(cond),
      db.select({ id: questions.id, difficulty: questions.difficulty, categoryId: questions.categoryId }).from(questions).where(cond).orderBy(sql`random()`).limit(500),
    ]);
    const maxQ = Math.min(readiness.max, poolCount + caseIds.length);
    const minQ = Math.min(readiness.min, maxQ);
    const ramp = expandReadinessOrder(await getReadinessOrder());
    adaptive = initCat(minQ, maxQ, (exam.scoring as { passingStandard?: number }).passingStandard ?? 0, {
      pretest: pickPretestPositions(15, caseIds.length + 1, minQ),
      ramp: ramp.length ? ramp : undefined,
      rampFrom: caseIds.length,
    });
    const weights = await categoryWeights(exam);
    // The first standalone item sits after the case block, so pick it as item caseIds.length + 1.
    const first = pickNext({ ...adaptive, asked: caseIds.length }, pool, weights);
    ids = [...caseIds, ...(first ? [first.id] : [])];
    timeLimitSec = readiness.minutes * 60;
    name = name ?? (cfg.catExam ? catExamTitle(cfg.catExam) : READINESS_CAT.title);
  } else if (kind === "readiness" && cfg.readinessSet) {
    // Fixed exam: every question carrying this exam's tag, in a fresh random order each attempt.
    const set = Math.trunc(cfg.readinessSet);
    const rows = await db.select({ id: questions.id }).from(questions).where(and(eq(questions.examId, exam.id), eq(questions.status, "published"), isNull(questions.caseStudyId), sql`${questions.tags} @> ARRAY[${`readiness-exam-${set}`}]::text[]`));
    ids = shuffle(rows.map((r) => r.id));
    timeLimitSec = cfg.mode === "tutor" ? null : (cfg.timeLimitMin ?? Math.ceil(ids.length * 1.5)) * 60;
    name = name ?? `Readiness Checkpoint ${set}`;
  } else if (kind === "diagnostic" || kind === "readiness") {
    ids = await buildBalanced(exam, userId, kind === "diagnostic" ? 30 : 60, false);
    timeLimitSec = cfg.mode === "tutor" ? null : ids.length * 90;
  } else {
    if (kind === "weak") {
      const weak = await weakTopicIds(userId, exam.id);
      cfg = { ...cfg, topicIds: weak.length ? weak : cfg.topicIds };
    }
    const caseBlocks = cfg.includeCases && cfg.count >= 10 ? await pickCaseQuestionIds(exam, cfg, Math.max(1, Math.floor(cfg.count / 25))) : [];
    const caseN = caseBlocks.reduce((a, b) => a + b.length, 0);
    const want = Math.max(0, cfg.count - caseN);
    let standalone: number[] = [];
    if (cfg.perSubject && (cfg.subjectIds?.length ?? 0) > 1) {
      // Even split across the chosen subjects; any shortfall (a small subject) is topped up from the others.
      const subs = cfg.subjectIds!;
      const quota = Math.ceil(want / subs.length);
      const picked = new Set<number>();
      for (const sid of subs) {
        const r = await db.select({ id: questions.id }).from(questions).where(baseConds(exam, { ...cfg, subjectIds: [sid] }, userId)).orderBy(sql`random()`).limit(quota);
        r.forEach((x) => picked.add(x.id));
      }
      if (picked.size < want) {
        const extra = await db.select({ id: questions.id }).from(questions).where(baseConds(exam, cfg, userId)).orderBy(sql`random()`).limit(want * 2);
        for (const x of extra) if (picked.size < want) picked.add(x.id);
      }
      standalone = shuffle([...picked]).slice(0, want);
    } else {
      const rows = await db.select({ id: questions.id }).from(questions).where(baseConds(exam, cfg, userId)).orderBy(sql`random()`).limit(want);
      standalone = rows.map((r) => r.id);
    }
    ids = interleave(standalone, caseBlocks);
    if (cfg.mode === "timed" && !timeLimitSec) timeLimitSec = Math.max(ids.length, 1) * 90;
  }

  if (!ids.length) return null;
  let autoName: string | undefined;
  if (!name && kind === "custom" && cfg.subjectIds?.length) {
    const names = await taxonomyNames(exam.id);
    const picked = cfg.subjectIds.map((id) => names.get(id)?.name).filter(Boolean) as string[];
    if (picked.length) autoName = `Custom test: ${picked.slice(0, 3).join(", ")}${picked.length > 3 ? ` +${picked.length - 3}` : ""}`;
  }
  const label =
    name ?? autoName ??
    ({ custom: "Custom test", tutorial: "Practice set", topic: "Topic test", system: "System test", incorrect: "Incorrect questions", marked: "Marked questions", unanswered: "Unanswered questions", weak: "Weak-area test", assessment: "100-Question Assessment", mock: cfg.adaptive ? "Adaptive mock exam" : "Full-length mock exam", adaptive: "Adaptive test", diagnostic: "Diagnostic assessment", readiness: cfg.adaptive ? "NCLEX-RN Readiness Examination" : "Readiness assessment", case_study: "Case study" } as Record<TestKind, string>)[kind];

  return insertTest({ userId, examId: exam.id, name: label, kind, mode: cfg.mode, config: cfg, questionIds: ids, timeLimitSec, adaptive });
}

/** Creates a timed test from an exact list of questions. */
export function createFixedTest(userId: string, exam: Exam, cfg: TestConfig, name: string, ids: number[], timeLimitSec: number) {
  return insertTest({ userId, examId: exam.id, name, kind: "custom", mode: cfg.mode, config: cfg, questionIds: ids, timeLimitSec, adaptive: null });
}

async function insertTest(values: typeof tests.$inferInsert) {
  const { userId, examId } = values;
  const [row] = await db.insert(tests).values(values).returning();
  await db.insert(testAnswers).values(values.questionIds.map((qid, i) => ({ testId: row.id, userId, questionId: qid, position: i })));
  await pinVersions(row.id);
  await db.update(enrollments).set({ lastActiveAt: new Date() }).where(and(eq(enrollments.userId, userId), eq(enrollments.examId, examId)));
  return row;
}

const weightCache = new Map<number, { at: number; weights: Record<string, number> }>();
const examCache = new Map<number, { at: number; exam: Exam }>();
async function categoryWeights(exam: Exam) {
  const cached = weightCache.get(exam.id);
  if (cached && Date.now() - cached.at < 60_000) return cached.weights;
  const kind = exam.axes.includes("category") ? "category" : "section";
  const cats = await db.select().from(taxonomy).where(and(eq(taxonomy.examId, exam.id), eq(taxonomy.kind, kind)));
  const weights = Object.fromEntries(cats.map((c) => [String(c.id), c.weight ?? 1]));
  weightCache.set(exam.id, { at: Date.now(), weights });
  return weights;
}

/**
 * Adaptive item selection against the database, one category at a time. The old
 * implementation loaded the entire pool on every answer, which is unnecessary and
 * slow on a remote database. Here we only fetch a small random sample from the
 * most under-represented category and pick the item closest to the ability estimate.
 */
async function pickNextFromDb(state: CatState, exam: Exam, cfg: TestConfig, userId: string): Promise<Q | null> {
  const weights = await categoryWeights(exam);
  const used = seenIds(state);
  const totalW = Object.values(weights).reduce((a, b) => a + b, 0) || 1;
  const n = askedCount(state) + 1;
  const deficit = (cat: string) => ((weights[cat] ?? 0) / totalW) * n - (state.categoryCounts[cat] ?? 0);
  const ordered = Object.keys(weights).sort((a, b) => deficit(b) - deficit(a));
  const notUsed = used.length ? notInArray(questions.id, used) : undefined;
  if (nextIsPretest(state)) {
    // Unscored pretest item: any unseen standalone question, chosen at random (it does not depend on ability).
    const [pre] = await db.select().from(questions).where(and(baseConds(exam, { ...cfg, pool: "all", count: 0 }, userId), notUsed)).orderBy(sql`random()`).limit(1);
    if (pre) return pre;
  }
  // Admin's opening difficulty order: serve that level first (any category if the blueprint's pick has none), then go adaptive.
  const target = rampDifficulty(state);
  for (const level of target ? [target, undefined] : [undefined]) {
    for (const cat of ordered) {
      const categoryId = Number(cat);
      if (!Number.isFinite(categoryId)) continue;
      const sample = await db
        .select()
        .from(questions)
        .where(and(baseConds(exam, { ...cfg, pool: "all", count: 0 }, userId), eq(questions.categoryId, categoryId), level ? eq(questions.difficulty, level) : undefined, notUsed))
        .orderBy(sql`random()`)
        .limit(24);
      if (!sample.length) continue;
      sample.sort((a, b) => Math.abs((DIFFICULTY_B[a.difficulty] ?? 0) - state.theta) - Math.abs((DIFFICULTY_B[b.difficulty] ?? 0) - state.theta) || Math.random() - 0.5);
      return sample[0]!;
    }
  }
  const [fallback] = await db
    .select()
    .from(questions)
    .where(and(baseConds(exam, { ...cfg, pool: "all", count: 0 }, userId), notUsed))
    .orderBy(sql`random()`)
    .limit(1);
  return fallback ?? null;
}

/** Blueprint-balanced selection across categories/sections, with a type mix and optional case studies. */
async function buildBalanced(exam: Exam, userId: string, total: number, withCases: boolean) {
  const caseBlocks = withCases ? await pickCaseQuestionIds(exam, { count: 0, mode: "exam" }, total >= 100 ? 2 : 1) : [];
  const caseN = caseBlocks.reduce((a, b) => a + b.length, 0);
  const need = Math.max(0, total - caseN);
  const weights = await categoryWeights(exam);
  const pool = await db
    .select({ id: questions.id, categoryId: questions.categoryId, type: questions.type })
    .from(questions)
    .where(and(eq(questions.examId, exam.id), eq(questions.status, "published"), isNull(questions.caseStudyId)))
    .orderBy(sql`random()`)
    .limit(Math.max(need * 4, 600));
  const byCat = new Map<string, typeof pool>();
  for (const q of pool) {
    const k = String(q.categoryId);
    const arr = byCat.get(k);
    if (arr) arr.push(q);
    else byCat.set(k, [q]);
  }
  const totalW = Object.values(weights).reduce((a, b) => a + b, 0) || 1;
  const chosen = new Set<number>();
  for (const [cat, w] of Object.entries(weights)) {
    const quota = Math.round((w / totalW) * need);
    // prefer type variety: round-robin across types inside the category
    const qs = byCat.get(cat) ?? [];
    const byType = new Map<string, number[]>();
    for (const q of qs) {
      const arr = byType.get(q.type);
      if (arr) arr.push(q.id);
      else byType.set(q.type, [q.id]);
    }
    const lanes = [...byType.values()];
    let taken = 0;
    while (taken < quota && lanes.some((l) => l.length)) {
      for (const l of lanes) {
        if (taken >= quota) break;
        const id = l.shift();
        if (id != null) {
          chosen.add(id);
          taken++;
        }
      }
    }
  }
  for (const q of pool) if (chosen.size < need && !chosen.has(q.id)) chosen.add(q.id); // top-up when a category is short
  return interleave(shuffle([...chosen]).slice(0, need), caseBlocks);
}

export async function weakTopicIds(userId: string, examId: number) {
  const rows = await db.execute<{ topic_id: number }>(sql`
    SELECT q.topic_id FROM test_answers ta JOIN questions q ON q.id = ta.question_id
    WHERE ta.user_id = ${userId} AND q.exam_id = ${examId} AND ta.is_correct IS NOT NULL AND q.topic_id IS NOT NULL
    GROUP BY q.topic_id HAVING count(*) >= 1 AND avg(CASE WHEN ta.is_correct THEN 1.0 ELSE 0 END) < 0.65
    ORDER BY avg(CASE WHEN ta.is_correct THEN 1.0 ELSE 0 END) ASC LIMIT 8`);
  return rows.rows.map((r) => Number(r.topic_id));
}

/* ------------------------------------------------------------------ */
/* Delivery (sanitised — never leaks answer keys before reveal)       */
/* ------------------------------------------------------------------ */
export type ClientQuestion = {
  id: number;
  code: string;
  type: QuestionType;
  difficulty: string;
  stem: string;
  scenario: string | null;
  patient: unknown;
  exhibit: unknown;
  imageUrl: string | null;
  imageUrls: string[];
  content: unknown;
  category?: string;
  topic?: string;
  caseStudyId: number | null;
  caseStep: number | null;
  ncjmmStep: string | null;
  /** Admin-generated translations of the question text only (never the answer or rationale). */
  translations?: Record<string, { language: string; stem: string; scenario: string | null; content: unknown }>;
};
export type Reveal = {
  answer: unknown;
  rationale: string;
  optionExplanations: unknown;
  extras: unknown;
  isCorrect: boolean | null;
  score: number | null;
  maxScore: number | null;
  feedback?: unknown;
};
export type ClientCase = { id: number; title: string; summary: string; patient: unknown; sections: CaseSection[] };

export async function taxonomyNames(examId: number) {
  const rows = await db.select({ id: taxonomy.id, name: taxonomy.name, kind: taxonomy.kind }).from(taxonomy).where(eq(taxonomy.examId, examId));
  return new Map(rows.map((r) => [r.id, r]));
}

export function sanitize(q: Q, names: Map<number, { name: string }>, randomize: boolean, seed: number): ClientQuestion {
  return {
    id: q.id, code: q.code, type: q.type as QuestionType, difficulty: q.difficulty, stem: q.stem, scenario: q.scenario, patient: q.patient, exhibit: q.exhibit, imageUrl: q.imageUrl, imageUrls: q.imageUrls ?? [],
    content: randomize ? shuffleContent(q.type as QuestionType, q.content as never, seed) : q.content,
    category: q.categoryId ? names.get(q.categoryId)?.name : undefined,
    topic: q.topicId ? names.get(q.topicId)?.name : undefined,
    caseStudyId: q.caseStudyId, caseStep: q.caseStep, ncjmmStep: q.ncjmmStep,
    translations: clientTranslations(q, randomize, seed),
  };
}
function clientTranslations(q: Q, randomize: boolean, seed: number): ClientQuestion["translations"] {
  const all = ((q.extras ?? {}) as { translations?: Record<string, { language: string; stem: string; scenario: string | null; content: unknown }> }).translations;
  if (!all || !Object.keys(all).length) return undefined;
  return Object.fromEntries(
    Object.entries(all).map(([code, t]) => [
      code,
      { language: t.language, stem: t.stem, scenario: t.scenario ?? null, content: randomize ? shuffleContent(q.type as QuestionType, t.content as never, seed) : t.content },
    ]),
  );
}
export const revealOf = (q: Q, a?: { isCorrect: boolean | null; score: number | null; maxScore: number | null; feedback?: unknown }): Reveal => ({
  answer: q.answer, rationale: q.rationale, optionExplanations: q.optionExplanations, extras: q.extras,
  isCorrect: a?.isCorrect ?? null, score: a?.score ?? null, maxScore: a?.maxScore ?? null, feedback: a?.feedback,
});

const hideRationale = (r: Reveal, cfg: TestConfig): Reveal => (cfg.showRationale === false ? { ...r, rationale: "", optionExplanations: null, extras: null } : r);

/** Case sections visible at a given step — progressive disclosure enforced server-side. */
export async function caseFor(caseStudyId: number, upToStep: number): Promise<ClientCase | null> {
  const [cs] = await db.select().from(caseStudies).where(eq(caseStudies.id, caseStudyId));
  if (!cs) return null;
  return { id: cs.id, title: cs.title, summary: cs.summary, patient: cs.patient, sections: (cs.sections as CaseSection[]).filter((s) => s.revealAt <= upToStep) };
}

export async function loadRunner(testId: number, userId: string) {
  const [t] = await db.select().from(tests).where(and(eq(tests.id, testId), eq(tests.userId, userId)));
  if (!t) return null;
  const [exam] = await db.select().from(exams).where(eq(exams.id, t.examId));
  const answers = await db.select().from(testAnswers).where(eq(testAnswers.testId, t.id)).orderBy(asc(testAnswers.position));
  const qs = await withPinnedVersions(t.questionIds.length ? await db.select().from(questions).where(inArray(questions.id, t.questionIds)) : [], answers);
  const qmap = new Map(qs.map((q) => [q.id, q]));
  const names = await taxonomyNames(exam.id);
  const cfg = t.config as TestConfig;
  const done = t.status === "completed";
  const hidden = resultsHidden(cfg);
  const bm = await db.select({ q: bookmarks.questionId }).from(bookmarks).where(eq(bookmarks.userId, userId));
  const bms = new Set(bm.map((b) => b.q));
  const ns = t.questionIds.length ? await db.select().from(notes).where(and(eq(notes.userId, userId), inArray(notes.questionId, t.questionIds))) : [];
  const nmap = new Map(ns.map((n) => [n.questionId, n.body]));

  const items = t.questionIds.map((qid, i) => {
    const q = qmap.get(qid)!;
    const a = answers.find((x) => x.questionId === qid);
    const show = !hidden && (done || (t.mode === "tutor" && a?.submitted));
    return {
      position: i,
      question: sanitize(q, names, cfg.randomizeOptions !== false, t.id * 7919 + qid),
      response: (a?.response as QuestionResponse | null) ?? null,
      submitted: !!a?.submitted,
      marked: !!a?.marked,
      timeSpentSec: a?.timeSpentSec ?? 0,
      bookmarked: bms.has(qid),
      note: nmap.get(qid) ?? "",
      reveal: show ? hideRationale(revealOf(q, a ? { isCorrect: a.isCorrect, score: a.score, maxScore: a.maxScore, feedback: a.feedback } : undefined), cfg) : null,
    };
  });
  // case data per case id, revealed up to the furthest step the student has reached (or all once done)
  const caseIds = [...new Set(items.map((x) => x.question.caseStudyId).filter((x): x is number => x != null))];
  const cases: Record<number, ClientCase> = {};
  for (const cid of caseIds) {
    const steps = items.filter((x) => x.question.caseStudyId === cid);
    const reached = done ? 99 : Math.max(...steps.filter((s) => s.position <= t.currentIndex).map((s) => s.question.caseStep ?? 1), 1);
    const c = await caseFor(cid, reached);
    if (c) cases[cid] = c;
  }
  return { test: t, exam, items, cases };
}

/* ------------------------------------------------------------------ */
/* Answering                                                           */
/* ------------------------------------------------------------------ */
export async function saveAnswer(userId: string, testId: number, questionId: number, input: { response?: QuestionResponse | null; timeSpentSec?: number; marked?: boolean; submit?: boolean; currentIndex?: number; elapsedSec?: number }) {
  const [t] = await db.select().from(tests).where(and(eq(tests.id, testId), eq(tests.userId, userId)));
  if (!t || t.status !== "in_progress") throw new Error("Test is not active");
  if (!t.questionIds.includes(questionId)) throw new Error("Question not in test");
  const cfg = t.config as TestConfig;
  let a: typeof testAnswers.$inferSelect | undefined;
  if (!cfg.adaptive) {
    [a] = await db.select().from(testAnswers).where(and(eq(testAnswers.testId, testId), eq(testAnswers.questionId, questionId)));
  }
  if (a?.submitted && input.response !== undefined && t.mode === "tutor") throw new Error("Already submitted");
  if (cfg.adaptive && a?.submitted && input.response !== undefined) throw new Error("Adaptive tests do not allow changing answers");

  const patch: Partial<typeof testAnswers.$inferInsert> = {};
  if (input.response !== undefined) {
    patch.response = input.response;
    patch.answeredAt = new Date();
  }
  if (input.timeSpentSec !== undefined) patch.timeSpentSec = Math.max(0, Math.min(input.timeSpentSec, 60 * 60 * 3));
  if (input.marked !== undefined) patch.marked = input.marked;

  let reveal: Reveal | null = null;
  let appended: ClientQuestion | null = null;
  let nextPosition: number | null = null;
  let adaptiveState: CatState | null = null;
  let adaptiveIds: number[] | null = null;
  let finished = false;
  const [current] = await db.select().from(questions).where(eq(questions.id, questionId));
  const pinned = a ?? (await db.select({ questionId: testAnswers.questionId, questionVersion: testAnswers.questionVersion }).from(testAnswers).where(and(eq(testAnswers.testId, testId), eq(testAnswers.questionId, questionId))))[0];
  const [q] = await withPinnedVersions([current], pinned ? [pinned] : []);

  if (input.submit) {
    const resp = input.response !== undefined ? input.response : (a?.response as QuestionResponse | null);
    const g = grade(q.type as QuestionType, q.content as never, q.answer as never, resp);
    Object.assign(patch, { submitted: true, isCorrect: isAnswered(resp) ? g.isCorrect : g.isCorrect === null ? null : false, score: g.score, maxScore: g.maxScore });
    if ((q.type === "writing" || q.type === "speaking") && resp?.kind === "text" && resp.text.trim()) {
      patch.feedback = await productiveFeedback(t.examId, q, resp.text);
    }
    if (t.mode === "tutor") reveal = revealOf(q, { isCorrect: patch.isCorrect ?? null, score: patch.score ?? null, maxScore: patch.maxScore ?? null, feedback: patch.feedback });

    // adaptive: update ability and append next item
    if (cfg.adaptive && t.adaptive) {
      const before = t.adaptive as CatState;
      // Unscored pretest items count toward the length but never move the ability estimate.
      let state = updateCat(before, q.id, q.difficulty, (patch.maxScore ?? 1) > 0 && (patch.score ?? 0) / (patch.maxScore ?? 1) >= 0.999 ? 1 : 0, String(q.categoryId), !nextIsPretest(before));
      const cachedExam = examCache.get(t.examId);
      const exam = cachedExam && Date.now() - cachedExam.at < 60_000 ? cachedExam.exam : (await db.select().from(exams).where(eq(exams.id, t.examId)))[0]!;
      if (!cachedExam || Date.now() - cachedExam.at >= 60_000) examCache.set(t.examId, { at: Date.now(), exam });
      let ids = t.questionIds;
      const position = t.questionIds.indexOf(q.id);
      if (!state.done && position >= 0 && position + 1 < t.questionIds.length) {
        // The next item is already queued (the opening case-study block). Move to it
        // without appending a new adaptive item out of order.
        nextPosition = position + 1;
      } else if (!state.done) {
        const next = await pickNextFromDb(state, exam, cfg, userId);
        if (next) {
          ids = [...ids, next.id];
          await db.insert(testAnswers).values({ testId, userId, questionId: next.id, position: ids.length - 1, questionVersion: next.version });
          appended = sanitize(next, new Map(), cfg.randomizeOptions !== false, t.id * 7919 + next.id);
        } else state = { ...state, done: true, stop: "pool", decision: state.decision ?? (state.theta > state.passingStandard ? "above" : "below") };
      }
      adaptiveState = state;
      adaptiveIds = ids;
      finished = state.done;
    }
  }
  if (Object.keys(patch).length) await db.update(testAnswers).set(patch).where(and(eq(testAnswers.testId, testId), eq(testAnswers.questionId, questionId)));
  const tp: Partial<typeof tests.$inferInsert> = {};
  if (adaptiveState) tp.adaptive = adaptiveState;
  if (adaptiveIds) tp.questionIds = adaptiveIds;
  // A CAT always advances to the newly appended item; the client's old index would
  // otherwise reopen the answered item after a refresh or resume.
  if (cfg.adaptive) {
    if (nextPosition != null) tp.currentIndex = nextPosition;
    else if (appended) tp.currentIndex = t.questionIds.length;
  } else if (input.currentIndex !== undefined) {
    tp.currentIndex = input.currentIndex;
  }
  if (input.elapsedSec !== undefined) tp.elapsedSec = input.elapsedSec;
  if (Object.keys(tp).length) await db.update(tests).set(tp).where(eq(tests.id, testId));

  // reveal more of a case study as the student advances
  let caseUpdate: ClientCase | null = null;
  const upcoming = nextPosition ?? input.currentIndex;
  if (q.caseStudyId && upcoming !== undefined) {
    const nextQid = t.questionIds[upcoming];
    const [nq] = nextQid ? await db.select({ caseStudyId: questions.caseStudyId, caseStep: questions.caseStep }).from(questions).where(eq(questions.id, nextQid)) : [];
    if (nq?.caseStudyId === q.caseStudyId) caseUpdate = await caseFor(q.caseStudyId, nq.caseStep ?? 1);
  }
  return { reveal, appended, nextPosition, finished, caseUpdate };
}

async function productiveFeedback(examId: number, q: Q, text: string) {
  const { evaluateProductive } = await import("@/lib/ai");
  const [exam] = await db.select().from(exams).where(eq(exams.id, examId));
  const c = q.content as { prompt?: string; rubric?: string[]; minWords?: number };
  try {
    return await evaluateProductive({ examName: exam.name, scoringType: (exam.scoring as ScoringModel).type, kind: q.type as "writing" | "speaking", prompt: `${q.stem}\n${c.prompt ?? ""}\n${q.scenario ?? ""}`, rubric: c.rubric, response: text, minWords: c.minWords });
  } catch (e) {
    return { engine: "error", error: (e as Error).message };
  }
}

/* ------------------------------------------------------------------ */
/* Finishing & results                                                 */
/* ------------------------------------------------------------------ */
const bump = (m: Record<string, Bucket>, k: string | undefined, ok: boolean, pts: number, max: number, time: number) => {
  if (!k) return;
  const b = (m[k] ??= { correct: 0, total: 0, points: 0, max: 0, time: 0 });
  b.total++;
  if (ok) b.correct++;
  b.points += pts;
  b.max += max;
  b.time += time;
};

export async function finishTest(userId: string, testId: number, elapsedSec?: number) {
  const [t] = await db.select().from(tests).where(and(eq(tests.id, testId), eq(tests.userId, userId)));
  if (!t) throw new Error("Not found");
  if (t.status === "completed") return t.id;
  const [exam] = await db.select().from(exams).where(eq(exams.id, t.examId));
  const answers = await db.select().from(testAnswers).where(eq(testAnswers.testId, testId)).orderBy(asc(testAnswers.position));
  const qs = await withPinnedVersions(await db.select().from(questions).where(inArray(questions.id, answers.map((a) => a.questionId))), answers);
  const qmap = new Map(qs.map((q) => [q.id, q]));
  const names = await taxonomyNames(exam.id);
  const nm = (id: number | null) => (id ? names.get(id)?.name : undefined);

  const bd: Breakdown = { category: {}, subject: {}, system: {}, topic: {}, type: {}, difficulty: {}, tag: {}, ncjmm: {}, caseStudy: {} };
  let correct = 0, incorrect = 0, unanswered = 0, pts = 0, maxPts = 0, totalTime = 0, wPts = 0, wMax = 0;
  let penalty = 0; // negative marking on exam papers
  const productive: number[] = [];
  const timeline: { pos: number; time: number; correct: boolean | null }[] = [];
  const DW: Record<string, number> = { easy: 0.7, moderate: 1, difficult: 1.3, advanced: 1.6, challenge: 2 };

  for (const a of answers) {
    const q = qmap.get(a.questionId);
    if (!q) continue;
    let { isCorrect, score, maxScore, feedback } = a;
    const resp = a.response as QuestionResponse | null;
    if (!a.submitted) {
      const g = grade(q.type as QuestionType, q.content as never, q.answer as never, resp);
      isCorrect = isAnswered(resp) ? g.isCorrect : g.isCorrect === null ? null : false;
      score = g.score;
      maxScore = g.maxScore;
      if ((q.type === "writing" || q.type === "speaking") && resp?.kind === "text" && resp.text.trim()) feedback = await productiveFeedback(exam.id, q, resp.text);
      await db.update(testAnswers).set({ submitted: true, isCorrect, score, maxScore, feedback }).where(eq(testAnswers.id, a.id));
    }
    const answered = isAnswered(resp);
    if (!answered) unanswered++;
    else if (isCorrect) correct++;
    else if (isCorrect === false) incorrect++;
    const fbN = (feedback as { normalized?: number } | null)?.normalized;
    if (typeof fbN === "number") {
      productive.push(fbN);
      if (fbN >= 0.6) correct++;
      else incorrect++;
    }
    const p = score ?? 0, m = maxScore ?? 0;
    if (answered && isCorrect === false && (t.config as TestConfig).negativeMark) penalty += m * (t.config as TestConfig).negativeMark!;
    pts += p;
    maxPts += m;
    wPts += p * (DW[q.difficulty] ?? 1);
    wMax += m * (DW[q.difficulty] ?? 1);
    totalTime += a.timeSpentSec;
    const ok = !!isCorrect || (typeof fbN === "number" && fbN >= 0.6);
    const effP = typeof fbN === "number" ? fbN : p;
    const effM = typeof fbN === "number" ? 1 : m;
    bump(bd.category, nm(q.categoryId), ok, effP, effM, a.timeSpentSec);
    bump(bd.subject, nm(q.subjectId), ok, effP, effM, a.timeSpentSec);
    bump(bd.system, nm(q.systemId), ok, effP, effM, a.timeSpentSec);
    bump(bd.topic, nm(q.topicId), ok, effP, effM, a.timeSpentSec);
    bump(bd.type, q.type, ok, effP, effM, a.timeSpentSec);
    bump(bd.difficulty, q.difficulty, ok, effP, effM, a.timeSpentSec);
    for (const tag of q.tags) bump(bd.tag, tag, ok, effP, effM, a.timeSpentSec);
    if (q.ncjmmStep) bump(bd.ncjmm, q.ncjmmStep, ok, effP, effM, a.timeSpentSec);
    bump(bd.caseStudy, q.caseStudyId ? "Case study items" : "Standalone items", ok, effP, effM, a.timeSpentSec);
    timeline.push({ pos: a.position, time: a.timeSpentSec, correct: answered ? isCorrect : null });
  }
  const total = answers.length;
  const percent = maxPts > 0 ? (pts / maxPts) * 100 : total ? (correct / total) * 100 : 0;
  const model = exam.scoring as ScoringModel;
  const sectionKey = exam.axes.includes("category") ? bd.category : Object.keys(bd.category).length ? bd.category : bd.subject;
  const est = estimate(model, percent / 100, { difficultyWeighted: wMax ? wPts / wMax : undefined, sections: sectionKey, productive });
  if (t.adaptive) {
    let s = t.adaptive as CatState;
    if (!s.done) {
      // Ended by the student or by the clock before a stopping rule fired: apply the run-out-of-time rule
      // (decision from the last 60 scored items; fewer than the minimum length is an incomplete exam).
      const td = timeoutDecision(s);
      s = { ...s, done: true, decision: td.decision, stop: "time", theta: td.theta, se: td.se };
      await db.update(tests).set({ adaptive: s }).where(eq(tests.id, testId));
    }
    const r = readinessFromTheta(s.theta, s.se, s.passingStandard);
    const asked = askedCount(s);
    const short = asked < s.min;
    const why = s.stop === "confidence" ? `ended at item ${asked} because the engine was 95% confident of the outcome` : s.stop === "max-length" ? `reached the ${s.max}-item maximum` : s.stop === "pool" ? "ran out of eligible questions" : short ? `ended early at item ${asked}, below the ${s.min}-item minimum, so the exam is incomplete` : `ended by the clock at item ${asked}; the run-out-of-time rule used your last 60 scored items`;
    est.detail = `Adaptive simulation: ${asked} items (${s.history.length} scored, ${asked - s.history.length} unscored pretest) — ${why}. Ability estimate ${s.theta.toFixed(2)} (SE ${s.se.toFixed(2)}). ${s.decision === "above" ? "Performance stayed above" : "Performance stayed below"} the simulated passing standard — estimated likelihood ${(r.probability * 100).toFixed(0)}%. Educational simulation only.`;
    est.headline = short ? "Incomplete exam" : `${r.level} readiness`;
  }
  const topics = Object.entries(bd.topic).map(([name, b]) => ({ name, pct: b.max ? b.points / b.max : b.correct / b.total, total: b.total }));
  const weak = topics.filter((x) => x.pct < 0.65).sort((a, b) => a.pct - b.pct).slice(0, 5);
  const strong = topics.filter((x) => x.pct >= 0.8).sort((a, b) => b.pct - a.pct).slice(0, 5);
  const recommendations = {
    weakTopics: weak.map((w) => w.name),
    strongTopics: strong.map((s) => s.name),
    nextTest: weak.length ? "Weak-area test focusing on: " + weak.map((w) => w.name).slice(0, 3).join(", ") : percent >= 75 ? "Take a timed mixed test or full-length mock exam" : "Repeat a tutor-mode practice set on missed topics",
    plan: buildPlan(weak.map((w) => w.name), percent),
  };
  const pcfg = t.config as TestConfig;
  let netPercent: number | null = null;
  let passed: boolean | null = null;
  if (pcfg.paperId) {
    netPercent = maxPts > 0 ? (Math.max(0, pts - penalty) / maxPts) * 100 : percent;
    passed = pcfg.passPercent != null ? netPercent >= pcfg.passPercent : null;
    est.headline = passed == null ? `${Math.round(netPercent)}%` : passed ? `Passed · ${Math.round(netPercent)}%` : `Not passed · ${Math.round(netPercent)}%`;
    est.detail = [
      penalty ? `Negative marking took off ${penalty.toFixed(2)} of ${maxPts} marks (raw ${percent.toFixed(1)}%).` : "",
      pcfg.passPercent != null ? `Pass mark ${pcfg.passPercent}%.` : "",
    ].filter(Boolean).join(" ") || est.detail;
  }
  await db.update(tests).set({ status: "completed", completedAt: new Date(), elapsedSec: elapsedSec ?? t.elapsedSec }).where(eq(tests.id, testId));
  await db.insert(results).values({
    netPercent, passed,
    testId, userId, examId: exam.id, total, correct, incorrect, unanswered, percent, pointsEarned: pts, pointsPossible: maxPts,
    totalTimeSec: totalTime, avgTimeSec: total ? totalTime / total : 0, breakdown: { ...bd, timeline }, estimate: est, recommendations,
  }).onConflictDoNothing();
  return testId;
}

function buildPlan(weak: string[], percent: number) {
  const days = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"];
  const focus = weak.length ? weak : ["Mixed review"];
  return days.map((d, i) => ({
    day: d,
    task: i === 6 ? "Timed mixed test (50 questions) and review every rationale" : i % 3 === 2 ? `Flashcards + notes: ${focus[i % focus.length]}` : `Tutor-mode set (25 Q): ${focus[i % focus.length]}`,
    target: percent < 60 ? "Accuracy ≥ 60%" : "Accuracy ≥ 75%",
  }));
}

/* ------------------------------------------------------------------ */
/* Analytics                                                           */
/* ------------------------------------------------------------------ */
export async function examAnalytics(userId: string, examId: number) {
  const byKind = async (col: "category_id" | "subject_id" | "topic_id" | "system_id") =>
    (await db.execute<{ name: string; total: number; correct: number }>(sql`
      SELECT tx.name, count(*)::int total, count(*) FILTER (WHERE ta.is_correct)::int correct
      FROM test_answers ta JOIN questions q ON q.id = ta.question_id JOIN taxonomy tx ON tx.id = ${sql.raw("q." + col)}
      WHERE ta.user_id = ${userId} AND q.exam_id = ${examId} AND ta.submitted = true AND ta.response IS NOT NULL
      GROUP BY tx.name ORDER BY tx.name`)).rows;
  // All independent, so they go to the database at once instead of one after another.
  const [[{ totalQ }], stats, daily, byTypeRes, readinessRes, recent, recentTests, [{ marked }], daysRes, categories, topics, subjects, systems] = await Promise.all([
    db.select({ totalQ: sql<number>`count(*)::int` }).from(questions).where(and(eq(questions.examId, examId), eq(questions.status, "published"))),
    db.execute<{ attempted: number; answered: number; correct: number; incorrect: number; avg_time: number; today: number; distinct_q: number }>(sql`
      SELECT count(*)::int attempted,
        count(*) FILTER (WHERE ta.response IS NOT NULL)::int answered,
        count(*) FILTER (WHERE ta.is_correct)::int correct,
        count(*) FILTER (WHERE ta.is_correct = false AND ta.response IS NOT NULL)::int incorrect,
        coalesce(avg(ta.time_spent_sec) FILTER (WHERE ta.response IS NOT NULL), 0)::float avg_time,
        count(*) FILTER (WHERE ta.answered_at::date = current_date)::int today,
        count(DISTINCT ta.question_id) FILTER (WHERE ta.response IS NOT NULL)::int distinct_q
      FROM test_answers ta JOIN tests t ON t.id = ta.test_id
      WHERE ta.user_id = ${userId} AND t.exam_id = ${examId} AND ta.submitted = true`),
    db.execute<{ d: string; n: number; c: number }>(sql`
      SELECT to_char(ta.answered_at::date, 'YYYY-MM-DD') d, count(*)::int n, count(*) FILTER (WHERE ta.is_correct)::int c
      FROM test_answers ta JOIN tests t ON t.id = ta.test_id
      WHERE ta.user_id = ${userId} AND t.exam_id = ${examId} AND ta.answered_at > now() - interval '60 days'
      GROUP BY 1 ORDER BY 1`),
    db.execute<{ name: string; total: number; correct: number }>(sql`
      SELECT q.type name, count(*)::int total, count(*) FILTER (WHERE ta.is_correct)::int correct
      FROM test_answers ta JOIN questions q ON q.id = ta.question_id
      WHERE ta.user_id = ${userId} AND q.exam_id = ${examId} AND ta.submitted = true AND ta.response IS NOT NULL GROUP BY q.type`),
    db.execute<{ w: number }>(sql`
      SELECT coalesce(sum(coalesce(ta.score,0) * (CASE q.difficulty WHEN 'easy' THEN 0.7 WHEN 'moderate' THEN 1 WHEN 'difficult' THEN 1.3 WHEN 'advanced' THEN 1.6 ELSE 2 END)) / nullif(sum(coalesce(ta.max_score,0) * (CASE q.difficulty WHEN 'easy' THEN 0.7 WHEN 'moderate' THEN 1 WHEN 'difficult' THEN 1.3 WHEN 'advanced' THEN 1.6 ELSE 2 END)),0), 0)::float w
      FROM (SELECT * FROM test_answers WHERE user_id = ${userId} AND submitted = true AND response IS NOT NULL ORDER BY answered_at DESC NULLS LAST LIMIT 300) ta JOIN questions q ON q.id = ta.question_id WHERE q.exam_id = ${examId}`),
    db.select().from(results).where(and(eq(results.userId, userId), eq(results.examId, examId))).orderBy(desc(results.completedAt)).limit(10),
    db.select({ id: tests.id, name: tests.name, kind: tests.kind, mode: tests.mode, status: tests.status, startedAt: tests.startedAt, n: sql<number>`array_length(${tests.questionIds},1)` }).from(tests).where(and(eq(tests.userId, userId), eq(tests.examId, examId))).orderBy(desc(tests.startedAt)).limit(12),
    db.select({ marked: sql<number>`count(*)::int` }).from(bookmarks).innerJoin(questions, eq(questions.id, bookmarks.questionId)).where(and(eq(bookmarks.userId, userId), eq(questions.examId, examId))),
    // streak (consecutive days up to today/yesterday with activity, across all exams)
    db.execute<{ d: string }>(sql`SELECT DISTINCT answered_at::date::text d FROM test_answers WHERE user_id = ${userId} AND answered_at IS NOT NULL ORDER BY 1 DESC LIMIT 400`),
    byKind("category_id"),
    byKind("topic_id"),
    byKind("subject_id"),
    byKind("system_id"),
  ]);
  const s = stats.rows[0];
  const byType = byTypeRes.rows;
  const readinessRow = readinessRes.rows[0];
  const days = daysRes.rows.map((r) => r.d);
  let streak = 0;
  const cur = new Date();
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  if (days[0] !== fmt(cur)) cur.setDate(cur.getDate() - 1);
  for (const d of days) {
    if (d === fmt(cur)) {
      streak++;
      cur.setDate(cur.getDate() - 1);
    } else break;
  }
  const acc = (r: { total: number; correct: number }) => (r.total ? r.correct / r.total : 0);
  const ranked = topics.filter((t) => t.total >= 1).map((t) => ({ ...t, acc: acc(t) }));
  return {
    totalQuestions: totalQ,
    attempted: Number(s?.answered ?? 0),
    distinctAnswered: Number(s?.distinct_q ?? 0),
    correct: Number(s?.correct ?? 0),
    incorrect: Number(s?.incorrect ?? 0),
    unanswered: Math.max(0, totalQ - Number(s?.distinct_q ?? 0)),
    accuracy: Number(s?.answered) ? Number(s.correct) / Number(s.answered) : 0,
    avgTime: Number(s?.avg_time ?? 0),
    today: Number(s?.today ?? 0),
    streak,
    marked,
    daily: daily.rows.map((r) => ({ d: r.d, n: Number(r.n), c: Number(r.c) })),
    categories,
    subjects,
    systems,
    topics,
    types: byType,
    weakest: [...ranked].sort((a, b) => a.acc - b.acc).slice(0, 5),
    strongest: [...ranked].sort((a, b) => b.acc - a.acc).slice(0, 5),
    readiness: Number(readinessRow?.w ?? 0),
    recent,
    recentTests,
  };
}


/**
 * Question availability for each (category/section × subject) pair, split by pool. The "Create your own
 * test" screen sums these client-side so the live count always matches what a test will actually draw from.
 */
export type PoolCounts = { all: number; unused: number; incorrect: number; marked: number };
export async function subjectPoolMatrix(userId: string, examId: number) {
  const rows = await db.execute<{ category_id: number | null; subject_id: number | null; total: number; unused: number; incorrect: number; marked: number }>(sql`
    WITH ua AS (
      SELECT question_id,
        bool_or(response IS NOT NULL) AS answered,
        bool_or(marked = true) AS ta_marked
      FROM test_answers
      WHERE user_id = ${userId}
      GROUP BY question_id
    ),
    latest AS (
      SELECT DISTINCT ON (question_id) question_id, is_correct
      FROM test_answers
      WHERE user_id = ${userId} AND is_correct IS NOT NULL
      ORDER BY question_id, answered_at DESC NULLS LAST
    ),
    bm AS (
      SELECT question_id FROM bookmarks WHERE user_id = ${userId}
    )
    SELECT q.category_id, q.subject_id,
      count(*)::int AS total,
      count(*) FILTER (WHERE NOT COALESCE(ua.answered, false))::int AS unused,
      count(*) FILTER (WHERE latest.is_correct = false)::int AS incorrect,
      count(*) FILTER (WHERE bm.question_id IS NOT NULL OR COALESCE(ua.ta_marked, false))::int AS marked
    FROM questions q
    LEFT JOIN ua ON ua.question_id = q.id
    LEFT JOIN latest ON latest.question_id = q.id
    LEFT JOIN bm ON bm.question_id = q.id
    WHERE q.exam_id = ${examId} AND q.status = 'published' AND q.case_study_id IS NULL
    GROUP BY q.category_id, q.subject_id`);
  return rows.rows.map((r) => ({
    categoryId: r.category_id == null ? null : Number(r.category_id),
    subjectId: r.subject_id == null ? null : Number(r.subject_id),
    counts: { all: Number(r.total), unused: Number(r.unused), incorrect: Number(r.incorrect), marked: Number(r.marked) } as PoolCounts,
  }));
}

/** Tags a student can filter a custom test by, with how many published questions carry each. */
export async function focusTagCounts(examId: number) {
  const wanted = FOCUS_TAGS.map((t) => t.tag);
  if (!wanted.length) return new Map<string, number>();
  const tagArr = sql`ARRAY[${sql.join(wanted.map((t) => sql`${t}`), sql`, `)}]::text[]`;
  const rows = await db.execute<{ tag: string; n: number }>(sql`
    SELECT t AS tag, count(*)::int AS n
    FROM questions q, unnest(q.tags) t
    WHERE q.exam_id = ${examId} AND q.status = 'published' AND q.case_study_id IS NULL
      AND q.tags && ${tagArr}
      AND t = ANY(${tagArr})
    GROUP BY t`);
  return new Map(rows.rows.map((r) => [r.tag, Number(r.n)]));
}
