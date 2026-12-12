import { sql } from "drizzle-orm";
import { RotateCcw, Save, ShieldCheck } from "lucide-react";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { ACTIONS, MODULES, STAFF_ROLES, can, getPermissions, requirePermission } from "@/lib/permissions";
import { ROLE_LABELS } from "@/lib/permission-defs";
import { resetRolePermissionsAction, saveRolePermissionsAction } from "../roles-actions";

export const metadata = { title: "Roles & permissions · Admin" };

const ROLE_NOTES: Record<string, string> = {
  admin: "Full access to everything. Cannot be restricted.",
  content_manager: "Runs all exam content: questions, cases, lessons, flashcards, media, translations.",
  question_editor: "Writes and edits questions and case studies as drafts.",
  translator: "Creates and edits translations.",
  reviewer: "Checks content and approves it for publishing.",
  finance_manager: "Plans, coupons, payments and financial reports.",
  support: "Looks after student accounts and support requests.",
  instructor: "Older role: writes questions, lessons and flashcards.",
};

export default async function RolesPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const sp = await searchParams;
  const user = await requirePermission("roles", "view");
  const canEdit = await can(user, "roles", "edit");
  const perms = await getPermissions();
  const counts = await db.select({ role: users.role, n: sql<number>`count(*)::int` }).from(users).groupBy(users.role);
  const countOf = new Map(counts.map((c) => [c.role, c.n]));

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Roles & permissions</h1>
        <p className="max-w-2xl text-sm muted">
          Choose what each staff role can see and do. Give a person a role on the People page. Changes apply on their next page load.
        </p>
      </header>
      {sp.saved && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">Permissions for {ROLE_LABELS[sp.saved as keyof typeof ROLE_LABELS] ?? sp.saved} saved.</div>}

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {STAFF_ROLES.map((r) => (
          <a key={r} href={`#${r}`} className="panel flex items-center justify-between gap-2 px-4 py-3 hover:border-accent/50">
            <span>
              <span className="block text-sm font-bold">{ROLE_LABELS[r]}</span>
              <span className="block text-xs muted">{countOf.get(r) ?? 0} people</span>
            </span>
            <ShieldCheck className={`h-5 w-5 ${r === "admin" ? "text-accent" : "muted"}`} />
          </a>
        ))}
      </div>

      {STAFF_ROLES.filter((r) => r !== "admin").map((role) => (
        <form key={role} id={role} action={saveRolePermissionsAction} className="panel scroll-mt-20 overflow-hidden">
          <input type="hidden" name="role" value={role} />
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
            <div>
              <h2 className="text-lg font-bold">{ROLE_LABELS[role]}</h2>
              <p className="text-xs muted">{ROLE_NOTES[role]}</p>
            </div>
            {canEdit && (
              <div className="flex gap-2">
                <button formAction={resetRolePermissionsAction} className="btn btn-secondary btn-sm">
                  <RotateCcw className="h-3.5 w-3.5" /> Defaults
                </button>
                <button type="submit" className="btn btn-primary btn-sm">
                  <Save className="h-3.5 w-3.5" /> Save
                </button>
              </div>
            )}
          </div>
          <div className="table-wrapper" tabIndex={0} role="region" aria-label={`${ROLE_LABELS[role]} permissions`}>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-muted text-left text-xs muted">
                  <th className="px-5 py-2 font-semibold">Area</th>
                  {ACTIONS.map((a) => (
                    <th key={a} className="px-2 py-2 text-center font-semibold capitalize">
                      {a}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {MODULES.map((m) => (
                  <tr key={m.key}>
                    <td className="px-5 py-2 font-medium">{m.label}</td>
                    {ACTIONS.map((a) => (
                      <td key={a} className="px-2 py-2 text-center">
                        <input
                          type="checkbox"
                          name={`${m.key}.${a}`}
                          defaultChecked={perms[role]?.[m.key]?.includes(a)}
                          disabled={!canEdit}
                          aria-label={`${ROLE_LABELS[role]}: ${a} ${m.label}`}
                          className="h-4 w-4"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </form>
      ))}
    </div>
  );
}
