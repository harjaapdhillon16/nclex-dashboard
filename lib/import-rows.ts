import type { Difficulty, QuestionType, SeedQuestion } from "@/lib/questions/types";
import { QUESTION_TYPES } from "@/lib/questions/types";

const LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H"] as const;
const str = (v: unknown) => (v == null ? "" : String(v).trim());
const list = (v: unknown) => str(v).split(/[,;|]/).map((s) => s.trim()).filter(Boolean);
function json<T>(v: unknown): T | undefined {
  if (v && typeof v === "object") return v as T;
  const s = str(v);
  if (!s) return undefined;
  try {
    return JSON.parse(s) as T;
  } catch {
    return undefined;
  }
}

/** Spreadsheet columns understood by the importer (also used for the templates). */
export const IMPORT_COLUMNS = [
  "type", "difficulty", "category", "subject", "system", "topic", "subtopic", "scenario", "stem",
  ...LETTERS.map((l) => `opt${l}`), "correct", ...LETTERS.map((l) => `explanation${l}`),
  "rationale", "tolerance", "unit", "tags", "references", "imageUrl", "contentJson", "answerJson",
] as const;

/** Turns one spreadsheet/JSON row into a question. Full JSON objects (with content + answer) pass straight through. */
export function rowToQuestion(r: Record<string, unknown>, examSlug: string): SeedQuestion {
  if (r.content && typeof r.content === "object" && r.answer && typeof r.answer === "object") {
    return { ...(r as unknown as SeedQuestion), exam: str(r.exam) || examSlug };
  }
  const rawType = str(r.type).toLowerCase().replace(/[\s/-]+/g, "_") || "mcq";
  const type = (rawType === "tf" || rawType === "truefalse" ? "true_false" : rawType === "select_all" ? "sata" : rawType) as QuestionType;
  const correct = str(r.correct).toLowerCase();
  const options = LETTERS.map((l) => ({ id: l.toLowerCase(), text: str(r[`opt${l}`] ?? r[l.toLowerCase()]) })).filter((o) => o.text);
  const explanations = Object.fromEntries(LETTERS.map((l) => [l.toLowerCase(), str(r[`explanation${l}`])]).filter(([, v]) => v));

  let content: unknown;
  let answer: unknown;
  const cj = json<unknown>(r.contentJson);
  const aj = json<unknown>(r.answerJson);
  if (cj && aj) {
    content = cj;
    answer = aj;
  } else if (type === "true_false") {
    content = { options: [{ id: "true", text: "True" }, { id: "false", text: "False" }] };
    answer = { correct: ["t", "true", "yes", "1"].includes(correct) ? "true" : "false" };
  } else if (type === "numeric") {
    content = { unit: str(r.unit) || undefined, decimals: 1 };
    answer = { value: Number(str(r.correct)), tolerance: Number(str(r.tolerance)) || 0 };
  } else if (type === "sata" || type === "multiple_response" || (type === "trend" && list(correct).length > 1)) {
    content = type === "trend" ? { options, multi: true } : { options };
    answer = { correct: list(correct) };
  } else if (type === "ordered") {
    content = { items: options };
    answer = { order: list(correct) };
  } else {
    content = { options };
    answer = { correct };
  }
  return {
    exam: str(r.exam) || examSlug,
    category: str(r.category) || undefined,
    subject: str(r.subject) || undefined,
    system: str(r.system) || undefined,
    topic: str(r.topic),
    subtopic: str(r.subtopic) || undefined,
    type,
    difficulty: (str(r.difficulty).toLowerCase() || "moderate") as Difficulty,
    stem: str(r.stem),
    scenario: str(r.scenario) || undefined,
    content: content as SeedQuestion["content"],
    answer: answer as SeedQuestion["answer"],
    rationale: str(r.rationale),
    optionExplanations: Object.keys(explanations).length ? explanations : undefined,
    tags: list(r.tags),
    references: str(r.references) || undefined,
    imageUrl: str(r.imageUrl) || undefined,
  };
}

