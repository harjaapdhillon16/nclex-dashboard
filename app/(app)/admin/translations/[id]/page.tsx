import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { ArrowLeft, Save } from "lucide-react";
import { db } from "@/lib/db";
import { questions } from "@/lib/db/schema";
import { can, requirePermission } from "@/lib/permissions";
import { langName, translationState, walk, type Translations } from "@/lib/translate";
import { saveTranslationAction } from "../actions";
import { FormDraft } from "@/components/admin/form-draft";

export const metadata = { title: "Review translation · Admin" };

const label = (k: string) =>
  k === "stem" ? "Question" : k === "scenario" ? "Scenario" : k === "rationale" ? "Rationale"
  : k.startsWith("oe.") ? `Option explanation ${k.slice(3)}`
  : k.startsWith("extras.") ? k.slice(7)
  : k.replace(/^content\./, "").replace(/\.(\d+)\./g, " $1 › ").replace(/\./g, " › ");

export default async function TranslationEditor({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ lang?: string; saved?: string }> }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const user = await requirePermission("translations", "view");
  const [canEdit, canApprove] = await Promise.all([can(user, "translations", "edit"), can(user, "translations", "approve")]);
  const [q] = await db.select().from(questions).where(eq(questions.id, Number(id))).limit(1);
  const lang = sp.lang;
  if (!q || !lang) notFound();
  const extras = (q.extras ?? {}) as Record<string, unknown>;
  const t = ((extras.translations as Translations) ?? {})[lang];
  const st = translationState(q, t);

  const src: Record<string, string> = { stem: q.stem };
  if (q.scenario) src.scenario = q.scenario;
  walk(q.content, "content", src);
  if (q.rationale) src.rationale = q.rationale;
  walk(q.optionExplanations ?? {}, "oe", src);
  for (const [k, v] of Object.entries(extras)) if (k !== "translations" && typeof v === "string" && v.trim()) src[`extras.${k}`] = v;

  const dst: Record<string, string> = {};
  if (t) {
    dst.stem = t.stem;
    if (t.scenario) dst.scenario = t.scenario;
    dst.rationale = t.rationale;
    walk(t.content, "content", dst);
    walk(t.optionExplanations ?? {}, "oe", dst);
    for (const [k, v] of Object.entries(t.extras ?? {})) dst[`extras.${k}`] = v;
  }
  const rtl = ["ar", "ur", "he", "fa"].includes(lang);

  return (
    <div className="space-y-5">
      <Link href={`/admin/translations?lang=${lang}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"><ArrowLeft className="h-3.5 w-3.5" /> All translations</Link>
      <header className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-xl font-extrabold">{q.code} · {langName(lang)}</h1>
          <p className="text-xs muted">
            Question v{q.version}
            {t ? ` · translated from v${t.sourceVersion ?? "?"} on ${new Date(t.at).toLocaleString()}` : ""}
            {t?.reviewedAt ? ` · reviewed ${new Date(t.reviewedAt).toLocaleDateString()}` : ""}
          </p>
        </div>
        <Link href={`/admin/questions/${q.id}`} className="btn btn-secondary btn-sm">Open question</Link>
      </header>
      {sp.saved && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm">Translation saved.</div>}
      {st === "outdated" && <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm">The English question changed after this translation was made. Check every field, or re-translate it from the list.</div>}
      {!t && <div className="rounded-xl border border-border px-4 py-3 text-sm muted">No translation yet. Type one below, or use “Translate ticked” on the list.</div>}

      <form action={saveTranslationAction} className="space-y-3">
        <input type="hidden" name="id" value={q.id} />
        <input type="hidden" name="lang" value={lang} />
        <FormDraft storageKey={`translation:${q.id}:${lang}`} label="this translation" />
        <div className="hidden grid-cols-2 gap-4 px-1 text-[11px] font-bold uppercase tracking-wider muted md:grid"><span>English</span><span>{langName(lang)}</span></div>
        {Object.entries(src).map(([k, v]) => {
          const long = v.length > 90 || k === "rationale" || k === "stem" || k === "scenario";
          return (
            <div key={k} className="panel grid gap-2 p-3 md:grid-cols-2 md:gap-4">
              <div>
                <div className="mb-1 text-[11px] font-semibold capitalize muted">{label(k)}</div>
                <p className="whitespace-pre-line text-sm">{v}</p>
              </div>
              <div>
                <div className="mb-1 text-[11px] font-semibold muted md:invisible">{langName(lang)}</div>
                {long ? (
                  <textarea name={`f:${k}`} defaultValue={dst[k] ?? ""} rows={Math.min(10, Math.ceil(v.length / 70) + 1)} dir={rtl ? "rtl" : undefined} readOnly={!canEdit} className="field text-sm" />
                ) : (
                  <input name={`f:${k}`} defaultValue={dst[k] ?? ""} dir={rtl ? "rtl" : undefined} readOnly={!canEdit} className="field text-sm" />
                )}
              </div>
            </div>
          );
        })}
        {canEdit && (
          <div className="sticky bottom-3 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-surface p-3 shadow-lg">
            {canApprove && <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="approve" defaultChecked className="h-4 w-4" /> Mark as reviewed</label>}
            <button className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" /> Save translation</button>
            <span className="text-xs muted">Empty fields fall back to English.</span>
          </div>
        )}
      </form>
    </div>
  );
}
