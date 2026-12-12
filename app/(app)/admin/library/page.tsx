import Link from "next/link";
import { and, desc, eq, ilike, or, sql, type SQL } from "drizzle-orm";
import { FileText, Film, Music, Trash2 } from "lucide-react";
import { db } from "@/lib/db";
import { mediaAssets } from "@/lib/db/schema";
import { can, requirePermission } from "@/lib/permissions";
import { storageMode } from "@/lib/storage";
import { MediaUploader } from "@/components/admin/media-uploader";
import { CopyButton } from "@/components/admin/copy-button";
import { assetUsage, purgeAssetAction, restoreAssetAction, trashAssetAction, updateAssetAction } from "./actions";

export const metadata = { title: "Media library · Admin" };

const size = (b: number) => (b > 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);

export default async function LibraryPage({
  searchParams,
}: {
  searchParams: Promise<{ folder?: string; kind?: string; q?: string; status?: string; asset?: string; inuse?: string; trashed?: string; purged?: string; error?: string }>;
}) {
  const sp = await searchParams;
  const user = await requirePermission("media", "view");
  const [canAdd, canEdit, canDelete] = await Promise.all([can(user, "media", "add"), can(user, "media", "edit"), can(user, "media", "delete")]);
  const status = sp.status === "trashed" ? "trashed" : "active";
  const where: SQL[] = [eq(mediaAssets.status, status)];
  if (sp.folder) where.push(eq(mediaAssets.folder, sp.folder));
  if (sp.kind) where.push(eq(mediaAssets.kind, sp.kind));
  if (sp.q?.trim()) where.push(or(ilike(mediaAssets.filename, `%${sp.q.trim()}%`), ilike(mediaAssets.alt, `%${sp.q.trim()}%`), sql`${sp.q.trim()} = any(${mediaAssets.tags})`)!);
  const [rows, folderRows, totals] = await Promise.all([
    db.select().from(mediaAssets).where(and(...where)).orderBy(desc(mediaAssets.createdAt)).limit(120),
    db.select({ folder: mediaAssets.folder, n: sql<number>`count(*)::int` }).from(mediaAssets).where(eq(mediaAssets.status, "active")).groupBy(mediaAssets.folder).orderBy(mediaAssets.folder),
    db.select({ n: sql<number>`count(*)::int`, bytes: sql<number>`coalesce(sum(size),0)::bigint` }).from(mediaAssets).where(eq(mediaAssets.status, "active")),
  ]);
  const selected = sp.asset ? rows.find((r) => r.id === Number(sp.asset)) ?? (await db.select().from(mediaAssets).where(eq(mediaAssets.id, Number(sp.asset))).limit(1))[0] : undefined;
  const usedBy = selected ? await assetUsage(selected.url) : 0;
  const mode = storageMode();
  const qs = (patch: Record<string, string | undefined>) => {
    const p = new URLSearchParams(Object.entries({ folder: sp.folder, kind: sp.kind, q: sp.q, status: sp.status, ...patch }).filter(([, v]) => v) as [string, string][]);
    return `/admin/library${p.size ? `?${p}` : ""}`;
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Media library</h1>
          <p className="max-w-2xl text-sm muted">Upload, crop and organise images, PDFs, audio and video once, then use their links in questions, lessons and case studies.</p>
        </div>
        <div className="text-xs muted">
          {totals[0]?.n ?? 0} files · {size(Number(totals[0]?.bytes ?? 0))} ·{" "}
          <span className={mode === "r2" ? "text-emerald-600" : "text-amber-600"}>{mode === "r2" ? "Cloudflare R2" : "Database storage (R2 not switched on)"}</span>
        </div>
      </header>

      {sp.trashed && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm">Moved to the bin. <Link href="/admin/library?status=trashed" className="font-semibold text-accent">Open bin</Link></div>}
      {sp.purged && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm">File deleted for good.</div>}
      {sp.error === "confirm" && <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm">Type DELETE to confirm.</div>}

      {canAdd && status === "active" && <MediaUploader folders={folderRows.map((f) => f.folder)} defaultFolder={sp.folder ?? "general"} storage={mode} />}

      <div className="grid gap-5 lg:grid-cols-[13rem_1fr]">
        <aside className="space-y-4 text-sm">
          <form className="space-y-2">
            {sp.folder && <input type="hidden" name="folder" value={sp.folder} />}
            {sp.status && <input type="hidden" name="status" value={sp.status} />}
            <input name="q" defaultValue={sp.q} placeholder="Search name, alt, tag" className="field text-sm" />
            <select name="kind" defaultValue={sp.kind ?? ""} className="field text-sm">
              <option value="">All types</option><option value="image">Images</option><option value="video">Video</option><option value="audio">Audio</option><option value="pdf">PDF & captions</option>
            </select>
            <button className="btn btn-secondary btn-sm w-full">Filter</button>
          </form>
          <nav className="space-y-0.5">
            <div className="px-2 text-[10px] font-bold uppercase tracking-wider muted">Folders</div>
            <Link href={qs({ folder: undefined })} className={`block rounded-lg px-2 py-1.5 ${!sp.folder ? "bg-accent-subtle font-semibold text-accent" : "hover:bg-muted"}`}>All</Link>
            {folderRows.map((f) => (
              <Link key={f.folder} href={qs({ folder: f.folder })} className={`flex justify-between rounded-lg px-2 py-1.5 ${sp.folder === f.folder ? "bg-accent-subtle font-semibold text-accent" : "hover:bg-muted"}`}>
                <span className="truncate">{f.folder}</span><span className="text-xs muted">{f.n}</span>
              </Link>
            ))}
            <Link href={qs({ status: status === "trashed" ? undefined : "trashed", folder: undefined })} className={`mt-2 flex items-center gap-1.5 rounded-lg px-2 py-1.5 ${status === "trashed" ? "bg-rose-500/10 font-semibold text-rose-700" : "hover:bg-muted"}`}>
              <Trash2 className="h-3.5 w-3.5" /> {status === "trashed" ? "Back to library" : "Bin"}
            </Link>
          </nav>
        </aside>

        <section className="space-y-4">
          {selected && (
            <div className="panel grid gap-4 p-4 md:grid-cols-[16rem_1fr]">
              <div className="grid place-items-center overflow-hidden rounded-xl bg-muted">
                {selected.kind === "image" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={selected.url} alt={selected.alt ?? ""} className="max-h-64 w-full object-contain" />
                ) : selected.kind === "video" ? (
                  <video src={selected.url} controls className="max-h-64 w-full" />
                ) : selected.kind === "audio" ? (
                  <audio src={selected.url} controls className="w-full p-2" />
                ) : (
                  <FileText className="m-10 h-10 w-10 muted" />
                )}
              </div>
              <div className="space-y-3 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold">{selected.filename}</span>
                  <span className="chip text-[10px]">{selected.kind}</span>
                  <span className="muted">{size(selected.size)}{selected.width ? ` · ${selected.width}×${selected.height}` : ""} · {selected.createdAt.toLocaleDateString()}</span>
                  <span className={`chip text-[10px] ${usedBy ? "bg-sky-500/15 text-sky-700" : ""}`}>used in {usedBy} item{usedBy === 1 ? "" : "s"}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <CopyButton text={selected.url} />
                  {selected.kind === "image" && <CopyButton text={`![${selected.alt ?? ""}](${selected.url})`} label="Copy for lesson text" />}
                  <a href={selected.url} target="_blank" className="btn btn-secondary btn-sm">Open</a>
                </div>
                {sp.inuse && (
                  <form action={trashAssetAction} className="flex flex-wrap items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3">
                    <input type="hidden" name="id" value={selected.id} /><input type="hidden" name="confirm" value="yes" />
                    <span>This file is used in {sp.inuse} item(s). Students will see a broken file.</span>
                    <button className="btn btn-sm border-0 bg-rose-600 text-white">Move to bin anyway</button>
                  </form>
                )}
                {canEdit && selected.status === "active" && (
                  <form action={updateAssetAction} className="grid gap-2 sm:grid-cols-2">
                    <input type="hidden" name="id" value={selected.id} />
                    <input type="hidden" name="back" value={qs({ asset: String(selected.id) })} />
                    <div><label className="label text-xs">File name</label><input name="filename" defaultValue={selected.filename} className="field text-sm" /></div>
                    <div><label className="label text-xs">Folder</label><input name="folder" defaultValue={selected.folder} list="lib-folders" className="field text-sm" /></div>
                    <div className="sm:col-span-2"><label className="label text-xs">Alt text</label><input name="alt" defaultValue={selected.alt ?? ""} className="field text-sm" /></div>
                    <div className="sm:col-span-2"><label className="label text-xs">Tags (comma separated)</label><input name="tags" defaultValue={selected.tags.join(", ")} className="field text-sm" /></div>
                    <datalist id="lib-folders">{folderRows.map((f) => <option key={f.folder} value={f.folder} />)}</datalist>
                    <div><button className="btn btn-primary btn-sm">Save</button></div>
                  </form>
                )}
                {canDelete && selected.status === "active" && !sp.inuse && (
                  <form action={trashAssetAction}><input type="hidden" name="id" value={selected.id} /><button className="btn btn-secondary btn-sm"><Trash2 className="h-3.5 w-3.5" /> Move to bin</button></form>
                )}
                {canDelete && selected.status === "trashed" && (
                  <div className="flex flex-wrap gap-2">
                    <form action={restoreAssetAction}><input type="hidden" name="id" value={selected.id} /><button className="btn btn-secondary btn-sm">Restore</button></form>
                    <form action={purgeAssetAction} className="flex gap-1"><input type="hidden" name="id" value={selected.id} /><input name="confirm" placeholder="Type DELETE" className="field w-28 py-1 text-xs" /><button className="btn btn-sm border-0 bg-rose-600 text-white">Delete for good</button></form>
                  </div>
                )}
              </div>
            </div>
          )}

          {rows.length === 0 ? (
            <div className="panel panel-pad text-sm muted">{status === "trashed" ? "The bin is empty." : "No files yet. Upload some above."}</div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
              {rows.map((a) => (
                <Link key={a.id} href={qs({ asset: String(a.id) })} className={`group overflow-hidden rounded-xl border bg-surface transition hover:-translate-y-0.5 hover:shadow-md ${selected?.id === a.id ? "border-accent ring-2 ring-accent/30" : "border-border"}`}>
                  <div className="grid aspect-square place-items-center bg-muted">
                    {a.kind === "image" ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={a.url} alt={a.alt ?? ""} loading="lazy" className="h-full w-full object-cover" />
                    ) : a.kind === "video" ? (
                      <Film className="h-8 w-8 muted" />
                    ) : a.kind === "audio" ? (
                      <Music className="h-8 w-8 muted" />
                    ) : (
                      <FileText className="h-8 w-8 muted" />
                    )}
                  </div>
                  <div className="p-2">
                    <div className="truncate text-xs font-medium">{a.filename}</div>
                    <div className="text-[10px] muted">{a.folder} · {size(a.size)}</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
