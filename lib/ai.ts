import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { QUESTION_TYPE_LABELS, type QuestionType, type SeedQuestion, type Difficulty } from "@/lib/questions/types";
import { ieltsBand } from "@/lib/scoring";

const MODEL = "claude-opus-5-5";
export const aiEnabled = () => !!process.env.ANTHROPIC_API_KEY;
const client = () => new Anthropic();

/** Extract the final text from a response, guarding refusals. */
function textOf(res: Anthropic.Beta.BetaMessage): string {
  if (res.stop_reason === "refusal") throw new Error("The model declined this request.");
  return res.content.filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text").map((b) => b.text).join("");
}

async function structured<T>(system: string, user: string, schema: Record<string, unknown>, effort: "low" | "medium" | "high" = "medium"): Promise<T> {
  const stream = client().beta.messages.stream({
    model: MODEL,
    max_tokens: 64000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system,
    output_config: { effort, format: { type: "json_schema", schema } },
    messages: [{ role: "user", content: user }],
  });
  const res = await stream.finalMessage();
  return JSON.parse(textOf(res)) as T;
}

/* ------------------------------------------------------------------ */
/* Question generation                                                 */
/* ------------------------------------------------------------------ */
export type GenParams = {
  examName: string;
  examSlug: string;
  category?: string;
  subject?: string;
  system?: string;
  topic: string;
  subtopic?: string;
  difficulty: Difficulty;
  type: QuestionType;
  count: number;
  patientAge?: string;
  setting?: string;
  includeLabs?: boolean;
  includeMeds?: boolean;
  clinicalJudgment?: boolean;
  notes?: string;
};

const SHAPES: Partial<Record<QuestionType, string>> = {
  mcq: `content {"options":[{"id":"a","text":"..."},…4-5]} answer {"correct":"b"}`,
  sata: `content {"options":[…5-6 options]} answer {"correct":["a","c","e"]} (2-4 correct)`,
  multiple_response: `content {"options":[…6-8]} answer {"correct":[…]}`,
  ordered: `content {"items":[{"id":"a","text":"…"},…4-5]} answer {"order":["c","a","d","b"]}`,
  matrix: `content {"rows":[{"id":"r1","text":"…"}],"columns":[{"id":"c1","text":"…"}]} answer {"map":{"r1":"c2",…}}`,
  bowtie: `content {"conditions":[…4],"actions":[…5],"parameters":[…5]} answer {"condition":"a","actions":["b","d"],"parameters":["a","e"]}`,
  highlight: `content {"segments":[{"id":"s1","text":"…","selectable":true},{"id":"s2","text":" and ","selectable":false},…]} answer {"correct":["s1",…]}`,
  cloze: `content {"template":"The client is at risk for {{b1}} as evidenced by {{b2}}.","blanks":{"b1":[{"id":"b1a","text":"…"}],"b2":[…]}} answer {"blanks":{"b1":"b1c","b2":"b2a"}}`,
  trend: `content {"options":[…]} answer {"correct":"a"} plus exhibitJson {"kind":"trend","columns":["0800","1200"],"rows":[["HR","88","112"]]}`,
  numeric: `content {"unit":"mL/hr","decimals":1} answer {"value":125,"tolerance":0.5}`,
  writing: `content {"prompt":"…","minWords":250,"taskLabel":"Task 2","rubric":["…"]} answer {"sample":"model answer"}`,
  speaking: `content {"prompt":"…","prepSeconds":60,"speakSeconds":120,"cueCard":["…"]} answer {"sample":"model answer"}`,
};

