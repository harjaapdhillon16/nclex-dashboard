/**
 * Bulk import of the "portal-import" question export (JSON arrays in the portal import schema).
 *
 *   node --env-file=.env.local --import tsx scripts/import-portal-data.mts "<data dir>" [--dry]
 *
 * - Maps each file slug onto an existing exam where one fits, otherwise creates the exam.
 * - Resolves subject/topic taxonomy (creating nodes on demand), like lib/seed/importer.ts.
 * - Skips questions whose content hash already exists in the target exam, so re-runs are safe.
 * - Inserts in batches (questions + version-1 snapshot) for speed.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, basename } from "node:path";
import { Pool, neonConfig } from "@neondatabase/serverless";
import ws from "ws";
import { contentHash, validateQuestion } from "../lib/questions/validate";
import type { SeedQuestion } from "../lib/questions/types";

neonConfig.webSocketConstructor = ws;

const args = process.argv.slice(2);
const DRY = args.includes("--dry");
const ROOT = args.find((a) => !a.startsWith("--"));
if (!ROOT) throw new Error("Usage: import-portal-data.mts <data dir> [--dry]");
const STATUS = "published";
const BATCH = 400;

/* ---------------- exam mapping ---------------- */
type NewExam = { slug: string; name: string; shortName: string; category: string; description: string };
const NEW_EXAMS: Record<string, NewExam> = {
  ea: { slug: "ea", name: "Enrolled Agent (IRS SEE)", shortName: "EA", category: "professional", description: "IRS Special Enrollment Examination for Enrolled Agents." },
  "legal-curriculum": { slug: "legal-curriculum", name: "Legal Curriculum (Case Holdings & Jurisprudence)", shortName: "Legal", category: "professional", description: "Case-holding identification, international law and jurisprudence." },
  "evidence-based-medicine": { slug: "evidence-based-medicine", name: "Evidence-Based Medicine (PubMedQA)", shortName: "EBM", category: "medical", description: "Research-abstract reasoning questions (yes / no / maybe)." },
  cisa: { slug: "cisa", name: "CISA", shortName: "CISA", category: "professional", description: "Certified Information Systems Auditor preparation." },
  "neet-pg": { slug: "neet-pg", name: "NEET-PG / AIIMS PG", shortName: "NEET-PG", category: "medical", description: "Indian postgraduate medical entrance question bank." },
  mir: { slug: "mir", name: "MIR (Spanish Medical Residency Exam)", shortName: "MIR", category: "medical", description: "Questions and clinical cases from the Spanish MIR residency exam." },
};

const FILE_TO_EXAM: Record<string, string> = {
  "ea-see": "ea",
  "finance-finqa": "cfa",
  "legal-casehold": "legal-curriculum",
  "medical-pubmedqa": "evidence-based-medicine",
  "accounting-cisa-mmlu": "cisa",
  "accounting-cpa-cma-mmlu-pro": "cma",
  "accounting-cpa-mmlu": "cpa",
  "finance-cfa-mmlu-pro": "cfa",
  "finance-cfa-mmlu": "cfa",
  "grad-mcat-head-qa": "mcat",
  "grad-mcat-mmlu-pro": "mcat",
  "grad-mcat-mmlu": "mcat",
  "highschool-ap-mmlu": "ap-exams",
  "highschool-sat-act-mmlu": "sat",
  "highschool-sat-agieval": "sat",
  "legal-bar-mbe-barexam-qa": "mbe",
  "legal-bar-mbe-mmlu-pro": "mbe",
  "legal-bar-mbe-mmlu": "mbe",
  "legal-llm-mmlu": "legal-curriculum",
  "legal-lsat-agieval": "lsat",
  "medical-clinical-mmlu-pro": "clinical-qbank",
  "medical-clinical-mmlu": "clinical-qbank",
  "medical-medmcqa": "neet-pg",
  "medical-mir-case-studies-medexpqa": "mir",
  "medical-mir-head-qa": "mir",
  "medical-preclinical-mmlu": "preclinical-qbank",
  "medical-usmle-mmlu": "usmle-step-1",
  "medical-usmle-step1-medqa": "usmle-step-1",
  "medical-usmle-step2ck-step3-medqa": "usmle-step-2-ck",
  "nursing-nclex-style-head-qa": "nursing-school",
  "pharmacy-fir-head-qa": "naplex",
  "pharmacy-pharmacology-medmcqa": "naplex",
};

