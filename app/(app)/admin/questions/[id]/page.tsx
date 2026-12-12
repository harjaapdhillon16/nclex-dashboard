import Link from "next/link";
import { can, requirePermission } from "@/lib/permissions";
import { notFound } from "next/navigation";
import { ArrowLeft, Languages, Sparkles, Trash2 } from "lucide-react";
import { LanguagePicker } from "@/components/language-picker";
import { deleteTranslationAction, translateQuestionAction } from "../../content-actions";
import { restoreQuestionVersionAction } from "../../trash-actions";
import { desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { questionVersions, users } from "@/lib/db/schema";
import { History } from "lucide-react";
import type { Translations } from "@/lib/translate";
import { QuestionEditor } from "../question-editor";
import { loadEditorData } from "../_data";
import { deleteQuestionAction } from "../../actions";

export const metadata = { title: "Edit question · Admin" };

export default async function EditQuestionPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ translated?: string; translateFailed?: string; translateError?: string; restoredVersion?: string }>;
}) {
  const { id } = await params;
  const sp = await searchParams;
  const questionId = Number(id);
  if (!Number.isFinite(questionId)) notFound();
  const staff = await requirePermission("questions", "view");
  const { allExams, taxonomies, figureKeys, question } = await loadEditorData(questionId);
  if (!question) notFound();
  const translations = ((question.extras ?? {}) as { translations?: Translations }).translations ?? {};
  const codes = Object.keys(translations);
  const versions = await db
    .select({ id: questionVersions.id, version: questionVersions.version, note: questionVersions.note, createdAt: questionVersions.createdAt, editor: users.name })
    .from(questionVersions)
    .leftJoin(users, eq(users.id, questionVersions.editedBy))
    .where(eq(questionVersions.questionId, question.id))
    .orderBy(desc(questionVersions.version))
    .limit(25);
  const canEditQ = await can(staff, "questions", "edit");

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <Link href="/admin/questions" className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" /> Questions
          </Link>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Edit question</h1>
          <p className="text-sm muted">
            <span className="font-mono font-bold text-accent">{question.code}</span> · {question.status.replace(/_/g, " ")} ·
            changes go live immediately for published items.
          </p>
        </div>
        {(await can(staff, "questions", "delete")) && (
          <form action={deleteQuestionAction}>
            <input type="hidden" name="questionId" value={question.id} />
            <button type="submit" className="btn btn-secondary btn-sm text-rose-600">
              <Trash2 className="h-3.5 w-3.5" /> Delete question
            </button>
          </form>
        )}
      </header>
      {/* Version history */}
      {versions.length > 0 && (
        <details id="versions" open={Boolean(sp.restoredVersion)} className="panel panel-pad scroll-mt-20">
          <summary className="flex cursor-pointer list-none items-center gap-2 text-lg font-bold">
            <History className="h-5 w-5 text-accent" /> Version history <span className="chip text-xs font-normal">{versions.length}</span>
          </summary>
          {sp.restoredVersion && <p className="mt-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-800 dark:text-emerald-200">Version {sp.restoredVersion} restored. The previous text is kept as a new version.</p>}
          <ul className="mt-3 divide-y divide-border rounded-xl border border-border text-sm">
            {versions.map((v) => (
              <li key={v.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                <span>
                  <strong>v{v.version}</strong> · {v.createdAt.toLocaleString()} · {v.editor ?? "system"} <span className="muted">· {v.note}</span>
                </span>
                {canEditQ && (
                  <form action={restoreQuestionVersionAction}>
                    <input type="hidden" name="versionId" value={v.id} />
                    <button type="submit" className="btn btn-secondary btn-sm">Restore this version</button>
                  </form>
                )}
              </li>
            ))}
          </ul>
        </details>
      )}

      {/* Translations */}
      <section id="translations" className="panel panel-pad scroll-mt-20 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <Languages className="h-5 w-5 text-accent" /> Translations
          </h2>
          <span className="chip">{codes.length} language{codes.length === 1 ? "" : "s"}</span>
        </div>
        {sp.translated && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-800 dark:text-emerald-200">Translated into {sp.translated}.</div>}
        {sp.translateFailed && <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-sm text-amber-800 dark:text-amber-200">Could not translate into {sp.translateFailed}. Try again.</div>}
        {sp.translateError && (
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-700 dark:text-rose-300">
            {sp.translateError === "noai" ? "AI is not configured. Set ANTHROPIC_API_KEY on the server to generate translations." : "Pick at least one language."}
          </div>
        )}

        {codes.length > 0 && (
          <div className="grid gap-3 md:grid-cols-2">
            {codes.map((code) => {
              const t = translations[code]!;
              return (
                <details key={code} className="rounded-xl border border-border bg-surface-muted p-3">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2">
                    <span className="text-sm font-bold">{t.language}</span>
                    <span className="text-[11px] muted">{new Date(t.at).toLocaleDateString()}</span>
                  </summary>
                  <div className="mt-3 space-y-2 text-sm">
                    <p className="whitespace-pre-line font-medium">{t.stem}</p>
                    {Array.isArray((t.content as { options?: { id: string; text: string }[] })?.options) && (
                      <ul className="list-disc space-y-0.5 pl-5 text-xs">
                        {(t.content as { options: { id: string; text: string }[] }).options.map((o) => (
                          <li key={o.id}>{o.text}</li>
                        ))}
                      </ul>
                    )}
                    <p className="line-clamp-3 text-xs muted">{t.rationale}</p>
                    <form action={deleteTranslationAction}>
                      <input type="hidden" name="questionId" value={question.id} />
                      <input type="hidden" name="code" value={code} />
                      <button type="submit" className="btn btn-secondary btn-sm text-rose-600">
                        <Trash2 className="h-3.5 w-3.5" /> Remove {t.language}
                      </button>
                    </form>
                  </div>
                </details>
              );
            })}
          </div>
        )}

        <form action={translateQuestionAction} className="space-y-3 border-t border-border pt-4">
          <input type="hidden" name="questionId" value={question.id} />
          <LanguagePicker existing={codes} title="Generate translations now" note="Uses the saved version of this question. Save your edits first. Each language takes a few seconds." />
          <button type="submit" className="btn btn-primary btn-sm">
            <Sparkles className="h-4 w-4" /> Generate translations
          </button>
        </form>
      </section>

      <QuestionEditor
        examOptions={allExams}
        question={question}
        taxonomies={taxonomies}
        figureKeys={figureKeys}
        canPublish={await can(staff, "questions", "publish")}
      />
    </div>
  );
}
