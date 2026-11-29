/**
 * Builds the 45 NGN unfolding case studies (6 NCJMM items each) and the
 * matching research dossiers from the compact specs in cases-45-research.ts
 * (cases 1–15) and cases-45-{e..i}.ts (cases 16–45).
 */
import type { CaseSection, Difficulty, NcjmmStep, SeedCaseStudy, SeedQuestion } from "@/lib/questions/types";
import { RAW_SPECS_01_15, type CaseTopicDossier, type RawCaseSpec } from "./cases-45-research";
import { RAW_SPECS_E } from "./cases-45-e";
import { RAW_SPECS_F } from "./cases-45-f";
import { RAW_SPECS_G } from "./cases-45-g";
import { RAW_SPECS_H } from "./cases-45-h";
import { RAW_SPECS_I } from "./cases-45-i";

export const ALL_RAW_SPECS: RawCaseSpec[] = [
  ...RAW_SPECS_01_15,
  ...RAW_SPECS_E,
  ...RAW_SPECS_F,
  ...RAW_SPECS_G,
  ...RAW_SPECS_H,
  ...RAW_SPECS_I,
].sort((a, b) => a.no - b.no);

const EVAL_COLUMNS = [
  { id: "c1", text: "Effective" },
  { id: "c2", text: "Ineffective" },
  { id: "c3", text: "Unrelated" },
];

/** Deterministic shuffle so answer positions are stable between seed runs but not always first. */
function shuffled<T>(items: T[], seed: number): T[] {
  const out = [...items];
  let s = seed * 2654435761 + 12345;
  const rnd = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

const LETTERS = "abcdefghijklmnopqrstuvwxyz";
const tagsFor = (spec: RawCaseSpec, ...extra: string[]): string[] => [
  "clinical_judgment",
  "case_study",
  spec.topic.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""),
  ...extra,
];

function extrasFor(spec: RawCaseSpec, step: NcjmmStep, whyCorrect: string): SeedQuestion["extras"] {
  const b = spec.ncjmmBlueprint;
  const stepText: Record<NcjmmStep, string> = {
    recognize_cues: b.recognizeCues,
    analyze_cues: b.analyzeCues,
    prioritize_hypotheses: b.prioritizeHypotheses,
    generate_solutions: b.generateSolutions,
    take_action: b.takeAction,
    evaluate_outcomes: b.evaluateOutcomes,
  };
  return {
    whyCorrect,
    priorityAction: stepText[step],
    safety: spec.redFlagsAndComplications[0],
    medications: spec.pharmacologyAndAntidotes.join("\n"),
    labs: spec.labsAndDiagnostics.join("\n"),
    keyTakeaway: spec.labsAndDiagnostics[0],
    relatedTopics: [spec.topic, spec.system],
  };
}