/* ---------------- taxonomy naming ---------------- */
const SPECIAL: Record<string, string> = {
  "lsat-ar": "Analytical Reasoning", "lsat-lr": "Logical Reasoning", "lsat-rc": "Reading Comprehension",
  "sat-math": "Math", "sat-en": "Reading and Writing", step1: "USMLE Step 1", "step2&3": "USMLE Step 2 CK / Step 3",
};
const title = (s: string) => s.replace(/_/g, " ").replace(/\s+/g, " ").trim().replace(/\b([a-z])/g, (m) => m.toUpperCase());
const pretty = (s: string) => {
  const t = s.trim();
  if (SPECIAL[t]) return SPECIAL[t];
  const out = /[_]/.test(t) || t === t.toLowerCase() ? title(t) : t;
  return out.replace(/^Nursery\b/, "Nursing");
};
function axesFor(raw: { subject: string; topic: string }) {
  const s = raw.subject?.trim() ?? "";
  const t = raw.topic?.trim() || s;
  if (t.includes(" / ")) {
    const [a, ...rest] = t.split(" / ");
    let b = rest.join(" / ").trim();
    if (!b || b.toLowerCase() === "nan") b = "General";
    return { subject: pretty(a), topic: pretty(b) };
  }
  // HEAD-QA style "biology 2013" -> subject "Biology", topic "Biology 2013"
  const m = /^(.*?)\s+(\d{4})$/.exec(s);
  if (m) return { subject: pretty(m[1]), topic: pretty(t) };
  return { subject: pretty(s || t), topic: pretty(t) };
}

/* ---------------- row transform ---------------- */
type Raw = {
  exam: string; subject: string; category: string; topic: string; subtopic: string; type: string; difficulty: string;
  stem: string; content: Record<string, unknown>; answer: Record<string, unknown>; rationale: string; tags: string[]; references: string;
};
function transform(r: Raw): SeedQuestion {
  let type = r.type as SeedQuestion["type"];
  let content = r.content as SeedQuestion["content"];
  let answer = r.answer as SeedQuestion["answer"];
  if (r.type === "numeric") {
    const v = Number(r.answer.correct);
    const dec = Math.min(2, (String(r.answer.correct).split(".")[1] ?? "").replace(/0+$/, "").length);
    const tol = Math.max(0.01, Math.round(Math.abs(v) * 0.01 * 100) / 100);
    content = { unit: (r.answer.unit as string) || undefined, decimals: dec } as SeedQuestion["content"];
    answer = { value: v, tolerance: tol } as SeedQuestion["answer"];
  } else if (r.type === "true_false") {
    type = "mcq"; // Yes / No options are kept as a 2-option MCQ
  }
  const ax = axesFor(r);
  return {
    exam: r.exam, subject: ax.subject, topic: ax.topic, type, difficulty: (r.difficulty || "moderate") as SeedQuestion["difficulty"],
    stem: r.stem, content, answer, rationale: r.rationale ?? "", tags: r.tags ?? [], references: r.references || undefined,
  };
}

/* ---------------- db helpers ---------------- */
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const q = async <T = Record<string, unknown>,>(text: string, params: unknown[] = []) => (await pool.query(text, params)).rows as T[];

type ExamRow = { id: number; slug: string; short_name: string; question_types: string[] };
const examCache = new Map<string, ExamRow>();
async function getExam(slug: string): Promise<ExamRow> {
  if (examCache.has(slug)) return examCache.get(slug)!;
  let [row] = await q<ExamRow>(`select id, slug, short_name, question_types from exams where slug=$1`, [slug]);
  if (!row) {
    const ne = NEW_EXAMS[slug];
    if (!ne) throw new Error(`No exam "${slug}" and no definition to create it`);
    const [cat] = await q<{ id: number }>(`select id from exam_categories where slug=$1`, [ne.category]);
    if (!cat) throw new Error(`Missing category ${ne.category}`);
    if (DRY) {
      row = { id: -1, slug, short_name: ne.shortName, question_types: ["mcq"] };
      console.log(`  [dry] would create exam ${slug}`);
    } else {
      [row] = await q<ExamRow>(
        `insert into exams (category_id, slug, name, short_name, description, status, question_types, scoring, features, axes, duration_minutes, mock_question_count, blueprint)
         values ($1,$2,$3,$4,$5,'published',$6,$7,$8,$9,180,100,$10) returning id, slug, short_name, question_types`,
        [cat.id, ne.slug, ne.name, ne.shortName, ne.description, ["mcq"], JSON.stringify({ type: "percent", passPercent: 70 }),
          JSON.stringify(await defaultFeatures()), ["subject", "topic"],
          JSON.stringify({ note: "Created by portal-import bulk import.", version: "2026.1", validatedAt: new Date().toISOString().slice(0, 10) })],
      );
      console.log(`  created exam ${slug} (#${row.id})`);
    }
  }
  examCache.set(slug, row);
  return row;
}
let featuresCache: Record<string, boolean> | null = null;
async function defaultFeatures() {
  if (featuresCache) return featuresCache;
  // copy the feature flags of an existing generic exam
  const [r] = await q<{ features: Record<string, boolean> }>(`select features from exams where slug in ('cpa','clinical-qbank') order by slug limit 1`);
  featuresCache = r?.features ?? {};
  return featuresCache;
}
async function ensureTypes(exam: ExamRow, types: Set<string>) {
  const missing = [...types].filter((t) => !exam.question_types.includes(t));
  if (!missing.length) return;
  exam.question_types = [...exam.question_types, ...missing];
  if (!DRY && exam.id > 0) await q(`update exams set question_types=$1, updated_at=now() where id=$2`, [exam.question_types, exam.id]);
  console.log(`  ${exam.slug}: added question types ${missing.join(", ")}`);
}

