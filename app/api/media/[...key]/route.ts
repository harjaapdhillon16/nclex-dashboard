import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { mediaAssets, mediaBlobs } from "@/lib/db/schema";
import { r2 } from "@/lib/storage";

/** Serves uploaded files from R2 (with range support for video) or from the database fallback. */
export async function GET(req: Request, { params }: { params: Promise<{ key: string[] }> }) {
  const key = (await params).key.join("/");
  if (!/^[a-z0-9-]+\/\d{4}-\d{2}\/[0-9a-f-]{36}\.[a-z0-9]+$/.test(key)) return new Response("Not found", { status: 404 });
  const [asset] = await db.select({ mime: mediaAssets.mime, status: mediaAssets.status, storage: mediaAssets.storage, size: mediaAssets.size }).from(mediaAssets).where(eq(mediaAssets.key, key)).limit(1);
  if (!asset || asset.status !== "active") return new Response("Not found", { status: 404 });
  const headers = new Headers({
    "content-type": asset.mime,
    "cache-control": "public, max-age=31536000, immutable",
    "x-content-type-options": "nosniff",
    "accept-ranges": "bytes",
  });
  // SVG from our origin must not run scripts.
  if (asset.mime === "image/svg+xml") headers.set("content-security-policy", "default-src 'none'; style-src 'unsafe-inline'; sandbox");

  if (asset.storage === "r2") {
    const bucket = r2();
    if (!bucket) return new Response("Storage unavailable", { status: 503 });
    const range = req.headers.get("range")?.match(/^bytes=(\d+)-(\d*)$/);
    if (range) {
      const start = Number(range[1]);
      const end = range[2] ? Math.min(Number(range[2]), asset.size - 1) : asset.size - 1;
      if (start >= asset.size) return new Response(null, { status: 416, headers: { "content-range": `bytes */${asset.size}` } });
      const obj = await bucket.get(key, { range: { offset: start, length: end - start + 1 } });
      if (!obj) return new Response("Not found", { status: 404 });
      headers.set("content-range", `bytes ${start}-${end}/${asset.size}`);
      headers.set("content-length", String(end - start + 1));
      return new Response(obj.body, { status: 206, headers });
    }
    const obj = await bucket.get(key);
    if (!obj) return new Response("Not found", { status: 404 });
    headers.set("content-length", String(obj.size));
    return new Response(obj.body, { headers });
  }
  const [blob] = await db.select({ data: mediaBlobs.data }).from(mediaBlobs).where(eq(mediaBlobs.key, key)).limit(1);
  if (!blob) return new Response("Not found", { status: 404 });
  const bytes = Buffer.from(blob.data, "base64");
  headers.set("content-length", String(bytes.length));
  return new Response(bytes, { headers });
}