const GEN_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["questions"],
  properties: {
    questions: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["stem", "scenario", "contentJson", "answerJson", "exhibitJson", "rationale", "optionExplanationsJson", "whyCorrect", "priorityAction", "safety", "education", "strategy", "keyTakeaway", "clinicalConcept", "tags", "suggestedReferences"],
        properties: {
          stem: { type: "string" },
          scenario: { type: "string" },
          contentJson: { type: "string", description: "JSON string for the content object" },
          answerJson: { type: "string", description: "JSON string for the answer key object" },
          exhibitJson: { type: "string", description: "JSON string for an exhibit object, or empty string" },
          rationale: { type: "string" },
          optionExplanationsJson: { type: "string", description: "JSON object mapping each option id to why it is right/wrong, or {}" },
          whyCorrect: { type: "string" },
          priorityAction: { type: "string" },
          safety: { type: "string" },
          education: { type: "string" },
          strategy: { type: "string" },
          keyTakeaway: { type: "string" },
          clinicalConcept: { type: "string" },
          tags: { type: "array", items: { type: "string" } },
          suggestedReferences: { type: "string" },
        },
      },
    },
  },
};

type GenOut = { questions: { stem: string; scenario: string; contentJson: string; answerJson: string; exhibitJson: string; rationale: string; optionExplanationsJson: string; whyCorrect: string; priorityAction: string; safety: string; education: string; strategy: string; keyTakeaway: string; clinicalConcept: string; tags: string[]; suggestedReferences: string }[] };

export async function generateQuestions(p: GenParams): Promise<{ engine: string; items: SeedQuestion[] }> {
  if (!aiEnabled()) return { engine: "template", items: templateQuestions(p) };
  const system = `You are an expert item writer and subject-matter educator creating ORIGINAL ${p.examName}-style practice questions for an independent exam-prep platform.
Rules: write entirely original items (never reproduce items from UWorld, Kaplan, Archer, ATI, Bootcamp, official sample items or any copyrighted bank); be accurate and consistent with current evidence-based guidelines; one defensible key; plausible distractors; no unsafe instructions. Every item will be reviewed by a qualified expert before publication.`;
  const user = `Create ${p.count} ${QUESTION_TYPE_LABELS[p.type]} question(s) for ${p.examName}.
Topic: ${p.topic}${p.subtopic ? ` › ${p.subtopic}` : ""}${p.category ? `\nCategory/section: ${p.category}` : ""}${p.subject ? `\nSubject: ${p.subject}` : ""}${p.system ? `\nBody system: ${p.system}` : ""}
Difficulty: ${p.difficulty}${p.patientAge ? `\nPatient age: ${p.patientAge}` : ""}${p.setting ? `\nClinical setting: ${p.setting}` : ""}
${p.includeLabs ? "Include relevant laboratory values in the scenario.\n" : ""}${p.includeMeds ? "Include medication information.\n" : ""}${p.clinicalJudgment ? "Emphasise clinical judgment (recognize/analyze cues, prioritize, act, evaluate).\n" : ""}${p.notes ? `Author notes: ${p.notes}\n` : ""}
Use this exact JSON shape for contentJson/answerJson: ${SHAPES[p.type] ?? SHAPES.mcq}
Option ids must match between content and answer. Return empty strings for fields that do not apply.`;
  const out = await structured<GenOut>(system, user, GEN_SCHEMA, "high");
  const items: SeedQuestion[] = out.questions.map((q) => {
    const parse = (s: string) => (s && s.trim() ? JSON.parse(s) : undefined);
    return {
      exam: p.examSlug, category: p.category, subject: p.subject, system: p.system, topic: p.topic, subtopic: p.subtopic,
      type: p.type, difficulty: p.difficulty, stem: q.stem, scenario: q.scenario || undefined,
      content: parse(q.contentJson), answer: parse(q.answerJson), exhibit: parse(q.exhibitJson),
      rationale: q.rationale, optionExplanations: parse(q.optionExplanationsJson),
      extras: { whyCorrect: q.whyCorrect, priorityAction: q.priorityAction, safety: q.safety, education: q.education, strategy: q.strategy, keyTakeaway: q.keyTakeaway },
      clinicalConcept: q.clinicalConcept, clinicalSetting: p.setting, tags: q.tags, references: q.suggestedReferences,
    };
  });
  return { engine: MODEL, items };
}