export function buildCase(spec: RawCaseSpec): SeedCaseStudy {
  const b = spec.ncjmmBlueprint;
  const base = { category: spec.category, subject: "Adult Health", system: spec.system, difficulty: spec.difficulty as Difficulty };
  const vitalsCols = (n: number) => ["Parameter", "0800", "1015", "1130"].slice(0, n + 1);
  const vitalsRows = (n: number) => spec.vitalsTrend.map((r) => r.slice(0, n + 1));

  const sections: CaseSection[] = [
    { revealAt: 1, tab: "Nurses' Notes", time: "0800", title: "Initial assessment", text: spec.nursesNote0800 },
    { revealAt: 1, tab: "History and Physical", title: "Admission history and physical", text: spec.hpNote },
    {
      revealAt: 1,
      tab: "Vital Signs",
      time: "0800",
      title: "Vital signs",
      table: { columns: ["Parameter", "0800"], rows: spec.vitalsTrend.map((r) => [r[0], r[1]]) },
    },
    {
      revealAt: 2,
      tab: "Laboratory Results",
      title: "Laboratory and diagnostic results",
      table: { columns: ["Test", "Reference range", "Result"], rows: spec.labRows.map((r) => [r[0], r[1], r[2]]) },
    },
    { revealAt: 3, tab: "Nurses' Notes", time: "1015", title: "Change in condition", text: spec.nursesNote1015 },
    { revealAt: 3, tab: "Vital Signs", time: "1015", title: "Vital sign trend", table: { columns: vitalsCols(2), rows: vitalsRows(2) } },
    { revealAt: 4, tab: "Orders", title: "Provider orders", text: spec.ordersText },
    { revealAt: 6, tab: "Progress Notes", time: "1130", title: "Reassessment", text: spec.progressNote1130 },
    { revealAt: 6, tab: "Vital Signs", time: "1130", title: "Vital sign trend after treatment", table: { columns: vitalsCols(3), rows: vitalsRows(3) } },
    {
      revealAt: 6,
      tab: "Laboratory Results",
      title: "Repeat laboratory results (1130)",
      table: { columns: ["Test", "Reference range", "Repeat result"], rows: spec.labRows.map((r) => [r[0], r[1], r[3]]) },
    },
  ];

  /* ---- 1. Recognize cues (multiple response) ---- */
  const q1opts = shuffled(
    [
      ...spec.q1Recognize.abnormalCues.map((text) => ({ text, bad: true })),
      ...spec.q1Recognize.normalCues.map((text) => ({ text, bad: false })),
    ],
    spec.no * 7 + 1,
  ).map((o, i) => ({ id: LETTERS[i]!, text: o.text, bad: o.bad }));
  const q1: SeedCaseStudy["questions"][number] = {
    ...base,
    step: "recognize_cues",
    type: "multiple_response",
    difficulty: "moderate",
    topic: spec.topic,
    stem: `The nurse reviews the initial assessment of the client with ${spec.topic}. Which findings require immediate follow-up? Select all that apply.`,
    content: { options: q1opts.map(({ id, text }) => ({ id, text })) },
    answer: { correct: q1opts.filter((o) => o.bad).map((o) => o.id) },
    rationale: `${b.recognizeCues} Expected or chronic findings that match the client's baseline are not the immediate concern.`,
    optionExplanations: Object.fromEntries(
      q1opts.map((o) => [o.id, o.bad ? "Correct. This cue indicates an abnormal or deteriorating status that needs follow-up." : "Not a priority. This is an expected, baseline or non-urgent finding."]),
    ),
    extras: extrasFor(spec, "recognize_cues", b.recognizeCues),
    tags: tagsFor(spec, "assessment"),
  };

  /* ---- 2. Analyze cues (matrix) ---- */
  const q2s = spec.q2Analyze;
  const q2rows = shuffled(q2s.rows, spec.no * 7 + 2).map((r, i) => ({ id: `r${i + 1}`, ...r }));
  const q2: SeedCaseStudy["questions"][number] = {
    ...base,
    step: "analyze_cues",
    type: "matrix",
    difficulty: spec.difficulty,
    topic: spec.topic,
    stem: "The nurse analyzes the client's data. For each finding, select the condition or process it best supports.",
    content: {
      rows: q2rows.map((r) => ({ id: r.id, text: r.text })),
      columns: [
        { id: "c1", text: q2s.col1Label },
        { id: "c2", text: q2s.col2Label },
        { id: "c3", text: q2s.col3Label },
      ],
    },
    answer: { map: Object.fromEntries(q2rows.map((r) => [r.id, r.col])) },
    rationale: `${b.analyzeCues} ${q2rows.map((r) => r.explanation).join(" ")}`,
    optionExplanations: Object.fromEntries(q2rows.map((r) => [r.id, r.explanation])),
    extras: extrasFor(spec, "analyze_cues", b.analyzeCues),
    tags: tagsFor(spec, "analysis"),
  };

  /* ---- 3. Prioritize hypotheses (cloze) ---- */
  const q3s = spec.q3Prioritize;
  const mk = (prefix: string, correct: string, wrong: string[], seed: number) => {
    const opts = shuffled([{ text: correct, ok: true }, ...wrong.map((text) => ({ text, ok: false }))], seed).map((o, i) => ({
      id: `${prefix}${LETTERS[i]}`,
      text: o.text,
      ok: o.ok,
    }));
    return { options: opts.map(({ id, text }) => ({ id, text })), correctId: opts.find((o) => o.ok)!.id };
  };
  const b1 = mk("b1", q3s.topRisk, q3s.distractorRisks, spec.no * 7 + 3);
  const b2 = mk("b2", q3s.evidence1, q3s.distractorEv1, spec.no * 7 + 4);
  const b3 = mk("b3", q3s.evidence2, q3s.distractorEv2, spec.no * 7 + 5);
  const q3: SeedCaseStudy["questions"][number] = {
    ...base,
    step: "prioritize_hypotheses",
    type: "cloze",
    difficulty: spec.difficulty,
    topic: spec.topic,
    stem: "The nurse reviews the change in condition. Complete the following sentence by choosing from the lists of options.",
    content: {
      template: "The client is at highest risk for {{b1}} as evidenced by {{b2}} and {{b3}}.",
      blanks: { b1: b1.options, b2: b2.options, b3: b3.options },
    },
    answer: { blanks: { b1: b1.correctId, b2: b2.correctId, b3: b3.correctId } },
    rationale: `${b.prioritizeHypotheses} The highest-priority risk is ${q3s.topRisk}, supported by ${q3s.evidence1} and ${q3s.evidence2}.`,
    extras: extrasFor(spec, "prioritize_hypotheses", b.prioritizeHypotheses),
    tags: tagsFor(spec, "prioritization"),
  };

  /* ---- 4. Generate solutions (multiple response) ---- */
  const q4opts = shuffled(
    [...spec.q4Solutions.indicated.map((text) => ({ text, ok: true })), ...spec.q4Solutions.contraindicated.map((text) => ({ text, ok: false }))],
    spec.no * 7 + 6,
  ).map((o, i) => ({ id: LETTERS[i]!, text: o.text, ok: o.ok }));
  const q4: SeedCaseStudy["questions"][number] = {
    ...base,
    step: "generate_solutions",
    type: "multiple_response",
    difficulty: spec.difficulty,
    topic: spec.topic,
    stem: "Which interventions should the nurse include in the plan of care for this client? Select all that apply.",
    content: { options: q4opts.map(({ id, text }) => ({ id, text })) },
    answer: { correct: q4opts.filter((o) => o.ok).map((o) => o.id) },
    rationale: `${b.generateSolutions} Interventions that worsen the underlying problem or contradict the standard of care are unsafe.`,
    optionExplanations: Object.fromEntries(
      q4opts.map((o) => [o.id, o.ok ? "Correct. This intervention is indicated and safe for this client." : "Incorrect. This action is contraindicated or unsafe in this situation."]),
    ),
    extras: extrasFor(spec, "generate_solutions", b.generateSolutions),
    tags: tagsFor(spec, "plan_of_care"),
  };

  /* ---- 5. Take action (bow-tie) ---- */
  const bt = spec.q5Bowtie;
  const mkOpts = (prefix: string, items: string[], seed: number) =>
    shuffled(items, seed).map((text, i) => ({ id: `${prefix}${i + 1}`, text }));
  const conditions = mkOpts("c", [bt.condition, ...bt.distractorConditions], spec.no * 7 + 7);
  const actions = mkOpts("a", [...bt.actions, ...bt.distractorActions], spec.no * 7 + 8);
  const parameters = mkOpts("p", [...bt.parameters, ...bt.distractorParameters], spec.no * 7 + 9);
  const idOf = (list: { id: string; text: string }[], text: string) => list.find((o) => o.text === text)!.id;
  const q5: SeedCaseStudy["questions"][number] = {
    ...base,
    step: "take_action",
    type: "bowtie",
    difficulty: spec.difficulty,
    topic: spec.topic,
    stem: "Complete the diagram by selecting the condition the client is most likely experiencing, two actions the nurse should take, and two parameters the nurse should monitor.",
    content: { conditions, actions, parameters },
    answer: {
      condition: idOf(conditions, bt.condition),
      actions: bt.actions.map((t) => idOf(actions, t)),
      parameters: bt.parameters.map((t) => idOf(parameters, t)),
    },
    rationale: `${b.takeAction} Monitor ${bt.parameters.join(" and ").toLowerCase()} to confirm the response to treatment.`,
    extras: extrasFor(spec, "take_action", b.takeAction),
    tags: tagsFor(spec, "bowtie", "priority"),
  };

  /* ---- 6. Evaluate outcomes (matrix) ---- */
  const ev = spec.q6Evaluate;
  const q6rows = shuffled(
    [
      ...ev.effective.map((text) => ({ text, col: "c1" })),
      ...ev.ineffective.map((text) => ({ text, col: "c2" })),
      { text: ev.unrelated, col: "c3" },
    ],
    spec.no * 7 + 10,
  ).map((r, i) => ({ id: `r${i + 1}`, ...r }));
  const q6: SeedCaseStudy["questions"][number] = {
    ...base,
    step: "evaluate_outcomes",
    type: "matrix",
    difficulty: "moderate",
    topic: spec.topic,
    stem: "The nurse reviews the 1130 progress note. For each finding, specify whether it indicates that the treatment has been effective, ineffective (requires further intervention), or is unrelated to the treatment.",
    content: { rows: q6rows.map((r) => ({ id: r.id, text: r.text })), columns: EVAL_COLUMNS },
    answer: { map: Object.fromEntries(q6rows.map((r) => [r.id, r.col])) },
    rationale: b.evaluateOutcomes,
    optionExplanations: Object.fromEntries(
      q6rows.map((r) => [
        r.id,
        r.col === "c1" ? "Effective. This finding shows the client is responding to treatment." : r.col === "c2" ? "Ineffective. This finding needs further assessment or intervention." : "Unrelated. This finding does not reflect the response to treatment.",
      ]),
    ),
    extras: extrasFor(spec, "evaluate_outcomes", b.evaluateOutcomes),
    tags: tagsFor(spec, "evaluation"),
  };

  const p = spec.patient;
  return {
    exam: "nclex-rn",
    title: spec.title,
    subject: "Adult Health",
    category: spec.category,
    system: spec.system,
    topic: spec.topic,
    difficulty: spec.difficulty,
    summary: spec.summary,
    patient: {
      name: p.name,
      age: p.age,
      gender: p.gender,
      setting: p.setting,
      chiefComplaint: p.chiefComplaint,
      history: p.history,
      meds: p.meds,
      allergies: p.allergies,
      vitals: p.vitals,
    },
    sections,
    questions: [q1, q2, q3, q4, q5, q6],
  };
}

