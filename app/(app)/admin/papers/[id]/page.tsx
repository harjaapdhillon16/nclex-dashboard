import Link from "next/link";
import { notFound } from "next/navigation";
import { and, asc, eq, ilike, inArray, isNull, notInArray, or, sql, type SQL } from "drizzle-orm";
import { ArrowDown, ArrowLeft, ArrowUp, BarChart3, Copy, Eye, Plus, Save, Trash2, X } from "lucide-react";
import { db } from "@/lib/db";
import { examPapers, exams, questions, taxonomy } from "@/lib/db/schema";
import { can, requirePermission } from "@/lib/permissions";
import { ruleAvailability } from "@/lib/papers";
import { DIFFICULTIES, QUESTION_TYPE_LABELS, QUESTION_TYPES, type QuestionType } from "@/lib/questions/types";
import { addPaperQuestionsAction, changePaperQuestionAction, duplicatePaperAction, savePaperRulesAction, savePaperSettingsAction, setPaperStatusAction } from "../actions";
import { FormDraft } from "@/components/admin/form-draft";

export const metadata = { title: "Edit exam · Admin" };
const local = (d: Date | null) => (d ? new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16) : "");

export default async function PaperEditor({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string; error?: string; q?: string; subject?: string; type?: string; difficulty?: string }> }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const user = await requirePermission("exams", "view");
  const [canEdit, canPublish, canDelete, canAdd] = await Promise.all([can(user, "exams", "edit"), can(user, "exams", "publish"), can(user, "exams", "delete"), can(user, "exams", "add")]);
  const [p] = await db.select().from(examPapers).where(eq(examPapers.id, Number(id))).limit(1);
  if (!p) notFound();
  const [[exam], tax] = await Promise.all([
    db.select({ name: exams.name, slug: exams.slug }).from(exams).where(eq(exams.id, p.examId)).limit(1),
    db.select({ id: taxonomy.id, name: taxonomy.name, kind: taxonomy.kind }).from(taxonomy).where(and(eq(taxonomy.examId, p.examId), inArray(taxonomy.kind, ["category", "subject", "topic"]))).orderBy(asc(taxonomy.name)),
  ]);
  const byKind = (k: string) => tax.filter((t) => t.kind === k);
  const taxName = new Map(tax.map((t) => [t.id, t.name]));

  // Fixed list
  const chosen = p.questionIds.length ? await db.select({ id: questions.id, code: questions.code, stem: questions.stem, type: questions.type, difficulty: questions.difficulty, status: questions.status, subjectId: questions.subjectId }).from(questions).where(inArray(questions.id, p.questionIds)) : [];
  const chosenMap = new Map(chosen.map((q) => [q.id, q]));
  // Search
  const searching = p.selection === "fixed" && (sp.q || sp.subject || sp.type || sp.difficulty);
  const conds: SQL[] = [eq(questions.examId, p.examId), eq(questions.status, "published"), isNull(questions.caseStudyId)];
  if (p.questionIds.length) conds.push(notInArray(questions.id, p.questionIds));
  if (sp.q) conds.push(or(ilike(questions.stem, `%${sp.q}%`), ilike(questions.code, `%${sp.q}%`))!);
  if (sp.subject) conds.push(eq(questions.subjectId, Number(sp.subject)));
  if (sp.type) conds.push(eq(questions.type, sp.type));
  if (sp.difficulty) conds.push(eq(questions.difficulty, sp.difficulty));
  const found = searching ? await db.select({ id: questions.id, code: questions.code, stem: questions.stem, type: questions.type, difficulty: questions.difficulty }).from(questions).where(and(...conds)).orderBy(sql`random()`).limit(50) : [];
  const available = p.selection === "rules" ? await ruleAvailability(p.examId, p.rules) : [];
  const total = p.selection === "rules" ? p.rules.reduce((a, r) => a + r.count, 0) : p.questionIds.length;
  const searchBack = `/admin/papers/${p.id}?${new URLSearchParams(Object.entries({ q: sp.q, subject: sp.subject, type: sp.type, difficulty: sp.difficulty }).filter(([, v]) => v) as [string, string][])}#questions`;
  const rules = [...p.rules, { count: 0 } as (typeof p.rules)[number]]; // one blank row for adding

  return (
    <div className="space-y-6">
      <Link href="/admin/papers" className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"><ArrowLeft className="h-3.5 w-3.5" /> All exams</Link>
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">{p.title}</h1>
          <p className="text-xs muted">{exam?.name} · {total} questions · <span className="font-semibold">{p.status}</span></p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={`/admin/papers/${p.id}/report`} className="btn btn-secondary btn-sm"><BarChart3 className="h-3.5 w-3.5" /> Results</Link>
          {exam && <Link href={`/exam/${exam.slug}/papers`} className="btn btn-secondary btn-sm"><Eye className="h-3.5 w-3.5" /> Student view</Link>}
          {canAdd && <form action={duplicatePaperAction}><input type="hidden" name="id" value={p.id} /><button className="btn btn-secondary btn-sm"><Copy className="h-3.5 w-3.5" /> Duplicate</button></form>}
          {canPublish && (
            <form action={setPaperStatusAction}>
              <input type="hidden" name="id" value={p.id} />
              <input type="hidden" name="status" value={p.status === "published" ? "draft" : "published"} />
              <button className="btn btn-primary btn-sm">{p.status === "published" ? "Unpublish" : "Publish"}</button>
            </form>
          )}
          {canDelete && <form action={setPaperStatusAction}><input type="hidden" name="id" value={p.id} /><input type="hidden" name="status" value="trashed" /><button className="btn btn-secondary btn-sm text-rose-600"><Trash2 className="h-3.5 w-3.5" /></button></form>}
        </div>
      </header>
      {sp.saved && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm">Saved.</div>}
      {sp.error === "empty" && <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm">Add questions before publishing.</div>}

      <form action={savePaperSettingsAction} className="panel panel-pad grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-4"><FormDraft storageKey={`paper:${p.id}`} label="these settings" /></div>
        <input type="hidden" name="id" value={p.id} />
        <h2 className="h-section sm:col-span-2 lg:col-span-4">Settings</h2>
        <div className="sm:col-span-2"><label className="label text-xs">Title</label><input name="title" defaultValue={p.title} className="field text-sm" /></div>
        <div className="sm:col-span-2"><label className="label text-xs">Short description (shown on the exam card)</label><input name="description" defaultValue={p.description ?? ""} className="field text-sm" /></div>
        <div className="sm:col-span-2 lg:col-span-4"><label className="label text-xs">Instructions (shown before starting)</label><textarea name="instructions" rows={3} defaultValue={p.instructions ?? ""} className="field text-sm" /></div>
        <div><label className="label text-xs">How questions are chosen</label><select name="selection" defaultValue={p.selection} className="field text-sm"><option value="fixed">Hand-picked list</option><option value="rules">Blueprint (random draw per student)</option></select></div>
        <div><label className="label text-xs">Mode</label><select name="mode" defaultValue={p.mode} className="field text-sm"><option value="exam">Exam (answers at the end)</option><option value="timed">Timed practice</option><option value="tutor">Tutor (answer shown after each)</option></select></div>
        <div><label className="label text-xs">Time limit (minutes, blank = none)</label><input name="timeLimitMin" type="number" min={1} defaultValue={p.timeLimitMin ?? ""} className="field text-sm" /></div>
        <div><label className="label text-xs">Pass mark % (blank = no pass/fail)</label><input name="passPercent" type="number" min={0} max={100} step="0.5" defaultValue={p.passPercent ?? ""} className="field text-sm" /></div>
        <div>
          <label className="label text-xs">Negative marking per wrong answer</label>
          <select name="negativeMark" defaultValue={String(p.negativeMark)} className="field text-sm">
            {[["0", "None"], ["0.25", "−¼ of the item's marks"], ["0.333", "−⅓"], ["0.5", "−½"], ["1", "−1 (full)"]].map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
        <div><label className="label text-xs">Attempts allowed (blank = unlimited)</label><input name="maxAttempts" type="number" min={1} defaultValue={p.maxAttempts ?? ""} className="field text-sm" /></div>
        <div><label className="label text-xs">Opens</label><input name="opensAt" type="datetime-local" defaultValue={local(p.opensAt)} className="field text-sm" /></div>
        <div><label className="label text-xs">Closes</label><input name="closesAt" type="datetime-local" defaultValue={local(p.closesAt)} className="field text-sm" /></div>
        <div><label className="label text-xs">Show results</label><select name="showResults" defaultValue={p.showResults} className="field text-sm"><option value="immediately">Straight after submitting</option><option value="after_close">After the exam closes</option><option value="never">Never (staff only)</option></select></div>
        <div><label className="label text-xs">Who can take it</label><select name="access" defaultValue={p.access} className="field text-sm"><option value="all">Everyone enrolled</option><option value="paid">Paid plans only</option></select></div>
        <div><label className="label text-xs">Order in list</label><input name="displayOrder" type="number" defaultValue={p.displayOrder} className="field text-sm" /></div>
        <div className="flex flex-col justify-end gap-1.5 text-sm">
          <label className="flex items-center gap-2"><input type="checkbox" name="shuffleQuestions" defaultChecked={p.shuffleQuestions} className="h-4 w-4" /> Shuffle question order</label>
          <label className="flex items-center gap-2"><input type="checkbox" name="shuffleOptions" defaultChecked={p.shuffleOptions} className="h-4 w-4" /> Shuffle answer options</label>
          <label className="flex items-center gap-2"><input type="checkbox" name="showRationale" defaultChecked={p.showRationale} className="h-4 w-4" /> Show rationales in review</label>
        </div>
        {canEdit && <div className="sm:col-span-2 lg:col-span-4"><button className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" /> Save settings</button></div>}
      </form>

      <section id="questions" className="scroll-mt-20 space-y-3">
        <h2 className="h-section">Questions {p.selection === "rules" ? "(blueprint)" : `(${p.questionIds.length})`}</h2>
        {p.selection === "rules" ? (
          <form action={savePaperRulesAction} className="panel space-y-2 p-3 text-xs">
            <input type="hidden" name="id" value={p.id} />
            <input type="hidden" name="ruleCount" value={p.rules.length} />
            <p className="muted">Each student gets a fresh random draw. Leave a filter on “Any” to draw from everything. Set the count to 0 or tick remove to delete a row.</p>
            {rules.map((r, i) => (
              <div key={i} className={`grid items-end gap-2 rounded-lg p-2 sm:grid-cols-[1fr_1fr_1fr_8rem_9rem_5rem_auto] ${i === p.rules.length ? "border border-dashed border-border" : "bg-muted/30"}`}>
                <div><label className="label text-[10px]">Unit</label><select name={`r${i}.categoryId`} defaultValue={r.categoryId ?? ""} className="field text-xs"><option value="">Any</option>{byKind("category").map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select></div>
                <div><label className="label text-[10px]">Subject</label><select name={`r${i}.subjectId`} defaultValue={r.subjectId ?? ""} className="field text-xs"><option value="">Any</option>{byKind("subject").map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select></div>
                <div><label className="label text-[10px]">Topic</label><select name={`r${i}.topicId`} defaultValue={r.topicId ?? ""} className="field text-xs"><option value="">Any</option>{byKind("topic").slice(0, 600).map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select></div>
                <div><label className="label text-[10px]">Difficulty</label><select name={`r${i}.difficulty`} defaultValue={r.difficulty ?? ""} className="field text-xs"><option value="">Any</option>{DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}</select></div>
                <div><label className="label text-[10px]">Type</label><select name={`r${i}.type`} defaultValue={r.type ?? ""} className="field text-xs"><option value="">Any</option>{QUESTION_TYPES.map((t) => <option key={t} value={t}>{QUESTION_TYPE_LABELS[t]}</option>)}</select></div>
                <div><label className="label text-[10px]">Count</label><input name={`r${i}.count`} type="number" min={0} max={250} defaultValue={r.count || ""} placeholder={i === p.rules.length ? "Add" : ""} className="field text-xs" /></div>
                <div className="pb-1.5 text-[11px]">
                  {i < p.rules.length ? (
                    <span className={available[i]! < r.count ? "font-semibold text-rose-600" : "muted"}>{available[i]} available <label className="ml-2 inline-flex items-center gap-1"><input type="checkbox" name={`r${i}.remove`} /> remove</label></span>
                  ) : <span className="muted">new row</span>}
                </div>
              </div>
            ))}
            {canEdit && <button className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" /> Save blueprint</button>}
          </form>
        ) : (
          <div className="grid gap-4 xl:grid-cols-2">
            <div className="panel divide-y divide-border">
              {p.questionIds.length === 0 && <p className="p-4 text-sm muted">No questions yet. Search on the right and add them.</p>}
              {p.questionIds.map((qid, i) => {
                const q = chosenMap.get(qid);
                return (
                  <div key={qid} className="flex items-start gap-2 px-3 py-2 text-sm">
                    <span className="w-6 pt-0.5 text-right text-xs font-bold muted">{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <Link href={`/admin/questions/${qid}`} className="line-clamp-2 hover:text-accent">{q?.stem ?? "(question removed)"}</Link>
                      <div className="text-[11px] muted">{q?.code} · {q ? QUESTION_TYPE_LABELS[q.type as QuestionType] ?? q.type : ""} · {q?.difficulty}{q?.subjectId ? ` · ${taxName.get(q.subjectId)}` : ""}{q && q.status !== "published" ? <span className="text-rose-600"> · {q.status}, will be skipped</span> : null}</div>
                    </div>
                    {canEdit && (
                      <div className="flex shrink-0 gap-0.5">
                        {(["up", "down", "remove"] as const).map((op) => (
                          <form key={op} action={changePaperQuestionAction}>
                            <input type="hidden" name="id" value={p.id} /><input type="hidden" name="qid" value={qid} /><input type="hidden" name="op" value={op} />
                            <button className="rounded p-1 hover:bg-muted" aria-label={op}>{op === "up" ? <ArrowUp className="h-3.5 w-3.5" /> : op === "down" ? <ArrowDown className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5 text-rose-600" />}</button>
                          </form>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            {canEdit && (
              <div className="space-y-2">
                <form className="flex flex-wrap items-end gap-2 text-xs" action={`/admin/papers/${p.id}#questions`}>
                  <div className="flex-1"><label className="label text-[10px]">Search published questions</label><input name="q" defaultValue={sp.q} className="field text-sm" placeholder="Text or code" /></div>
                  <select name="subject" defaultValue={sp.subject ?? ""} className="field w-40 text-xs"><option value="">Any subject</option>{byKind("subject").map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select>
                  <select name="type" defaultValue={sp.type ?? ""} className="field w-36 text-xs"><option value="">Any type</option>{QUESTION_TYPES.map((t) => <option key={t} value={t}>{QUESTION_TYPE_LABELS[t]}</option>)}</select>
                  <select name="difficulty" defaultValue={sp.difficulty ?? ""} className="field w-28 text-xs"><option value="">Any level</option>{DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}</select>
                  <button className="btn btn-secondary btn-sm">Search</button>
                </form>
                {searching && (
                  <form action={addPaperQuestionsAction} className="panel space-y-1 p-2">
                    <input type="hidden" name="id" value={p.id} />
                    <input type="hidden" name="back" value={searchBack} />
                    <div className="flex items-center justify-between px-1 text-xs">
                      <span className="muted">{found.length} found (random 50)</span>
                      <button className="btn btn-primary btn-sm"><Plus className="h-3.5 w-3.5" /> Add ticked</button>
                    </div>
                    {found.map((q) => (
                      <label key={q.id} className="flex items-start gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-muted/50">
                        <input type="checkbox" name="qid" value={q.id} defaultChecked className="mt-1 h-4 w-4" />
                        <span className="min-w-0 flex-1"><span className="line-clamp-2">{q.stem}</span><span className="text-[11px] muted">{q.code} · {QUESTION_TYPE_LABELS[q.type as QuestionType] ?? q.type} · {q.difficulty}</span></span>
                      </label>
                    ))}
                  </form>
                )}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
