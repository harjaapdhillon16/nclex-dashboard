import Link from "next/link";
import { can, requirePermission } from "@/lib/permissions";
import { asc, ne } from "drizzle-orm";
import { PlusCircle, Save, Trash2 } from "lucide-react";
import { db } from "@/lib/db";
import { examCategories, exams } from "@/lib/db/schema";
import { createOrUpdateExamCourseAction } from "../actions";
import { deleteExamAction, saveExamAction } from "../content-actions";

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string; error?: string }>;
}) {
  const sp = await searchParams;
  const staff = await requirePermission("exams", "view");
  const [categories, allExams] = await Promise.all([
    db.select().from(examCategories).orderBy(asc(examCategories.displayOrder)),
    db.select().from(exams).where(ne(exams.status, "trashed")).orderBy(asc(exams.displayOrder)),
  ]);
  const catById = new Map(categories.map((c) => [c.id, c.name]));
  const canEdit = await can(staff, "exams", "edit");

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Courses</h1>
        <p className="text-sm muted max-w-2xl">
          Turn a course on or off for learners, and add courses, units, topics or lessons. See how much content each course has on the{" "}
          <Link href="/admin" className="text-accent underline">
            Content
          </Link>{" "}
          page.
        </p>
        {!canEdit && <p className="text-xs muted">Only admins can change courses.</p>}
      </header>

      {sp.saved && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">Course updated. Learners see the new details immediately.</div>}
      {sp.deleted && <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-200">Course deleted with all of its questions, lessons and images.</div>}
      {sp.error && <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-800 dark:text-rose-200">{sp.error === "confirm" ? "Type DELETE in the confirmation box before deleting a course." : "Check the required course fields."}</div>}

      <section className="panel panel-pad">
        <ul className="divide-y divide-border">
          {allExams.map((e) => (
            <li key={e.id} className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <Link href={`/exam/${e.slug}`} className="text-sm font-semibold hover:text-accent hover:underline">
                  {e.name}
                </Link>
                <div className="text-xs muted">
                  {catById.get(e.categoryId)} · mock exam {e.mockQuestionCount} questions in {e.durationMinutes} min
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span
                  className={`chip text-[11px] font-semibold ${
                    e.status === "published"
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                  }`}
                >
                  {e.status === "published" ? "Visible" : "Hidden"}
                </span>
                <form action={createOrUpdateExamCourseAction}>
                  <input type="hidden" name="actionMode" value="toggle_status" />
                  <input type="hidden" name="examId" value={e.id} />
                  <input type="hidden" name="status" value={e.status === "published" ? "disabled" : "published"} />
                  <button type="submit" disabled={!canEdit} className="btn btn-secondary btn-sm">
                    {e.status === "published" ? "Hide" : "Show"}
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="h-section">Edit course details and exam modules</h2>
          <p className="text-xs muted">Change the course name, visible status and default mock-exam shape. Open a row to edit it.</p>
        </div>
        <div className="space-y-2">
          {allExams.map((e) => (
            <details key={e.id} className="panel overflow-hidden">
              <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2 p-3.5 text-sm hover:bg-muted/40">
                <span className="font-semibold">{e.name}</span>
                <span className="chip text-[10px]">{catById.get(e.categoryId)}</span>
                <span className="ml-auto text-[11px] muted">{e.mockQuestionCount} Q · {e.durationMinutes} min</span>
              </summary>
              <div className="border-t border-border bg-muted/20 p-4">
                <form action={saveExamAction} className="grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
                  <input type="hidden" name="id" value={e.id} />
                  <div><label className="label text-xs">Name</label><input name="name" defaultValue={e.name} required className="field text-sm" /></div>
                  <div><label className="label text-xs">Short name</label><input name="shortName" defaultValue={e.shortName} required className="field text-sm" /></div>
                  <div><label className="label text-xs">Status</label><select name="status" defaultValue={e.status} className="field text-sm"><option value="published">published</option><option value="draft">draft</option><option value="disabled">disabled</option></select></div>
                  <div><label className="label text-xs">Mock duration (min)</label><input name="durationMinutes" type="number" defaultValue={e.durationMinutes} className="field text-sm" /></div>
                  <div><label className="label text-xs">Mock questions</label><input name="mockQuestionCount" type="number" defaultValue={e.mockQuestionCount} className="field text-sm" /></div>
                  <div className="sm:col-span-2 lg:col-span-3"><label className="label text-xs">Description</label><input name="description" defaultValue={e.description ?? ""} className="field text-sm" /></div>
                  <div className="flex items-end"><button type="submit" disabled={!canEdit} className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" /> Save course</button></div>
                </form>
                {canEdit && (
                  <form action={deleteExamAction} className="mt-4 flex flex-wrap items-end gap-2 border-t border-border pt-3">
                    <input type="hidden" name="id" value={e.id} />
                    <div>
                      <label className="label text-xs">Type DELETE to remove this course and all of its content</label>
                      <input name="confirm" className="field text-sm font-mono" placeholder="DELETE" />
                    </div>
                    <button type="submit" className="btn btn-secondary btn-sm text-rose-600"><Trash2 className="h-3.5 w-3.5" /> Delete course</button>
                  </form>
                )}
              </div>
            </details>
          ))}
        </div>
      </section>

      {canEdit && (
        <div className="space-y-3">
          <details className="panel panel-pad">
            <summary className="flex cursor-pointer select-none items-center gap-2 text-sm font-bold text-accent">
              <PlusCircle className="h-4 w-4" />
              Add a course
            </summary>
            <form action={createOrUpdateExamCourseAction} className="mt-4 space-y-3 text-xs">
              <input type="hidden" name="actionMode" value="create" />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="label text-xs">Group</label>
                  <select name="categoryId" className="field text-xs">
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label text-xs">Name</label>
                  <input name="name" required placeholder="e.g. CCRN Critical Care" className="field text-xs" />
                </div>
                <div>
                  <label className="label text-xs">Short name</label>
                  <input name="shortName" required placeholder="e.g. CCRN" className="field text-xs" />
                </div>
                <div>
                  <label className="label text-xs">Mock exam length (minutes)</label>
                  <input name="durationMinutes" type="number" defaultValue={180} className="field text-xs" />
                </div>
                <div>
                  <label className="label text-xs">Mock exam questions</label>
                  <input name="mockQuestionCount" type="number" defaultValue={100} className="field text-xs" />
                </div>
              </div>
              <div>
                <label className="label text-xs">Description</label>
                <textarea name="description" rows={2} className="field text-xs" />
              </div>
              <button type="submit" className="btn btn-primary btn-sm">
                Create and show course
              </button>
            </form>
          </details>

          <details className="panel panel-pad">
            <summary className="flex cursor-pointer select-none items-center gap-2 text-sm font-bold text-accent">
              <PlusCircle className="h-4 w-4" />
              Add a unit or topic
            </summary>
            <form action={createOrUpdateExamCourseAction} className="mt-4 space-y-3 text-xs">
              <input type="hidden" name="actionMode" value="add_taxonomy" />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                <div>
                  <label className="label text-xs">Course</label>
                  <select name="examId" className="field text-xs">
                    {allExams.map((e) => (
                      <option key={e.id} value={e.id}>
                        {e.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label text-xs">Type</label>
                  <select name="kind" defaultValue="category" className="field text-xs">
                    <option value="category">Unit (blueprint category)</option>
                    <option value="section">Unit (exam section)</option>
                    <option value="topic">Topic</option>
                    <option value="subject">Subject</option>
                    <option value="system">Body system</option>
                  </select>
                </div>
                <div>
                  <label className="label text-xs">Name</label>
                  <input name="name" required className="field text-xs" />
                </div>
                <div>
                  <label className="label text-xs">Exam weight % (optional)</label>
                  <input name="weight" type="number" step="0.5" className="field text-xs" />
                </div>
              </div>
              <button type="submit" className="btn btn-secondary btn-sm">
                Add
              </button>
            </form>
          </details>

          <details className="panel panel-pad">
            <summary className="flex cursor-pointer select-none items-center gap-2 text-sm font-bold text-accent">
              <PlusCircle className="h-4 w-4" />
              Add a lesson
            </summary>
            <form action={createOrUpdateExamCourseAction} className="mt-4 space-y-3 text-xs">
              <input type="hidden" name="actionMode" value="add_material" />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="label text-xs">Course</label>
                  <select name="examId" className="field text-xs">
                    {allExams.map((e) => (
                      <option key={e.id} value={e.id}>
                        {e.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label text-xs">Kind</label>
                  <select name="kind" defaultValue="notes" className="field text-xs">
                    <option value="notes">Notes</option>
                    <option value="guide">Guide</option>
                    <option value="video">Video outline</option>
                  </select>
                </div>
                <div>
                  <label className="label text-xs">Title</label>
                  <input name="title" required className="field text-xs" />
                </div>
              </div>
              <div>
                <label className="label text-xs">One-line summary</label>
                <input name="summary" className="field text-xs" />
              </div>
              <div>
                <label className="label text-xs">Lesson text (Markdown)</label>
                <textarea name="body" required rows={6} className="field text-xs" />
              </div>
              <div>
                <label className="label text-xs">Topic (optional)</label>
                <input name="topic" placeholder="Exact name of an existing topic, e.g. Delegation" className="field text-xs" />
                <p className="mt-1 muted">
                  Linking a topic places the lesson under the right unit on the learning path. Without one it appears under “More
                  reading”.
                </p>
              </div>
              <button type="submit" className="btn btn-secondary btn-sm">
                Publish lesson
              </button>
            </form>
          </details>
        </div>
      )}
    </div>
  );
}