const base = { category: "Management of Care", subject: "Adult Health", system: "Cardiovascular", topic: "Heart failure", difficulty: "moderate", tags: "priority, safety" };
/** One example row per format. Complex formats use contentJson/answerJson. */
export const TEMPLATE_ROWS: Record<string, Record<string, string>> = {
  mcq: { ...base, type: "mcq", stem: "Which finding should the nurse report first in a client with heart failure?", optA: "Weight gain of 1 kg in 24 hours", optB: "Crackles in both lung bases", optC: "Pink frothy sputum", optD: "Ankle oedema", correct: "c", explanationC: "Pink frothy sputum suggests pulmonary oedema, an emergency.", rationale: "Pulmonary oedema threatens the airway and breathing, so it is the priority." },
  sata: { ...base, type: "sata", stem: "Which are signs of left-sided heart failure? Select all that apply.", optA: "Dyspnoea", optB: "Crackles", optC: "Jugular vein distension", optD: "Orthopnoea", optE: "Ascites", correct: "a,b,d", rationale: "Left-sided failure backs fluid into the lungs." },
  multiple_response: { ...base, type: "multiple_response", stem: "Select the 3 findings that need follow-up.", optA: "SpO2 88%", optB: "HR 72", optC: "BP 84/50", optD: "Temp 37.0", optE: "New confusion", correct: "a,c,e", rationale: "Hypoxia, hypotension and confusion indicate deterioration." },
  true_false: { ...base, type: "true_false", stem: "Furosemide can cause hypokalaemia.", correct: "true", rationale: "Loop diuretics waste potassium." },
  numeric: { ...base, type: "numeric", topic: "Dosage calculation", stem: "Give 500 mL over 4 hours. What is the rate in mL/hr?", correct: "125", tolerance: "0", unit: "mL/hr", rationale: "500 ÷ 4 = 125 mL/hr." },
  ordered: { ...base, type: "ordered", stem: "Put the steps for giving an IM injection in order.", optA: "Perform hand hygiene", optB: "Identify the client", optC: "Inject the medication", optD: "Document", correct: "a,b,c,d", rationale: "Safety checks come before giving and documenting." },
  matrix: { ...base, type: "matrix", stem: "For each finding, mark whether it is expected or needs follow-up.", contentJson: JSON.stringify({ rows: [{ id: "r1", text: "Crackles" }, { id: "r2", text: "HR 76" }], columns: [{ id: "c1", text: "Expected" }, { id: "c2", text: "Follow-up" }] }), answerJson: JSON.stringify({ map: { r1: "c2", r2: "c1" } }), rationale: "Crackles mean fluid in the lungs." },
  cloze: { ...base, type: "cloze", stem: "Complete the sentence.", contentJson: JSON.stringify({ template: "The client is most likely experiencing {{b1}}.", blanks: { b1: [{ id: "x", text: "pulmonary oedema" }, { id: "y", text: "pneumonia" }] } }), answerJson: JSON.stringify({ blanks: { b1: "x" } }), rationale: "Frothy sputum and crackles point to pulmonary oedema." },
  bowtie: { ...base, type: "bowtie", stem: "Complete the diagram.", contentJson: JSON.stringify({ conditions: [{ id: "c1", text: "Pulmonary oedema" }, { id: "c2", text: "COPD" }], actions: [{ id: "a1", text: "Sit upright" }, { id: "a2", text: "Give furosemide" }, { id: "a3", text: "Encourage fluids" }], parameters: [{ id: "p1", text: "SpO2" }, { id: "p2", text: "Urine output" }, { id: "p3", text: "Pupils" }] }), answerJson: JSON.stringify({ condition: "c1", actions: ["a1", "a2"], parameters: ["p1", "p2"] }), rationale: "Reduce preload and monitor oxygenation and diuresis." },
  hotspot: { ...base, type: "hotspot", stem: "Click the left ventricle.", contentJson: JSON.stringify({ imageUrl: "/figures/anatomy-heart-chambers.svg", regions: [{ id: "r1", x: 55, y: 55, w: 20, h: 20, label: "Left ventricle" }, { id: "r2", x: 25, y: 55, w: 20, h: 20, label: "Right ventricle" }] }), answerJson: JSON.stringify({ correct: ["r1"] }), rationale: "Adjust the region boxes to your image in the question editor after import." },
  drag_drop: { ...base, type: "drag_drop", stem: "Sort each finding.", contentJson: JSON.stringify({ groups: [{ id: "g1", text: "Left-sided" }, { id: "g2", text: "Right-sided" }], items: [{ id: "i1", text: "Crackles" }, { id: "i2", text: "Ascites" }, { id: "i3", text: "Orthopnoea" }, { id: "i4", text: "JVD" }] }), answerJson: JSON.stringify({ map: { i1: "g1", i2: "g2", i3: "g1", i4: "g2" } }), rationale: "Left backs up to the lungs, right to the body." },
};
export const TEMPLATE_TYPES = Object.keys(TEMPLATE_ROWS).filter((t) => (QUESTION_TYPES as readonly string[]).includes(t));
