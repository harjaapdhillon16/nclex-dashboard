import Link from "next/link";
import { can, requirePermission } from "@/lib/permissions";
import { SubscriptionsPanel } from "@/components/admin/subscriptions-panel";
import { notFound } from "next/navigation";
import { desc, eq, sql } from "drizzle-orm";
import { ArrowLeft, CalendarClock, UserRound } from "lucide-react";
import { db } from "@/lib/db";
import { enrollments, exams, results, tests, users } from "@/lib/db/schema";
import { nowMs } from "@/lib/time";

export const metadata = { title: "Candidate profile · Admin" };

export default async function AdminPersonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const viewer = await requirePermission("people", "view");
  const [canEditPeople, canSeeFinance] = await Promise.all([can(viewer, "people", "edit"), can(viewer, "finance", "view")]);
  const [user] = await db.select().from(users).where(eq(users.id, id)).limit(1);
  if (!user) notFound();

  const [enrolled, testRows, resultRows, answerStats] = await Promise.all([
    db.select({ examId: exams.id, name: exams.name, slug: exams.slug, status: enrollments.status }).from(enrollments).innerJoin(exams, eq(exams.id, enrollments.examId)).where(eq(enrollments.userId, id)),
    db.select().from(tests).where(eq(tests.userId, id)).orderBy(desc(tests.startedAt)).limit(30),
    db.select().from(results).where(eq(results.userId, id)).orderBy(desc(results.completedAt)),
    db.execute<{ answered: number; correct: number; today: number }>(sql`
      SELECT count(*) FILTER (WHERE response IS NOT NULL)::int answered,
             count(*) FILTER (WHERE is_correct = true)::int correct,
             count(*) FILTER (WHERE answered_at::date = current_date)::int today
      FROM test_answers WHERE user_id = ${id}`),
  ]);
  const stats = answerStats.rows[0];
  const avg = resultRows.length ? resultRows.reduce((a, r) => a + r.percent, 0) / resultRows.length : 0;
  const resByTest = new Map(resultRows.map((r) => [r.testId, r]));
  const trialDays = user.trialEndsAt ? Math.ceil((user.trialEndsAt.getTime() - nowMs()) / 86_400_000) : null;

  return (
    <div className="space-y-6">
      <Link href="/admin/people" className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline">
        <ArrowLeft className="h-3.5 w-3.5" /> People &amp; access
      </Link>
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-subtle text-accent"><UserRound className="h-7 w-7" /></span>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">{user.name}</h1>
            <p className="text-sm muted">{user.email} · joined {user.createdAt.toLocaleDateString()}</p>
            <div className="mt-1 flex flex-wrap gap-1">
              <span className="chip text-[10px]">{user.role}</span>
              <span className="chip text-[10px]">{user.status}</span>
              <span className="chip text-[10px]">{user.subscriptionStatus}</span>
              {trialDays != null && <span className={`chip text-[10px] ${trialDays > 0 ? "bg-amber-500/15 text-amber-700 dark:text-amber-300" : ""}`}><CalendarClock className="h-3 w-3" /> {trialDays > 0 ? `${trialDays} trial days left` : "trial ended"}</span>}
            </div>
          </div>
        </div>
        <Link href="/admin/people" className="btn btn-secondary btn-sm">Manage access</Link>
      </header>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          ["Questions answered", Number(stats?.answered ?? 0)],
          ["Accuracy", `${Number(stats?.answered ?? 0) ? Math.round((Number(stats?.correct ?? 0) / Number(stats?.answered ?? 1)) * 100) : 0}%`],
          ["Completed tests", resultRows.length],
          ["Average score", `${Math.round(avg)}%`],
        ].map(([l, v]) => (
          <div key={l as string} className="panel p-4">
            <div className="text-2xl font-extrabold tabular-nums">{v}</div>
            <div className="text-[11px] muted">{l}</div>
          </div>
        ))}
      </section>

      <section className="panel panel-pad space-y-3">
        <h2 className="h-section">Exam courses</h2>
        {enrolled.length === 0 ? <p className="text-xs muted">Not enrolled in any course yet.</p> : (
          <div className="flex flex-wrap gap-2">
            {enrolled.map((e) => <Link key={e.examId} href={`/exam/${e.slug}`} className="chip hover:bg-muted">{e.name}</Link>)}
          </div>
        )}
      </section>

      <section className="panel overflow-hidden">
        <div className="p-5 pb-3">
          <h2 className="h-section">Examination history</h2>
          <p className="text-xs muted">Every test started by this candidate, newest first.</p>
        </div>
        <div className="table-wrapper" role="region" aria-label="Candidate test history">
          <table className="table text-xs">
            <thead><tr><th>Test</th><th>Started</th><th>Mode</th><th className="text-right">Items</th><th className="text-right">Score</th><th>Status</th></tr></thead>
            <tbody>
              {testRows.map((t) => {
                const r = resByTest.get(t.id);
                return (
                  <tr key={t.id}>
                    <th className="text-left font-semibold">{t.name}</th>
                    <td className="muted whitespace-nowrap">{t.startedAt.toLocaleDateString()}</td>
                    <td className="capitalize">{t.mode}</td>
                    <td className="text-right tabular-nums">{t.questionIds.length}</td>
                    <td className="text-right font-bold tabular-nums">{r ? `${Math.round(r.percent)}%` : "—"}</td>
                    <td><span className={`chip text-[10px] ${t.status === "completed" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/15 text-amber-700"}`}>{t.status.replace("_", " ")}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {testRows.length === 0 && <p className="p-5 text-xs muted">No tests yet.</p>}
      </section>
      <SubscriptionsPanel userId={user.id} canEdit={canEditPeople} canSeeFinance={canSeeFinance} />
    </div>
  );
}
