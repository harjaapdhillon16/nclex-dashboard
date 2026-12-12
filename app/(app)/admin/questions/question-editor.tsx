"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ImagePlus, Plus, Save, Trash2 } from "lucide-react";
import { MedicalFigure } from "@/components/medical-figure";
import { DIFFICULTIES, QUESTION_TYPE_LABELS, type DragDropAnswer, type DragDropContent, type HotspotAnswer, type HotspotContent, type QuestionType } from "@/lib/questions/types";
import { DragDropEditor, HotspotEditor } from "@/components/questions/format-editors";
import { saveQuestionAction } from "../content-actions";
import { LanguagePicker } from "@/components/language-picker";
import { FormDraft } from "@/components/admin/form-draft";

export type EditorQuestion = {
  id: number;
  examId: number;
  examSlug: string;
  code?: string;
  type: QuestionType;
  difficulty: string;
  status: string;
  stem: string;
  scenario: string | null;
  rationale: string;
  imageUrl: string | null;
  imageUrls: string[];
  tags: string[];
  references: string | null;
  category: string | null;
  subject: string | null;
  system: string | null;
  topic: string | null;
  subtopic: string | null;
  clinicalConcept: string | null;
  clinicalSetting: string | null;
  patient: unknown;
  exhibit: unknown;
  content: unknown;
  answer: unknown;
  optionExplanations: unknown;
  extras: Record<string, unknown> | null;
};

type OptionRow = { id: string; text: string; explanation: string };

const OPTION_TYPES: QuestionType[] = ["mcq", "sata", "multiple_response", "trend"];
const STATUSES = ["draft", "initial_review", "clinical_review", "editorial_review", "approved", "published", "revision_requested"];

