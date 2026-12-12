import Link from "next/link";
import { can, requirePermission } from "@/lib/permissions";
import { RowTools } from "@/components/admin/row-tools";
import { and, asc, desc, eq, ilike, or, sql, type SQL, ne } from "drizzle-orm";
import { BookOpen, Eye, Layers, PlusCircle, Save, Sparkles, Trash2 } from "lucide-react";
import { db } from "@/lib/db";
import { exams, flashcards, studyMaterials, taxonomy } from "@/lib/db/schema";
import { aiEnabled } from "@/lib/ai";
import { StudyBook } from "@/components/study-book";
import { subjectStyle } from "@/lib/subject-style";
import { deleteFlashcardAction, deleteMaterialAction, generateCheatSheetAction, saveFlashcardAction, saveMaterialAction } from "../content-actions";

export const metadata = { title: "Lessons & flashcards · Admin" };

export default async function AdminContentPage({
  searchParams,
}: {
  searchParams: Promise<{ exam?: string; q?: string; saved?: string; error?: string; generated?: string; genError?: string }>;
}) {
  const sp = await searchParams;
  const staff = await requirePermission("lessons", "view");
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
    db.select().from(studyMaterials).where(and(ne(studyMaterials.status, "trashed"), ...mConds)).orderBy(desc(studyMaterials.createdAt)).limit(30),
    db.select().from(flashcards).where(and(ne(flashcards.status, "trashed"), ...fConds)).orderBy(desc(flashcards.createdAt)).limit(30),
    db.select({ id: taxonomy.id, name: taxonomy.name }).from(taxonomy).where(and(eq(taxonomy.kind, "topic"), eq(taxonomy.examId, selected?.id ?? allExams[0]?.id ?? -1))),
    db.select({ examId: studyMaterials.examId, n: sql<number>`count(*)::int` }).from(studyMaterials).groupBy(studyMaterials.examId),
  ]);
  const topicById = new Map(topicRows.map((t) => [t.id, t.name]));
  const examById = new Map(allExams.map((e) => [e.id, e]));
  const countByExam = new Map(counts.map((c) => [c.examId, c.n]));
  const canDelete = await can(staff, "lessons", "delete");
  const [canAdd, canEdit] = await Promise.all([can(staff, "lessons", "add"), can(staff, "lessons", "edit")]);
  const generatedId = Number(sp.generated) || 0;
  const aiReady = aiEnabled();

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

      {generatedId ? (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">
          Content generated. It is open below: read it, edit anything you like, set the status to <strong>published</strong> and save.
        </div>
      ) : null}
      {sp.genError ? <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-800 dark:text-rose-200">Could not generate: {sp.genError}</div> : null}

      {/* AI cheat sheet generator */}
      <details id="ai-generate" className="panel panel-pad scroll-mt-20" open={!generatedId}>
        <summary className="flex cursor-pointer select-none items-center gap-2 text-sm font-bold text-accent">
          <Sparkles className="h-4 w-4" /> Generate a study note or cheat sheet with AI
        </summary>
        <form action={generateCheatSheetAction} className="mt-4 space-y-3 text-xs">
          <p className="text-xs muted">
            Type a topic and choose what to write. A <strong>study note</strong> is a full textbook-style chapter: goals, numbered sections,
            flow diagrams, tables, mnemonics, test tips, priority rules, medical figures, a custom illustration and practice questions with
            rationales. A <strong>cheat sheet</strong> is a one-page summary. It takes one to three minutes and is saved as a draft so you can check it first.
          </p>
          {!aiReady ? (
            <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-amber-800 dark:text-amber-200">
              AI is not configured on this server. Add the <code>ANTHROPIC_API_KEY</code> secret to enable generation.
            </p>
          ) : null}
          <fieldset className="grid gap-2 sm:grid-cols-2">
            <legend className="label text-xs">What to generate</legend>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border p-3 has-[:checked]:border-accent has-[:checked]:bg-accent-subtle/50">
              <input type="radio" name="genKind" value="notes" defaultChecked className="mt-0.5 h-4 w-4" />
              <span><span className="block text-sm font-semibold">Study note (chapter)</span><span className="text-xs muted">Shown under Lessons &amp; videos</span></span>
            </label>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border p-3 has-[:checked]:border-accent has-[:checked]:bg-accent-subtle/50">
              <input type="radio" name="genKind" value="cheatsheet" className="mt-0.5 h-4 w-4" />
              <span><span className="block text-sm font-semibold">Cheat sheet</span><span className="text-xs muted">Shown under Cheat sheets</span></span>
            </label>
          </fieldset>
          <div className="grid gap-3 sm:grid-cols-[1fr_2fr]">
            <div>
              <label className="label text-xs" htmlFor="gen-exam">Course</label>
              <select id="gen-exam" name="examId" defaultValue={selected?.id ?? allExams[0]?.id} className="field text-sm">
                {allExams.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
              </select>
            </div>
            <div>
              <label className="label text-xs" htmlFor="gen-topic">Topic</label>
              <input id="gen-topic" name="topic" required maxLength={200} list="topic-list" className="field text-sm" placeholder="e.g. Diabetic ketoacidosis, Heart failure, Preeclampsia" />
            </div>
          </div>
          <div>
            <label className="label text-xs" htmlFor="gen-focus">Extra instructions (optional)</label>
            <input id="gen-focus" name="focus" maxLength={1000} className="field text-sm" placeholder="e.g. compare with HHS, include insulin drip priorities" />
          </div>
          <label className="flex items-center gap-2 text-xs">
            <input type="checkbox" name="publish" className="h-4 w-4 accent-[var(--accent)]" /> Publish immediately (skip the draft review)
          </label>
          <button type="submit" className="btn btn-primary btn-sm" disabled={!aiReady} data-loading-text="Generating… (1–3 min)">
            <Sparkles className="h-3.5 w-3.5" /> Generate
          </button>
        </form>
      </details>

      {/* New material */}
      <details id="new-material" className="panel panel-pad scroll-mt-20">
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
            <textarea name="body" required rows={7} className="field text-sm font-mono" />
            <details className="mt-1 rounded-lg border border-border bg-surface px-3 py-2 text-[11px] leading-relaxed"><summary className="cursor-pointer font-semibold text-accent">Formatting guide (boxes, diagrams, figures, questions)</summary><pre className="mt-2 whitespace-pre-wrap font-mono text-[11px]">{`## 1. Section title
:::goals Chapter goals
- Goal one
:::
:::mnemonic Valve order
"Try Pulling My Aorta" = Tricuspid, Pulmonic, Mitral, Aortic
:::
:::tip Test tip      :::priority Priority rule      :::remember Remember      :::note Exception
:::flow Blood flow
Body (veins) -> Right Atrium -(tricuspid)-> Right Ventricle -> [teal]Lungs
[red]Left Atrium -(mitral)-> [red]Left Ventricle -> [red]Aorta
:::
:::figure ecg-waveform-labelled
:::question
Which finding does the nurse expect?
A. Peripheral edema
B. Crackles in the lung bases
Answer: B
Rationale text.
:::`}</pre></details>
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
              <details key={m.id} id={`material-${m.id}`} open={m.id === generatedId} className="panel scroll-mt-20 overflow-hidden">
                <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2 p-3.5 text-xs hover:bg-muted/40">
                  <span className="chip font-semibold">{examById.get(m.examId)?.shortName ?? "—"}</span>
                  <span className="chip">{m.kind}</span>
                  <span className="min-w-0 flex-1 break-words text-sm font-semibold leading-snug">{m.title}</span>
                  <span className={`chip ${m.status === "published" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/15 text-amber-700 dark:text-amber-300"}`}>{m.status}</span>
                  <span className="text-[10px] muted">{topicById.get(m.topicId ?? -1) ?? "no topic"}</span>
                </summary>
                <div className="border-t border-border bg-muted/20 p-4">
                  {m.body ? (
                    <details className="mb-4 rounded-xl border border-border bg-surface" open={m.id === generatedId}>
                      <summary className="flex cursor-pointer select-none items-center gap-2 px-3 py-2 text-xs font-semibold text-accent"><Eye className="h-3.5 w-3.5" /> Preview as learners see it</summary>
                      <div className="border-t border-border px-4 py-3">
                        <h3 className="text-lg font-bold">{m.title}</h3>
                        {m.summary ? <p className="text-sm muted">{m.summary}</p> : null}
                        <StudyBook body={m.body} style={subjectStyle(m.title)} />
                      </div>
                    </details>
                  ) : null}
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
                    <div><label className="label text-xs">Body (Markdown)</label><textarea name="body" rows={12} defaultValue={m.body ?? ""} className="field text-sm font-mono" /><details className="mt-1 rounded-lg border border-border bg-surface px-3 py-2 text-[11px] leading-relaxed"><summary className="cursor-pointer font-semibold text-accent">Formatting guide (boxes, diagrams, figures, questions)</summary><pre className="mt-2 whitespace-pre-wrap font-mono text-[11px]">{`## 1. Section title
:::goals Chapter goals
- Goal one
:::
:::mnemonic Valve order
"Try Pulling My Aorta" = Tricuspid, Pulmonic, Mitral, Aortic
:::
:::tip Test tip      :::priority Priority rule      :::remember Remember      :::note Exception
:::flow Blood flow
Body (veins) -> Right Atrium -(tricuspid)-> Right Ventricle -> [teal]Lungs
[red]Left Atrium -(mitral)-> [red]Left Ventricle -> [red]Aorta
:::
:::figure ecg-waveform-labelled
:::question
Which finding does the nurse expect?
A. Peripheral edema
B. Crackles in the lung bases
Answer: B
Rationale text.
:::`}</pre></details></div>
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
                  <RowTools kind="material" id={m.id} status={m.status} back="/admin/content#materials" canAdd={canAdd} canEdit={canEdit} />
                  {canDelete && (
                    <form action={deleteMaterialAction} className="mt-2">
                      <input type="hidden" name="id" value={m.id} />
                      <button type="submit" className="btn btn-secondary btn-sm text-rose-600"><Trash2 className="h-3.5 w-3.5" /> Move to recycle bin</button>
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
                <span className="min-w-0 flex-1 break-words text-sm font-semibold leading-snug">{c.front}</span>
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
                <RowTools kind="flashcard" id={c.id} status={c.status} back="/admin/content#flashcards" canAdd={canAdd} canEdit={canEdit} />
                {canDelete && (
                  <form action={deleteFlashcardAction} className="mt-2">
                    <input type="hidden" name="id" value={c.id} />
                    <button type="submit" className="btn btn-secondary btn-sm text-rose-600"><Trash2 className="h-3.5 w-3.5" /> Move to recycle bin</button>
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
