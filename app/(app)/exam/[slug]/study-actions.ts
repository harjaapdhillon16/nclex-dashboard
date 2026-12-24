"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { exams, scheduleChecks, studyGroupMembers, studyGroupPosts, syllabusProgress, syllabusTopics } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { getAccess } from "@/lib/access";
import { openNextSection } from "@/lib/exam-sittings";
import { can } from "@/lib/permissions";
import { audit, rateLimit } from "@/lib/security";

async function learnerAndExam(formData: FormData) {
  const user = await requireUser();
  const [exam] = await db.select().from(exams).where(eq(exams.slug, String(formData.get("examSlug") ?? ""))).limit(1);
  if (!exam) redirect("/dashboard");
  return { user, exam };
}

export async function toggleStudiedAction(formData: FormData) {
  const { user, exam } = await learnerAndExam(formData);
  const topicId = Number(formData.get("topicId"));
  if (!Number.isInteger(topicId)) return;
  const [topic] = await db.select({ id: syllabusTopics.id }).from(syllabusTopics).where(and(eq(syllabusTopics.id, topicId), eq(syllabusTopics.examId, exam.id))).limit(1);
  if (!topic) return;
  if (formData.get("done") === "1") await db.insert(syllabusProgress).values({ userId: user.id, topicId }).onConflictDoNothing();
  else await db.delete(syllabusProgress).where(and(eq(syllabusProgress.userId, user.id), eq(syllabusProgress.topicId, topicId)));
  revalidatePath(`/exam/${exam.slug}`, "layout");
}

export async function toggleScheduleDayAction(formData: FormData) {
  const { user, exam } = await learnerAndExam(formData);
  const day = String(formData.get("day") ?? "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || Number.isNaN(Date.parse(day))) return;
  if (formData.get("done") === "1") await db.insert(scheduleChecks).values({ userId: user.id, examId: exam.id, day }).onConflictDoNothing();
  else await db.delete(scheduleChecks).where(and(eq(scheduleChecks.userId, user.id), eq(scheduleChecks.examId, exam.id), eq(scheduleChecks.day, day)));
  revalidatePath(`/exam/${exam.slug}/schedule`);
}

export async function studyGroupMembershipAction(formData: FormData) {
  const { user, exam } = await learnerAndExam(formData);
  if (formData.get("join") === "1") await db.insert(studyGroupMembers).values({ examId: exam.id, userId: user.id }).onConflictDoNothing();
  else await db.delete(studyGroupMembers).where(and(eq(studyGroupMembers.examId, exam.id), eq(studyGroupMembers.userId, user.id)));
  revalidatePath(`/exam/${exam.slug}/study-group`);
}

export async function postToStudyGroupAction(formData: FormData) {
  const { user, exam } = await learnerAndExam(formData);
  const page = `/exam/${exam.slug}/study-group`;
  const body = String(formData.get("body") ?? "").trim().slice(0, 1000);
  if (!body) redirect(page);
  const [member] = await db.select({ u: studyGroupMembers.userId }).from(studyGroupMembers).where(and(eq(studyGroupMembers.examId, exam.id), eq(studyGroupMembers.userId, user.id))).limit(1);
  if (!member) redirect(page);
  if (!(await rateLimit(`group-post:${user.id}`, 10, 600))) redirect(`${page}?slow=1`);
  await db.insert(studyGroupPosts).values({ examId: exam.id, userId: user.id, body });
  revalidatePath(page);
}

/** Authors can remove their own message; staff who manage people can remove any. */
export async function deleteGroupPostAction(formData: FormData) {
  const { user, exam } = await learnerAndExam(formData);
  const id = Number(formData.get("postId"));
  if (!Number.isInteger(id)) return;
  const [post] = await db.select().from(studyGroupPosts).where(and(eq(studyGroupPosts.id, id), eq(studyGroupPosts.examId, exam.id))).limit(1);
  if (!post) return;
  const own = post.userId === user.id;
  if (!own && !(await can(user, "people", "edit"))) return;
  await db.delete(studyGroupPosts).where(eq(studyGroupPosts.id, id));
  if (!own) await audit(user.id, "study_group.delete_post", "study_group_post", id, { author: post.userId, body: post.body });
  revalidatePath(`/exam/${exam.slug}/study-group`);
}

/** Starts a real-format exam, or opens the next section of one already under way. */
export async function openExamSectionAction(formData: FormData) {
  const { user, exam } = await learnerAndExam(formData);
  const access = await getAccess(user);
  if (!access.hasFullAccess) redirect("/plans?locked=mock");
  const given = String(formData.get("sitting") ?? "");
  const sitting = /^[0-9a-f-]{36}$/.test(given) ? given : randomUUID();
  const testId = await openNextSection(user.id, exam, String(formData.get("format") ?? ""), sitting);
  redirect(testId ? `/test/${testId}` : `/exam/${exam.slug}/practice?full=1`);
}
