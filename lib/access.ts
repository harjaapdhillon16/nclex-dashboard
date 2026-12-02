import "server-only";
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { settings, testAnswers, users } from "@/lib/db/schema";
import type { CurrentUser } from "@/lib/auth";
import type { TestKind } from "@/lib/db/schema";

/**
 * Free study pass. Every new account gets full access for seven days; after that the
 * free plan keeps lessons, cheat sheets and a daily practice allowance, while timed
 * readiness/mock assessments need a subscription.
 */
export const TRIAL_DAYS = 7;
export const FREE_QUESTIONS_PER_DAY = 25;
export const FULL_ACCESS_PLANS = new Set(["active", "single", "bundle", "all_access", "institution", "subscriber"]);

export const READINESS_CAT = {
  title: "NCLEX-RN Readiness Examination",
  min: 85,
  max: 150,
  minutes: 300,
} as const;

/** Exam kinds that are part of the paid / trial experience. */
export const PREMIUM_TEST_KINDS: ReadonlySet<TestKind> = new Set<TestKind>(["readiness", "mock", "assessment", "diagnostic"]);

export type AccessState = {
  status: "staff" | "subscriber" | "trial" | "free";
  label: string;
  hasFullAccess: boolean;
  trialEndsAt: Date | null;
  daysLeft: number | null;
  questionLimit: number | null;
};

type AccessConfig = { trialDays: number; freeQuestionsPerDay: number };

/** Reads admin-editable access settings, falling back to the product defaults. */
export type ReadinessConfig = { min: number; max: number; minutes: number };

/** Admin-editable CAT shape. Bounds keep the examination inside the NCLEX simulation rules. */
export async function getReadinessConfig(): Promise<ReadinessConfig> {
  const [row] = await db.select().from(settings).where(eq(settings.key, "readiness")).limit(1);
  const value = (row?.value ?? {}) as Partial<ReadinessConfig>;
  const min = Math.max(85, Math.min(150, Number(value.min) || READINESS_CAT.min));
  const max = Math.max(min, Math.min(150, Number(value.max) || READINESS_CAT.max));
  const minutes = Math.max(60, Math.min(480, Number(value.minutes) || READINESS_CAT.minutes));
  return { min, max, minutes };
}

export type ExamInstructionsConfig = { readiness: string; mock: string };

const DEFAULT_INSTRUCTIONS: ExamInstructionsConfig = {
  readiness:
    "You see one item at a time. The CAT selects the next item from your response; past items cannot be reviewed or changed, and, as on the real NCLEX, the exam never shows which item you are on or how many remain. The clock runs continuously and submits automatically at zero.",
  mock:
    "Answer every item. You can move between items with Previous and Next, flag items for review, and submit when you are ready. The clock runs continuously and submits automatically at zero.",
};

export async function getExamInstructionConfig(): Promise<ExamInstructionsConfig> {
  const [row] = await db.select().from(settings).where(eq(settings.key, "instructions")).limit(1);
  const value = (row?.value ?? {}) as Partial<ExamInstructionsConfig>;
  return {
    readiness: value.readiness?.trim() || DEFAULT_INSTRUCTIONS.readiness,
    mock: value.mock?.trim() || DEFAULT_INSTRUCTIONS.mock,
  };
}

export async function getAccessConfig(): Promise<AccessConfig> {
  const [row] = await db.select().from(settings).where(eq(settings.key, "access")).limit(1);
  const value = (row?.value ?? {}) as Partial<AccessConfig>;
  return {
    trialDays: Math.max(1, Math.min(60, Number(value.trialDays) || TRIAL_DAYS)),
    freeQuestionsPerDay: Math.max(5, Math.min(500, Number(value.freeQuestionsPerDay) || FREE_QUESTIONS_PER_DAY)),
  };
}

export function accessFor(user: Pick<CurrentUser, "role" | "subscriptionStatus" | "trialEndsAt">, config: AccessConfig = { trialDays: TRIAL_DAYS, freeQuestionsPerDay: FREE_QUESTIONS_PER_DAY }): AccessState {
  if (user.role === "admin" || user.role === "reviewer" || user.role === "instructor") {
    return { status: "staff", label: "Staff access", hasFullAccess: true, trialEndsAt: user.trialEndsAt ?? null, daysLeft: null, questionLimit: null };
  }

  const ends = user.trialEndsAt ? new Date(user.trialEndsAt) : null;
  const msLeft = ends ? ends.getTime() - Date.now() : -1;
  const trialActive = msLeft > 0;
  const daysLeft = trialActive ? Math.max(1, Math.ceil(msLeft / 86_400_000)) : null;

  if (FULL_ACCESS_PLANS.has(user.subscriptionStatus)) {
    return { status: "subscriber", label: "Full access", hasFullAccess: true, trialEndsAt: ends, daysLeft, questionLimit: null };
  }
  if (trialActive) {
    return {
      status: "trial",
      label: `Free trial · ${daysLeft} day${daysLeft === 1 ? "" : "s"} left`,
      hasFullAccess: true,
      trialEndsAt: ends,
      daysLeft,
      questionLimit: null,
    };
  }
  return {
    status: "free",
    label: "Free plan",
    hasFullAccess: false,
    trialEndsAt: ends,
    daysLeft: null,
    questionLimit: config.freeQuestionsPerDay,
  };
}

export async function getAccess(user: CurrentUser): Promise<AccessState> {
  const config = await getAccessConfig();
  return accessFor(user, config);
}

/** How many questions the learner has submitted today (free-plan allowance). */
export async function questionsAnsweredToday(userId: string): Promise<number> {
  const [row] = await db
    .select({ n: sql<number>`count(*)::int` })
    .from(testAnswers)
    .where(and(eq(testAnswers.userId, userId), sql`${testAnswers.answeredAt}::date = current_date`));
  return Number(row?.n ?? 0);
}

/** Extends a free pass; used by the admin people panel. */
export async function extendTrial(userId: string, days: number) {
  const safeDays = Math.max(1, Math.min(365, Math.trunc(days)));
  const [row] = await db.select({ trialEndsAt: users.trialEndsAt }).from(users).where(eq(users.id, userId)).limit(1);
  const base = row?.trialEndsAt && row.trialEndsAt.getTime() > Date.now() ? row.trialEndsAt : new Date();
  const ends = new Date(base.getTime() + safeDays * 86_400_000);
  await db.update(users).set({ trialEndsAt: ends, subscriptionStatus: "trial" }).where(eq(users.id, userId));
  return ends;
}
