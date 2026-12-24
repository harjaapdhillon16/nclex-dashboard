"use server";

import { createHash } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, inArray, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { exams, studyNotes, syllabusTopics } from "@/lib/db/schema";
import { cleanNoteHtml } from "@/lib/note-html";
import { requirePermission } from "@/lib/permissions";
import { audit } from "@/lib/security";

const PAGE = "/admin/study-notes";

export async function setNoteStatusAction(formData: FormData) {
  const user = await requirePermission("lessons", "publish");
  const id = Number(formData.get("noteId"));
  const status = formData.get("status") === "published" ? "published" : "draft";
  if (!Number.isInteger(id)) return;
  await db.update(studyNotes).set({ status, updatedAt: new Date() }).where(eq(studyNotes.id, id));
  await audit(user.id, `study_note.${status}`, "study_note", id);
  revalidatePath(PAGE);
}

/** Publishes every draft of one course. Needs the confirmation box ticked. */
export async function publishCourseNotesAction(formData: FormData) {
  const user = await requirePermission("lessons", "publish");
  const examId = Number(formData.get("examId"));
  if (!Number.isInteger(examId) || formData.get("confirm") !== "on") return;
  const ids = db.select({ id: syllabusTopics.noteId }).from(syllabusTopics).where(and(eq(syllabusTopics.examId, examId), sql`${syllabusTopics.noteId} is not null`));
  const done = await db.update(studyNotes).set({ status: "published", updatedAt: new Date() }).where(and(eq(studyNotes.status, "draft"), inArray(studyNotes.id, ids))).returning({ id: studyNotes.id });
  await audit(user.id, "study_note.publish_course", "exam", examId, { notes: done.length });
  revalidatePath(PAGE);
}

/** Bulk upload: JSON of { "Subject": { "Topic": "<html note>" or "" } }. New notes are saved as drafts. */
export async function uploadNotesAction(formData: FormData) {
  const user = await requirePermission("lessons", "add");
  const examId = Number(formData.get("examId"));
  const file = formData.get("file");
  const fail = (m: string): never => redirect(`${PAGE}?exam=${examId || ""}&error=${encodeURIComponent(m)}`);
  const [exam] = Number.isInteger(examId) ? await db.select({ id: exams.id }).from(exams).where(eq(exams.id, examId)).limit(1) : [];
  if (!exam) return fail("Choose a course first.");
  if (!(file instanceof File) || !file.size) return fail("Choose a JSON file.");
  let data: unknown;
  try {
    data = JSON.parse(await file.text());
  } catch {
    return fail("That file is not valid JSON.");
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) return fail("The file must list subjects, each with its topics.");
  const rows: { subject: string; name: string; html: string }[] = [];
  for (const [subject, topics] of Object.entries(data)) {
    if (!topics || typeof topics !== "object" || Array.isArray(topics)) return fail(`"${subject.slice(0, 60)}" must contain topics.`);
    for (const [name, html] of Object.entries(topics)) {
      if (typeof html !== "string") return fail(`The note for "${name.slice(0, 60)}" must be text.`);
      if (subject.trim() && name.trim()) rows.push({ subject: subject.trim().slice(0, 200), name: name.trim().slice(0, 300), html: cleanNoteHtml(html).trim() });
    }
  }
  if (!rows.length) return fail("No topics were found in that file.");
  if (rows.length > 500) return fail("Upload at most 500 topics at a time.");

  const existing = await db.select({ subject: syllabusTopics.subject, so: syllabusTopics.subjectOrder, to: syllabusTopics.topicOrder }).from(syllabusTopics).where(eq(syllabusTopics.examId, examId));
  const subjectOrder = new Map<string, number>();
  const lastTopic = new Map<string, number>();
  for (const e of existing) {
    subjectOrder.set(e.subject, e.so);
    lastTopic.set(e.subject, Math.max(lastTopic.get(e.subject) ?? -1, e.to));
  }
  let nextSubject = Math.max(-1, ...subjectOrder.values()) + 1;
  for (const r of rows) {
    let noteId: number | null = null;
    if (r.html) {
      const contentHash = createHash("sha256").update(r.html).digest("hex");
      const minutes = Math.max(1, Math.round(r.html.replace(/<[^>]+>/g, " ").split(/\s+/).length / 200));
      const [note] = await db
        .insert(studyNotes)
        .values({ contentHash, title: r.name, html: r.html, readMinutes: minutes, status: "draft" })
        .onConflictDoUpdate({ target: studyNotes.contentHash, set: { updatedAt: new Date() } })
        .returning({ id: studyNotes.id });
      noteId = note.id;
    }
    if (!subjectOrder.has(r.subject)) subjectOrder.set(r.subject, nextSubject++);
    const topicOrder = (lastTopic.get(r.subject) ?? -1) + 1;
    lastTopic.set(r.subject, topicOrder);
    await db
      .insert(syllabusTopics)
      .values({ examId, subject: r.subject, subjectOrder: subjectOrder.get(r.subject)!, name: r.name, topicOrder, noteId })
      .onConflictDoUpdate({ target: [syllabusTopics.examId, syllabusTopics.subject, syllabusTopics.name], set: { noteId: sql`coalesce(excluded.note_id, ${syllabusTopics.noteId})` } });
  }
  await audit(user.id, "study_note.upload", "exam", examId, { topics: rows.length });
  revalidatePath(PAGE);
  redirect(`${PAGE}?exam=${examId}&uploaded=${rows.length}`);
}
