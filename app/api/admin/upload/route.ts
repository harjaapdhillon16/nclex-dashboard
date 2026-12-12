import { getCurrentUser } from "@/lib/auth";
import { can } from "@/lib/permissions";
import { audit } from "@/lib/security";
import { storeFile, UploadError } from "@/lib/storage";

/** Upload one file to the media library. multipart/form-data: file, folder?, alt?, width?, height? */
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || !(await can(user, "media", "add"))) return Response.json({ error: "You do not have permission to upload." }, { status: 403 });
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!form || !file || typeof file === "string") return Response.json({ error: "No file received." }, { status: 400 });
  try {
    const asset = await storeFile(file, {
      folder: String(form.get("folder") ?? "general"),
      alt: String(form.get("alt") ?? "").trim() || null,
      userId: user.id,
      width: Number(form.get("width")) || null,
      height: Number(form.get("height")) || null,
    });
    await audit(user.id, "media.upload", "media", asset.id, { key: asset.key, size: asset.size });
    return Response.json({ id: asset.id, url: asset.url, kind: asset.kind, filename: asset.filename });
  } catch (e) {
    const msg = e instanceof UploadError ? e.message : "Upload failed.";
    return Response.json({ error: msg }, { status: 400 });
  }
}