/** Offline fallback: produces clearly-marked skeleton drafts so the review workflow can be exercised without an API key. */
function templateQuestions(p: GenParams): SeedQuestion[] {
  return Array.from({ length: p.count }, (_, i): SeedQuestion => {
    const base = {
      exam: p.examSlug, category: p.category, subject: p.subject, system: p.system, topic: p.topic, subtopic: p.subtopic, difficulty: p.difficulty,
      stem: `[TEMPLATE DRAFT ${i + 1}] ${p.topic}: write an original ${QUESTION_TYPE_LABELS[p.type].toLowerCase()} item here.`,
      rationale: "Template draft generated without an AI provider. A subject expert must author the stem, options, key and rationale before review.",
      extras: { keyTakeaway: "Replace with expert-authored content.", strategy: "" },
      tags: ["template"],
    };
    const opts = ["a", "b", "c", "d"].map((id) => ({ id, text: `Option ${id.toUpperCase()}` }));
    switch (p.type) {
      case "sata":
      case "multiple_response":
        return { ...base, type: p.type, content: { options: [...opts, { id: "e", text: "Option E" }] }, answer: { correct: ["a", "c"] } };
      case "numeric":
        return { ...base, type: p.type, content: { unit: "mL/hr" }, answer: { value: 0, tolerance: 0 } };
      case "writing":
        return { ...base, type: p.type, content: { prompt: `Write about ${p.topic}.`, minWords: 250 }, answer: { sample: "" } };
      case "speaking":
        return { ...base, type: p.type, content: { prompt: `Talk about ${p.topic}.`, prepSeconds: 60, speakSeconds: 120 }, answer: { sample: "" } };
      default:
        return { ...base, type: "mcq" as const, content: { options: opts }, answer: { correct: "a" } };
    }
  });
}

/* ------------------------------------------------------------------ */
/* Writing / speaking feedback (IELTS, OET, PTE, TOEFL, GRE AWA)       */
/* ------------------------------------------------------------------ */
export type ProductiveFeedback = {
  engine: string;
  criteria: { name: string; score: number; max: number; comment: string }[];
  overall: string; // e.g. "Band 6.5" / "B (380)" / "4.0 / 6"
  normalized: number; // 0..1
  strengths: string[];
  improvements: string[];
  wordCount: number;
};

const FB_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["criteria", "overall", "normalized", "strengths", "improvements"],
  properties: {
    criteria: { type: "array", items: { type: "object", additionalProperties: false, required: ["name", "score", "max", "comment"], properties: { name: { type: "string" }, score: { type: "number" }, max: { type: "number" }, comment: { type: "string" } } } },
    overall: { type: "string" },
    normalized: { type: "number", description: "overall performance 0..1" },
    strengths: { type: "array", items: { type: "string" } },
    improvements: { type: "array", items: { type: "string" } },
  },
};

export async function evaluateProductive(args: { examName: string; scoringType: string; kind: "writing" | "speaking"; prompt: string; rubric?: string[]; response: string; minWords?: number }): Promise<ProductiveFeedback> {
  const wordCount = args.response.trim().split(/\s+/).filter(Boolean).length;
  if (!aiEnabled()) return heuristicFeedback(args, wordCount);
  const system = `You are an experienced ${args.examName} ${args.kind} examiner-trainer giving formative practice feedback. Be specific, constructive and honest. You are producing a PRACTICE ESTIMATE, not an official score.`;
  const scale = args.scoringType === "band" ? "Score each criterion on the 0-9 band scale (0.5 steps); overall as 'Band X.X'." : args.scoringType === "grade" ? "Score each criterion 0-6 (OET-style); overall as a grade A/B/C+/C/D/E with a 0-500 equivalent." : "Score each criterion 0-6; overall as 'X.X / 6'.";
  const user = `Task prompt:\n${args.prompt}\n\nRubric criteria: ${(args.rubric?.length ? args.rubric : ["Task achievement", "Coherence and cohesion", "Vocabulary", "Grammar"]).join(", ")}\n${scale}\n${args.kind === "speaking" ? "The response is a transcript of the candidate's spoken answer; ignore punctuation and judge fluency, vocabulary, grammar and pronunciation cues from the text." : ""}\n\nCandidate response (${wordCount} words${args.minWords ? `, minimum ${args.minWords}` : ""}):\n"""${args.response}"""`;
  const out = await structured<Omit<ProductiveFeedback, "engine" | "wordCount">>(system, user, FB_SCHEMA, "medium");
  return { ...out, normalized: Math.max(0, Math.min(1, out.normalized)), engine: MODEL, wordCount };
}