const row = (cells: string[]) => `| ${cells.map((c) => c.replace(/\|/g, "/")).join(" | ")} |`;

export function buildDossier(spec: RawCaseSpec): CaseTopicDossier {
  const b = spec.ncjmmBlueprint;
  const vitals = Object.entries(spec.patient.vitals).map(([k, v]) => `${k}: ${v}`).join("; ");
  const profile = `${spec.patient.name}, ${spec.patient.age} ${spec.patient.gender.toLowerCase()}. ${spec.patient.setting}. Chief complaint: ${spec.patient.chiefComplaint}. History: ${spec.patient.history}. Allergies: ${spec.patient.allergies}. Presenting vitals — ${vitals}.`;
  const md = [
    `> **Case ${String(spec.no).padStart(2, "0")} — ${spec.topic}.** ${spec.summary}`,
    "",
    "### Patient Profile",
    profile,
    "",
    "**Home / current medications:** " + spec.patient.meds.join("; "),
    "",
    "### Diagnostic & Laboratory Hallmarks",
    ...spec.labsAndDiagnostics.map((l) => `- ${l}`),
    "",
    "### Laboratory Trend",
    row(["Test", "Reference range", "At change in condition (1015)", "After treatment (1130)"]),
    row(["---", "---", "---", "---"]),
    ...spec.labRows.map(row),
    "",
    "### Vital-Sign Trend",
    row(["Parameter", "0800", "1015", "1130"]),
    row(["---", "---", "---", "---"]),
    ...spec.vitalsTrend.map(row),
    "",
    "### Clinical Course",
    `- **0800 — Initial assessment:** ${spec.nursesNote0800}`,
    `- **History & physical:** ${spec.hpNote}`,
    `- **Orders:** ${spec.ordersText}`,
    `- **1015 — Change in condition:** ${spec.nursesNote1015}`,
    `- **1130 — Reassessment:** ${spec.progressNote1130}`,
    "",
    "### NCJMM Clinical Judgment Blueprint",
    row(["NCJMM step", "What the nurse does"]),
    row(["---", "---"]),
    row(["1. Recognize cues", b.recognizeCues]),
    row(["2. Analyze cues", b.analyzeCues]),
    row(["3. Prioritize hypotheses", b.prioritizeHypotheses]),
    row(["4. Generate solutions", b.generateSolutions]),
    row(["5. Take action", b.takeAction]),
    row(["6. Evaluate outcomes", b.evaluateOutcomes]),
    "",
    "### Pharmacology & Antidotes",
    ...spec.pharmacologyAndAntidotes.map((l) => `- ${l}`),
    "",
    "### Red Flags & Complications",
    ...spec.redFlagsAndComplications.map((l) => `- ${l}`),
    "",
    "### Why the Wrong Answers Are Wrong (NCLEX traps)",
    `- **Highest-priority risk:** ${spec.q3Prioritize.topRisk}. Distractors such as ${spec.q3Prioritize.distractorRisks.join("; ")} are not supported by the data.`,
    ...spec.q4Solutions.contraindicated.map((l) => `- **Unsafe action:** ${l}`),
    ...spec.q5Bowtie.distractorActions.map((l) => `- **Distractor action:** ${l}`),
  ].join("\n");

  return {
    no: spec.no,
    systemGroup: spec.systemGroup,
    system: spec.system,
    category: spec.category,
    topic: spec.topic,
    title: spec.title,
    summary: spec.summary,
    patientProfile: profile,
    labsAndDiagnostics: spec.labsAndDiagnostics,
    ncjmmBlueprint: b,
    pharmacologyAndAntidotes: spec.pharmacologyAndAntidotes,
    redFlagsAndComplications: spec.redFlagsAndComplications,
    researchBodyMarkdown: md,
  };
}

export const CASES_45: SeedCaseStudy[] = ALL_RAW_SPECS.map(buildCase);
export const CASE_DOSSIERS_45: CaseTopicDossier[] = ALL_RAW_SPECS.map(buildDossier);
