"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { exams, studyMaterials, type VideoMeta } from "@/lib/db/schema";
import { requirePermission } from "@/lib/permissions";
import { audit } from "@/lib/security";
import { snapshotVersion } from "@/lib/trash";
import { TaxonomyResolver } from "@/lib/seed/importer";
import { parseChapters, videoSource } from "@/lib/video";

export async function saveVideoAction(formData: FormData) {
  const id = Number(formData.get("id")) || 0;
  const user = await requirePermission("lessons", id ? "edit" : "add");
  const examId = Number(formData.get("examId"));
  const [exam] = examId ? await db.select().from(exams).where(eq(exams.id, examId)).limit(1) : [];
  const title = String(formData.get("title") ?? "").trim();
  const url = String(formData.get("url") ?? "").trim();
  if (!exam || !title) redirect(`/admin/videos?error=required${id ? `&edit=${id}` : ""}`);
  const src = videoSource(url);
  if (!src) redirect(`/admin/videos?error=url${id ? `&edit=${id}` : ""}`);
  const topicName = String(formData.get("topic") ?? "").trim();
  const { topicId } = topicName ? await new TaxonomyResolver(exam).resolve({ topic: topicName }) : { topicId: null };
  const chapters = parseChapters(String(formData.get("chapters") ?? ""));
  const thumb = String(formData.get("thumbnail") ?? "").trim();
  const meta: VideoMeta = {
    provider: src.provider,
    thumbnail: thumb || (src.provider === "youtube" ? `https://i.ytimg.com/vi/${src.id}/hqdefault.jpg` : undefined),
    chapters,
    transcript: String(formData.get("transcript") ?? "").trim() || undefined,
    captionsUrl: String(formData.get("captionsUrl") ?? "").trim() || undefined,
    captionsLang: String(formData.get("captionsLang") ?? "en").trim() || "en",
    free: formData.get("free") === "on",
  };
  const values = {
    examId: exam.id,
    topicId,
    kind: "video",
    title,
    summary: String(formData.get("summary") ?? "").trim() || null,
    body: String(formData.get("body") ?? "").trim() || null,
    url,
    durationMinutes: Number(formData.get("durationMinutes")) || null,
    meta,
    status: String(formData.get("status") ?? "draft"),
  };
  let savedId = id;
  if (id) {
    await snapshotVersion("material", id, user.id);
    await db.update(studyMaterials).set(values).where(eq(studyMaterials.id, id));
  } else {
    const [row] = await db.insert(studyMaterials).values({ ...values, createdBy: user.id }).returning({ id: studyMaterials.id });
    savedId = row.id;
  }
  await audit(user.id, id ? "video.update" : "video.create", "study_material", savedId, { title, provider: src.provider, chapters: chapters.length });
  revalidatePath("/admin/videos");
  revalidatePath("/", "layout");
  redirect(`/admin/videos?saved=1&edit=${savedId}`);
}
