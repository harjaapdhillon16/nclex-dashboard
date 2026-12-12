import Link from "next/link";
import { asc, ne, sql } from "drizzle-orm";
import { Languages, Sparkles } from "lucide-react";
import { db } from "@/lib/db";
import { exams } from "@/lib/db/schema";
import { can, requirePermission } from "@/lib/permissions";
import { aiEnabled } from "@/lib/ai";
import { LANGUAGES } from "@/lib/languages";
import { langName, translationState, type QuestionTranslation } from "@/lib/translate";
import { bulkTranslateAction, markReviewedAction } from "./actions";

export const metadata = { title: "Translations · Admin" };

const STATE_TONE: Record<string, string> = {
  missing: "bg-slate-500/15 text-slate-600 dark:text-slate-300",
  outdated: "bg-amber-500/15 text-amber-700",
  machine: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  reviewed: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
};
const STATE_LABEL: Record<string, string> = { missing: "Not translated", outdated: "Outdated", machine: "AI, not reviewed", reviewed: "Reviewed" };
const PAGE = 50;

export default async function TranslationsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; exam?: string; state?: string; q?: string; page?: string; msg?: string; ok?: string; failed?: string }>;
}) {
  const sp = await searchParams;
  const user = await requirePermission("translations", "view");
  const [canAdd, canApprove] = await Promise.all([can(user, "translations", "add"), can(user, "translations", "approve")]);
  const examRows = await db.select({ id: exams.id, shortName: exams.shortName }).from(exams).where(ne(exams.status, "trashed")).orderBy(asc(exams.displayOrder));

  const used = await db.execute<{ code: string }>(sql`
    select distinct jsonb_object_keys(extras->'translations') as code from questions
    where status <> 'trashed' and jsonb_typeof(extras->'translations') = 'object'`);
  const codes = [...new Set([...LANGUAGES.map((l) => l.code as string), ...used.rows.map((r) => r.code)])];
  const lang = sp.lang && codes.includes(sp.lang) ? sp.lang : (used.rows[0]?.code ?? "hi");
  const examId = Number(sp.exam) || null;
  const examCond = examId ? sql`and exam_id = ${examId}` : sql``;
  const tr = (c: string) => sql`(extras->'translations'->${c})`;
  const outdated = (c: string) =>
    sql`(${tr(c)} is not null and coalesce((${tr(c)}->>'sourceVersion')::int < version, (${tr(c)}->>'at')::timestamptz < updated_at - interval '5 seconds'))`;

  const coverage = await db.execute<{ code: string; total: number; missing: number; outdated: number; reviewed: number }>(sql`
    select l.code,
      count(q.id)::int as total,
      count(q.id) filter (where q.extras->'translations'->l.code is null)::int as missing,
      count(q.id) filter (where q.extras->'translations'->l.code is not null and coalesce((q.extras->'translations'->l.code->>'sourceVersion')::int < q.version, (q.extras->'translations'->l.code->>'at')::timestamptz < q.updated_at - interval '5 seconds'))::int as outdated,
      count(q.id) filter (where q.extras->'translations'->l.code->>'status' = 'reviewed')::int as reviewed
    from unnest(ARRAY[${sql.join(codes.map((c) => sql`${c}`), sql`, `)}]::text[]) as l(code)
    cross join questions q
    where q.status = 'published' ${examId ? sql`and q.exam_id = ${examId}` : sql``}
    group by l.code`);
  const cov = new Map(coverage.rows.map((r) => [r.code, r]));

  const state = ["missing", "outdated", "machine", "reviewed"].includes(sp.state ?? "") ? sp.state! : "all";
  const stateCond =
    state === "missing" ? sql`and ${tr(lang)} is null`
    : state === "outdated" ? sql`and ${outdated(lang)}`
    : state === "reviewed" ? sql`and ${tr(lang)}->>'status' = 'reviewed' and not ${outdated(lang)}`
    : state === "machine" ? sql`and ${tr(lang)} is not null and coalesce(${tr(lang)}->>'status','machine') <> 'reviewed' and not ${outdated(lang)}`
    : sql``;
  const search = sp.q?.trim() ? sql`and (stem ilike ${"%" + sp.q.trim() + "%"} or code ilike ${"%" + sp.q.trim() + "%"})` : sql``;
  const page = Math.max(1, Number(sp.page) || 1);
  const list = await db.execute<{ id: number; code: string; stem: string; version: number; updated_at: string; exam_id: number; status: string; t: QuestionTranslation | null; total: number }>(sql`
    select id, code, stem, version, updated_at, exam_id, status, ${tr(lang)} as t, count(*) over()::int as total
    from questions where status <> 'trashed' and case_study_id is null ${examCond} ${stateCond} ${search}
    order by (status = 'published') desc, id desc limit ${PAGE} offset ${(page - 1) * PAGE}`);
  const total = list.rows[0]?.total ?? 0;
  const examName = new Map(examRows.map((e) => [e.id, e.shortName]));
  const base = { lang, exam: sp.exam, state: state === "all" ? undefined : state, q: sp.q };
  const href = (patch: Record<string, string | undefined>) => {
    const p = new URLSearchParams(Object.entries({ ...base, ...patch }).filter(([, v]) => v) as [string, string][]);
    return `/admin/translations?${p}`;
  };
  const back = href({ page: page > 1 ? String(page) : undefined });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight sm:text-3xl"><Languages className="h-7 w-7 text-accent" /> Translations</h1>
        <p className="max-w-2xl text-sm muted">See which questions are translated in each language, what went out of date after an edit, and review AI translations side by side with the English.</p>
      </header>

      {sp.msg === "done" && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm">Translated {sp.ok} question(s){Number(sp.failed) ? `; ${sp.failed} failed, try again` : ""}.</div>}
      {sp.msg === "noai" && <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm">AI translation needs ANTHROPIC_API_KEY set on the server.</div>}
      {sp.msg === "none" && <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm">Tick at least one question.</div>}

      {/* Coverage per language */}
      <section className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {codes.map((c) => {
          const r = cov.get(c);
          const done = r ? r.total - r.missing : 0;
          const pct = r?.total ? Math.round((done / r.total) * 100) : 0;
          return (
            <Link key={c} href={href({ lang: c, page: undefined })} className={`rounded-xl border p-3 transition hover:border-accent/50 ${c === lang ? "border-accent bg-accent-subtle" : "border-border"}`}>
              <div className="flex items-center justify-between text-sm font-bold"><span className="truncate">{langName(c)}</span><span className="tabular-nums">{pct}%</span></div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} /></div>
              <div className="mt-1 text-[10px] muted">{r?.reviewed ?? 0} reviewed · <span className={r?.outdated ? "text-amber-700" : ""}>{r?.outdated ?? 0} outdated</span></div>
            </Link>
          );
        })}
      </section>

      <form className="flex flex-wrap items-end gap-2 text-xs">
        <input type="hidden" name="lang" value={lang} />
        <div><label className="label text-xs">Course</label><select name="exam" defaultValue={sp.exam ?? ""} className="field text-sm"><option value="">All</option>{examRows.map((e) => <option key={e.id} value={e.id}>{e.shortName}</option>)}</select></div>
        <div><label className="label text-xs">Status in {langName(lang)}</label><select name="state" defaultValue={state} className="field text-sm"><option value="all">All</option>{Object.entries(STATE_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
        <div><label className="label text-xs">Search</label><input name="q" defaultValue={sp.q} className="field w-56 text-sm" placeholder="Question text or code" /></div>
        <button className="btn btn-secondary btn-sm">Filter</button>
      </form>

      <form action={bulkTranslateAction} className="space-y-2">
        <input type="hidden" name="lang" value={lang} />
        <input type="hidden" name="back" value={back} />
        {canAdd && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button className="btn btn-primary btn-sm" disabled={!aiEnabled()}><Sparkles className="h-3.5 w-3.5" /> Translate ticked into {langName(lang)}</button>
            <span className="muted">Up to 10 at a time. {aiEnabled() ? "" : "AI key not set on the server."}</span>
          </div>
        )}
        <div className="panel divide-y divide-border">
          {list.rows.length === 0 && <p className="p-4 text-sm muted">Nothing matches.</p>}
          {list.rows.map((r) => {
            const st = translationState({ version: r.version, updatedAt: new Date(r.updated_at) }, r.t ?? undefined);
            return (
              <div key={r.id} className="flex flex-wrap items-center gap-3 px-3 py-2.5 text-sm">
                {canAdd && <input type="checkbox" name="qid" value={r.id} defaultChecked={false} disabled={st === "reviewed"} className="h-4 w-4" aria-label={`Select ${r.code}`} />}
                <div className="min-w-0 flex-1">
                  <div className="line-clamp-1">{r.stem}</div>
                  <div className="text-[11px] muted">{r.code} · {examName.get(r.exam_id)} · {r.status} · v{r.version}{r.t?.at ? ` · translated ${new Date(r.t.at).toLocaleDateString()}` : ""}</div>
                </div>
                <span className={`chip text-[10px] ${STATE_TONE[st]}`}>{STATE_LABEL[st]}</span>
                {st !== "missing" && <Link href={`/admin/translations/${r.id}?lang=${lang}`} className="btn btn-secondary btn-sm">Review</Link>}
                {canApprove && (st === "machine" || st === "outdated") && (
                  <button formAction={markReviewedAction} name="id" value={r.id} className="btn btn-secondary btn-sm" title="Mark as checked and correct">✓</button>
                )}
              </div>
            );
          })}
        </div>
      </form>
      {total > PAGE && (
        <div className="flex items-center justify-between text-xs">
          <span className="muted">{(page - 1) * PAGE + 1}–{Math.min(total, page * PAGE)} of {total}</span>
          <div className="flex gap-2">
            {page > 1 && <Link href={href({ page: String(page - 1) })} className="btn btn-secondary btn-sm">Previous</Link>}
            {page * PAGE < total && <Link href={href({ page: String(page + 1) })} className="btn btn-secondary btn-sm">Next</Link>}
          </div>
        </div>
      )}
    </div>
  );
}
