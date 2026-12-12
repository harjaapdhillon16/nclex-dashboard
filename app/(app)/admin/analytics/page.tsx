import Link from "next/link";
import { BarChart3, Download } from "lucide-react";
import { requirePermission } from "@/lib/permissions";
import { courseStats, itemAnalysis, platformKpis, weakTopics, weeklyTrend } from "@/lib/platform-analytics";

export const metadata = { title: "Analytics · Admin" };
const pct = (n: number | null | undefined) => (n == null ? "—" : `${Math.round(n)}%`);

function Bars({ values, tone }: { values: number[]; tone: string }) {
  const max = Math.max(1, ...values);
  return (
    <div className="flex h-16 items-end gap-0.5">
      {values.map((v, i) => <div key={i} title={String(v)} className={`flex-1 rounded-t ${tone}`} style={{ height: `${(v / max) * 100}%`, minHeight: v ? 2 : 0 }} />)}
    </div>
  );
}

export default async function AnalyticsPage() {
  await requirePermission("dashboard", "view");
  const [k, trend, courses, weak, items] = await Promise.all([platformKpis(), weeklyTrend(12), courseStats(), weakTopics(15), itemAnalysis(100)]);
  return (
    <div className="space-y-6">
      <header>
        <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight sm:text-3xl"><BarChart3 className="h-7 w-7 text-accent" /> Analytics</h1>
        <p className="max-w-2xl text-sm muted">How students use the platform, how they score, and which questions need attention. “Active” means answered at least one question.</p>
      </header>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {([
          ["Students", k.students, `${k.paid} on paid plans`],
          ["New sign-ups", k.new7, `${k.new30} in 30 days`],
          ["Active today", k.dau, `${k.wau} this week · ${k.mau} this month`],
          ["Answers this week", k.answers7.toLocaleString(), `${k.tests7} tests completed`],
          ["Accuracy (30 days)", pct(k.acc30), "all answers"],
        ] as const).map(([l, v, s]) => (
          <div key={l} className="panel p-4"><div className="text-2xl font-extrabold tabular-nums">{v}</div><div className="text-xs font-semibold">{l}</div><div className="text-[11px] muted">{s}</div></div>
        ))}
      </section>

      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {([
          ["Sign-ups per week", trend.map((t) => t.signups), "bg-accent"],
          ["Active students per week", trend.map((t) => t.active), "bg-emerald-500"],
          ["Answers per week", trend.map((t) => t.answers), "bg-sky-500"],
          ["Tests completed per week", trend.map((t) => t.tests), "bg-amber-500"],
        ] as const).map(([l, v, tone]) => (
          <div key={l} className="panel space-y-2 p-4">
            <div className="flex justify-between text-xs"><span className="font-semibold">{l}</span><span className="tabular-nums muted">this week {v[v.length - 1]}</span></div>
            <Bars values={[...v]} tone={tone} />
            <div className="flex justify-between text-[10px] muted"><span>{trend[0]?.week}</span><span>12 weeks</span></div>
          </div>
        ))}
      </section>

      <div className="grid gap-4 xl:grid-cols-2">
        <section className="panel panel-pad space-y-2">
          <h2 className="h-section">Courses</h2>
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs muted"><th className="py-1">Course</th><th className="py-1 text-right">Enrolled</th><th className="py-1 text-right">Active 30d</th><th className="py-1 text-right">Tests</th><th className="py-1 text-right">Avg score 90d</th></tr></thead>
            <tbody className="divide-y divide-border">
              {courses.map((c) => (
                <tr key={c.id}><td className="py-1.5 font-semibold">{c.name}</td><td className="py-1.5 text-right tabular-nums">{c.enrolled}</td><td className="py-1.5 text-right tabular-nums">{c.active30}</td><td className="py-1.5 text-right tabular-nums">{c.tests}</td><td className="py-1.5 text-right tabular-nums">{pct(c.avg)}</td></tr>
              ))}
            </tbody>
          </table>
        </section>
        <section className="panel panel-pad space-y-2">
          <h2 className="h-section">Weakest topics (90 days, 30+ answers)</h2>
          {weak.length === 0 ? <p className="text-sm muted">Not enough answers yet.</p> : (
            <ul className="space-y-1.5">
              {weak.map((w) => (
                <li key={w.topic + w.course} className="flex items-center gap-3 text-sm">
                  <span className="min-w-0 flex-1 truncate">{w.topic} <span className="text-xs muted">· {w.course}</span></span>
                  <span className="w-24"><span className="block h-1.5 overflow-hidden rounded-full bg-muted"><span className="block h-full rounded-full bg-rose-500" style={{ width: `${w.acc}%` }} /></span></span>
                  <span className="w-10 text-right text-xs font-bold tabular-nums">{pct(w.acc)}</span>
                  <span className="w-14 text-right text-[11px] muted">{w.n} ans.</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="space-y-2">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="h-section">Questions that need attention</h2>
            <p className="text-xs muted">Last 90 days, questions with 20+ answers. “Check key” means stronger students get it wrong more often than weaker ones.</p>
          </div>
          <a href="/admin/analytics/export" className="btn btn-secondary btn-sm"><Download className="h-3.5 w-3.5" /> Full list (CSV)</a>
        </div>
        <div className="panel table-wrapper" tabIndex={0} role="region" aria-label="Question analysis">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border bg-surface-muted text-left text-xs muted"><th className="px-3 py-2">Question</th><th className="px-3 py-2">Flag</th><th className="px-3 py-2 text-right">Answers</th><th className="px-3 py-2 text-right">Correct</th><th className="px-3 py-2 text-right">Separates</th><th className="px-3 py-2 text-right">Avg time</th><th className="px-3 py-2 text-right">Open reports</th></tr></thead>
            <tbody className="divide-y divide-border">
              {items.length === 0 && <tr><td colSpan={7} className="px-3 py-6 text-center muted">Nothing flagged yet; needs more answers.</td></tr>}
              {items.map((q) => (
                <tr key={q.id}>
                  <td className="max-w-md px-3 py-2"><Link href={`/admin/questions/${q.id}`} className="line-clamp-2 hover:text-accent">{q.stem}</Link><div className="text-[11px] muted">{q.code} · {q.course} · {q.type}</div></td>
                  <td className="px-3 py-2"><span className={`chip text-[10px] ${q.flag === "Check key" ? "bg-rose-500/15 text-rose-700" : "bg-amber-500/15 text-amber-700"}`}>{q.flag}</span></td>
                  <td className="px-3 py-2 text-right tabular-nums">{q.n}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{pct(q.p * 100)}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{q.disc == null ? "—" : q.disc.toFixed(2)}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{Math.round(q.avg_time)}s</td>
                  <td className="px-3 py-2 text-right tabular-nums">{q.reports || ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
