import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { questions } from "@/lib/db/schema";
import { translateStrings } from "@/lib/ai";

import { LANGUAGES } from "@/lib/languages";
export { LANGUAGES };

export type QuestionTranslation = {
  language: string;
  stem: string;
  scenario: string | null;
  rationale: string;
  content: unknown;
  optionExplanations: Record<string, string> | null;
  extras: Record<string, string>;
  at: string; // ISO time it was generated
  /** Question version the translation was made from; older than the question = outdated. */
  sourceVersion?: number;
  status?: "machine" | "reviewed";
  reviewedBy?: string;
  reviewedAt?: string;
};

export type TranslationState = "missing" | "outdated" | "machine" | "reviewed";
export function translationState(q: { version: number; updatedAt: Date }, t: QuestionTranslation | undefined): TranslationState {
  if (!t) return "missing";
  const outdated = t.sourceVersion != null ? t.sourceVersion < q.version : new Date(t.at).getTime() < q.updatedAt.getTime() - 5000;
  if (outdated) return "outdated";
  return t.status === "reviewed" ? "reviewed" : "machine";
}
export type Translations = Record<string, QuestionTranslation>;

export function langCode(name: string) {
  const known = LANGUAGES.find((l) => l.name.toLowerCase() === name.trim().toLowerCase() || l.code === name.trim().toLowerCase());
  return known ? known.code : name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 24);
}
export function langName(codeOrName: string) {
  return LANGUAGES.find((l) => l.code === codeOrName)?.name ?? codeOrName.trim();
}

/** Languages picked in a form: checkboxes named "lang" plus a comma-separated "otherLangs" field. */
export function languagesFromForm(formData: FormData): string[] {
  const picked = formData.getAll("lang").map(String);
  const typed = String(formData.get("otherLangs") ?? "")
    .split(/[,\n;]/)
    .map((s) => s.trim())
    .filter(Boolean);
  const names = [...picked.map(langName), ...typed].filter((n) => n && !/^english$/i.test(n));
  return [...new Map(names.map((n) => [langCode(n), n])).values()].slice(0, 12);
}

const SKIP_KEYS = new Set(["id", "imageUrl", "url"]);

/** Every human-readable string inside question content, keyed by its path. Ids and flags are left alone. */
export function walk(value: unknown, path: string, out: Record<string, string>) {
  if (typeof value === "string") {
    if (value.trim()) out[path] = value;
  } else if (Array.isArray(value)) {
    value.forEach((v, i) => walk(v, `${path}.${i}`, out));
  } else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) if (!SKIP_KEYS.has(k)) walk(v, `${path}.${k}`, out);
  }
}
export function rebuild(value: unknown, path: string, map: Record<string, string>): unknown {
  if (typeof value === "string") return map[path] ?? value;
  if (Array.isArray(value)) return value.map((v, i) => rebuild(v, `${path}.${i}`, map));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, SKIP_KEYS.has(k) ? v : rebuild(v, `${path}.${k}`, map)]));
  }
  return value;
}

type Q = typeof questions.$inferSelect;

/** Translates one question into each language with Claude and stores the result in extras.translations. */
export async function translateQuestion(q: Q, languages: string[], examName: string) {
  const extras = (q.extras ?? {}) as Record<string, unknown>;
  const strings: Record<string, string> = {};
  strings.stem = q.stem;
  if (q.scenario) strings.scenario = q.scenario;
  if (q.rationale) strings.rationale = q.rationale;
  walk(q.content, "content", strings);
  walk(q.optionExplanations ?? {}, "oe", strings);
  for (const [k, v] of Object.entries(extras)) if (k !== "translations" && typeof v === "string" && v.trim()) strings[`extras.${k}`] = v;

  const results = await Promise.allSettled(
    languages.map(async (language) => {
      const map = await translateStrings({ language, examName, strings });
      const oe = q.optionExplanations ? (rebuild(q.optionExplanations, "oe", map) as Record<string, string>) : null;
      const tExtras: Record<string, string> = {};
      for (const k of Object.keys(strings)) if (k.startsWith("extras.")) tExtras[k.slice(7)] = map[k] ?? strings[k]!;
      const t: QuestionTranslation = {
        language,
        stem: map.stem ?? q.stem,
        scenario: q.scenario ? (map.scenario ?? q.scenario) : null,
        rationale: map.rationale ?? q.rationale,
        content: rebuild(q.content, "content", map),
        optionExplanations: oe,
        extras: tExtras,
        at: new Date().toISOString(),
        sourceVersion: q.version,
        status: "machine",
      };
      return [langCode(language), t] as const;
    }),
  );
  const ok = results.flatMap((r) => (r.status === "fulfilled" ? [r.value] : []));
  const failed = results.flatMap((r, i) => (r.status === "rejected" ? [languages[i]!] : []));
  if (ok.length) {
    // Re-read so concurrent edits to other languages are kept.
    const [fresh] = await db.select({ extras: questions.extras }).from(questions).where(eq(questions.id, q.id)).limit(1);
    const cur = ((fresh?.extras ?? {}) as Record<string, unknown>) || {};
    const translations = { ...((cur.translations as Translations) ?? {}), ...Object.fromEntries(ok) };
    await db.update(questions).set({ extras: { ...cur, translations } }).where(eq(questions.id, q.id));
  }
  return { done: ok.map(([, t]) => t.language), failed, error: results.find((r) => r.status === "rejected") as PromiseRejectedResult | undefined };
}