class Tax {
  subjects = new Map<string, number>();
  topicsByParent = new Map<string, number>();
  topicsAny = new Map<string, number>();
  fake = -1000;
  constructor(private exam: ExamRow) {}
  async load() {
    if (this.exam.id < 0) return;
    const rows = await q<{ id: number; kind: string; name: string; parent_id: number | null }>(`select id, kind, name, parent_id from taxonomy where exam_id=$1 and kind in ('subject','topic') order by id`, [this.exam.id]);
    for (const r of rows) {
      const n = r.name.toLowerCase();
      if (r.kind === "subject" && !this.subjects.has(n)) this.subjects.set(n, r.id);
      if (r.kind === "topic") {
        const k = `${n}|${r.parent_id ?? ""}`;
        if (!this.topicsByParent.has(k)) this.topicsByParent.set(k, r.id);
        if (!this.topicsAny.has(n)) this.topicsAny.set(n, r.id);
      }
    }
  }
  private async create(kind: string, name: string, parentId: number | null) {
    if (DRY || this.exam.id < 0) return this.fake--;
    const [r] = await q<{ id: number }>(`insert into taxonomy (exam_id, kind, name, parent_id) values ($1,$2,$3,$4) returning id`, [this.exam.id, kind, name, parentId]);
    return r.id;
  }
  async resolve(subject: string, topic: string) {
    const sn = subject.toLowerCase();
    let subjectId = this.subjects.get(sn);
    if (subjectId == null) {
      subjectId = await this.create("subject", subject, null);
      this.subjects.set(sn, subjectId);
    }
    const tn = topic.toLowerCase();
    const k = `${tn}|${subjectId}`;
    let topicId = this.topicsByParent.get(k) ?? this.topicsAny.get(tn);
    if (topicId == null) {
      topicId = await this.create("topic", topic, subjectId);
      this.topicsByParent.set(k, topicId);
      this.topicsAny.set(tn, topicId);
    }
    return { subjectId, topicId };
  }
}

const codeNext = new Map<string, number>();
async function nextCodeFn(exam: ExamRow) {
  const prefix = exam.short_name.toUpperCase().replace(/[^A-Z0-9]+/g, "");
  if (!codeNext.has(prefix)) {
    const [r] = await q<{ m: number | null }>(`select max(substring(code from '-([0-9]+)$')::int) m from questions where code ~ $1`, [`^${prefix}-[0-9]+$`]);
    codeNext.set(prefix, (r?.m ?? 0) + 1);
  }
  return () => {
    const n = codeNext.get(prefix)!;
    codeNext.set(prefix, n + 1);
    return `${prefix}-${String(n).padStart(5, "0")}`;
  };
}

const hashCache = new Map<number, Set<string>>();
async function hashesFor(exam: ExamRow) {
  if (!hashCache.has(exam.id)) {
    const s = new Set<string>();
    if (exam.id > 0) for (const r of await q<{ h: string }>(`select content_hash h from questions where exam_id=$1 and content_hash is not null`, [exam.id])) s.add(r.h);
    hashCache.set(exam.id, s);
  }
  return hashCache.get(exam.id)!;
}

