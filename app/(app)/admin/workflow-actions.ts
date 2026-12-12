"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { audit } from "@/lib/security";
import { requirePermission } from "@/lib/permissions";
import { duplicateRow, moveRow, snapshotVersion, type CopyKind } from "@/lib/trash";

const AREA = { case: "cases", material: "lessons", flashcard: "flashcards", image: "media", taxonomy: "taxonomy" } as const;
const TABLE = { case: "case_studies", material: "study_materials", flashcard: "flashcards", image: "medical_images", taxonomy: "taxonomy" } as const;

function kindOf(formData: FormData): CopyKind {
  const k = String(formData.get("kind") ?? "");
  if (!(k in AREA)) throw new Error("Unknown item type");
  return k as CopyKind;
}
const backOf = (formData: FormData) => {
  const b = String(formData.get("back") ?? "/admin");
  return b.startsWith("/admin") ? b : "/admin";
};
function done(back: string, flag: string) {
  revalidatePath("/admin", "layout");
  revalidatePath("/", "layout");
  redirect(`${back.split("#")[0]}${back.includes("?") ? "&" : "?"}${flag}${back.includes("#") ? `#${back.split("#")[1]}` : ""}`);
}

export async function duplicateItemAction(formData: FormData) {
  const kind = kindOf(formData);
  const user = await requirePermission(AREA[kind], "add");
  const id = Number(formData.get("id"));
  const newId = await duplicateRow(kind, id, user.id);
  await audit(user.id, `${kind}.duplicate`, kind, id, { newId });
  done(backOf(formData), "duplicated=1");
}

/** Archive hides an item from students without deleting it; unarchive returns it as a draft (or active topic). */
export async function archiveItemAction(formData: FormData) {
  const kind = kindOf(formData);
  const user = await requirePermission(AREA[kind], "edit");
  const id = Number(formData.get("id"));
  const restore = formData.get("restore") === "1";
  await snapshotVersion(kind, id, user.id, restore ? "Before unarchive" : "Before archive");
  const to = restore ? (kind === "taxonomy" ? "active" : "draft") : "archived";
  await db.execute(sql`update ${sql.identifier(TABLE[kind])} set status = ${to} where id = ${id}`);
  await audit(user.id, `${kind}.${restore ? "unarchive" : "archive"}`, kind, id, {});
  done(backOf(formData), restore ? "unarchived=1" : "archived=1");
}

export async function moveItemAction(formData: FormData) {
  const kind = kindOf(formData);
  if (kind !== "taxonomy" && kind !== "image") throw new Error("This item type has no order");
  await requirePermission(AREA[kind], "edit");
  await moveRow(kind, Number(formData.get("id")), formData.get("dir") === "up" ? "up" : "down");
  done(backOf(formData), "moved=1");
}
