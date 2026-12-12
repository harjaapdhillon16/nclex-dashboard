import Link from "next/link";
import { can, requirePermission } from "@/lib/permissions";
import { RowTools } from "@/components/admin/row-tools";
import { asc, desc, ne } from "drizzle-orm";
import { ImagePlus, Images, Save, Trash2 } from "lucide-react";
import { db } from "@/lib/db";
import { exams, medicalImages } from "@/lib/db/schema";
import { FIGURE_BY_KEY, FIGURES, FIGURE_CATEGORIES } from "@/lib/medical-figures/registry";
import { deleteMedicalImageAction, saveMedicalImageAction } from "../content-actions";

export const metadata = { title: "Clinical images · Admin" };

export default async function AdminMediaPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string; inuse?: string; count?: string }>;
}) {
  const sp = await searchParams;
  const staff = await requirePermission("media", "view");
  const [allExams, images] = await Promise.all([
    db.select().from(exams).orderBy(asc(exams.displayOrder)),
    db.select().from(medicalImages).where(ne(medicalImages.status, "trashed")).orderBy(desc(medicalImages.createdAt)).limit(80),
  ]);
  const examById = new Map(allExams.map((e) => [e.id, e]));
  const canDelete = await can(staff, "media", "delete");
  const [canAdd, canEdit] = await Promise.all([can(staff, "media", "add"), can(staff, "media", "edit")]);

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Clinical images</h1>
          <p className="max-w-2xl text-sm muted">
            Manage the medical figure library and attach original ECGs, diagrams and clinical illustrations to the courses.
            Question attachments point at the same figure URL.
          </p>
        </div>
        <span className="chip">{images.length} published library images</span>
      </header>

      {sp.saved && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">Image saved and available to the learner library.</div>}
      {sp.inuse && (
        <form action={deleteMedicalImageAction} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-900 dark:text-amber-200">
          <span>
            <strong>This image is used by {sp.count} published question{sp.count === "1" ? "" : "s"}.</strong> If you delete it, those questions show no image until
            you restore it from the recycle bin.
          </span>
          <input type="hidden" name="id" value={sp.inuse} />
          <input type="hidden" name="confirm" value="yes" />
          <span className="flex gap-2">
            <a href="/admin/media" className="btn btn-secondary btn-sm">Keep it</a>
            <button type="submit" className="btn btn-sm border-0 bg-rose-600 text-white hover:bg-rose-700">Delete anyway</button>
          </span>
        </form>
      )}
      {sp.error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-800 dark:text-rose-200">
          {sp.error === "figure" ? "That figure key does not exist in the registry." : sp.error === "duplicate" ? "This figure is already in the library for that course." : "Add a title and either a generated figure or an image URL."}
        </div>
      )}

      <details id="new-image" className="panel panel-pad scroll-mt-20">
        <summary className="flex cursor-pointer select-none items-center gap-2 text-sm font-bold text-accent">
          <ImagePlus className="h-4 w-4" /> Add an image to the library
        </summary>
        <form action={saveMedicalImageAction} className="mt-4 space-y-3 text-xs">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="label text-xs">Course</label>
              <select name="examId" defaultValue={allExams[0]?.id} className="field text-sm">{allExams.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}</select>
            </div>
            <div>
              <label className="label text-xs">Generated figure</label>
              <select name="figureKey" className="field text-sm">
                <option value="">— none / uploaded image —</option>
                {FIGURES.map((f) => <option key={f.key} value={f.key}>{f.title}</option>)}
              </select>
            </div>
            <div>
              <label className="label text-xs">Category</label>
              <input name="category" list="image-categories" defaultValue="ECG & cardiac rhythms" className="field text-sm" />
              <datalist id="image-categories">{FIGURE_CATEGORIES.map((c) => <option key={c} value={c} />)}</datalist>
            </div>
            <div>
              <label className="label text-xs">Display order</label>
              <input name="displayOrder" type="number" defaultValue={images.length} className="field text-sm" />
            </div>
          </div>
          <div>
            <label className="label text-xs">Uploaded image URL (if not using a generated figure)</label>
            <input name="imageUrl" className="field text-sm font-mono" placeholder="https://… or /uploads/ecg.png" />
          </div>
          <div>
            <label className="label text-xs">Or upload an image file (PNG, JPG, WebP, GIF or SVG, max 6 MB)</label>
            <input name="imageFile" type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" className="field text-xs file:mr-2 file:rounded file:border-0 file:bg-muted file:px-2 file:py-1 file:text-xs" />
          </div>
          <div><label className="label text-xs">Title</label><input name="title" required className="field text-sm" /></div>
          <div><label className="label text-xs">Summary</label><input name="summary" className="field text-sm" /></div>
          <div><label className="label text-xs">Teaching text (Markdown)</label><textarea name="body" rows={5} className="field text-sm" /></div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div><label className="label text-xs">Alt text</label><input name="altText" className="field text-sm" /></div>
            <div><label className="label text-xs">Credit</label><input name="credit" defaultValue="Original illustration created for QREXq" className="field text-sm" /></div>
            <div><label className="label text-xs">Tags (comma separated)</label><input name="tags" className="field text-sm" /></div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div><label className="label text-xs">Status</label><select name="status" className="field text-sm"><option value="published">published</option><option value="draft">draft</option></select></div>
            <div className="flex items-end"><button type="submit" className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" /> Add image</button></div>
          </div>
        </form>
      </details>

      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="h-section flex items-center gap-2"><Images className="h-4 w-4 text-accent" /> Library ({images.length})</h2>
          <Link href="/exam/nclex-rn/images" className="text-xs font-semibold text-accent hover:underline">Open learner view →</Link>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {images.map((img) => (
            <details key={img.id} className="panel overflow-hidden">
              <summary className="flex cursor-pointer list-none items-center gap-3 p-3 hover:bg-muted/40">
                <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg border border-border bg-white p-1">
                  {img.figureKey || img.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={img.figureKey ? `/figures/${img.figureKey}.svg` : img.imageUrl!} alt={img.altText ?? img.title} loading="lazy" className="h-full w-full object-contain" />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold">{img.title}</div>
                  <div className="mt-0.5 text-[11px] muted">{examById.get(img.examId)?.shortName} · {img.category} · {img.figureKey ?? "upload"}</div>
                </div>
                <span className={`chip shrink-0 text-[10px] ${img.status === "published" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/15 text-amber-700 dark:text-amber-300"}`}>{img.status}</span>
              </summary>
              <div className="space-y-3 border-t border-border bg-muted/20 p-4">
                <form action={saveMedicalImageAction} className="space-y-3 text-xs">
                  <input type="hidden" name="id" value={img.id} />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div><label className="label text-xs">Course</label><select name="examId" defaultValue={img.examId} className="field text-sm">{allExams.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}</select></div>
                    <div>
                      <label className="label text-xs">Generated figure</label>
                      <select name="figureKey" defaultValue={img.figureKey ?? ""} className="field text-sm">
                        <option value="">— uploaded image —</option>
                        {FIGURES.map((f) => <option key={f.key} value={f.key}>{f.title}</option>)}
                      </select>
                    </div>
                  </div>
                  <div><label className="label text-xs">Uploaded image URL</label><input name="imageUrl" defaultValue={img.imageUrl ?? ""} className="field text-sm font-mono" /></div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div><label className="label text-xs">Title</label><input name="title" defaultValue={img.title} required className="field text-sm" /></div>
                    <div><label className="label text-xs">Category</label><input name="category" defaultValue={img.category} className="field text-sm" /></div>
                  </div>
                  <div><label className="label text-xs">Summary</label><input name="summary" defaultValue={img.summary ?? ""} className="field text-sm" /></div>
                  <div><label className="label text-xs">Teaching text</label><textarea name="body" rows={6} defaultValue={img.body ?? ""} className="field text-sm" /></div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div><label className="label text-xs">Alt text</label><input name="altText" defaultValue={img.altText ?? ""} className="field text-sm" /></div>
                    <div><label className="label text-xs">Credit</label><input name="credit" defaultValue={img.credit ?? ""} className="field text-sm" /></div>
                    <div><label className="label text-xs">Tags</label><input name="tags" defaultValue={img.tags.join(", ")} className="field text-sm" /></div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div><label className="label text-xs">Status</label><select name="status" defaultValue={img.status} className="field text-sm"><option value="published">published</option><option value="draft">draft</option></select></div>
                    <div><label className="label text-xs">Display order</label><input name="displayOrder" type="number" defaultValue={img.displayOrder} className="field text-sm" /></div>
                    <div className="flex items-end"><button type="submit" className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" /> Save image</button></div>
                  </div>
                </form>
                <RowTools kind="image" id={img.id} status={img.status} back="/admin/media" canAdd={canAdd} canEdit={canEdit} reorder />
                {canDelete && (
                  <form action={deleteMedicalImageAction}>
                    <input type="hidden" name="id" value={img.id} />
                    <button type="submit" className="btn btn-secondary btn-sm text-rose-600"><Trash2 className="h-3.5 w-3.5" /> Move to recycle bin</button>
                  </form>
                )}
                {img.figureKey && <p className="text-[10px] faint">Direct question URL: <code className="rounded bg-muted px-1">/figures/{img.figureKey}.svg</code></p>}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="panel panel-pad space-y-2">
        <h2 className="h-section">Available generated figures ({FIGURES.length})</h2>
        <p className="text-xs muted">Use one of these keys when authoring a question, or add it to the library above. All figures are original SVG illustrations, so there are no licensing restrictions or broken hotlinks.</p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {FIGURES.map((f) => (
            <span key={f.key} className="rounded-lg border border-border bg-surface px-2 py-1 font-mono text-[10px] text-foreground/70">{f.key}</span>
          ))}
        </div>
        <p className="text-[11px] faint">{Object.keys(FIGURE_BY_KEY).length} keys in the registry.</p>
      </section>
    </div>
  );
}
