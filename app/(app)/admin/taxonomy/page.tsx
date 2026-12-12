import Link from "next/link";
import { can, requirePermission } from "@/lib/permissions";
import { RowTools } from "@/components/admin/row-tools";
import { and, asc, eq, ilike, sql, type SQL } from "drizzle-orm";
import { FolderTree, PlusCircle, Save, Trash2 } from "lucide-react";
import { db } from "@/lib/db";
import { exams, taxonomy } from "@/lib/db/schema";
import { saveTaxonomyAction } from "../content-actions";

export const metadata = { title: "Subjects & topics · Admin" };

const KINDS = ["category", "section", "subject", "system", "topic", "subtopic"] as const;

export default async function AdminTaxonomyPage({
  searchParams,
}: {
  searchParams: Promise<{ exam?: string; kind?: string; q?: string; saved?: string; error?: string }>;
}) {
  const sp = await searchParams;
  const staff = await requirePermission("taxonomy", "view");
  const allExams = await db.select().from(exams).orderBy(asc(exams.displayOrder));
  const selected = allExams.find((e) => e.slug === sp.exam) ?? allExams[0];
  const kind = sp.kind && KINDS.includes(sp.kind as (typeof KINDS)[number]) ? sp.kind : "";
  const search = sp.q?.trim();

  const conds: SQL[] = [];
  if (selected) conds.push(eq(taxonomy.examId, selected.id));
  if (kind) conds.push(eq(taxonomy.kind, kind));
  if (search) conds.push(ilike(taxonomy.name, `%${search}%`));

  const [rows, allNodes, counts] = await Promise.all([
    selected
      ? db.select().from(taxonomy).where(conds.length ? and(...conds) : undefined).orderBy(asc(taxonomy.kind), asc(taxonomy.name)).limit(80)
      : Promise.resolve([]),
    selected ? db.select().from(taxonomy).where(eq(taxonomy.examId, selected.id)).orderBy(asc(taxonomy.name)) : Promise.resolve([]),
    selected
      ? db.select({ kind: taxonomy.kind, n: sql<number>`count(*)::int` }).from(taxonomy).where(eq(taxonomy.examId, selected.id)).groupBy(taxonomy.kind)
      : Promise.resolve([]),
  ]);
  const byId = new Map(allNodes.map((n) => [n.id, n]));
  const countMap = new Map(counts.map((c) => [c.kind, Number(c.n)]));
  const canDelete = await can(staff, "taxonomy", "delete");
  const [canAdd, canEdit] = await Promise.all([can(staff, "taxonomy", "add"), can(staff, "taxonomy", "edit")]);
  const href = (patch: Record<string, string>) => {
    const p = new URLSearchParams();
    p.set("exam", selected?.slug ?? "nclex-rn");
    if (kind) p.set("kind", kind);
    if (search) p.set("q", search);
    for (const [k, v] of Object.entries(patch)) p.set(k, v);
    return `/admin/taxonomy?${p.toString()}`;
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Subjects &amp; topics</h1>
          <p className="max-w-2xl text-sm muted">
            Maintain the taxonomy that organizes lessons, questions and analytics: blueprint units, subjects, body systems, topics and
            subtopics. Names appear throughout the learner app.
          </p>
        </div>
        <Link href={`/admin/taxonomy?exam=${selected?.slug ?? "nclex-rn"}`} className="btn btn-secondary btn-sm">
          <FolderTree className="h-3.5 w-3.5" /> {selected?.name ?? "Choose a course"}
        </Link>
      </header>

      {sp.saved && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">Taxonomy updated. Questions and lessons now resolve to the new name.</div>}
      {sp.error && <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-800 dark:text-rose-200">{sp.error === "children" ? "This node still has child topics. Move or delete the children first." : sp.error === "forbidden" ? "Only an admin can delete taxonomy nodes." : "Add a course and a name."}</div>}

      <form method="get" className="panel panel-pad grid gap-3 sm:grid-cols-4 sm:items-end">
        <div>
          <label className="label text-xs" htmlFor="exam">Course</label>
          <select id="exam" name="exam" defaultValue={selected?.slug ?? ""} className="field text-sm">
            {allExams.map((e) => <option key={e.id} value={e.slug}>{e.name}</option>)}
          </select>
        </div>
        <div>
          <label className="label text-xs" htmlFor="kind">Kind</label>
          <select id="kind" name="kind" defaultValue={kind} className="field text-sm">
            <option value="">All kinds</option>
            {KINDS.map((k) => <option key={k} value={k}>{k} ({countMap.get(k) ?? 0})</option>)}
          </select>
        </div>
        <div>
          <label className="label text-xs" htmlFor="q">Search</label>
          <input id="q" name="q" defaultValue={search ?? ""} className="field text-sm" placeholder="Topic or subject name" />
        </div>
        <button type="submit" className="btn btn-primary btn-sm">Apply</button>
      </form>

      <details className="panel panel-pad">
        <summary className="flex cursor-pointer select-none items-center gap-2 text-sm font-bold text-accent"><PlusCircle className="h-4 w-4" /> Add a subject, system, topic or unit</summary>
        <form action={saveTaxonomyAction} className="mt-4 grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-6">
          <input type="hidden" name="mode" value="create" />
          <input type="hidden" name="examId" value={selected?.id ?? ""} />
          <div><label className="label text-xs">Kind</label><select name="kind" className="field text-sm">{KINDS.map((k) => <option key={k} value={k}>{k}</option>)}</select></div>
          <div className="lg:col-span-2"><label className="label text-xs">Name</label><input name="name" required className="field text-sm" placeholder="e.g. Endocrine emergencies" /></div>
          <div><label className="label text-xs">Parent (optional)</label><select name="parentId" className="field text-sm"><option value="">— none —</option>{allNodes.filter((n) => ["category", "section", "subject", "system"].includes(n.kind)).slice(0, 60).map((n) => <option key={n.id} value={n.id}>{n.kind} · {n.name}</option>)}</select></div>
          <div><label className="label text-xs">Weight %</label><input name="weight" type="number" step="0.5" className="field text-sm" /></div>
          <div className="flex items-end"><button type="submit" className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" /> Add</button></div>
        </form>
      </details>

      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="h-section">Taxonomy nodes ({rows.length === 80 ? "first 80" : rows.length})</h2>
            <p className="text-xs muted">Open a row to rename it, change its weight/status or delete a leaf node.</p>
          </div>
          <div className="flex flex-wrap gap-1">
            {KINDS.map((k) => (
              <Link key={k} href={href({ kind: k })} className={`rounded-lg border px-2 py-1 text-[10px] font-semibold ${kind === k ? "border-accent bg-accent text-white" : "border-border hover:bg-muted"}`}>
                {k} {countMap.get(k) ?? 0}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          {rows.map((n) => {
            const parent = n.parentId ? byId.get(n.parentId) : null;
            return (
              <details key={n.id} className="panel overflow-hidden">
                <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2 p-3 text-xs hover:bg-muted/40">
                  <span className="chip font-mono text-[10px] uppercase">{n.kind}</span>
                  <span className="min-w-0 flex-1 break-words text-sm font-semibold leading-snug">{n.name}</span>
                  <span className="text-[10px] muted">{parent ? `in ${parent.name}` : "root"}</span>
                  {n.weight != null && <span className="chip text-[10px]">{n.weight}%</span>}
                  <span className={`chip text-[10px] ${n.status === "active" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/15 text-amber-700"}`}>{n.status}</span>
                </summary>
                <div className="border-t border-border bg-muted/20 p-4">
                  <form action={saveTaxonomyAction} className="grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-5">
                    <input type="hidden" name="mode" value="update" />
                    <input type="hidden" name="id" value={n.id} />
                    <input type="hidden" name="examId" value={n.examId} />
                    <input type="hidden" name="kind" value={n.kind} />
                    <div className="lg:col-span-2"><label className="label text-xs">Name</label><input name="name" defaultValue={n.name} required className="field text-sm" /></div>
                    <div><label className="label text-xs">Parent</label><select name="parentId" defaultValue={n.parentId ?? ""} className="field text-sm"><option value="">— root —</option>{allNodes.filter((p) => p.id !== n.id && ["category", "section", "subject", "system"].includes(p.kind)).slice(0, 15).map((p) => <option key={p.id} value={p.id}>{p.kind} · {p.name}</option>)}</select></div>
                    <div><label className="label text-xs">Weight %</label><input name="weight" type="number" step="0.5" defaultValue={n.weight ?? ""} className="field text-sm" /></div>
                    <div><label className="label text-xs">Status</label><select name="status" defaultValue={n.status} className="field text-sm"><option value="active">active</option><option value="archived">archived</option></select></div>
                    <div className="flex items-end lg:col-span-5"><button type="submit" className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" /> Save node</button></div>
                  </form>
                  <RowTools kind="taxonomy" id={n.id} status={n.status} back={`/admin/taxonomy?exam=${n.examId}`} canAdd={canAdd} canEdit={canEdit} reorder />
                  {canDelete && (
                    <form action={saveTaxonomyAction} className="mt-2">
                      <input type="hidden" name="mode" value="delete" />
                      <input type="hidden" name="id" value={n.id} />
                      <button type="submit" className="btn btn-secondary btn-sm text-rose-600"><Trash2 className="h-3.5 w-3.5" /> Move to recycle bin</button>
                    </form>
                  )}
                </div>
              </details>
            );
          })}
        </div>
      </section>

      <p className="text-[11px] faint">
        Tip: keep topic names short and stable. Renaming a taxonomy node keeps its ID, so existing questions, lessons and analytics
        follow the new name automatically.
      </p>
    </div>
  );
}
