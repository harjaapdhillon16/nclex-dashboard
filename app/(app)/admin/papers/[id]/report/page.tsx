import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { ArrowLeft, Download, Eye } from "lucide-react";
import { db } from "@/lib/db";
import { examPapers } from "@/lib/db/schema";
import { can, requirePermission } from "@/lib/permissions";
import { paperAttempts, paperItems } from "@/lib/paper-report";
import { releaseResultsAction } from "../../actions";

export const metadata = { title: "Exam results · Admin" };
const pct = (n: number | null | undefined) => (n == null ? "—" : `${Math.round(n)}%`);
const median = (xs: number[]) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  return s.length % 2 ? s[(s.length - 1) / 2]! : (s[s.length / 2 - 1]! + s[s.length / 2]!) / 2;
};

export default async function PaperReport({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ released?: string }> }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const user = await requirePermission("exams", "view");
  const canRelease = await can(user, "exams", "publish");
  const [p] = await db.select().from(examPapers).where(eq(examPapers.id, Number(id))).limit(1);
  if (!p) notFound();
  const [rows, items] = await Promise.all([paperAttempts(p.id), paperItems(p.id)]);
  const done = rows.filter((r) => r.status === "completed" && r.net_percent != null);
  const scores = done.map((r) => r.net_percent!);
  const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null;
  const graded = done.filter((r) => r.passed != null);
  const passRate = graded.length ? (graded.filter((r) => r.passed).length / graded.length) * 100 : null;
  const students = new Set(rows.map((r) => r.user_id)).size;
  const buckets = Array.from({ length: 10 }, (_, i) => scores.filter((s) => (i === 9 ? s >= 90 : s >= i * 10 && s < i * 10 + 10)).length);
  const maxB = Math.max(1, ...buckets);
  // Best attempt per student
  const best = new Map<string, (typeof rows)[number]>();
  for (const r of done) if (!best.has(r.user_id) || (r.net_percent ?? 0) > (best.get(r.user_id)!.net_percent ?? 0)) best.set(r.user_id, r);
  const tries = new Map<string, number>();
  for (const r of rows) tries.set(r.user_id, (tries.get(r.user_id) ?? 0) + 1);
  const studentRows = [...best.values()].sort((a, b) => (b.net_percent ?? 0) - (a.net_percent ?? 0));

  return (
    <div className="space-y-6">
      <Link href={`/admin/papers/${p.id}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"><ArrowLeft className="h-3.5 w-3.5" /> Back to exam</Link>
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Results: {p.title}</h1>
          <p className="text-xs muted">Scores are after negative marking{p.passPercent != null ? ` · pass mark ${p.passPercent}%` : ""} · results shown to students: {p.showResults.replace("_", " ")}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={`/admin/papers/${p.id}/export`} className="btn btn-secondary btn-sm"><Download className="h-3.5 w-3.5" /> Attempts CSV</a>
          <a href={`/admin/papers/${p.id}/export?report=items`} className="btn btn-secondary btn-sm"><Download className="h-3.5 w-3.5" /> Item analysis CSV</a>
          {canRelease && p.showResults !== "immediately" && (
            <form action={releaseResultsAction}><input type="hidden" name="id" value={p.id} /><button className="btn btn-primary btn-sm"><Eye className="h-3.5 w-3.5" /> Release results now</button></form>
          )}
        </div>
      </header>
      {sp.released && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm">Results are now visible to students.</div>}

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {([
          ["Students", students],
          ["Attempts", rows.length],
          ["Submitted", done.length],
          ["Average", pct(avg)],
          ["Median", pct(median(scores))],
          ["Pass rate", pct(passRate)],
        ] as const).map(([l, v]) => (
          <div key={l} className="panel p-3"><div className="text-xl font-extrabold tabular-nums">{v}</div><div className="text-[11px] muted">{l}</div></div>
        ))}
      </section>

      <section className="panel panel-pad space-y-2">
        <h2 className="h-section">Score distribution</h2>
        <div className="flex h-36 items-end gap-1.5">
          {buckets.map((n, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <span className="text-[10px] tabular-nums muted">{n || ""}</span>
              <div className={`w-full rounded-t ${p.passPercent != null && i * 10 >= p.passPercent ? "bg-emerald-500" : "bg-accent"}`} style={{ height: `${(n / maxB) * 100}%`, minHeight: n ? 4 : 0 }} />
              <span className="text-[10px] muted">{i * 10}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-2">
        <h2 className="h-section">Students (best attempt)</h2>
        <div className="panel table-wrapper" tabIndex={0} role="region" aria-label="Student results">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border bg-surface-muted text-left text-xs muted"><th className="px-3 py-2">Student</th><th className="px-3 py-2 text-right">Score</th><th className="px-3 py-2 text-right">Raw</th><th className="px-3 py-2">Result</th><th className="px-3 py-2 text-right">Right / wrong / blank</th><th className="px-3 py-2 text-right">Time</th><th className="px-3 py-2 text-right">Attempts</th></tr></thead>
            <tbody className="divide-y divide-border">
              {studentRows.length === 0 && <tr><td colSpan={7} className="px-3 py-6 text-center muted">No submitted attempts yet.</td></tr>}
              {studentRows.map((r) => (
                <tr key={r.test_id}>
                  <td className="px-3 py-2"><Link href={`/admin/people/${r.user_id}`} className="font-semibold hover:text-accent">{r.name}</Link><div className="text-xs muted">{r.email}</div></td>
                  <td className="px-3 py-2 text-right font-bold tabular-nums">{pct(r.net_percent)}</td>
                  <td className="px-3 py-2 text-right text-xs tabular-nums muted">{pct(r.percent)}</td>
                  <td className="px-3 py-2">{r.passed == null ? "—" : <span className={`chip text-[10px] ${r.passed ? "bg-emerald-500/15 text-emerald-700" : "bg-rose-500/15 text-rose-700"}`}>{r.passed ? "Passed" : "Not passed"}</span>}</td>
                  <td className="px-3 py-2 text-right text-xs tabular-nums">{r.correct} / {r.incorrect} / {r.unanswered}</td>
                  <td className="px-3 py-2 text-right text-xs tabular-nums">{r.time_sec ? `${Math.round(r.time_sec / 60)} min` : "—"}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{tries.get(r.user_id)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-2">
        <h2 className="h-section">Question analysis</h2>
        <p className="text-xs muted">“Correct” is the share of students who got it right (below 30% = very hard, above 90% = very easy). “Separates” compares the top and bottom quarter of students: below 0.1 means the question doesn&apos;t tell strong and weak students apart, and a negative value usually means a wrong key or a confusing stem.</p>
        <div className="panel table-wrapper" tabIndex={0} role="region" aria-label="Question analysis">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border bg-surface-muted text-left text-xs muted"><th className="px-3 py-2">Question</th><th className="px-3 py-2 text-right">Answered</th><th className="px-3 py-2 text-right">Correct</th><th className="px-3 py-2 text-right">Separates</th><th className="px-3 py-2 text-right">Skipped</th><th className="px-3 py-2 text-right">Avg time</th></tr></thead>
            <tbody className="divide-y divide-border">
              {items.length === 0 && <tr><td colSpan={6} className="px-3 py-6 text-center muted">No answers yet.</td></tr>}
              {items.map((q) => {
                const flag = (q.p != null && (q.p < 0.3 || q.p > 0.9)) || (q.disc != null && q.disc < 0.1);
                return (
                  <tr key={q.question_id} className={flag ? "bg-amber-500/5" : ""}>
                    <td className="max-w-md px-3 py-2"><Link href={`/admin/questions/${q.question_id}`} className="line-clamp-2 hover:text-accent">{q.stem}</Link><div className="text-[11px] muted">{q.code} · {q.type}</div></td>
                    <td className="px-3 py-2 text-right tabular-nums">{q.n}</td>
                    <td className={`px-3 py-2 text-right font-bold tabular-nums ${q.p != null && q.p < 0.3 ? "text-rose-600" : q.p != null && q.p > 0.9 ? "text-amber-600" : ""}`}>{q.p == null ? "—" : `${Math.round(q.p * 100)}%`}</td>
                    <td className={`px-3 py-2 text-right tabular-nums ${q.disc != null && q.disc < 0 ? "font-bold text-rose-600" : q.disc != null && q.disc < 0.1 ? "text-amber-600" : ""}`}>{q.disc == null ? "—" : q.disc.toFixed(2)}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{q.skipped}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{Math.round(q.avg_time)}s</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
