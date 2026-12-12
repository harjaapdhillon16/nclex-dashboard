import Link from "next/link";
import { and, desc, eq, ilike, inArray, or, type SQL } from "drizzle-orm";
import { Download } from "lucide-react";
import { db } from "@/lib/db";
import { auditLogs, users } from "@/lib/db/schema";
import { requirePermission } from "@/lib/permissions";

export const metadata = { title: "Audit log · Admin" };

export default async function AuditPage({ searchParams }: { searchParams: Promise<{ q?: string; who?: string; page?: string }> }) {
  const sp = await searchParams;
  await requirePermission("audit", "view");
  const page = Math.max(1, Number(sp.page) || 1);
  const conds: SQL[] = [];
  if (sp.q?.trim()) conds.push(or(ilike(auditLogs.action, `%${sp.q.trim()}%`), ilike(auditLogs.entity, `%${sp.q.trim()}%`), ilike(auditLogs.entityId, `%${sp.q.trim()}%`))!);
  if (sp.who) conds.push(eq(auditLogs.userId, sp.who));
  const rows = await db
    .select()
    .from(auditLogs)
    .where(conds.length ? and(...conds) : undefined)
    .orderBy(desc(auditLogs.createdAt))
    .limit(100)
    .offset((page - 1) * 100);
  const ids = [...new Set(rows.map((r) => r.userId).filter((x): x is string => !!x))];
  const people = ids.length ? await db.select({ id: users.id, name: users.name, email: users.email }).from(users).where(inArray(users.id, ids)) : [];
  const who = new Map(people.map((p) => [p.id, p]));
  const qs = (over: Record<string, string>) => new URLSearchParams({ ...(sp.q ? { q: sp.q } : {}), ...(sp.who ? { who: sp.who } : {}), ...over }).toString();

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Audit log</h1>
          <p className="max-w-2xl text-sm muted">Every change made in the admin, who made it and when. Entries cannot be edited or deleted.</p>
        </div>
        <a href={`/admin/audit/export?${qs({})}`} className="btn btn-secondary btn-sm">
          <Download className="h-3.5 w-3.5" /> Download CSV
        </a>
      </header>
      <form className="flex flex-wrap gap-2">
        <input name="q" defaultValue={sp.q} placeholder="Search action, item type or id (e.g. question.trash)" className="field max-w-md text-sm" />
        {sp.who && <input type="hidden" name="who" value={sp.who} />}
        <button className="btn btn-primary btn-sm">Search</button>
        {(sp.q || sp.who) && <Link href="/admin/audit" className="btn btn-secondary btn-sm">Clear</Link>}
      </form>
      <div className="panel table-wrapper" tabIndex={0} role="region" aria-label="Audit log">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-muted text-left text-xs muted">
              <th className="px-4 py-2">When</th>
              <th className="px-4 py-2">Who</th>
              <th className="px-4 py-2">Action</th>
              <th className="px-4 py-2">Item</th>
              <th className="px-4 py-2">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((r) => (
              <tr key={r.id} className="align-top">
                <td className="whitespace-nowrap px-4 py-2 text-xs muted">{r.createdAt.toLocaleString()}</td>
                <td className="px-4 py-2 text-xs">
                  {r.userId ? <Link href={`/admin/audit?${qs({ who: r.userId })}`} className="text-accent hover:underline">{who.get(r.userId)?.name ?? "Unknown"}</Link> : "System"}
                </td>
                <td className="px-4 py-2 font-mono text-xs">{r.action}</td>
                <td className="px-4 py-2 text-xs">{r.entity} {r.entityId}</td>
                <td className="max-w-md truncate px-4 py-2 font-mono text-[11px] muted" title={JSON.stringify(r.meta)}>{r.meta ? JSON.stringify(r.meta) : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex justify-between">
        {page > 1 ? <Link href={`/admin/audit?${qs({ page: String(page - 1) })}`} className="btn btn-secondary btn-sm">Newer</Link> : <span />}
        {rows.length === 100 && <Link href={`/admin/audit?${qs({ page: String(page + 1) })}`} className="btn btn-secondary btn-sm">Older</Link>}
      </div>
    </div>
  );
}
