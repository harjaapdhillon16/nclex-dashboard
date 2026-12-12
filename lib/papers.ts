import "server-only";
import { and, asc, desc, eq, inArray, isNull, notInArray, sql, type SQL } from "drizzle-orm";
import { db } from "@/lib/db";
import { enrollments, examPapers, questions, results, testAnswers, tests, type PaperRule } from "@/lib/db/schema";
import type { TestConfig } from "@/lib/tests";
import { pinVersions } from "@/lib/question-pins";

export type Paper = typeof examPapers.$inferSelect;
export type PaperWindow = "upcoming" | "open" | "closed";

export function paperWindow(p: Pick<Paper, "opensAt" | "closesAt">, now = Date.now()): PaperWindow {
  if (p.opensAt && p.opensAt.getTime() > now) return "upcoming";
  if (p.closesAt && p.closesAt.getTime() <= now) return "closed";
  return "open";
}

function ruleConds(examId: number, r: PaperRule): SQL {
  const c: SQL[] = [eq(questions.examId, examId), eq(questions.status, "published"), isNull(questions.caseStudyId)];
  if (r.categoryId) c.push(eq(questions.categoryId, r.categoryId));
  if (r.subjectId) c.push(eq(questions.subjectId, r.subjectId));
  if (r.topicId) c.push(eq(questions.topicId, r.topicId));
  if (r.difficulty) c.push(eq(questions.difficulty, r.difficulty));
  if (r.type) c.push(eq(questions.type, r.type));
  return and(...c)!;
}

/** How many published questions each rule can draw from. */
export async function ruleAvailability(examId: number, rules: PaperRule[]) {
  return Promise.all(rules.map(async (r) => (await db.select({ n: sql<number>`count(*)::int` }).from(questions).where(ruleConds(examId, r)))[0]?.n ?? 0));
}

/** The question ids one attempt will use: the fixed list (published only) or a fresh draw from the rules. */
export async function paperQuestionIds(p: Paper): Promise<number[]> {
  let ids: number[] = [];
  if (p.selection === "rules") {
    for (const r of p.rules) {
      const rows = await db
        .select({ id: questions.id })
        .from(questions)
        .where(ids.length ? and(ruleConds(p.examId, r), notInArray(questions.id, ids)) : ruleConds(p.examId, r))
        .orderBy(sql`random()`)
        .limit(Math.max(0, Math.min(250, r.count)));
      ids.push(...rows.map((x) => x.id));
    }
  } else if (p.questionIds.length) {
    const live = new Set((await db.select({ id: questions.id }).from(questions).where(and(inArray(questions.id, p.questionIds), eq(questions.status, "published")))).map((r) => r.id));
    ids = p.questionIds.filter((id) => live.has(id));
  }
  if (p.shuffleQuestions) {
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j]!, ids[i]!];
    }
  }
  return ids;
}

export async function attemptsFor(userId: string, paperId: number) {
  return db
    .select({ id: tests.id, status: tests.status, startedAt: tests.startedAt, completedAt: tests.completedAt, netPercent: results.netPercent, passed: results.passed })
    .from(tests)
    .leftJoin(results, eq(results.testId, tests.id))
    .where(and(eq(tests.userId, userId), eq(tests.kind, "paper"), sql`(${tests.config}->>'paperId')::int = ${paperId}`))
    .orderBy(desc(tests.startedAt));
}

export type StartResult = { ok: true; testId: number } | { ok: false; reason: "closed" | "upcoming" | "attempts" | "empty" | "paid" };

export async function startPaper(userId: string, p: Paper, hasFullAccess: boolean): Promise<StartResult> {
  const w = paperWindow(p);
  if (w !== "open") return { ok: false, reason: w };
  if (p.access === "paid" && !hasFullAccess) return { ok: false, reason: "paid" };
  const attempts = await attemptsFor(userId, p.id);
  const open = attempts.find((a) => a.status === "in_progress");
  if (open) return { ok: true, testId: open.id }; // resume
  if (p.maxAttempts != null && attempts.length >= p.maxAttempts) return { ok: false, reason: "attempts" };
  const ids = await paperQuestionIds(p);
  if (!ids.length) return { ok: false, reason: "empty" };
  const mode = (p.showResults !== "immediately" && p.mode === "tutor" ? "exam" : p.mode) as TestConfig["mode"];
  const cfg: TestConfig = {
    count: ids.length,
    mode,
    randomizeOptions: p.shuffleOptions,
    timeLimitMin: p.timeLimitMin,
    paperId: p.id,
    negativeMark: p.negativeMark,
    passPercent: p.passPercent,
    showResults: p.showResults as TestConfig["showResults"],
    closesAt: p.closesAt?.toISOString() ?? null,
    showRationale: p.showRationale,
  };
  // Time limit: paper's own limit; exam/timed with no limit run untimed.
  const timeLimitSec = mode === "tutor" || !p.timeLimitMin ? null : p.timeLimitMin * 60;
  const [row] = await db.insert(tests).values({ userId, examId: p.examId, name: p.title, kind: "paper", mode, config: cfg, questionIds: ids, timeLimitSec }).returning({ id: tests.id });
  await db.insert(testAnswers).values(ids.map((qid, i) => ({ testId: row.id, userId, questionId: qid, position: i })));
  await pinVersions(row.id);
  await db.update(enrollments).set({ lastActiveAt: new Date() }).where(and(eq(enrollments.userId, userId), eq(enrollments.examId, p.examId)));
  return { ok: true, testId: row.id };
}

export async function publishedPapers(examId: number) {
  return db.select().from(examPapers).where(and(eq(examPapers.examId, examId), eq(examPapers.status, "published"))).orderBy(asc(examPapers.displayOrder), desc(examPapers.createdAt));
}
