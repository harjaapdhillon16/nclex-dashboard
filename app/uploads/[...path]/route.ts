import { readFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

const TYPES: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
};

/**
 * Serves files uploaded through the admin panel. Runtime uploads are written to
 * public/uploads, but a production Next server only has the build-time public
 * manifest; this route reads the file from disk with a strict basename allowlist
 * (no traversal) and an explicit content type.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path: segments } = await params;
  const safe = segments.map((s) => path.basename(s));
  if (!safe.length) return new Response("Not found", { status: 404 });
  const filePath = path.join(process.cwd(), "public", "uploads", ...safe);
  try {
    const data = await readFile(filePath);
    const type = TYPES[path.extname(filePath).toLowerCase()] ?? "application/octet-stream";
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": type,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
