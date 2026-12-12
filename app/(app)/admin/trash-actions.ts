"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { questionVersions, questions } from "@/lib/db/schema";
import { audit } from "@/lib/security";
import { requirePermission } from "@/lib/permissions";
import { purgeFromTrash, restoreFromTrash, restoreVersion } from "@/lib/trash";

function refresh() {
  revalidatePath("/admin", "layout");
  revalidatePath("/", "layout");
}

export async function restoreTrashAction(formData: FormData) {
  const user = await requirePermission("trash", "edit");
  const id = Number(formData.get("id"));
  const item = await restoreFromTrash(id);
  if (item) await audit(user.id, `${item.entity}.restore`, item.entity, item.entityId, { label: item.label });
  refresh();
  redirect(`/admin/trash?restored=${encodeURIComponent(item?.label ?? "")}`);
}

export async function purgeTrashAction(formData: FormData) {
  const user = await requirePermission("trash", "delete");
  if (String(formData.get("confirm") ?? "") !== "DELETE") redirect("/admin/trash?error=confirm");
  const res = await purgeFromTrash(Number(formData.get("id")));
  if (res.item) await audit(user.id, `${res.item.entity}.purge`, res.item.entity, res.item.entityId, { ok: res.ok, reason: res.reason });
  refresh();
  redirect(res.ok ? "/admin/trash?purged=1" : `/admin/trash?error=${res.reason}`);
}

/** Restores an older version of a case, lesson, flashcard, image, topic or exam. */
export async function restoreVersionAction(formData: FormData) {
  const back = String(formData.get("back") ?? "/admin");
  const kind = String(formData.get("kind") ?? "");
  const area = ({ case: "cases", material: "lessons", flashcard: "flashcards", image: "media", taxonomy: "taxonomy", exam: "exams" } as const)[kind as "case"] ?? "trash";
  const user = await requirePermission(area, "edit");
  const v = await restoreVersion(Number(formData.get("versionId")), user.id);
  if (v) await audit(user.id, `${v.entity}.version_restore`, v.entity, v.entityId, { version: v.version });
  refresh();
  redirect(`${back}${back.includes("?") ? "&" : "?"}restoredVersion=${v?.version ?? ""}`);
}

/** Puts a question back to an earlier saved version. Its status and translations stay as they are now. */
export async function restoreQuestionVersionAction(formData: FormData) {
  const user = await requirePermission("questions", "edit");
  const versionId = Number(formData.get("versionId"));
  const [v] = await db.select().from(questionVersions).where(eq(questionVersions.id, versionId)).limit(1);
  if (!v) redirect("/admin/questions");
  const [cur] = await db.select().from(questions).where(eq(questions.id, v.questionId)).limit(1);
  if (!cur) redirect("/admin/questions");
  const snap = v.snapshot as Partial<typeof questions.$inferSelect>;
  const nextVersion = cur.version + 1;
  const curExtras = (cur.extras ?? {}) as Record<string, unknown>;
  const [updated] = await db
    .update(questions)
    .set({
      type: snap.type ?? cur.type,
      difficulty: snap.difficulty ?? cur.difficulty,
      stem: snap.stem ?? cur.stem,
      scenario: snap.scenario ?? null,
      patient: snap.patient ?? null,
      exhibit: snap.exhibit ?? null,
      content: snap.content ?? cur.content,
      answer: snap.answer ?? cur.answer,
      rationale: snap.rationale ?? cur.rationale,
      optionExplanations: snap.optionExplanations ?? null,
      extras: { ...((snap.extras ?? {}) as Record<string, unknown>), translations: curExtras.translations },
      clinicalConcept: snap.clinicalConcept ?? null,
      clinicalSetting: snap.clinicalSetting ?? null,
      tags: snap.tags ?? cur.tags,
      references: snap.references ?? null,
      imageUrl: snap.imageUrl ?? null,
      imageUrls: snap.imageUrls ?? [],
      version: nextVersion,
      updatedAt: new Date(),
    })
    .where(eq(questions.id, cur.id))
    .returning();
  await db.insert(questionVersions).values({ questionId: cur.id, version: nextVersion, snapshot: updated, editedBy: user.id, note: `Restored version ${v.version}` });
  await audit(user.id, "question.version_restore", "question", cur.id, { version: v.version });
  revalidatePath(`/admin/questions/${cur.id}`);
  redirect(`/admin/questions/${cur.id}?restoredVersion=${v.version}#versions`);
}
