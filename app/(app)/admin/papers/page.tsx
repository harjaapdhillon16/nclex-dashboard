import Link from "next/link";
import { asc, desc, ne, sql } from "drizzle-orm";
import { ClipboardCheck, Plus } from "lucide-react";
import { db } from "@/lib/db";
import { examPapers, exams } from "@/lib/db/schema";
import { can, requirePermission } from "@/lib/permissions";
import { paperWindow } from "@/lib/papers";
import { createPaperAction } from "./actions";

export const metadata = { title: "Exam builder · Admin" };

export default async function PapersPage({ searchParams }: { searchParams: Promise<{ error?: string; trashed?: string }> }) {
  const sp = await searchParams;
  const user = await requirePermission("exams", "view");
  const canAdd = await can(user, "exams", "add");
  const [rows, examRows, stats] = await Promise.all([
    db.select().from(examPapers).where(ne(examPapers.status, "trashed")).orderBy(asc(examPapers.examId), asc(examPapers.displayOrder), desc(examPapers.createdAt)),
    db.select({ id: exams.id, name: exams.name, shortName: exams.shortName }).from(exams).where(ne(exams.status, "trashed")).orderBy(asc(exams.displayOrder)),
    db.execute<{ paper_id: number; attempts: number; students: number; avg: number | null; pass: number | null }>(sql`
      select (t.config->>'paperId')::int as paper_id, count(*)::int as attempts, count(distinct t.user_id)::int as students,
        avg(r.net_percent)::float as avg, (avg(case when r.passed then 1.0 when r.passed = false then 0 end) * 100)::float as pass
      from tests t left join results r on r.test_id = t.id where t.kind = 'paper' group by 1`),
  ]);
  const st = new Map(stats.rows.map((r) => [r.paper_id, r]));
  const examName = new Map(examRows.map((e) => [e.id, e.shortName]));
  return (
    <div className="space-y-6">
      <header>
        <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight sm:text-3xl"><ClipboardCheck className="h-7 w-7 text-accent" /> Exam builder</h1>
        <p className="max-w-2xl text-sm muted">Build exams from hand-picked questions or a blueprint, with time limits, negative marking, a pass mark, attempt limits and an open/close window. Students find published exams under Exams in their course.</p>
      </header>
      {sp.trashed && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm">Exam moved to the bin.</div>}
      {canAdd && (
        <form action={createPaperAction} className="panel panel-pad flex flex-wrap items-end gap-2 text-xs">
          <div className="min-w-64 flex-1"><label className="label text-xs">New exam title</label><input name="title" required className="field text-sm" placeholder="e.g. Cardiac unit test – March batch" /></div>
          <div><label className="label text-xs">Course</label><select name="examId" className="field text-sm">{examRows.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}</select></div>
          <button className="btn btn-primary btn-sm"><Plus className="h-3.5 w-3.5" /> Create</button>
        </form>
      )}
      <div className="panel table-wrapper" tabIndex={0} role="region" aria-label="Exams">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-muted text-left text-xs muted">
              <th className="px-3 py-2">Exam</th><th className="px-3 py-2">Course</th><th className="px-3 py-2">Questions</th><th className="px-3 py-2">Window</th>
              <th className="px-3 py-2 text-right">Attempts</th><th className="px-3 py-2 text-right">Avg</th><th className="px-3 py-2 text-right">Pass rate</th><th className="px-3 py-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.length === 0 && <tr><td colSpan={8} className="px-3 py-6 text-center muted">No exams yet.</td></tr>}
            {rows.map((p) => {
              const s = st.get(p.id);
              const w = paperWindow(p);
              return (
                <tr key={p.id}>
                  <td className="px-3 py-2"><Link href={`/admin/papers/${p.id}`} className="font-semibold hover:text-accent">{p.title}</Link></td>
                  <td className="px-3 py-2 text-xs">{examName.get(p.examId)}</td>
                  <td className="px-3 py-2 text-xs">{p.selection === "rules" ? `${p.rules.reduce((a, r) => a + r.count, 0)} (blueprint)` : p.questionIds.length}{p.timeLimitMin ? ` · ${p.timeLimitMin} min` : ""}</td>
                  <td className="px-3 py-2 text-xs">{w === "open" ? (p.closesAt ? `open until ${p.closesAt.toLocaleDateString()}` : "open") : w === "upcoming" ? `opens ${p.opensAt?.toLocaleDateString()}` : "closed"}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{s?.attempts ?? 0}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{s?.avg != null ? `${Math.round(s.avg)}%` : "—"}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{s?.pass != null ? `${Math.round(s.pass)}%` : "—"}</td>
                  <td className="px-3 py-2"><span className={`chip text-[10px] ${p.status === "published" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : ""}`}>{p.status}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
