import Link from "next/link";
import { can, requirePermission } from "@/lib/permissions";
import { ROLE_LABELS, STAFF_ROLES } from "@/lib/permission-defs";
import { desc, sql } from "drizzle-orm";
import { CalendarClock, Save, UserRound } from "lucide-react";
import { db } from "@/lib/db";
import { enrollments, users } from "@/lib/db/schema";
import { nowMs } from "@/lib/time";
import { updateUserAccessAction } from "../content-actions";

export const metadata = { title: "People & access · Admin" };

export default async function AdminPeoplePage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const sp = await searchParams;
  const staff = await requirePermission("people", "view");
  const canManage = await can(staff, "people", "edit");
  const [rows, enrollmentCounts] = await Promise.all([
    db.select().from(users).orderBy(desc(users.createdAt)).limit(100),
    db.select({ userId: enrollments.userId, n: sql<number>`count(*)::int` }).from(enrollments).groupBy(enrollments.userId),
  ]);
  const enrollmentByUser = new Map(enrollmentCounts.map((e) => [e.userId, Number(e.n)]));
  const now = nowMs();
  const activeTrials = rows.filter((u) => u.trialEndsAt && u.trialEndsAt.getTime() > now && u.subscriptionStatus === "trial").length;
  const staffCount = rows.filter((u) => u.role !== "student").length;

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">People &amp; access</h1>
          <p className="max-w-2xl text-sm muted">
            Manage roles, account status, subscriptions and the seven-day free study pass. Extending a pass immediately unlocks
            every course and timed exam for that person.
          </p>
        </div>
        <Link href="/admin/settings" className="btn btn-secondary btn-sm"><CalendarClock className="h-3.5 w-3.5" /> Trial settings</Link>
      </header>

      {sp.saved && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">Access updated.</div>}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["Accounts", rows.length],
          ["Active free passes", activeTrials],
          ["Staff", staffCount],
          ["Active students", rows.filter((u) => u.role === "student" && u.status === "active").length],
        ].map(([l, v]) => (
          <div key={l as string} className="panel p-4">
            <div className="text-2xl font-extrabold tabular-nums">{v}</div>
            <div className="text-[11px] muted">{l}</div>
          </div>
        ))}
      </div>

      <section className="panel overflow-hidden">
        <div className="table-wrapper" tabIndex={0} role="region" aria-label="Platform users">
          <table className="table text-xs">
            <thead>
              <tr>
                <th>Person</th>
                <th>Access</th>
                <th>Courses</th>
                <th className="text-right">Manage</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((u) => {
                const ends = u.trialEndsAt;
                const days = ends ? Math.ceil((ends.getTime() - now) / 86_400_000) : null;
                const activeTrial = days != null && days > 0 && u.subscriptionStatus === "trial";
                return (
                  <tr key={u.id}>
                    <th className="text-left">
                      <div className="flex items-center gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-subtle text-accent"><UserRound className="h-4 w-4" /></span>
                        <div>
                          <Link href={`/admin/people/${u.id}`} className="font-semibold hover:text-accent hover:underline">{u.name}</Link>
                          <div className="font-normal muted">{u.email}</div>
                          <div className="font-normal text-[10px] faint">Joined {u.createdAt.toLocaleDateString()} · last login {u.lastLoginAt ? u.lastLoginAt.toLocaleDateString() : "never"}</div>
                        </div>
                      </div>
                    </th>
                    <td>
                      <div className="flex flex-wrap gap-1">
                        <span className="chip text-[10px]">{ROLE_LABELS[u.role] ?? u.role}</span>
                        <span className={`chip text-[10px] ${u.status === "active" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-rose-500/15 text-rose-700 dark:text-rose-300"}`}>{u.status}</span>
                        <span className={`chip text-[10px] ${activeTrial ? "bg-amber-500/15 text-amber-700 dark:text-amber-300" : ""}`}>
                          {activeTrial ? `trial · ${days}d` : u.subscriptionStatus}
                        </span>
                      </div>
                      <div className="mt-1 text-[10px] faint">{ends ? `Pass ends ${ends.toLocaleDateString()}` : "No free pass end date"}</div>
                    </td>
                    <td className="tabular-nums">{enrollmentByUser.get(u.id) ?? 0}</td>
                    <td>
                      <form action={updateUserAccessAction} className="flex flex-wrap items-end justify-end gap-1.5">
                        <input type="hidden" name="userId" value={u.id} />
                        <label className="sr-only" htmlFor={`role-${u.id}`}>Role</label>
                        <select id={`role-${u.id}`} name="role" defaultValue={u.role} className="field w-auto py-1 text-[11px]">
                          {(["student", ...STAFF_ROLES] as const).map((r) => (
                            <option key={r} value={r}>
                              {ROLE_LABELS[r]}
                            </option>
                          ))}
                        </select>
                        <select name="status" defaultValue={u.status} aria-label="Status" className="field w-auto py-1 text-[11px]">
                          <option value="active">active</option>
                          <option value="suspended">suspended</option>
                        </select>
                        <select name="subscriptionStatus" defaultValue={u.subscriptionStatus} aria-label="Subscription" className="field w-auto py-1 text-[11px]">
                          <option value="free">free</option>
                          <option value="trial">trial</option>
                          <option value="active">active</option>
                          <option value="single">single course</option>
                          <option value="bundle">bundle</option>
                          <option value="all_access">all access</option>
                          <option value="institution">institution</option>
                        </select>
                        <input name="trialDays" type="number" min={0} max={365} placeholder="+days" aria-label="Extend trial days" className="field w-20 py-1 text-[11px]" />
                        <button type="submit" disabled={!canManage} className="btn btn-secondary btn-sm"><Save className="h-3.5 w-3.5" /> Save</button>
                      </form>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {!canManage && <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-800 dark:text-amber-200">You can review accounts and open a candidate profile. Only an admin can change access.</p>}
      <p className="text-[11px] faint">
        Free-pass length and the free-plan daily question allowance are configurable in{" "}
        <Link href="/admin/settings" className="font-semibold text-accent underline">Settings</Link>. Only admins can change roles.
      </p>
    </div>
  );
}
