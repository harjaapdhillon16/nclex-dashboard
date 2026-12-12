import "server-only";
import { sql } from "drizzle-orm";
import { db } from "@/lib/db";
import type { questions } from "@/lib/db/schema";

type Q = typeof questions.$inferSelect;

/** The parts of a question that decide what the student saw and how it is marked. */
const CONTENT_KEYS = ["type", "stem", "scenario", "patient", "exhibit", "content", "answer", "rationale", "optionExplanations", "extras", "imageUrl", "imageUrls", "difficulty"] as const;

/** Records the current version of every question in a test, so later edits don't change a past attempt. */
export async function pinVersions(testId: number) {
  await db.execute(sql`update test_answers a set question_version = q.version from questions q where q.id = a.question_id and a.test_id = ${testId} and a.question_version is null`);
}

/**
 * Swaps in the version each student actually saw. Questions edited after the attempt started are
 * replaced (content, answer key and rationale) by their saved snapshot; anything else is returned as is.
 */
export async function withPinnedVersions<T extends Q>(qs: T[], answers: { questionId: number; questionVersion?: number | null }[]): Promise<T[]> {
  const pin = new Map(answers.filter((a) => a.questionVersion != null).map((a) => [a.questionId, a.questionVersion!]));
  const stale = qs.filter((q) => pin.has(q.id) && pin.get(q.id) !== q.version);
  if (!stale.length) return qs;
  const pairs = stale.map((q) => sql`(${q.id}::int, ${pin.get(q.id)!}::int)`);
  const snaps = (
    await db.execute<{ question_id: number; snapshot: Record<string, unknown> }>(
      sql`select distinct on (question_id, version) question_id, snapshot from question_versions where (question_id, version) in (${sql.join(pairs, sql`, `)}) order by question_id, version, id desc`,
    )
  ).rows;
  const byId = new Map(snaps.map((s) => [s.question_id, s.snapshot]));
  return qs.map((q) => {
    const snap = byId.get(q.id);
    if (!snap || !pin.has(q.id) || pin.get(q.id) === q.version) return q;
    const patch: Record<string, unknown> = {};
    for (const k of CONTENT_KEYS) if (k in snap) patch[k] = snap[k];
    return { ...q, ...patch, version: pin.get(q.id)! } as T;
  });
}
