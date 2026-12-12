/** Pure validation helpers shared by the importer, the seed scripts and offline content checks (no DB access). */
import { createHash } from "node:crypto";
import { QUESTION_TYPES, DIFFICULTIES, type SeedQuestion, type McqAnswer, type SataAnswer, type OrderedAnswer, type MatrixAnswer, type BowtieAnswer, type ClozeAnswer, type HighlightAnswer, type TrendAnswer, type NumericAnswer, type MatrixContent, type BowtieContent, type ClozeContent, type HighlightContent, type OrderedContent, type McqContent } from "./types";

export function contentHash(q: Pick<SeedQuestion, "stem" | "content" | "scenario">) {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const opts = JSON.stringify(q.content).toLowerCase().replace(/"id":"[^"]*"/g, "");
  return createHash("sha256").update(norm(q.stem) + "|" + norm(q.scenario ?? "") + "|" + norm(opts)).digest("hex");
}

/** Validate a question's structure. Returns a list of human-readable problems (empty = valid). */
export function validateQuestion(q: Partial<SeedQuestion>): string[] {
  const errs: string[] = [];
  if (!q.stem?.trim()) errs.push("Missing question text");
  if (!q.topic?.trim()) errs.push("Missing topic");
  if (!q.type || !QUESTION_TYPES.includes(q.type)) errs.push(`Invalid question type "${q.type ?? ""}"`);
  if (q.difficulty && !DIFFICULTIES.includes(q.difficulty)) errs.push(`Invalid difficulty "${q.difficulty}"`);
  if (!q.answer && q.type !== "writing" && q.type !== "speaking") errs.push("Missing answer");
  if (errs.length) return errs;
  const c = q.content as never;
  const a = q.answer as never;
  const ids = (arr?: { id: string }[]) => new Set((arr ?? []).map((o) => o.id));
  try {
    switch (q.type) {
      case "mcq": {
        const o = ids((c as McqContent).options);
        if (o.size < 2) errs.push("Incorrect option count (need ≥ 2)");
        if (!o.has((a as McqAnswer).correct)) errs.push("Correct answer is not one of the options");
        break;
      }
      case "sata":
      case "multiple_response": {
        const o = ids((c as McqContent).options);
        const k = (a as SataAnswer).correct ?? [];
        if (o.size < 3) errs.push("Incorrect option count (need ≥ 3)");
        if (!k.length) errs.push("Missing answer");
        if (k.some((x) => !o.has(x))) errs.push("Answer key references unknown option");
        break;
      }
      case "trend": {
        const o = ids((c as McqContent).options);
        const k = (a as TrendAnswer).correct;
        const arr = Array.isArray(k) ? k : [k];
        if (arr.some((x) => !o.has(x))) errs.push("Answer key references unknown option");
        break;
      }
      case "ordered": {
        const o = ids((c as OrderedContent).items);
        const k = (a as OrderedAnswer).order ?? [];
        if (k.length !== o.size || k.some((x) => !o.has(x))) errs.push("Order key must list every item exactly once");
        break;
      }
      case "matrix": {
        const m = c as MatrixContent;
        const cols = ids(m.columns);
        for (const r of m.rows ?? []) {
          const v = (a as MatrixAnswer).map?.[r.id];
          if (v == null) errs.push(`Matrix row ${r.id} has no key`);
          else if ([v].flat().some((x) => !cols.has(x))) errs.push(`Matrix row ${r.id} key not a column`);
        }
        break;
      }
      case "bowtie": {
        const b = c as BowtieContent;
        const k = a as BowtieAnswer;
        if (!ids(b.conditions).has(k.condition)) errs.push("Bow-tie condition key invalid");
        if (k.actions?.some((x) => !ids(b.actions).has(x))) errs.push("Bow-tie action key invalid");
        if (k.parameters?.some((x) => !ids(b.parameters).has(x))) errs.push("Bow-tie parameter key invalid");
        break;
      }
      case "highlight": {
        const segs = new Set((c as HighlightContent).segments?.filter((s) => s.selectable).map((s) => s.id));
        if ((a as HighlightAnswer).correct?.some((x) => !segs.has(x))) errs.push("Highlight key references non-selectable segment");
        break;
      }
      case "cloze": {
        const cz = c as ClozeContent;
        for (const [k, opts] of Object.entries(cz.blanks ?? {})) {
          if (!cz.template.includes(`{{${k}}}`)) errs.push(`Blank ${k} missing from template`);
          if (!ids(opts).has((a as ClozeAnswer).blanks?.[k])) errs.push(`Blank ${k} key invalid`);
        }
        break;
      }
      case "numeric":
        if (typeof (a as NumericAnswer).value !== "number") errs.push("Numeric answer must be a number");
        break;
      case "true_false": {
        const k = (a as McqAnswer).correct;
        if (k !== "true" && k !== "false") errs.push("True/false answer must be \"true\" or \"false\"");
        break;
      }
      case "hotspot": {
        const h = c as { imageUrl?: string; regions?: { id: string; x: number; y: number; w: number; h: number }[]; multi?: boolean };
        const k = (a as { correct?: string[] }).correct ?? [];
        if (!h.imageUrl) errs.push("Hotspot needs an image");
        if (!h.regions?.length) errs.push("Hotspot needs at least one region");
        if (h.regions?.some((r) => [r.x, r.y, r.w, r.h].some((n) => typeof n !== "number" || n < 0 || n > 100))) errs.push("Hotspot region sizes must be 0-100 (%)");
        if (!k.length) errs.push("Mark at least one correct region");
        if (k.some((x) => !ids(h.regions).has(x))) errs.push("Hotspot key references unknown region");
        if (!h.multi && k.length > 1) errs.push("Single-click hotspot can only have one correct region (tick 'allow several clicks')");
        break;
      }
      case "drag_drop": {
        const d = c as { items?: { id: string }[]; groups?: { id: string }[] };
        const m = (a as { map?: Record<string, string> }).map ?? {};
        if ((d.items?.length ?? 0) < 2) errs.push("Drag and drop needs at least 2 items");
        if ((d.groups?.length ?? 0) < 2) errs.push("Drag and drop needs at least 2 groups");
        if (d.items?.some((i) => !m[i.id])) errs.push("Every item needs a correct group in the answer key");
        if (Object.values(m).some((g) => !ids(d.groups).has(g))) errs.push("Answer key references an unknown group");
        break;
      }
    }
  } catch {
    errs.push("Formatting error in content/answer structure");
  }
  return errs;
}

