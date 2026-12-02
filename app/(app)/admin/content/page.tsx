import Link from "next/link";
import { and, asc, desc, eq, ilike, or, sql, type SQL } from "drizzle-orm";
import { BookOpen, Layers, PlusCircle, Save, Trash2 } from "lucide-react";
import { db } from "@/lib/db";
import { exams, flashcards, studyMaterials, taxonomy } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { deleteFlashcardAction, deleteMaterialAction, saveFlashcardAction, saveMaterialAction } from "../content-actions";

export const metadata = { title: "Lessons & flashcards · Admin" };

export default async function AdminContentPage({
  searchParams,
}: {
  searchParams: Promise<{ exam?: string; q?: string; saved?: string; error?: string }>;
}) {
  const sp = await searchParams;
  const staff = await requireUser(["admin", "reviewer", "instructor"]);
  const allExams = await db.select().from(exams).orderBy(asc(exams.displayOrder));
  const selected = sp.exam ? allExams.find((e) => e.slug === sp.exam) : undefined;
  const search = sp.q?.trim();

  const mConds: SQL[] = [];
  if (selected) mConds.push(eq(studyMaterials.examId, selected.id));
  if (search) mConds.push(or(ilike(studyMaterials.title, `%${search}%`), ilike(studyMaterials.body, `%${search}%`))!);
  const fConds: SQL[] = [];
  if (selected) fConds.push(eq(flashcards.examId, selected.id));
  if (search) fConds.push(or(ilike(flashcards.front, `%${search}%`), ilike(flashcards.back, `%${search}%`))!);

  const [materials, cards, topicRows, counts] = await Promise.all([
    db.select().from(studyMaterials).where(mConds.length ? and(...mConds) : undefined).orderBy(desc(studyMaterials.createdAt)).limit(30),
    db.select().from(flashcards).where(fConds.length ? and(...fConds) : undefined).orderBy(desc(flashcards.createdAt)).limit(30),
    db.select({ id: taxonomy.id, name: taxonomy.name }).from(taxonomy).where(and(eq(taxonomy.kind, "topic"), eq(taxonomy.examId, selected?.id ?? allExams[0]?.id ?? -1))),
    db.select({ examId: studyMaterials.examId, n: sql<number>`count(*)::int` }).from(studyMaterials).groupBy(studyMaterials.examId),
  ]);
  const topicById = new Map(topicRows.map((t) => [t.id, t.name]));
  const examById = new Map(allExams.map((e) => [e.id, e]));
  const countByExam = new Map(counts.map((c) => [c.examId, c.n]));
  const canDelete = staff.role === "admin";

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Lessons &amp; flashcards</h1>
          <p className="max-w-2xl text-sm muted">
            Add and edit the educational content learners read: notes, guides, video outlines, cheat sheets and spaced-repetition cards.
            Every change appears in the course immediately.
          </p>
        </div>
        <div className="flex gap-2">
          <span className="chip">{materials.length} materials</span>
          <span className="chip">{cards.length} cards</span>
        </div>
      </header>

      {sp.saved && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">Saved. The learner course is up to date.</div>}
      {sp.error && <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-800 dark:text-rose-200">A required field was missing. Please review and save again.</div>}

      <form method="get" className="panel panel-pad grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <div>
          <label className="label text-xs" htmlFor="exam">Course</label>
          <select id="exam" name="exam" defaultValue={sp.exam ?? ""} className="field text-sm">
            <option value="">All courses</option>
            {allExams.map((e) => <option key={e.id} value={e.slug}>{e.name}</option>)}
          </select>
        </div>
        <div>
          <label className="label text-xs" htmlFor="q">Search title or body</label>
          <input id="q" name="q" defaultValue={search ?? ""} className="field text-sm" placeholder="e.g. sepsis, delegation…" />
        </div>
        <button type="submit" className="btn btn-primary btn-sm">Apply</button>
      </form>

      {/* New material */}
      <details className="panel panel-pad">
        <summary className="flex cursor-pointer select-none items-center gap-2 text-sm font-bold text-accent">
          <PlusCircle className="h-4 w-4" /> Add educational content
        </summary>
        <form action={saveMaterialAction} className="mt-4 space-y-3 text-xs">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="label text-xs">Course</label>
              <select name="examId" defaultValue={selected?.id ?? allExams[0]?.id} className="field text-sm">
                {allExams.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
              </select>
            </div>
            <div>
              <label className="label text-xs">Kind</label>
              <select name="kind" className="field text-sm">
                {["notes", "guide", "video", "cheatsheet", "syllabus"].map((k) => <option key={k} value={k}>{k}</option>)}
              </select>
            </div>
            <div>
              <label className="label text-xs">Topic (optional)</label>
              <input name="topic" list="topic-list" className="field text-sm" placeholder="Exact topic name" />
              <datalist id="topic-list">{topicRows.slice(0, 250).map((t) => <option key={t.id} value={t.name} />)}</datalist>
            </div>
            <div>
              <label className="label text-xs">Read time (minutes)</label>
              <input name="durationMinutes" type="number" min={1} defaultValue={5} className="field text-sm" />
            </div>
          </div>
          <div>
            <label className="label text-xs">Title</label>
            <input name="title" required className="field text-sm" placeholder="e.g. Sepsis: recognition and first-hour priorities" />
          </div>
          <div>
            <label className="label text-xs">Summary</label>
            <input name="summary" className="field text-sm" />
          </div>
          <div>
            <label className="label text-xs">Body (Markdown)</label>
            <textarea name="body" required rows={7} className="field text-sm" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label text-xs">Video or resource URL (optional)</label>
              <input name="url" className="field text-sm" placeholder="https://…" />
            </div>
            <div>
              <label className="label text-xs">Status</label>
              <select name="status" className="field text-sm"><option value="published">published</option><option value="draft">draft</option></select>
            </div>
          </div>
          <div>
            <label className="label text-xs">Or upload a PDF resource (max 6 MB)</label>
            <input name="materialFile" type="file" accept="application/pdf" className="field text-xs file:mr-2 file:rounded file:border-0 file:bg-muted file:px-2 file:py-1 file:text-xs" />
          </div>
          <button type="submit" className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" /> Publish content</button>
        </form>
      </details>

      {/* Materials list */}
      <section id="materials" className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="h-section flex items-center gap-2"><BookOpen className="h-4 w-4 text-accent" /> Educational materials</h2>
            <p className="text-xs muted">Notes, guides, videos and cheat sheets. Open a row to edit it.</p>
          </div>
          <span className="text-[11px] muted">{selected ? `${selected.name} · ${countByExam.get(selected.id) ?? 0} total` : "All courses"}</span>
        </div>
        {materials.length === 0 ? (
          <div className="panel panel-pad text-sm muted">No materials match this filter.</div>
        ) : (
          <div className="space-y-2">
            {materials.map((m) => (
              <details key={m.id} className="panel overflow-hidden">
                <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2 p-3.5 text-xs hover:bg-muted/40">
                  <span className="chip font-semibold">{examById.get(m.examId)?.shortName ?? "—"}</span>
                  <span className="chip">{m.kind}</span>
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold">{m.title}</span>
                  <span className={`chip ${m.status === "published" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/15 text-amber-700 dark:text-amber-300"}`}>{m.status}</span>
                  <span className="text-[10px] muted">{topicById.get(m.topicId ?? -1) ?? "no topic"}</span>
                </summary>
                <div className="border-t border-border bg-muted/20 p-4">
                  <form action={saveMaterialAction} className="space-y-3 text-xs">
                    <input type="hidden" name="id" value={m.id} />
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      <div>
                        <label className="label text-xs">Course</label>
                        <select name="examId" defaultValue={m.examId} className="field text-sm">{allExams.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}</select>
                      </div>
                      <div>
                        <label className="label text-xs">Kind</label>
                        <select name="kind" defaultValue={m.kind} className="field text-sm">{["notes", "guide", "video", "cheatsheet", "syllabus"].map((k) => <option key={k} value={k}>{k}</option>)}</select>
                      </div>
                      <div>
                        <label className="label text-xs">Topic</label>
                        <input name="topic" defaultValue={topicById.get(m.topicId ?? -1) ?? ""} list="topic-list" className="field text-sm" />
                      </div>
                      <div>
                        <label className="label text-xs">Read time</label>
                        <input name="durationMinutes" type="number" defaultValue={m.durationMinutes ?? 5} className="field text-sm" />
                      </div>
                    </div>
                    <div><label className="label text-xs">Title</label><input name="title" defaultValue={m.title} required className="field text-sm" /></div>
                    <div><label className="label text-xs">Summary</label><input name="summary" defaultValue={m.summary ?? ""} className="field text-sm" /></div>
                    <div><label className="label text-xs">Body (Markdown)</label><textarea name="body" rows={12} defaultValue={m.body ?? ""} className="field text-sm font-mono" /></div>
                    <div>
                      <label className="label text-xs">Replace resource file (PDF, max 6 MB)</label>
                      <input name="materialFile" type="file" accept="application/pdf" className="field text-xs file:mr-2 file:rounded file:border-0 file:bg-muted file:px-2 file:py-1 file:text-xs" />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div><label className="label text-xs">Video / resource URL</label><input name="url" defaultValue={m.url ?? ""} className="field text-sm" /></div>
                      <div><label className="label text-xs">Status</label><select name="status" defaultValue={m.status} className="field text-sm"><option value="published">published</option><option value="draft">draft</option></select></div>
                      <div className="flex items-end gap-2">
                        <button type="submit" className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" /> Save changes</button>
                      </div>
                    </div>
                  </form>
                  {canDelete && (
                    <form action={deleteMaterialAction} className="mt-3 border-t border-border pt-3">
                      <input type="hidden" name="id" value={m.id} />
                      <button type="submit" className="btn btn-secondary btn-sm text-rose-600"><Trash2 className="h-3.5 w-3.5" /> Delete permanently</button>
                    </form>
                  )}
                </div>
              </details>
            ))}
          </div>
        )}
      </section>

      {/* Flashcards */}
      <section id="flashcards" className="space-y-3">
        <div>
          <h2 className="h-section flex items-center gap-2"><Layers className="h-4 w-4 text-accent" /> Flashcards</h2>
          <p className="text-xs muted">Front/back cards feed the spaced-repetition review. Open one to edit it.</p>
        </div>
        <details className="panel panel-pad">
          <summary className="flex cursor-pointer select-none items-center gap-2 text-sm font-bold text-accent"><PlusCircle className="h-4 w-4" /> Add a flashcard</summary>
          <form action={saveFlashcardAction} className="mt-4 space-y-3 text-xs">
            <div className="grid gap-3 sm:grid-cols-3">
              <div><label className="label text-xs">Course</label><select name="examId" defaultValue={selected?.id ?? allExams[0]?.id} className="field text-sm">{allExams.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}</select></div>
              <div><label className="label text-xs">Topic</label><input name="topic" list="topic-list" className="field text-sm" placeholder="Exact topic name" /></div>
              <div><label className="label text-xs">Status</label><select name="status" className="field text-sm"><option value="published">published</option><option value="draft">draft</option></select></div>
            </div>
            <div><label className="label text-xs">Front</label><input name="front" required className="field text-sm" /></div>
            <div><label className="label text-xs">Back</label><input name="back" required className="field text-sm" /></div>
            <button type="submit" className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" /> Save card</button>
          </form>
        </details>
        <div className="space-y-2">
          {cards.map((c) => (
            <details key={c.id} className="panel overflow-hidden">
              <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2 p-3.5 text-xs hover:bg-muted/40">
                <span className="chip font-semibold">{examById.get(c.examId)?.shortName ?? "—"}</span>
                <span className="min-w-0 flex-1 truncate text-sm font-semibold">{c.front}</span>
                <span className="text-[10px] muted">{topicById.get(c.topicId ?? -1) ?? "no topic"}</span>
              </summary>
              <div className="border-t border-border bg-muted/20 p-4">
                <form action={saveFlashcardAction} className="space-y-3 text-xs">
                  <input type="hidden" name="id" value={c.id} />
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div><label className="label text-xs">Course</label><select name="examId" defaultValue={c.examId} className="field text-sm">{allExams.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}</select></div>
                    <div><label className="label text-xs">Topic</label><input name="topic" defaultValue={topicById.get(c.topicId ?? -1) ?? ""} list="topic-list" className="field text-sm" /></div>
                    <div><label className="label text-xs">Status</label><select name="status" defaultValue={c.status} className="field text-sm"><option value="published">published</option><option value="draft">draft</option></select></div>
                  </div>
                  <div><label className="label text-xs">Front</label><input name="front" defaultValue={c.front} required className="field text-sm" /></div>
                  <div><label className="label text-xs">Back</label><input name="back" defaultValue={c.back} required className="field text-sm" /></div>
                  <div className="flex gap-2"><button type="submit" className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" /> Save</button></div>
                </form>
                {canDelete && (
                  <form action={deleteFlashcardAction} className="mt-3 border-t border-border pt-3">
                    <input type="hidden" name="id" value={c.id} />
                    <button type="submit" className="btn btn-secondary btn-sm text-rose-600"><Trash2 className="h-3.5 w-3.5" /> Delete card</button>
                  </form>
                )}
              </div>
            </details>
          ))}
        </div>
      </section>

      <p className="text-[11px] faint">
        Looking for questions? <Link href="/admin/questions" className="font-semibold text-accent underline">Open the question editor</Link>.
      </p>
    </div>
  );
}
