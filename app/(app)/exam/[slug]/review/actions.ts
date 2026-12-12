"use server";

import { and, eq, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { questions } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";

export type StudyGuide = { rationale: string; keyTakeaway: string; strategy: string };

/** Explanation for one published question, loaded when a student opens it (sending all of them up front was ~4 MB). */
export async function studyGuideAction(questionId: number): Promise<StudyGuide | null> {
  await requireUser();
  const [q] = await db
    .select({
      rationale: questions.rationale,
      keyTakeaway: sql<string | null>`${questions.extras}->>'keyTakeaway'`,
      strategy: sql<string | null>`${questions.extras}->>'strategy'`,
    })
    .from(questions)
    .where(and(eq(questions.id, Number(questionId)), eq(questions.status, "published")))
    .limit(1);
  return q ? { rationale: q.rationale ?? "", keyTakeaway: q.keyTakeaway ?? "", strategy: q.strategy ?? "" } : null;
}
