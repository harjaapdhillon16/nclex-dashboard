import Link from "next/link";
import { desc, eq, inArray } from "drizzle-orm";
import { RotateCcw, Trash2 } from "lucide-react";
import { db } from "@/lib/db";
import { trashItems, users } from "@/lib/db/schema";
import { can, requirePermission } from "@/lib/permissions";
import { TRASH_KINDS, type TrashKind } from "@/lib/trash";
import { purgeTrashAction, restoreTrashAction } from "../trash-actions";

export const metadata = { title: "Recycle bin · Admin" };

const ERRORS: Record<string, string> = {
  confirm: "Type DELETE to confirm a permanent delete.",
  answered: "Students have answered this item, so it is kept to protect their test history. It stays in the recycle bin, hidden from students.",
  exam: "Courses cannot be permanently deleted from here, because that would remove every student's history. Restore it, or leave it in the bin.",
  missing: "That item is no longer in the recycle bin.",
};

export default async function TrashPage({ searchParams }: { searchParams: Promise<{ kind?: string; restored?: string; purged?: string; error?: string }> }) {
  const sp = await searchParams;
  const user = await requirePermission("trash", "view");
  const [canRestore, canPurge] = await Promise.all([can(user, "trash", "edit"), can(user, "trash", "delete")]);
  const kind = sp.kind && sp.kind in TRASH_KINDS ? (sp.kind as TrashKind) : undefined;
  const items = await db
    .select()
    .from(trashItems)
    .where(kind ? eq(trashItems.entity, kind) : undefined)
    .orderBy(desc(trashItems.deletedAt))
    .limit(200);
  const ids = [...new Set(items.map((i) => i.deletedBy).filter((x): x is string => !!x))];
  const people = ids.length ? await db.select({ id: users.id, name: users.name }).from(users).where(inArray(users.id, ids)) : [];
  const nameOf = new Map(people.map((p) => [p.id, p.name]));

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Recycle bin</h1>
        <p className="max-w-2xl text-sm muted">
          Deleted content waits here, hidden from students. Restore puts it back exactly as it was, including its status.
        </p>
      </header>
      {sp.restored && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">Restored: {sp.restored}</div>}
      {sp.purged && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">Deleted permanently.</div>}
      {sp.error && <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-900 dark:text-amber-200">{ERRORS[sp.error] ?? "Something went wrong."}</div>}

      <nav className="flex flex-wrap gap-2">
        <Link href="/admin/trash" className={`chip ${!kind ? "border-accent bg-accent-subtle text-accent" : ""}`}>
          Everything
        </Link>
        {(Object.keys(TRASH_KINDS) as TrashKind[]).map((k) => (
          <Link key={k} href={`/admin/trash?kind=${k}`} className={`chip ${kind === k ? "border-accent bg-accent-subtle text-accent" : ""}`}>
            {TRASH_KINDS[k].label}
          </Link>
        ))}
      </nav>

      {items.length === 0 ? (
        <div className="panel panel-pad text-sm muted">The recycle bin is empty.</div>
      ) : (
        <div className="panel divide-y divide-border">
          {items.map((it) => (
            <div key={it.id} className="flex flex-col gap-3 px-4 py-3 md:flex-row md:items-center">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="chip text-[11px]">{TRASH_KINDS[it.entity as TrashKind]?.label ?? it.entity}</span>
                  <span className="truncate text-sm font-semibold">{it.label}</span>
                </div>
                <div className="mt-0.5 text-xs muted">
                  Deleted {it.deletedAt.toLocaleString()} {it.deletedBy ? `by ${nameOf.get(it.deletedBy) ?? "staff"}` : ""}
                  {it.prevStatus ? ` · was ${it.prevStatus.replace(/_/g, " ")}` : ""}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {canRestore && (
                  <form action={restoreTrashAction}>
                    <input type="hidden" name="id" value={it.id} />
                    <button type="submit" className="btn btn-secondary btn-sm">
                      <RotateCcw className="h-3.5 w-3.5" /> Restore
                    </button>
                  </form>
                )}
                {canPurge && (
                  <details className="relative">
                    <summary className="btn btn-secondary btn-sm list-none text-rose-600">
                      <Trash2 className="h-3.5 w-3.5" /> Delete forever
                    </summary>
                    <form action={purgeTrashAction} className="absolute right-0 z-10 mt-2 w-72 space-y-2 rounded-xl border border-border bg-surface p-3 shadow-lg">
                      <input type="hidden" name="id" value={it.id} />
                      <p className="text-xs">This cannot be undone. Type <strong>DELETE</strong> to confirm.</p>
                      <input name="confirm" className="field text-sm" autoComplete="off" />
                      <button type="submit" className="btn btn-sm w-full border-0 bg-rose-600 text-white hover:bg-rose-700">
                        Delete permanently
                      </button>
                    </form>
                  </details>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
