import Link from "next/link";
import { can, requirePermission } from "@/lib/permissions";
import { RowTools } from "@/components/admin/row-tools";
import { asc, sql, ne } from "drizzle-orm";
import { FlaskConical, PlusCircle, Save, Trash2 } from "lucide-react";
import { db } from "@/lib/db";
import { caseStudies, exams, questions } from "@/lib/db/schema";
import { deleteCaseStudyAction, saveCaseStudyAction } from "../content-actions";

export const metadata = { title: "Case studies · Admin" };

export default async function AdminCasesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const sp = await searchParams;
  const staff = await requirePermission("cases", "view");
  const [allExams, cases, counts] = await Promise.all([
    db.select().from(exams).orderBy(asc(exams.displayOrder)),
    db.select().from(caseStudies).where(ne(caseStudies.status, "trashed")).orderBy(asc(caseStudies.title)).limit(100),
    db.select({ caseId: questions.caseStudyId, n: sql<number>`count(*)::int` }).from(questions).where(sql`${questions.caseStudyId} is not null`).groupBy(questions.caseStudyId),
  ]);
  const examById = new Map(allExams.map((e) => [e.id, e]));
  const countByCase = new Map(counts.map((c) => [c.caseId, Number(c.n)]));
  const canDelete = await can(staff, "cases", "delete");
  const [canAdd, canEdit] = await Promise.all([can(staff, "cases", "add"), can(staff, "cases", "edit")]);

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Clinical case studies</h1>
          <p className="max-w-2xl text-sm muted">
            Manage the multi-step NGN cases used in practice and the readiness examination. Cases progress through nurses&apos; notes,
            history, vitals, labs and orders; each case holds up to six linked questions.
          </p>
        </div>
        <span className="chip">{cases.length} cases</span>
      </header>

      {sp.saved && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">Case study saved.</div>}
      {sp.error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-800 dark:text-rose-200">
          {sp.error === "json" ? "The case JSON is not valid JSON." : sp.error === "structure" ? "The case needs a title and at least one question." : sp.error === "missing" ? "Paste a full case JSON document to create a case." : "Check the required fields."}
        </div>
      )}

      <details id="new-case" className="panel panel-pad scroll-mt-20">
        <summary className="flex cursor-pointer select-none items-center gap-2 text-sm font-bold text-accent">
          <PlusCircle className="h-4 w-4" /> Add a case study from JSON
        </summary>
        <form action={saveCaseStudyAction} className="mt-4 space-y-3 text-xs">
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="label text-xs">Course</label>
              <select name="examId" defaultValue={allExams.find((e) => e.slug === "nclex-rn")?.id ?? allExams[0]?.id} className="field text-sm">
                {allExams.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
              </select>
            </div>
            <div>
              <label className="label text-xs">Status</label>
              <select name="status" className="field text-sm"><option value="draft">draft</option><option value="published">published</option></select>
            </div>
            <div className="flex items-end"><span className="text-[11px] muted">Use the same case-study schema as the seed files.</span></div>
          </div>
          <div>
            <label className="label text-xs">Full case JSON (title, summary, patient, sections, 1–6 questions)</label>
            <textarea
              name="caseJson"
              rows={12}
              className="field font-mono text-xs"
              placeholder={`{
  "exam": "nclex-rn",
  "title": "Postoperative deterioration",
  "summary": "A 64-year-old man becomes tachycardic and hypotensive after surgery.",
  "difficulty": "moderate",
  "patient": { "age": "64", "gender": "Male", "history": "Open cholecystectomy" },
  "sections": [
    { "revealAt": 1, "tab": "Nurses' Notes", "text": "..." },
    { "revealAt": 2, "tab": "Vital Signs", "table": { "columns": ["Time", "BP"], "rows": [["08:00", "138/82"]] } }
  ],
  "questions": [
    { "stem": "...", "type": "mcq", "difficulty": "moderate", "topic": "Hemorrhagic shock",
      "content": { "options": [{"id":"a","text":"..."},{"id":"b","text":"..."}] },
      "answer": { "correct": "a" }, "rationale": "...", "step": "recognize_cues" }
  ]
}`}
            />
          </div>
          <button type="submit" className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" /> Create case study</button>
        </form>
      </details>

      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="h-section flex items-center gap-2"><FlaskConical className="h-4 w-4 text-accent" /> Case library</h2>
          <Link href="/exam/nclex-rn/cases" className="text-xs font-semibold text-accent hover:underline">Open learner view →</Link>
        </div>
        <div className="space-y-2">
          {cases.map((c) => (
            <details key={c.id} className="panel overflow-hidden">
              <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2 p-3.5 text-xs hover:bg-muted/40">
                <span className="chip font-semibold">{examById.get(c.examId)?.shortName ?? "—"}</span>
                <span className="min-w-0 flex-1 break-words text-sm font-semibold leading-snug">{c.title}</span>
                <span className="chip text-[10px]">{countByCase.get(c.id) ?? 0} items</span>
                <span className={`chip text-[10px] ${c.status === "published" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/15 text-amber-700 dark:text-amber-300"}`}>{c.status}</span>
              </summary>
              <div className="space-y-3 border-t border-border bg-muted/20 p-4">
                <form action={saveCaseStudyAction} className="space-y-3 text-xs">
                  <input type="hidden" name="id" value={c.id} />
                  <input type="hidden" name="examId" value={c.examId} />
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div><label className="label text-xs">Title</label><input name="title" defaultValue={c.title} required className="field text-sm" /></div>
                    <div><label className="label text-xs">Difficulty</label><select name="difficulty" defaultValue={c.difficulty} className="field text-sm"><option value="easy">easy</option><option value="moderate">moderate</option><option value="difficult">difficult</option><option value="advanced">advanced</option></select></div>
                    <div><label className="label text-xs">Status</label><select name="status" defaultValue={c.status} className="field text-sm"><option value="draft">draft</option><option value="initial_review">initial review</option><option value="published">published</option><option value="archived">archived</option></select></div>
                  </div>
                  <div><label className="label text-xs">Summary</label><textarea name="summary" rows={3} defaultValue={c.summary} required className="field text-sm" /></div>
                  <div className="flex items-center gap-2"><button type="submit" className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" /> Save case</button><span className="text-[10px] muted">Edit the linked questions from the Questions editor.</span></div>
                </form>
                <RowTools kind="case" id={c.id} status={c.status} back="/admin/cases" canAdd={canAdd} canEdit={canEdit} />
                {canDelete && (
                  <form action={deleteCaseStudyAction}>
                    <input type="hidden" name="id" value={c.id} />
                    <button type="submit" className="btn btn-secondary btn-sm text-rose-600"><Trash2 className="h-3.5 w-3.5" /> Move to recycle bin</button>
                  </form>
                )}
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