const INSERT_SQL = `
with src as (
  select * from jsonb_to_recordset($1::jsonb) as r(
    code text, exam_id int, subject_id int, topic_id int, type text, difficulty text, stem text, content jsonb, answer jsonb,
    rationale text, tags text[], "references" text, content_hash text, snap jsonb)
), ins as (
  insert into questions (code, exam_id, subject_id, topic_id, type, difficulty, stem, content, answer, rationale, tags, "references", status, source, content_hash, approved_at)
  select code, exam_id, subject_id, topic_id, type, difficulty, stem, content, answer, rationale, coalesce(tags, '{}'), "references", '${STATUS}', 'import', content_hash, now()
  from src
  returning id, code
)
insert into question_versions (question_id, version, snapshot, note)
select ins.id, 1, src.snap, 'Created via import' from ins join src using (code)`;

/* ---------------- main ---------------- */
function listFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? listFiles(p) : p.endsWith(".json") ? [p] : [];
  });
}

const totals = { files: 0, read: 0, created: 0, duplicates: 0, invalid: 0 };
const perExam = new Map<string, number>();
const invalidSamples: string[] = [];
const t0 = Date.now();

for (const file of listFiles(ROOT).sort()) {
  const slug = basename(file).replace(/\.part\d+\.json$|\.json$/, "");
  const examSlug = FILE_TO_EXAM[slug];
  if (!examSlug) throw new Error(`No exam mapping for ${slug}`);
  const rows = JSON.parse(readFileSync(file, "utf8")) as Raw[];
  console.log(`\n${basename(file)}: ${rows.length} rows -> ${examSlug}`);
  totals.files++;
  totals.read += rows.length;

  const exam = await getExam(examSlug);
  const items = rows.map(transform);
  await ensureTypes(exam, new Set(items.map((i) => i.type)));
  const tax = new Tax(exam);
  await tax.load();
  const seen = await hashesFor(exam);
  const code = await nextCodeFn(exam);

  let batch: Record<string, unknown>[] = [];
  let created = 0, dups = 0, bad = 0;
  const flush = async () => {
    if (!batch.length) return;
    if (!DRY) {
      for (let attempt = 1; ; attempt++) {
        try {
          await q(INSERT_SQL, [JSON.stringify(batch)]);
          break;
        } catch (e) {
          if (attempt >= 4) throw e;
          console.warn(`  batch failed (attempt ${attempt}): ${(e as Error).message}; retrying`);
          await new Promise((r) => setTimeout(r, 2000 * attempt));
        }
      }
    }
    created += batch.length;
    batch = [];
  };

  for (const [i, it] of items.entries()) {
    const errs = validateQuestion(it);
    if (errs.length) {
      bad++;
      if (invalidSamples.length < 20) invalidSamples.push(`${basename(file)}#${i}: ${errs.join("; ")}`);
      continue;
    }
    const h = contentHash(it);
    if (seen.has(h)) {
      dups++;
      continue;
    }
    seen.add(h);
    const { subjectId, topicId } = await tax.resolve(it.subject!, it.topic);
    const c = code();
    const values = {
      code: c, examId: exam.id, categoryId: null, subjectId, systemId: null, topicId, subtopicId: null, caseStudyId: null, caseStep: null, ncjmmStep: null,
      type: it.type, difficulty: it.difficulty ?? "moderate", stem: it.stem, scenario: null, patient: null, exhibit: null, content: it.content, answer: it.answer,
      rationale: it.rationale ?? "", optionExplanations: null, extras: null, clinicalConcept: null, clinicalSetting: null, tags: it.tags ?? [],
      references: it.references ?? null, imageUrl: null, imageUrls: [], status: STATUS, source: "import", contentHash: h, createdBy: null,
      approvedAt: new Date().toISOString(),
    };
    batch.push({
      code: c, exam_id: exam.id, subject_id: subjectId, topic_id: topicId, type: it.type, difficulty: values.difficulty, stem: it.stem,
      content: it.content, answer: it.answer, rationale: values.rationale, tags: values.tags, references: values.references, content_hash: h, snap: values,
    });
    if (batch.length >= BATCH) {
      await flush();
      if (created % 4000 === 0) console.log(`  … ${created} inserted (${Math.round((Date.now() - t0) / 1000)}s)`);
    }
  }
  await flush();
  totals.created += created;
  totals.duplicates += dups;
  totals.invalid += bad;
  perExam.set(examSlug, (perExam.get(examSlug) ?? 0) + created);
  console.log(`  done: ${created} ${DRY ? "would be " : ""}inserted, ${dups} duplicates skipped, ${bad} invalid`);
}

console.log(`\n==== ${DRY ? "DRY RUN " : ""}SUMMARY (${Math.round((Date.now() - t0) / 1000)}s) ====`);
console.log(totals);
console.log(Object.fromEntries(perExam));
if (invalidSamples.length) console.log("invalid samples:\n" + invalidSamples.join("\n"));
await pool.end();