function heuristicFeedback(args: { scoringType: string; minWords?: number; response: string; rubric?: string[] }, wordCount: number): ProductiveFeedback {
  const text = args.response;
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim()).length || 1;
  const words = text.toLowerCase().match(/[a-z']+/g) ?? [];
  const lexical = words.length ? new Set(words).size / words.length : 0;
  const linkers = (text.match(/\b(however|therefore|moreover|furthermore|in addition|consequently|whereas|although|for example|in conclusion|on the other hand)\b/gi) ?? []).length;
  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim()).length;
  const lengthOk = args.minWords ? Math.min(1, wordCount / args.minWords) : Math.min(1, wordCount / 150);
  const avgLen = wordCount / sentences;
  const scores = [
    { name: "Task response / length", v: lengthOk, comment: args.minWords && wordCount < args.minWords ? `Under the ${args.minWords}-word minimum (${wordCount}).` : "Length meets the requirement." },
    { name: "Coherence and cohesion", v: Math.min(1, 0.4 + linkers * 0.08 + Math.min(paragraphs, 4) * 0.08), comment: `${linkers} linking expressions, ${paragraphs} paragraph(s).` },
    { name: "Lexical resource", v: Math.min(1, lexical * 1.6), comment: `Type/token ratio ${(lexical * 100).toFixed(0)}%.` },
    { name: "Grammatical range", v: Math.min(1, avgLen >= 12 && avgLen <= 25 ? 0.75 : 0.55), comment: `Average sentence length ${avgLen.toFixed(1)} words.` },
  ];
  const normalized = scores.reduce((a, s) => a + s.v, 0) / scores.length;
  const band = ieltsBand(normalized);
  return {
    engine: "heuristic",
    criteria: scores.map((s) => ({ name: s.name, score: args.scoringType === "band" ? ieltsBand(s.v) : Math.round(s.v * 60) / 10, max: args.scoringType === "band" ? 9 : 6, comment: s.comment })),
    overall: args.scoringType === "band" ? `Band ${band.toFixed(1)}` : `${(normalized * 6).toFixed(1)} / 6`,
    normalized,
    strengths: [lexical > 0.5 ? "Varied vocabulary" : "Clear basic vocabulary", linkers > 2 ? "Good use of linking words" : "Readable structure"],
    improvements: ["Automated surface-level feedback only — configure ANTHROPIC_API_KEY for examiner-style AI feedback.", linkers < 3 ? "Use more cohesive devices to connect ideas." : "Develop each main idea with a specific example."],
    wordCount,
  };
}

/* ------------------------------------------------------------------ */
/* AI study assistant                                                  */
/* ------------------------------------------------------------------ */
export async function studyAssistant(examName: string, history: { role: "user" | "assistant"; content: string }[]): Promise<string> {
  if (!aiEnabled()) return "The AI study assistant isn't configured yet. An administrator can enable it by setting ANTHROPIC_API_KEY on the server.";
  const res = await client().beta.messages.create({
    model: MODEL,
    max_tokens: 4000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort: "low" },
    system: `You are a concise, encouraging study tutor for ${examName} preparation on the QREXq platform. Explain concepts clearly, use the platform's terminology, give memory aids and test-taking strategy. For clinical topics, teach for exam preparation only and remind learners to follow local protocols in practice. Never claim to know actual exam questions. Keep answers under 250 words unless asked for more.`,
    messages: history.slice(-12),
  });
  return textOf(res);
}

