import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { CalendarClock, CheckCircle2, Clock, FileCheck2, Lock, Play, RotateCcw, XCircle } from "lucide-react";
import { db } from "@/lib/db";
import { exams } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { getAccess } from "@/lib/access";
import { attemptsFor, paperWindow, publishedPapers } from "@/lib/papers";
import { resultsHidden, type TestConfig } from "@/lib/tests";
import { startPaperAction } from "./actions";

export const metadata = { title: "Exams" };

const ERR: Record<string, string> = {
  closed: "This exam has closed.",
  upcoming: "This exam has not opened yet.",
  attempts: "You have used all your attempts for this exam.",
  empty: "This exam has no questions yet. Please tell your instructor.",
};

export default async function PapersPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ error?: string; paper?: string }> }) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const [user, [exam]] = await Promise.all([requireUser(), db.select().from(exams).where(eq(exams.slug, slug)).limit(1)]);
  if (!exam) notFound();
  const [papers, access] = await Promise.all([publishedPapers(exam.id), getAccess(user)]);
  const attempts = await Promise.all(papers.map((p) => attemptsFor(user.id, p.id)));

  return (
    <div className="space-y-6">
      <header>
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight"><FileCheck2 className="h-6 w-6 text-accent" /> Exams</h1>
        <p className="text-sm muted">Exams set by your institute for {exam.name}. Read the rules on each card before you start.</p>
      </header>
      {sp.error && ERR[sp.error] && <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm">{ERR[sp.error]}</div>}
      {papers.length === 0 && <div className="panel panel-pad text-sm muted">No exams have been published yet.</div>}
      <div className="grid gap-4 lg:grid-cols-2">
        {papers.map((p, i) => {
          const tries = attempts[i]!;
          const inProgress = tries.find((t) => t.status === "in_progress");
          const finished = tries.filter((t) => t.status === "completed");
          const left = p.maxAttempts != null ? Math.max(0, p.maxAttempts - tries.length) : null;
          const w = paperWindow(p);
          const hide = resultsHidden({ count: 0, mode: "exam", paperId: p.id, showResults: p.showResults as TestConfig["showResults"], closesAt: p.closesAt?.toISOString() ?? null });
          const best = hide ? null : finished.reduce<number | null>((b, t) => (t.netPercent != null && (b == null || t.netPercent > b) ? t.netPercent : b), null);
          const locked = p.access === "paid" && !access.hasFullAccess;
          const canStart = w === "open" && !locked && (inProgress || left == null || left > 0);
          const count = p.selection === "rules" ? p.rules.reduce((a, r) => a + r.count, 0) : p.questionIds.length;
          return (
            <article key={p.id} className="panel flex flex-col gap-3 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold">{p.title}</h2>
                  {p.description && <p className="text-sm muted">{p.description}</p>}
                </div>
                {best != null && <span className="chip shrink-0 bg-accent-subtle text-accent">Best {Math.round(best)}%</span>}
              </div>
              <ul className="flex flex-wrap gap-2 text-xs">
                <li className="chip">{count} questions</li>
                <li className="chip"><Clock className="h-3 w-3" /> {p.timeLimitMin ? `${p.timeLimitMin} min` : "Untimed"}</li>
                {p.passPercent != null && <li className="chip">Pass mark {p.passPercent}%</li>}
                {p.negativeMark > 0 && <li className="chip bg-rose-500/10 text-rose-700 dark:text-rose-300">Wrong answers lose {p.negativeMark >= 1 ? "full" : p.negativeMark === 0.5 ? "½" : p.negativeMark < 0.3 ? "¼" : "⅓"} mark</li>}
                <li className="chip">{p.maxAttempts != null ? `${left} of ${p.maxAttempts} attempts left` : "Unlimited attempts"}</li>
                {(p.opensAt || p.closesAt) && (
                  <li className="chip"><CalendarClock className="h-3 w-3" /> {w === "upcoming" ? `Opens ${p.opensAt!.toLocaleString()}` : w === "closed" ? "Closed" : p.closesAt ? `Closes ${p.closesAt.toLocaleString()}` : "Open"}</li>
                )}
              </ul>
              {p.instructions && <details className="text-sm"><summary className="cursor-pointer font-semibold text-accent">Instructions</summary><p className="mt-2 whitespace-pre-line muted">{p.instructions}</p></details>}
              {finished.length > 0 && (
                <ul className="space-y-1 text-xs">
                  {finished.map((t, n) => (
                    <li key={t.id} className="flex items-center gap-2">
                      <span className="muted">Attempt {finished.length - n} · {t.completedAt?.toLocaleDateString()}</span>
                      {hide ? (
                        <span className="muted">Result released {p.showResults === "never" ? "by your instructor" : `after ${p.closesAt?.toLocaleDateString()}`}</span>
                      ) : (
                        <>
                          <span className="font-bold">{t.netPercent != null ? `${Math.round(t.netPercent)}%` : "—"}</span>
                          {t.passed === true && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
                          {t.passed === false && <XCircle className="h-3.5 w-3.5 text-rose-600" />}
                          <Link href={`/test/${t.id}/results`} className="text-accent hover:underline">Review</Link>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              )}
              {sp.paper === String(p.id) && sp.error && <p className="text-xs text-rose-600">{ERR[sp.error]}</p>}
              <form action={startPaperAction} className="mt-auto">
                <input type="hidden" name="paperId" value={p.id} />
                {locked ? (
                  <Link href="/plans" className="btn btn-secondary btn-sm"><Lock className="h-3.5 w-3.5" /> Paid plans only</Link>
                ) : (
                  <button disabled={!canStart} className="btn btn-primary btn-sm disabled:opacity-50">
                    {inProgress ? <><RotateCcw className="h-3.5 w-3.5" /> Resume</> : <><Play className="h-3.5 w-3.5" /> {finished.length ? "Try again" : "Start exam"}</>}
                  </button>
                )}
              </form>
            </article>
          );
        })}
      </div>
    </div>
  );
}
