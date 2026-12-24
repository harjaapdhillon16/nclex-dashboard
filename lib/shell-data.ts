import "server-only";
import { and, asc, eq, inArray, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { enrollments, examCategories, exams, medicalImages, notifications, studyMaterials, syllabusTopics, taxonomy, users, examPapers } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { getAccess } from "@/lib/access";
import type { ShellExam, ShellUser } from "@/components/app-shell";
import { permissionsFor } from "@/lib/permissions";
import { expireSubscriptionIfNeeded } from "@/lib/billing";

export async function getShellData() {
  const user = await requireUser();

  const syllabusRows = db.selectDistinct({ examId: syllabusTopics.examId }).from(syllabusTopics);
  const enrolledQuery = db
    .select({
      id: exams.id,
      slug: exams.slug,
      name: exams.name,
      shortName: exams.shortName,
      features: exams.features,
      categorySlug: examCategories.slug,
        categoryName: examCategories.name,
    })
    .from(enrollments)
    .innerJoin(exams, eq(exams.id, enrollments.examId))
    .innerJoin(examCategories, eq(examCategories.id, exams.categoryId))
    .where(and(eq(enrollments.userId, user.id), eq(exams.status, "published")))
    .orderBy(asc(exams.displayOrder));
  const [enrolledRows, withSyllabus] = await Promise.all([enrolledQuery, syllabusRows]);
  const syllabusExams = new Set(withSyllabus.map((r) => r.examId));

  const toShell = (r: (typeof enrolledRows)[number]): ShellExam => ({
    id: r.id,
    slug: r.slug,
    name: r.name,
    shortName: r.shortName,
    categorySlug: r.categorySlug,
    categoryName: r.categoryName,
    hasCases: !!r.features?.caseStudies,
    hasSyllabus: syllabusExams.has(r.id),
  });
  let enrolledExams: ShellExam[] = enrolledRows.map(toShell);
  if (enrolledExams.length === 0) {
    const defaults = await db
      .select({
        id: exams.id,
        slug: exams.slug,
        name: exams.name,
        shortName: exams.shortName,
        features: exams.features,
        categorySlug: examCategories.slug,
        categoryName: examCategories.name,
      })
      .from(exams)
      .innerJoin(examCategories, eq(examCategories.id, exams.categoryId))
      .where(eq(exams.status, "published"))
      .orderBy(asc(exams.displayOrder))
      .limit(4);
    enrolledExams = defaults.map(toShell);
  }

  // Which courses have cheat sheets / medical images (drives the study-tools links).
  const examIds = enrolledExams.map((e) => e.id);
  if (examIds.length) {
    const [sheets, images] = await Promise.all([
      db
        .select({ examId: studyMaterials.examId, n: sql<number>`count(*)::int` })
        .from(studyMaterials)
        .where(and(inArray(studyMaterials.examId, examIds), eq(studyMaterials.kind, "cheatsheet"), eq(studyMaterials.status, "published")))
        .groupBy(studyMaterials.examId),
      db
        .select({ examId: medicalImages.examId, n: sql<number>`count(*)::int` })
        .from(medicalImages)
        .where(and(inArray(medicalImages.examId, examIds), eq(medicalImages.status, "published")))
        .groupBy(medicalImages.examId),
    ]);
    const paperRows = await db.select({ examId: examPapers.examId }).from(examPapers).where(and(inArray(examPapers.examId, examIds), eq(examPapers.status, "published"))).groupBy(examPapers.examId);
    const paperSet = new Set(paperRows.map((r) => r.examId));
    const sheetSet = new Set(sheets.filter((r) => r.n > 0).map((r) => r.examId));
    const imageSet = new Set(images.filter((r) => r.n > 0).map((r) => r.examId));
    // Subjects for the sidebar dropdown: the same unit level the learning path uses (category, else section, else subject).
    const unitRows = await db
      .select({ id: taxonomy.id, examId: taxonomy.examId, name: taxonomy.name, kind: taxonomy.kind })
      .from(taxonomy)
      .where(and(inArray(taxonomy.examId, examIds), inArray(taxonomy.kind, ["category", "section", "subject"]), eq(taxonomy.status, "active")))
      .orderBy(asc(taxonomy.displayOrder), asc(taxonomy.id));
    const unitsFor = (examId: number) => {
      const rows = unitRows.filter((r) => r.examId === examId);
      const kind = (["category", "section", "subject"] as const).find((k) => rows.some((r) => r.kind === k));
      return rows.filter((r) => r.kind === kind).map((r) => ({ id: r.id, name: r.name }));
    };
    enrolledExams = enrolledExams.map((e) => ({ ...e, hasCheatSheets: sheetSet.has(e.id), hasImages: imageSet.has(e.id), hasPapers: paperSet.has(e.id), units: unitsFor(e.id) }));
  }

  // Paid plans drop back to free when their last subscription ends.
  user.subscriptionStatus = await expireSubscriptionIfNeeded(user);

  // Expire the pass and create a single in-app notification the first time it lapses.
  if (user.role === "student" && user.subscriptionStatus === "trial" && user.trialEndsAt && user.trialEndsAt.getTime() <= Date.now()) {
    const [existing] = await db
      .select({ id: notifications.id })
      .from(notifications)
      .where(and(eq(notifications.userId, user.id), eq(notifications.kind, "trial_expired")))
      .limit(1);
    if (!existing) {
      await db.insert(notifications).values({
        userId: user.id,
        kind: "trial_expired",
        title: "Your free study pass has ended",
        body: "Lessons, cheat sheets and a daily practice allowance remain free. Choose a plan to unlock timed readiness and mock exams again.",
        href: "/plans",
      });
      await db.update(users).set({ subscriptionStatus: "free" }).where(eq(users.id, user.id));
      user.subscriptionStatus = "free";
    }
  }

  const shellUser: ShellUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    dailyGoal: user.dailyGoal,
    subscriptionStatus: user.subscriptionStatus,
    adminModules: user.role === "student" ? undefined : Object.entries(await permissionsFor(user)).filter(([, a]) => a?.includes("view")).map(([m]) => m),
  };
  const access = await getAccess(user);
  const [unreadRow] = await db
    .select({ n: sql<number>`count(*)::int` })
    .from(notifications)
    .where(and(eq(notifications.userId, user.id), sql`${notifications.readAt} is null`));

  // Every published course, light data only (no counts), so the sidebar can follow a course the learner
  // opens before the shell reloads its enrolled list.
  const catalogRows = await db
    .select({ id: exams.id, slug: exams.slug, name: exams.name, shortName: exams.shortName, features: exams.features, categorySlug: examCategories.slug, categoryName: examCategories.name })
    .from(exams)
    .innerJoin(examCategories, eq(examCategories.id, exams.categoryId))
    .where(eq(exams.status, "published"))
    .orderBy(asc(exams.displayOrder));
  const catalogExams: ShellExam[] = catalogRows.map(toShell);

  return {
    user,
    shellUser,
    catalogExams,
    access,
    unreadNotifications: Number(unreadRow?.n ?? 0),
    enrolledExams,
  };
}
