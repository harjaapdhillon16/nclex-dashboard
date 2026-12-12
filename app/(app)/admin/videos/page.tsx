import Link from "next/link";
import { and, asc, desc, eq, ne } from "drizzle-orm";
import { Film, Plus, Save } from "lucide-react";
import { db } from "@/lib/db";
import { exams, studyMaterials, taxonomy } from "@/lib/db/schema";
import { can, requirePermission } from "@/lib/permissions";
import { storageMode } from "@/lib/storage";
import { chaptersText, videoSource } from "@/lib/video";
import { VideoPlayer } from "@/components/video-player";
import { UploadField } from "@/components/admin/upload-field";
import { RowTools } from "@/components/admin/row-tools";
import { saveVideoAction } from "./actions";
import { FormDraft } from "@/components/admin/form-draft";

export const metadata = { title: "Video studio · Admin" };
type M = typeof studyMaterials.$inferSelect;

export default async function VideoStudioPage({ searchParams }: { searchParams: Promise<{ edit?: string; saved?: string; error?: string; exam?: string }> }) {
  const sp = await searchParams;
  const user = await requirePermission("lessons", "view");
  const [canAdd, canEdit] = await Promise.all([can(user, "lessons", "add"), can(user, "lessons", "edit")]);
  const [examRows, videos] = await Promise.all([
    db.select({ id: exams.id, name: exams.name, shortName: exams.shortName }).from(exams).where(ne(exams.status, "trashed")).orderBy(asc(exams.displayOrder)),
    db.select().from(studyMaterials).where(and(eq(studyMaterials.kind, "video"), ne(studyMaterials.status, "trashed"), sp.exam ? eq(studyMaterials.examId, Number(sp.exam)) : undefined)).orderBy(desc(studyMaterials.createdAt)).limit(200),
  ]);
  const editing: M | undefined = sp.edit ? videos.find((v) => v.id === Number(sp.edit)) : undefined;
  const topics = await db.select({ id: taxonomy.id, name: taxonomy.name, examId: taxonomy.examId }).from(taxonomy).where(eq(taxonomy.kind, "topic")).orderBy(asc(taxonomy.name)).limit(1500);
  const topicName = new Map(topics.map((t) => [t.id, t.name]));
  const examName = new Map(examRows.map((e) => [e.id, e.shortName]));
  const mode = storageMode();
  const showForm = canAdd || (editing && canEdit);

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Video studio</h1>
          <p className="max-w-2xl text-sm muted">Add video lessons from an upload, YouTube or Vimeo, with chapters, captions and a transcript. Students see them in Lessons & videos.</p>
        </div>
        {editing && <Link href="/admin/videos" className="btn btn-secondary btn-sm"><Plus className="h-3.5 w-3.5" /> New video</Link>}
      </header>
      {sp.saved && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm">Video saved.</div>}
      {sp.error && <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">{sp.error === "url" ? "Use a YouTube or Vimeo link, or upload an MP4/WebM file." : "Choose a course and give the video a title."}</div>}

      <div className="grid gap-5 xl:grid-cols-[1fr_24rem]">
        {showForm && (
          <form action={saveVideoAction} className="panel panel-pad grid gap-3 text-xs sm:grid-cols-2" key={editing?.id ?? "new"}>
            <div className="sm:col-span-2"><FormDraft storageKey={`video:${editing?.id ?? "new"}`} label="this video" /></div>
            <h2 className="h-section sm:col-span-2">{editing ? `Edit: ${editing.title}` : "New video lesson"}</h2>
            {editing && <input type="hidden" name="id" value={editing.id} />}
            <div className="sm:col-span-2"><label className="label text-xs">Title</label><input name="title" required defaultValue={editing?.title} className="field text-sm" /></div>
            <div><label className="label text-xs">Course</label><select name="examId" defaultValue={editing?.examId ?? examRows[0]?.id} className="field text-sm">{examRows.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}</select></div>
            <div>
              <label className="label text-xs">Topic</label>
              <input name="topic" list="vid-topics" defaultValue={editing?.topicId ? topicName.get(editing.topicId) : ""} className="field text-sm" />
              <datalist id="vid-topics">{topics.slice(0, 400).map((t) => <option key={t.id} value={t.name} />)}</datalist>
            </div>
            <div className="sm:col-span-2">
              <UploadField name="url" label={mode === "r2" ? "Video: YouTube/Vimeo link or upload MP4/WebM" : "Video: YouTube or Vimeo link (uploads need R2)"} defaultValue={editing?.url} accept="video/mp4,video/webm" folder="videos" placeholder="https://youtu.be/…" />
            </div>
            <UploadField name="thumbnail" label="Thumbnail (optional, auto for YouTube)" defaultValue={editing?.meta?.thumbnail} accept="image/*" folder="video-thumbnails" />
            <div><label className="label text-xs">Length (minutes)</label><input name="durationMinutes" type="number" min={1} defaultValue={editing?.durationMinutes ?? ""} className="field text-sm" /></div>
            <UploadField name="captionsUrl" label="Captions file (.vtt, uploaded videos)" defaultValue={editing?.meta?.captionsUrl} accept=".vtt,text/vtt" folder="captions" />
            <div><label className="label text-xs">Captions language code</label><input name="captionsLang" defaultValue={editing?.meta?.captionsLang ?? "en"} className="field text-sm" /></div>
            <div className="sm:col-span-2"><label className="label text-xs">Short description</label><input name="summary" defaultValue={editing?.summary ?? ""} className="field text-sm" /></div>
            <div>
              <label className="label text-xs">Chapters (one per line: 0:00 Intro)</label>
              <textarea name="chapters" rows={7} defaultValue={chaptersText(editing?.meta)} className="field font-mono text-xs" placeholder={"0:00 Introduction\n2:30 Assessment\n7:45 Nursing priorities"} />
            </div>
            <div><label className="label text-xs">Transcript</label><textarea name="transcript" rows={7} defaultValue={editing?.meta?.transcript ?? ""} className="field text-xs" /></div>
            <div className="sm:col-span-2"><label className="label text-xs">Lesson notes under the video (Markdown, optional)</label><textarea name="body" rows={5} defaultValue={editing?.body ?? ""} className="field text-xs" /></div>
            <div><label className="label text-xs">Status</label><select name="status" defaultValue={editing?.status ?? "draft"} className="field text-sm">{["draft", "review", "published", "archived"].map((s) => <option key={s}>{s}</option>)}</select></div>
            <label className="flex items-center gap-2 self-end pb-2 text-sm"><input type="checkbox" name="free" defaultChecked={editing?.meta?.free} className="h-4 w-4" /> Free preview</label>
            <div className="sm:col-span-2"><button className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" /> {editing ? "Save video" : "Add video"}</button></div>
          </form>
        )}

        <aside className="space-y-3">
          {editing?.url && videoSource(editing.url) && (
            <div className="panel p-3">
              <div className="mb-2 text-xs font-bold uppercase tracking-wider muted">Preview</div>
              <VideoPlayer url={editing.url} title={editing.title} meta={editing.meta} />
            </div>
          )}
          <form className="flex gap-2">
            <select name="exam" defaultValue={sp.exam ?? ""} className="field text-sm"><option value="">All courses</option>{examRows.map((e) => <option key={e.id} value={e.id}>{e.shortName}</option>)}</select>
            <button className="btn btn-secondary btn-sm">Filter</button>
          </form>
          <div className="space-y-2">
            {videos.length === 0 && <div className="panel panel-pad text-sm muted">No videos yet.</div>}
            {videos.map((v) => (
              <div key={v.id} className={`panel flex gap-3 p-2.5 ${editing?.id === v.id ? "border-accent" : ""}`}>
                <Link href={`/admin/videos?edit=${v.id}`} className="grid h-14 w-24 shrink-0 place-items-center overflow-hidden rounded-lg bg-muted">
                  {v.meta?.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={v.meta.thumbnail} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <Film className="h-5 w-5 muted" />
                  )}
                </Link>
                <div className="min-w-0 flex-1">
                  <Link href={`/admin/videos?edit=${v.id}`} className="line-clamp-2 text-sm font-semibold hover:text-accent">{v.title}</Link>
                  <div className="text-[11px] muted">
                    {examName.get(v.examId)} · {v.status}
                    {v.meta?.chapters?.length ? ` · ${v.meta.chapters.length} chapters` : ""}
                    {!videoSource(v.url) && " · no playable video yet"}
                  </div>
                  <RowTools kind="material" id={v.id} status={v.status} back="/admin/videos" canAdd={canAdd} canEdit={canEdit} />
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
