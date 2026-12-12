"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { mediaAssets } from "@/lib/db/schema";
import { requirePermission } from "@/lib/permissions";
import { audit } from "@/lib/security";
import { deleteStoredFile } from "@/lib/storage";

const back = (formData: FormData) => String(formData.get("back") ?? "/admin/library");

export async function updateAssetAction(formData: FormData) {
  const user = await requirePermission("media", "edit");
  const id = Number(formData.get("id"));
  const folder = String(formData.get("folder") ?? "general").toLowerCase().replace(/[^a-z0-9-]+/g, "-").slice(0, 40) || "general";
  const tags = String(formData.get("tags") ?? "").split(",").map((t) => t.trim()).filter(Boolean).slice(0, 20);
  await db.update(mediaAssets).set({ alt: String(formData.get("alt") ?? "").trim() || null, folder, tags, filename: String(formData.get("filename") ?? "").trim().slice(0, 200) || undefined }).where(eq(mediaAssets.id, id));
  await audit(user.id, "media.update", "media", id, { folder });
  revalidatePath("/admin/library");
  redirect(back(formData));
}

/** Counts where a file URL is used so admins don't delete something live. */
export async function assetUsage(url: string) {
  const r = await db.execute<{ n: number }>(sql`
    select (
      (select count(*) from questions where status <> 'trashed' and (image_url = ${url} or ${url} = any(image_urls) or stem like ${"%" + url + "%"} or rationale like ${"%" + url + "%"}))
      + (select count(*) from study_materials where status <> 'trashed' and (url = ${url} or body like ${"%" + url + "%"} or meta::text like ${"%" + url + "%"}))
      + (select count(*) from medical_images where status <> 'trashed' and image_url = ${url})
      + (select count(*) from case_studies where status <> 'trashed' and (sections::text like ${"%" + url + "%"} or patient::text like ${"%" + url + "%"}))
    )::int as n`);
  return r.rows[0]?.n ?? 0;
}

export async function trashAssetAction(formData: FormData) {
  const user = await requirePermission("media", "delete");
  const id = Number(formData.get("id"));
  const [a] = await db.select().from(mediaAssets).where(eq(mediaAssets.id, id)).limit(1);
  if (!a) redirect(back(formData));
  const used = await assetUsage(a.url);
  if (used > 0 && formData.get("confirm") !== "yes") redirect(`/admin/library?asset=${id}&inuse=${used}`);
  await db.update(mediaAssets).set({ status: "trashed" }).where(eq(mediaAssets.id, id));
  await audit(user.id, "media.trash", "media", id, { used });
  revalidatePath("/admin/library");
  redirect("/admin/library?trashed=1");
}

export async function restoreAssetAction(formData: FormData) {
  const user = await requirePermission("media", "delete");
  const id = Number(formData.get("id"));
  await db.update(mediaAssets).set({ status: "active" }).where(eq(mediaAssets.id, id));
  await audit(user.id, "media.restore", "media", id, {});
  revalidatePath("/admin/library");
  redirect("/admin/library?status=trashed");
}

export async function purgeAssetAction(formData: FormData) {
  const user = await requirePermission("media", "delete");
  const id = Number(formData.get("id"));
  if (formData.get("confirm") !== "DELETE") redirect("/admin/library?status=trashed&error=confirm");
  const [a] = await db.select().from(mediaAssets).where(eq(mediaAssets.id, id)).limit(1);
  if (!a || a.status !== "trashed") redirect("/admin/library?status=trashed");
  await deleteStoredFile(a);
  await db.delete(mediaAssets).where(eq(mediaAssets.id, id));
  await audit(user.id, "media.purge", "media", id, { key: a.key });
  revalidatePath("/admin/library");
  redirect("/admin/library?status=trashed&purged=1");
}