/* ------------------------------------------------------------------ */
/* Cheat sheet generation                                              */
/* ------------------------------------------------------------------ */
export type GeneratedCheatSheet = {
  engine: string;
  title: string;
  summary: string;
  readMinutes: number;
  /** Markdown body with the illustration already embedded as a ```svg fenced block. */
  body: string;
};

const SHEET_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["title", "summary", "readMinutes", "bodyMarkdown", "figureSvg", "figureCaption"],
  properties: {
    title: { type: "string", description: "Short, specific title, e.g. 'Heart failure: left vs right'" },
    summary: { type: "string", description: "One sentence on what the sheet covers and why it matters" },
    readMinutes: { type: "integer", description: "Realistic reading time, 2-8" },
    bodyMarkdown: { type: "string", description: "The full cheat sheet in Markdown. Put the line {{FIGURE}} on its own where the illustration belongs." },
    figureSvg: { type: "string", description: "One self-contained <svg> illustration" },
    figureCaption: { type: "string", description: "Short caption for the illustration" },
  },
};

/** Strips anything active or external from a model-written SVG (it is also only ever shown through <img>). */
export function sanitizeSvg(raw: string): string | null {
  const start = raw.indexOf("<svg");
  const end = raw.lastIndexOf("</svg>");
  if (start < 0 || end < 0) return null;
  let svg = raw.slice(start, end + 6);
  svg = svg
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*')/gi, "")
    .replace(/\s(?:xlink:)?href\s*=\s*("(?!#)[^"]*"|'(?!#)[^']*')/gi, "");
  if (!/xmlns=/.test(svg.slice(0, 200))) svg = svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
  return svg;
}

export async function generateCheatSheet(p: { examName: string; topic: string; focus?: string }): Promise<GeneratedCheatSheet> {
  if (!aiEnabled()) throw new Error("AI is not configured. Set ANTHROPIC_API_KEY on the server to generate cheat sheets.");
  const system = `You are a senior nurse educator writing ORIGINAL ${p.examName} quick-revision cheat sheets for an independent exam-prep platform.
Content rules: accurate and consistent with current evidence-based guidelines; exam-focused (priorities, safety, red flags, teaching, memory aids); never copy text from UWorld, Kaplan, Archer, ATI, Bootcamp or any copyrighted source; use typical reference ranges and say "typically" where ranges vary by lab.
Markdown you may use: "> **Remember:** …" opener, "### " section headings, "- " bullet lists, "1. " ordered lists, and GFM tables (| a | b |). Use **bold** for key words. No HTML, no images, no code fences in the body.
Structure: a one-line "> **Remember:**" memory hook; then {{FIGURE}} on its own line; then sections such as Overview / pathophysiology in brief, Signs and symptoms (table when comparing), Diagnostics and key labs, Treatment and medications, Nursing priorities, Client teaching, Red flags — act now, Exam tips / memory aid. Be thorough but scannable.
Illustration rules (figureSvg): one clean educational diagram for the topic (anatomy, flowchart, comparison or mechanism). viewBox="0 0 800 500", white background rect, flat shapes, a calm palette (navy #0b2447, blue #1b5ea8, teal #0f766e, red #b91c1c for danger, greys), font-family="Arial, sans-serif", every text at least 14px and inside the canvas, clear labels and arrows, no overlapping text. Only plain SVG elements: no scripts, no foreignObject, no external links, images or fonts.`;
  const user = `Write a complete cheat sheet for: ${p.topic}${p.focus ? `\nAdmin focus / notes: ${p.focus}` : ""}`;
  const out = await structured<{ title: string; summary: string; readMinutes: number; bodyMarkdown: string; figureSvg: string; figureCaption: string }>(system, user, SHEET_SCHEMA, "medium");
  const svg = sanitizeSvg(out.figureSvg);
  const caption = out.figureCaption.replace(/[\r\n`]+/g, " ").trim();
  const figure = svg ? `\`\`\`svg ${caption}\n${svg}\n\`\`\`` : "";
  let body = out.bodyMarkdown.replace(/\r\n/g, "\n").trim();
  if (body.includes("{{FIGURE}}")) body = body.replace("{{FIGURE}}", figure).replaceAll("{{FIGURE}}", "");
  else if (figure) body = `${figure}\n\n${body}`;
  return {
    engine: MODEL,
    title: out.title.trim() || p.topic,
    summary: out.summary.trim(),
    readMinutes: Math.max(1, Math.min(15, Math.round(out.readMinutes) || 3)),
    body,
  };
}

/* ------------------------------------------------------------------ */
/* Study note (textbook chapter) generation                           */
/* ------------------------------------------------------------------ */
const NOTE_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["title", "summary", "readMinutes", "bodyMarkdown", "figureSvg", "figureCaption"],
  properties: {
    title: { type: "string", description: "Chapter-style title, e.g. 'Cardiovascular Nursing: Heart Failure, Cardiac Drugs and the ECG'" },
    summary: { type: "string", description: "2-3 sentences for the 'What you must know' box: what the exam expects on this topic" },
    readMinutes: { type: "integer", description: "Realistic reading time, 6-20" },
    bodyMarkdown: { type: "string", description: "The full lesson in the Markdown + ::: block format described in the instructions. Put {{FIGURE}} on its own line where the custom illustration belongs." },
    figureSvg: { type: "string", description: "One self-contained <svg> teaching illustration, or an empty string if a library figure covers it" },
    figureCaption: { type: "string", description: "Short caption for the illustration" },
  },
};

/**
 * Writes a full textbook-style lesson (goals, numbered sections, flow diagrams, tables, mnemonics,
 * test tips, priority rules, figures and practice questions) rendered by <StudyBook>.
 */
export async function generateStudyNote(p: { examName: string; topic: string; focus?: string; figureKeys: { key: string; title: string }[] }): Promise<GeneratedCheatSheet> {
  if (!aiEnabled()) throw new Error("AI is not configured. Set ANTHROPIC_API_KEY on the server to generate study notes.");
  const figureList = p.figureKeys.map((f) => `${f.key} (${f.title})`).join("; ");
  const system = `You are a senior nurse educator writing ORIGINAL ${p.examName} study-guide chapters for an independent exam-prep platform. The page is rendered like a printed review book: coloured section headings, callout boxes, diagrams, tables and practice questions.
Content rules: accurate and consistent with current evidence-based guidelines; exam-focused (recognise cues, prioritise, act safely, teach); plain, short sentences a nursing student can scan; never copy text from UWorld, Kaplan, Archer, ATI, Bootcamp or any copyrighted source; say "typically" where ranges vary.

Write bodyMarkdown with ONLY these elements:
- "## 1. Section title" numbered section headings (4-6 sections), "### Sub heading" when needed.
- Paragraphs, "- " bullet lists, "1. " ordered lists, **bold** for key words, GFM tables (| a | b |) for comparisons, drugs (Drug (class) | Why it is given | Watch for | Key teaching) and lab or rhythm references.
- Callout blocks, each opened with a line ":::kind Title" and closed with a line ":::":
  :::goals Chapter goals   (3-5 bullets, put right at the start)
  :::mnemonic <name>       (a memory aid; at least two in the lesson)
  :::tip Test tip          (how the exam asks about it)
  :::priority Priority rule  (the first nursing action / red flags)
  :::remember Remember     (the closing quick recap: 4-6 bullets, last block of the lesson)
  :::note <title>          (exceptions)
- A flow diagram when there is a sequence or pathway:
  :::flow <title>
  Node A -> Node B -(label)-> Node C
  [red]Node D -> [red]Node E
  :::
  One row per line; "-(label)->" puts a small label on the arrow; [blue] [red] [teal] [green] [amber] [navy] [purple] colour a node.
- Library figures on their own line: ":::figure <key>" using ONLY these keys when relevant: ${figureList}.
- {{FIGURE}} on its own line where your custom illustration belongs (inside the most visual section).
- A final "## Practice questions" section with 4-5 original NCLEX-style questions (include one "Select all that apply"), each as:
  :::question
  Stem text?
  A. option
  B. option
  C. option
  D. option
  Answer: B
  Rationale explaining why the answer is right and the others are wrong.
  :::
No HTML, no images other than the figure lines, no code fences.

Illustration rules (figureSvg): one clean educational diagram for the topic (anatomy, mechanism, comparison or algorithm). viewBox="0 0 800 500", white background rect, flat shapes, palette navy #13213f, blue #1565c0, red #c62828, teal #00897b, amber #f59e0b, greys; font-family="Arial, sans-serif", every text at least 14px and inside the canvas, labelled arrows, no overlapping text. Only plain SVG elements: no scripts, no foreignObject, no external links, images or fonts.`;
  const user = `Write the complete study-guide chapter for: ${p.topic}${p.focus ? `\nAdmin focus / notes: ${p.focus}` : ""}`;
  const out = await structured<{ title: string; summary: string; readMinutes: number; bodyMarkdown: string; figureSvg: string; figureCaption: string }>(system, user, NOTE_SCHEMA, "high");
  const svg = out.figureSvg ? sanitizeSvg(out.figureSvg) : null;
  const caption = out.figureCaption.replace(/[\r\n`]+/g, " ").trim();
  const figure = svg ? `\`\`\`svg ${caption}\n${svg}\n\`\`\`` : "";
  const known = new Set(p.figureKeys.map((f) => f.key));
  let body = out.bodyMarkdown
    .replace(/\r\n/g, "\n")
    .trim()
    // Drop any figure line that does not name a real library figure.
    .split("\n")
    .filter((l) => {
      const m = l.trim().match(/^:::figure\s+(\S+)/);
      return !m || known.has(m[1]!);
    })
    .join("\n");
  if (body.includes("{{FIGURE}}")) body = body.replace("{{FIGURE}}", figure).replaceAll("{{FIGURE}}", "");
  else if (figure) body = `${figure}\n\n${body}`;
  return {
    engine: MODEL,
    title: out.title.trim() || p.topic,
    summary: out.summary.trim(),
    readMinutes: Math.max(3, Math.min(30, Math.round(out.readMinutes) || 10)),
    body,
  };
}

/* ------------------------------------------------------------------ */
/* Question translation                                                */
/* ------------------------------------------------------------------ */
const TRANSLATE_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["items"],
  properties: {
    items: {
      type: "array",
      items: { type: "object", additionalProperties: false, required: ["key", "text"], properties: { key: { type: "string" }, text: { type: "string" } } },
    },
  },
};

/** Translates a keyed set of question strings into one language. Returns the same keys. */
export async function translateStrings(p: { language: string; examName: string; strings: Record<string, string> }): Promise<Record<string, string>> {
  if (!aiEnabled()) throw new Error("AI is not configured. Set ANTHROPIC_API_KEY on the server to translate questions.");
  const system = `You are a professional medical translator for ${p.examName} exam-prep questions. Translate every item into ${p.language}.
Rules: keep the clinical meaning exact; use the standard medical terms nurses use in that language, adding the English term in brackets after a drug name or lab test when that helps; keep numbers, units, doses, lab values and drug names unchanged; keep markdown, line breaks and any {{placeholder}} tokens exactly as they are; do not add, drop or merge items; do not answer the question. Return one entry per input key with the same key.`;
  const items = Object.entries(p.strings).map(([key, text]) => ({ key, text }));
  const out = await structured<{ items: { key: string; text: string }[] }>(system, JSON.stringify({ items }), TRANSLATE_SCHEMA, "low");
  const map: Record<string, string> = {};
  for (const it of out.items ?? []) if (it && typeof it.key === "string" && typeof it.text === "string" && it.key in p.strings) map[it.key] = it.text;
  return map;
}
