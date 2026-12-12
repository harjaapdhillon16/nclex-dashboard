import "server-only";
import { randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { db } from "@/lib/db";
import { mediaAssets, mediaBlobs } from "@/lib/db/schema";

/** Minimal R2 surface we use (avoids depending on workers-types). */
type R2Body = { body: ReadableStream; httpMetadata?: { contentType?: string }; size: number };
type R2Like = {
  put: (key: string, value: ArrayBuffer | ReadableStream, opts?: { httpMetadata?: { contentType?: string } }) => Promise<unknown>;
  get: (key: string, opts?: { range?: { offset: number; length?: number } }) => Promise<R2Body | null>;
  head: (key: string) => Promise<{ size: number; httpMetadata?: { contentType?: string } } | null>;
  delete: (key: string) => Promise<void>;
};

export function r2(): R2Like | null {
  try {
    const env = getCloudflareContext().env as unknown as Record<string, unknown>;
    return (env.MEDIA as R2Like | undefined) ?? null;
  } catch {
    return null;
  }
}
export const storageMode = () => (r2() ? "r2" : "db");

export const UPLOAD_TYPES: Record<string, { ext: string; kind: "image" | "video" | "audio" | "pdf" }> = {
  "image/png": { ext: "png", kind: "image" },
  "image/jpeg": { ext: "jpg", kind: "image" },
  "image/webp": { ext: "webp", kind: "image" },
  "image/gif": { ext: "gif", kind: "image" },
  "image/svg+xml": { ext: "svg", kind: "image" },
  "application/pdf": { ext: "pdf", kind: "pdf" },
  "video/mp4": { ext: "mp4", kind: "video" },
  "video/webm": { ext: "webm", kind: "video" },
  "audio/mpeg": { ext: "mp3", kind: "audio" },
  "audio/mp4": { ext: "m4a", kind: "audio" },
  "audio/webm": { ext: "weba", kind: "audio" },
  "text/vtt": { ext: "vtt", kind: "pdf" },
};
/** Database fallback is for small files only; video needs R2. */
export const DB_MAX = 4 * 1024 * 1024;
export const R2_MAX = 95 * 1024 * 1024; // Workers request body limit is 100 MB

export type StoredFile = typeof mediaAssets.$inferSelect;
export class UploadError extends Error {}

export async function storeFile(
  file: File,
  opts: { folder?: string; alt?: string | null; userId?: string | null; width?: number | null; height?: number | null; allow?: ("image" | "video" | "audio" | "pdf")[] },
): Promise<StoredFile> {
  const type = UPLOAD_TYPES[file.type] ?? (file.name.endsWith(".vtt") ? UPLOAD_TYPES["text/vtt"] : undefined);
  if (!type) throw new UploadError(`Files of type ${file.type || "unknown"} are not allowed.`);
  if (opts.allow && !opts.allow.includes(type.kind)) throw new UploadError(`A ${type.kind} file is not allowed here.`);
  const bucket = r2();
  const max = bucket ? R2_MAX : DB_MAX;
  if (file.size > max) {
    throw new UploadError(
      bucket ? `File is larger than ${Math.round(R2_MAX / 1048576)} MB.` : `Files over 4 MB (and all videos) need Cloudflare R2, which is not switched on yet.`,
    );
  }
  if (!bucket && type.kind === "video") throw new UploadError("Video uploads need Cloudflare R2, which is not switched on yet. Paste a YouTube or Vimeo link instead.");
  const folder = (opts.folder || "general").toLowerCase().replace(/[^a-z0-9-]+/g, "-").slice(0, 40) || "general";
  const key = `${folder}/${new Date().toISOString().slice(0, 7)}/${randomUUID()}.${type.ext}`;
  const bytes = await file.arrayBuffer();
  const mime = file.type || "text/vtt";
  if (bucket) await bucket.put(key, bytes, { httpMetadata: { contentType: mime } });
  else await db.insert(mediaBlobs).values({ key, data: Buffer.from(bytes).toString("base64") });
  const [row] = await db
    .insert(mediaAssets)
    .values({
      key,
      url: `/api/media/${key}`,
      storage: bucket ? "r2" : "db",
      kind: type.kind,
      filename: file.name.slice(0, 200) || `upload.${type.ext}`,
      mime,
      size: file.size,
      width: opts.width ?? null,
      height: opts.height ?? null,
      folder,
      alt: opts.alt ?? null,
      uploadedBy: opts.userId ?? null,
    })
    .returning();
  return row;
}

/** Removes the stored bytes (the asset row is removed by the caller). */
export async function deleteStoredFile(asset: Pick<StoredFile, "key" | "storage">) {
  if (asset.storage === "r2") await r2()?.delete(asset.key);
  else await db.delete(mediaBlobs).where(eq(mediaBlobs.key, asset.key));
}