export function QuestionEditor({
  examOptions,
  question,
  taxonomies,
  figureKeys,
  canPublish,
}: {
  examOptions: { slug: string; name: string }[];
  question?: EditorQuestion;
  taxonomies: { categories: string[]; subjects: string[]; systems: string[]; topics: string[] };
  figureKeys: string[];
  canPublish: boolean;
}) {
  const [type, setType] = useState<QuestionType>(question?.type ?? "mcq");
  const initialOptions = (question?.content as { options?: { id: string; text: string }[] } | null)?.options ?? [];
  const initialAnswer = question?.answer as { correct?: string | string[] } | null;
  const initialCorrect = new Set(
    Array.isArray(initialAnswer?.correct)
      ? initialAnswer.correct
      : initialAnswer?.correct
        ? [initialAnswer.correct]
        : ["a"],
  );
  const [rows, setRows] = useState<OptionRow[]>(() =>
    Array.from({ length: Math.max(4, Math.min(8, initialOptions.length || 4)) }, (_, i) => ({
      id: String.fromCharCode(97 + i),
      text: initialOptions[i]?.text ?? "",
      explanation: ((question?.optionExplanations as Record<string, string> | null) ?? {})[String.fromCharCode(97 + i)] ?? "",
    })),
  );
  const [correct, setCorrect] = useState<Set<string>>(initialCorrect);
  const [imageUrl, setImageUrl] = useState(question?.imageUrl ?? "");
  const [status, setStatus] = useState(question?.status ?? "draft");

  const isOptionType = OPTION_TYPES.includes(type);
  const contentJson = question?.content ? JSON.stringify(question.content, null, 2) : "";
  const answerJson = question?.answer ? JSON.stringify(question.answer, null, 2) : "";
  const optionExplanationsJson = question?.optionExplanations ? JSON.stringify(question.optionExplanations, null, 2) : "";
  const figureKey = imageUrl.match(/\/figures\/([^/?#]+)\.svg/)?.[1] ?? "";
  const extras = question?.extras ?? {};

  function setRow(i: number, patch: Partial<OptionRow>) {
    setRows((prev) => prev.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  }
  function toggleCorrect(id: string, single: boolean) {
    setCorrect((prev) => {
      if (single) return new Set([id]);
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <form action={saveQuestionAction} className="space-y-5">
      {question?.id && <input type="hidden" name="id" value={question.id} />}
      <FormDraft storageKey={`question:${question?.id ?? "new"}`} label="this question" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/admin/questions" className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to questions
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-[11px] muted">{question?.id ? `Editing ${question.code}` : "New question — saved as you choose below"}</span>
          <button type="submit" className="btn btn-primary btn-sm">
            <Save className="h-3.5 w-3.5" /> Save question
          </button>
        </div>
      </div>

      <section className="panel panel-pad space-y-4">
        <h2 className="h-section">Placement</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="label text-xs" htmlFor="examSlug">Course</label>
            <select id="examSlug" name="examSlug" defaultValue={question?.examSlug ?? "nclex-rn"} className="field text-sm">
              {examOptions.map((e) => (
                <option key={e.slug} value={e.slug}>{e.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label text-xs" htmlFor="type">Item format</label>
            <select id="type" name="type" value={type} onChange={(e) => setType(e.target.value as QuestionType)} className="field text-sm">
              {(Object.keys(QUESTION_TYPE_LABELS) as QuestionType[]).map((t) => (
                <option key={t} value={t}>{QUESTION_TYPE_LABELS[t]}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label text-xs" htmlFor="difficulty">Difficulty</label>
            <select id="difficulty" name="difficulty" defaultValue={question?.difficulty ?? "moderate"} className="field text-sm">
              {DIFFICULTIES.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="label text-xs" htmlFor="status">Status</label>
            <select id="status" name="status" value={status} onChange={(e) => setStatus(e.target.value)} className="field text-sm">
              {STATUSES.filter((s) => canPublish || s !== "published").map((s) => (
                <option key={s} value={s}>{s.replace(/_/g, " ")}</option>
              ))}
            </select>
            {!canPublish && <p className="mt-1 text-[10px] muted">Only an admin can publish directly.</p>}
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["category", "Unit / blueprint category", taxonomies.categories],
            ["subject", "Subject", taxonomies.subjects],
            ["system", "Body system", taxonomies.systems],
            ["topic", "Topic", taxonomies.topics],
            ["subtopic", "Subtopic (optional)", []],
          ].map(([name, label, list]) => (
            <div key={name as string}>
              <label className="label text-xs" htmlFor={name as string}>{label as string}</label>
              <input
                id={name as string}
                name={name as string}
                defaultValue={(question?.[name as keyof EditorQuestion] as string | null) ?? ""}
                list={`list-${name}`}
                className="field text-sm"
                placeholder={name === "topic" ? "e.g. Sepsis" : ""}
              />
              {Array.isArray(list) && list.length > 0 && (
                <datalist id={`list-${name}`}>
                  {(list as string[]).slice(0, 400).map((v) => <option key={v} value={v} />)}
                </datalist>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="panel panel-pad space-y-4">
        <h2 className="h-section">Question and answer</h2>
        <div>
          <label className="label text-xs" htmlFor="scenario">Scenario / client context (optional)</label>
          <textarea id="scenario" name="scenario" rows={2} defaultValue={question?.scenario ?? ""} className="field text-sm" placeholder="A 68-year-old client is admitted with…" />
        </div>
        <div>
          <label className="label text-xs" htmlFor="stem">Question stem</label>
          <textarea id="stem" name="stem" required rows={3} defaultValue={question?.stem ?? ""} className="field text-sm" />
        </div>

        {isOptionType && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-sm font-semibold">Answer options</div>
                <p className="text-[11px] muted">
                  {type === "mcq" ? "Choose the one correct answer with the radio button." : "Tick every correct option; two or more are required."}
                </p>
              </div>
              <button type="button" onClick={() => setRows((r) => [...r, { id: String.fromCharCode(97 + r.length), text: "", explanation: "" }])} disabled={rows.length >= 8} className="btn btn-secondary btn-sm">
                <Plus className="h-3.5 w-3.5" /> Add option
              </button>
            </div>
            <div className="space-y-2">
              {rows.map((row, i) => (
                <div key={row.id} className="grid gap-2 rounded-xl border border-border bg-muted/20 p-3 sm:grid-cols-[auto_1fr_1fr]">
                  <div className="flex items-center gap-2">
                    {type === "mcq" ? (
                      <input
                        type="radio"
                        name="correctSingle"
                        value={row.id}
                        checked={correct.has(row.id)}
                        onChange={() => toggleCorrect(row.id, true)}
                        aria-label={`Mark option ${String.fromCharCode(65 + i)} correct`}
                        className="h-4 w-4"
                      />
                    ) : (
                      <input
                        type="checkbox"
                        name="correctMulti"
                        value={row.id}
                        checked={correct.has(row.id)}
                        onChange={() => toggleCorrect(row.id, false)}
                        aria-label={`Mark option ${String.fromCharCode(65 + i)} correct`}
                        className="h-4 w-4"
                      />
                    )}
                    <span className="w-4 font-mono text-xs font-bold uppercase text-accent">{String.fromCharCode(65 + i)}</span>
                  </div>
                  <input
                    name={`optionText${i}`}
                    value={row.text}
                    onChange={(e) => setRow(i, { text: e.target.value })}
                    placeholder={`Option ${String.fromCharCode(65 + i)}`}
                    className="field text-sm"
                    aria-label={`Option ${String.fromCharCode(65 + i)} text`}
                  />
                  <div className="flex gap-2">
                    <input
                      name={`optionExplanation${i}`}
                      value={row.explanation}
                      onChange={(e) => setRow(i, { explanation: e.target.value })}
                      placeholder="Why this option is right / wrong"
                      className="field text-sm"
                      aria-label={`Option ${String.fromCharCode(65 + i)} explanation`}
                    />
                    {rows.length > 2 && (
                      <button type="button" onClick={() => setRows((prev) => prev.filter((_, j) => j !== i))} className="btn btn-secondary btn-sm shrink-0 px-2 text-rose-600" aria-label={`Remove option ${String.fromCharCode(65 + i)}`}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {type === "numeric" && (
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-muted/20 p-3 sm:grid-cols-4">
            <div>
              <label className="label text-xs" htmlFor="numericValue">Correct value</label>
              <input id="numericValue" name="numericValue" type="number" step="any" defaultValue={(question?.answer as { value?: number } | null)?.value ?? 0} className="field text-sm font-mono" />
            </div>
            <div>
              <label className="label text-xs" htmlFor="numericTolerance">Tolerance</label>
              <input id="numericTolerance" name="numericTolerance" type="number" step="any" defaultValue={(question?.answer as { tolerance?: number } | null)?.tolerance ?? 0.5} className="field text-sm font-mono" />
            </div>
            <div>
              <label className="label text-xs" htmlFor="numericUnit">Unit</label>
              <input id="numericUnit" name="numericUnit" defaultValue={(question?.content as { unit?: string } | null)?.unit ?? ""} placeholder="mL/hr" className="field text-sm" />
            </div>
            <div>
              <label className="label text-xs" htmlFor="numericDecimals">Decimals</label>
              <input id="numericDecimals" name="numericDecimals" type="number" defaultValue={(question?.content as { decimals?: number } | null)?.decimals ?? 1} className="field text-sm font-mono" />
            </div>
          </div>
        )}

        {type === "true_false" && (
          <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border bg-muted/20 p-3 text-sm">
            <span className="font-semibold">The statement is</span>
            {["true", "false"].map((v) => (
              <label key={v} className="flex items-center gap-2 capitalize">
                <input type="radio" name="tfCorrect" value={v} defaultChecked={((question?.answer as { correct?: string } | null)?.correct ?? "true") === v} className="h-4 w-4" /> {v}
              </label>
            ))}
          </div>
        )}

        {type === "hotspot" && <HotspotEditor content={question?.type === "hotspot" ? (question.content as HotspotContent) : null} answer={question?.type === "hotspot" ? (question.answer as HotspotAnswer) : null} />}
        {type === "drag_drop" && <DragDropEditor content={question?.type === "drag_drop" ? (question.content as DragDropContent) : null} answer={question?.type === "drag_drop" ? (question.answer as DragDropAnswer) : null} />}

        {!isOptionType && !["numeric", "true_false", "hotspot", "drag_drop"].includes(type) && (
          <div className="grid gap-3 lg:grid-cols-2">
            <div>
              <label className="label text-xs" htmlFor="contentJson">Content JSON — the layout the learner sees</label>
              <textarea id="contentJson" name="contentJson" rows={10} defaultValue={contentJson} className="field font-mono text-xs" placeholder='{"rows":[…],"columns":[…]}' />
            </div>
            <div>
              <label className="label text-xs" htmlFor="answerJson">Answer key JSON</label>
              <textarea id="answerJson" name="answerJson" rows={10} defaultValue={answerJson} className="field font-mono text-xs" placeholder='{"map":{…}}' />
            </div>
            <div className="lg:col-span-2">
              <label className="label text-xs" htmlFor="optionExplanationsJson">Option explanations JSON (optional)</label>
              <textarea id="optionExplanationsJson" name="optionExplanationsJson" rows={4} defaultValue={optionExplanationsJson} className="field font-mono text-xs" />
            </div>
          </div>
        )}

        <div>
          <label className="label text-xs" htmlFor="rationale">Rationale</label>
          <textarea id="rationale" name="rationale" required rows={4} defaultValue={question?.rationale ?? ""} className="field text-sm" placeholder="Why the answer is correct and the others are not." />
        </div>
      </section>

      <section className="panel panel-pad space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="h-section flex items-center gap-2"><ImagePlus className="h-4 w-4 text-accent" /> Clinical image</h2>
          {imageUrl && <button type="button" onClick={() => setImageUrl("")} className="text-[11px] font-semibold text-rose-600 hover:underline">Remove</button>}
        </div>
        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          <div className="space-y-2">
            <label className="label text-xs" htmlFor="imageUrl">Image URL</label>
            <input id="imageUrl" name="imageUrl" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} list="figure-urls" className="field font-mono text-xs" placeholder="/figures/ecg-atrial-fibrillation.svg" />
            <datalist id="figure-urls">
              {figureKeys.map((k) => <option key={k} value={`/figures/${k}.svg`} />)}
            </datalist>
            <p className="text-[11px] leading-relaxed muted">
              Use a generated figure URL such as <code className="rounded bg-muted px-1">/figures/ecg-stemi.svg</code>, or paste
              the address of an uploaded clinical photograph. The image appears with the question stem.
            </p>
            <label className="label pt-2 text-xs" htmlFor="imageFile">Upload an image (PNG, JPG, WebP, GIF or SVG, max 6 MB)</label>
            <input id="imageFile" name="imageFile" type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" className="field text-xs file:mr-2 file:rounded file:border-0 file:bg-muted file:px-2 file:py-1 file:text-xs" />
            <label className="label pt-2 text-xs" htmlFor="imageUrls">Additional images (one URL per line)</label>
            <textarea
              id="imageUrls"
              name="imageUrls"
              rows={3}
              defaultValue={(question?.imageUrls ?? []).join("\n")}
              className="field font-mono text-xs"
              placeholder={"/figures/xray-chest-pneumonia.svg\n/figures/anatomy-lung-lobes.svg"}
            />
          </div>
          {imageUrl && (
            <div className="overflow-hidden rounded-xl border border-border bg-white p-2">
              {figureKey ? (
                <MedicalFigure figureKey={figureKey} compact />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={imageUrl} alt="Question attachment preview" className="h-36 w-full object-contain" />
              )}
            </div>
          )}
        </div>
      </section>

      <section className="panel panel-pad space-y-4">
        <h2 className="h-section">Teaching extras</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            ["whyCorrect", "Why the answer is correct"],
            ["priorityAction", "Priority action"],
            ["safety", "Safety / what could go wrong"],
            ["assessmentFindings", "Assessment findings"],
            ["interventions", "Interventions"],
            ["education", "Client education"],
            ["strategy", "Test-taking strategy"],
            ["keyTakeaway", "Key takeaway"],
            ["diseaseProcess", "Disease process"],
            ["labsTeaching", "Labs to know"],
            ["medicationsTeaching", "Medications to know"],
          ].map(([name, label]) => (
            <div key={name}>
              <label className="label text-xs" htmlFor={name}>{label}</label>
              <textarea id={name} name={name} rows={2} defaultValue={String(extras[name] ?? "")} className="field text-sm" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="label text-xs" htmlFor="clinicalConcept">Clinical concept</label>
            <input id="clinicalConcept" name="clinicalConcept" defaultValue={question?.clinicalConcept ?? ""} className="field text-sm" />
          </div>
          <div>
            <label className="label text-xs" htmlFor="clinicalSetting">Clinical setting</label>
            <input id="clinicalSetting" name="clinicalSetting" defaultValue={question?.clinicalSetting ?? ""} className="field text-sm" />
          </div>
          <div>
            <label className="label text-xs" htmlFor="tags">Tags (comma separated)</label>
            <input id="tags" name="tags" defaultValue={question?.tags.join(", ") ?? ""} className="field text-sm" placeholder="priority, safety, pharmacology" />
          </div>
          <div>
            <label className="label text-xs" htmlFor="references">References</label>
            <input id="references" name="references" defaultValue={question?.references ?? ""} className="field text-sm" />
          </div>
        </div>
        <details className="rounded-xl border border-border p-3">
          <summary className="cursor-pointer text-xs font-semibold text-accent">Patient and exhibit data (advanced JSON)</summary>
          <div className="mt-3 grid gap-3 lg:grid-cols-2">
            <div>
              <label className="label text-xs" htmlFor="patientJson">Patient JSON</label>
              <textarea id="patientJson" name="patientJson" rows={6} defaultValue={question?.patient ? JSON.stringify(question.patient, null, 2) : ""} className="field font-mono text-xs" placeholder='{"age":"68","gender":"Female"}' />
            </div>
            <div>
              <label className="label text-xs" htmlFor="exhibitJson">Exhibit JSON</label>
              <textarea id="exhibitJson" name="exhibitJson" rows={6} defaultValue={question?.exhibit ? JSON.stringify(question.exhibit, null, 2) : ""} className="field font-mono text-xs" />
            </div>
          </div>
        </details>
      </section>

      {!question && (
      <section className="panel panel-pad">
        <LanguagePicker
          note="Optional. Tick languages and Claude writes a translated copy of the stem, options, rationale and teaching notes when you save. Learners can switch language while answering."
        />
      </section>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4">
        <p className="text-[11px] muted">
          Changes are saved to the course immediately and appear for learners on the next request.
        </p>
        <div className="flex gap-2">
          <Link href="/admin/questions" className="btn btn-secondary btn-sm">Cancel</Link>
          <button type="submit" className="btn btn-primary btn-sm">
            <CheckCircle2 className="h-3.5 w-3.5" /> Save question
          </button>
        </div>
      </div>
    </form>
  );
}
