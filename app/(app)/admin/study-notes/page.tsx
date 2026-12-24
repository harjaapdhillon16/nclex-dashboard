import Link from "next/link";
import { and, asc, eq, ilike, sql } from "drizzle-orm";
import { ArrowLeft, ArrowRight, Eye, Search, Upload } from "lucide-react";
import { db } from "@/lib/db";
import { exams, studyNotes, syllabusTopics } from "@/lib/db/schema";
import { can, requirePermission } from "@/lib/permissions";
import { publishCourseNotesAction, setNoteStatusAction, uploadNotesAction } from "./actions";

export const metadata = { title: "Study notes · Admin" };
const PER_PAGE = 50;

export default async function AdminStudyNotesPage({ searchParams }: { searchParams: Promise<{ exam?: string; status?: string; q?: string; page?: string; error?: string; uploaded?: string }> }) {
  const sp = await searchParams;
  const user = await requirePermission("lessons", "view");
  const [mayPublish, mayAdd, courses] = await Promise.all([
    can(user, "lessons", "publish"),
    can(user, "lessons", "add"),
    db
      .select({
        id: exams.id,
        slug: exams.slug,
        name: exams.shortName,
        topics: sql<number>`count(${syllabusTopics.id})::int`,
        published: sql<number>`count(*) filter (where ${studyNotes.status} = 'published')::int`,
        drafts: sql<number>`count(*) filter (where ${studyNotes.status} = 'draft')::int`,
      })
      .from(exams)
      .leftJoin(syllabusTopics, eq(syllabusTopics.examId, exams.id))
      .leftJoin(studyNotes, eq(studyNotes.id, syllabusTopics.noteId))
      .groupBy(exams.id)
      .orderBy(sql`count(*) filter (where ${studyNotes.status} = 'draft') desc, count(${studyNotes.id}) desc`, asc(exams.displayOrder)),
  ]);
  const course = courses.find((c) => String(c.id) === sp.exam) ?? null;
  const status = sp.status === "published" ? "published" : "draft";
  const q = (sp.q ?? "").trim().slice(0, 80);
  const page = Math.max(1, Math.trunc(Number(sp.page)) || 1);
  const notes = course
    ? await db
        .select({ topicId: syllabusTopics.id, name: syllabusTopics.name, subject: syllabusTopics.subject, noteId: studyNotes.id, verified: studyNotes.sourceVerified })
        .from(syllabusTopics)
        .innerJoin(studyNotes, eq(studyNotes.id, syllabusTopics.noteId))
        .where(and(eq(syllabusTopics.examId, course.id), eq(studyNotes.status, status), q ? ilike(syllabusTopics.name, `%${q.replace(/[\\%_]/g, "\\$&")}%`) : undefined))
        .orderBy(asc(syllabusTopics.subjectOrder), asc(syllabusTopics.topicOrder))
        .limit(PER_PAGE + 1)
        .offset((page - 1) * PER_PAGE)
    : [];
  const href = (over: Record<string, string>) => `/admin/study-notes?${new URLSearchParams({ exam: String(course?.id ?? ""), status, ...(q ? { q } : {}), ...over })}`;

  return (
    <div className="space-y-6">
      <header>
        {course && (
          <Link href="/admin/study-notes" className="mb-1 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
            <ArrowLeft className="h-4 w-4" /> All courses
          </Link>
        )}
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{course ? `${course.name} study notes` : "Study notes"}</h1>
        <p className="max-w-2xl text-sm muted">Written notes for each syllabus topic. Drafts are hidden from students until you publish them. A note shared by two courses is published in both.</p>
      </header>

      {sp.error && <p role="alert" className="panel border-rose-500/40 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">{sp.error}</p>}
      {sp.uploaded && <p role="status" className="panel border-emerald-500/40 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">{sp.uploaded} topics uploaded. New notes are saved as drafts.</p>}

      {!course ? (
        <div className="table-wrapper" tabIndex={0} role="region" aria-label="Courses">
          <table className="table text-sm">
            <thead>
              <tr>
                <th>Course</th>
                <th>Topics</th>
                <th>Published notes</th>
                <th>Drafts to review</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c.id}>
                  <td><Link href={`/admin/study-notes?exam=${c.id}&status=${c.drafts ? "draft" : "published"}`} className="font-semibold text-accent underline">{c.name}</Link></td>
                  <td>{c.topics.toLocaleString()}</td>
                  <td>{c.published.toLocaleString()}</td>
                  <td>{c.drafts.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <Link href={href({ status: "draft" })} className={`btn btn-sm ${status === "draft" ? "btn-primary" : "btn-secondary"}`}>Drafts ({course.drafts.toLocaleString()})</Link>
            <Link href={href({ status: "published" })} className={`btn btn-sm ${status === "published" ? "btn-primary" : "btn-secondary"}`}>Published ({course.published.toLocaleString()})</Link>
            <form action="/admin/study-notes" className="flex flex-1 gap-2">
              <input type="hidden" name="exam" value={course.id} />
              <input type="hidden" name="status" value={status} />
              <input name="q" defaultValue={q} aria-label="Search topics" placeholder="Search topics" className="field min-w-40 flex-1" />
              <button className="btn btn-secondary btn-sm"><Search className="h-4 w-4" /> Search</button>
            </form>
          </div>

          <ul className="panel divide-y divide-border">
            {notes.length === 0 && <li className="p-4 text-sm muted">No {status === "draft" ? "drafts" : "published notes"} here.</li>}
            {notes.slice(0, PER_PAGE).map((n) => (
              <li key={n.topicId} className="flex flex-wrap items-center gap-3 px-4 py-3">
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">{n.name}</span>
                  <span className="block text-xs muted">{n.subject}{n.verified ? "" : " · source not verified"}</span>
                </span>
                <Link href={`/exam/${course.slug}/syllabus/${n.topicId}`} className="btn btn-ghost btn-sm"><Eye className="h-4 w-4" /> Read</Link>
                {mayPublish && (
                  <form action={setNoteStatusAction}>
                    <input type="hidden" name="noteId" value={n.noteId} />
                    <input type="hidden" name="status" value={status === "draft" ? "published" : "draft"} />
                    <button type="submit" className="btn btn-secondary btn-sm">{status === "draft" ? "Publish" : "Move to drafts"}</button>
                  </form>
                )}
              </li>
            ))}
          </ul>
          <div className="flex justify-between">
            {page > 1 ? <Link href={href({ page: String(page - 1) })} className="btn btn-secondary btn-sm"><ArrowLeft className="h-4 w-4" /> Previous</Link> : <span />}
            {notes.length > PER_PAGE && <Link href={href({ page: String(page + 1) })} className="btn btn-secondary btn-sm">Next <ArrowRight className="h-4 w-4" /></Link>}
          </div>

          {mayPublish && course.drafts > 0 && (
            <form action={publishCourseNotesAction} className="panel panel-pad flex flex-wrap items-center gap-3">
              <input type="hidden" name="examId" value={course.id} />
              <label className="flex flex-1 items-center gap-2 text-sm">
                <input type="checkbox" name="confirm" required className="h-4 w-4" /> A qualified reviewer has checked these drafts.
              </label>
              <button type="submit" className="btn btn-primary btn-sm">Publish all {course.name} drafts</button>
            </form>
          )}
        </>
      )}

      {mayAdd && (
        <form action={uploadNotesAction} className="panel panel-pad space-y-3">
          <h2 className="font-bold">Upload topics and notes</h2>
          <p className="text-sm muted">
            A JSON file of subjects, topics and notes (HTML), for example <code>{`{"Biology": {"Cell theory": "<p>…</p>"}}`}</code>. Leave a note empty to add only the topic. Up to 500 topics and 1 MB per file.
          </p>
          <div className="flex flex-wrap gap-2">
            <select name="examId" defaultValue={course?.id ?? ""} required aria-label="Course" className="field w-auto">
              <option value="" disabled>Choose a course</option>
              {courses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <input type="file" name="file" accept=".json,application/json" required aria-label="JSON file" className="field w-auto flex-1" />
            <button type="submit" className="btn btn-primary"><Upload className="h-4 w-4" /> Upload</button>
          </div>
        </form>
      )}
    </div>
  );
}
