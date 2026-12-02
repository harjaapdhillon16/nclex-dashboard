/**
 * Builds a topic-complete NCLEX-RN practice bank from the digital study book.
 *
 * For every canonical topic in the 18-module master list this generates five
 * original items grounded in that topic's study brief:
 *   1. priority action (difficult)
 *   2. expected assessment findings, SATA (moderate)
 *   3. appropriate nursing intervention (easy)
 *   4. patient teaching (easy)
 *   5. safety / escalation (advanced)
 *
 * That is 1,236 × 5 = 6,180 generated items, plus the hand-written bank. Codes are
 * deterministic, so reruns are idempotent. Distractors come from other topics in
 * the same module wherever possible, which keeps the alternatives plausible.
 *
 * Run: node --env-file=.env.local --import tsx lib/seed/generate-topic-questions.ts
 */
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { exams, questionVersions, questions, taxonomy } from "@/lib/db/schema";
import { ALL_TOPICS, getBrief, type Brief } from "@/lib/nclex-topics";
import { contentHash } from "@/lib/seed/importer";
import type { Difficulty, QuestionType, SeedQuestion } from "@/lib/questions/types";

const SUBJECT_BY_MODULE: Record<number, string> = {
  1: "Fundamentals", 2: "Adult Health", 3: "Mental Health", 4: "Pediatrics",
  5: "Maternal and Newborn", 6: "Maternal and Newborn", 7: "Pharmacology",
  8: "Leadership and Management", 9: "Adult Health", 10: "Fundamentals",
  11: "Adult Health", 12: "Adult Health", 13: "Adult Health", 14: "Pharmacology",
  15: "Leadership and Management", 16: "Fundamentals", 17: "Fundamentals", 18: "Fundamentals",
};
const CATEGORY_BY_MODULE: Record<number, string> = {
  1: "Basic Care and Comfort", 2: "Physiological Adaptation", 3: "Psychosocial Integrity",
  4: "Health Promotion and Maintenance", 5: "Health Promotion and Maintenance", 6: "Health Promotion and Maintenance",
  7: "Pharmacological and Parenteral Therapies", 8: "Management of Care", 9: "Health Promotion and Maintenance",
  10: "Basic Care and Comfort", 11: "Health Promotion and Maintenance", 12: "Physiological Adaptation",
  13: "Reduction of Risk Potential", 14: "Pharmacological and Parenteral Therapies", 15: "Management of Care",
  16: "Reduction of Risk Potential", 17: "Management of Care", 18: "Management of Care",
};

const OPTION_IDS = ["a", "b", "c", "d", "e"];

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function shuffled<T>(items: T[], seed: number): T[] {
  const out = [...items];
  let x = seed || 1;
  for (let i = out.length - 1; i > 0; i--) {
    x = (x * 1664525 + 1013904223) >>> 0;
    const j = x % (i + 1);
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

type Source = { text: string; topic: string; moduleNo: number };
type BriefWithTopic = { brief: Brief; topic: (typeof ALL_TOPICS)[number] };

const TOPIC_BRIEFS: BriefWithTopic[] = ALL_TOPICS.flatMap((topic) => {
  const brief = getBrief(topic.id);
  return brief ? [{ brief, topic }] : [];
});

function sourcePool(field: "key" | "assess" | "care" | "labs" | "meds" | "teach" | "redFlags"): Source[] {
  const out: Source[] = [];
  for (const row of TOPIC_BRIEFS) {
    for (const text of row.brief[field] ?? []) {
      if (text && text.length > 12) out.push({ text, topic: row.topic.name, moduleNo: row.topic.moduleNo });
    }
  }
  return out;
}
const POOLS = {
  key: sourcePool("key"),
  assess: sourcePool("assess"),
  care: sourcePool("care"),
  labs: sourcePool("labs"),
  meds: sourcePool("meds"),
  teach: sourcePool("teach"),
  redFlags: sourcePool("redFlags"),
};

function distractors(
  field: keyof typeof POOLS,
  topic: string,
  moduleNo: number,
  correct: string[],
  count: number,
  seed: number,
): Source[] {
  const correctSet = new Set(correct.map((c) => c.trim().toLowerCase()));
  const sameModule = POOLS[field].filter((s) => s.moduleNo === moduleNo && s.topic !== topic && !correctSet.has(s.text.trim().toLowerCase()));
  const fallback = POOLS[field].filter((s) => s.topic !== topic && !correctSet.has(s.text.trim().toLowerCase()));
  const seen = new Set<string>();
  const picks: Source[] = [];
  for (const s of [...shuffled(sameModule, seed), ...shuffled(fallback, seed + 7)]) {
    const norm = s.text.trim().toLowerCase();
    if (seen.has(norm)) continue;
    seen.add(norm);
    picks.push(s);
    if (picks.length >= count) break;
  }
  return picks;
}

function priorityOf(brief: Brief): string {
  return brief.priority?.trim() || brief.care[0] || brief.redFlags[0] || brief.summary;
}
function firstOr<T>(arr: T[] | undefined, fallback: T): T {
  return arr && arr.length ? arr[0]! : fallback;
}

function buildItem(args: {
  topicId: string;
  topicName: string;
  moduleNo: number;
  groupName: string;
  brief: Brief;
  suffix: string;
  kind: "priority" | "assessment" | "intervention" | "teaching" | "safety";
  stem: string;
  type: QuestionType;
  difficulty: Difficulty;
  correctTexts: string[];
  distractors: Source[];
  correctRationale: string;
  tags: string[];
}): SeedQuestion & { code: string } {
  const { kind, correctTexts, distractors, topicName, moduleNo } = args;
  const isSata = args.type === "sata";
  const rawOptions = [
    ...correctTexts.map((text) => ({ text, correct: true, source: topicName })),
    ...distractors.map((d) => ({ text: d.text, correct: false, source: d.topic })),
  ];
  const options = shuffled(rawOptions, hash(args.topicId + kind));
  const selected = options.map((o, i) => ({ ...o, id: OPTION_IDS[i]! }));
  const answer = isSata
    ? { correct: selected.filter((o) => o.correct).map((o) => o.id) }
    : { correct: selected.find((o) => o.correct)!.id };
  const optionExplanations = Object.fromEntries(
    selected.map((o) => [
      o.id,
      o.correct
        ? `Correct. This is directly relevant to ${topicName}.`
        : `Incorrect. This describes ${o.source}, not ${topicName}.`,
    ]),
  );
  return {
    exam: "nclex-rn",
    category: CATEGORY_BY_MODULE[moduleNo] ?? "Physiological Adaptation",
    subject: SUBJECT_BY_MODULE[moduleNo] ?? "Adult Health",
    system: args.groupName,
    topic: topicName,
    type: args.type,
    difficulty: args.difficulty,
    stem: args.stem,
    scenario: undefined,
    content: { options: selected.map((o) => ({ id: o.id, text: o.text })) },
    answer,
    rationale: `${args.correctRationale} ${args.brief.summary}`,
    optionExplanations,
    extras: {
      whyCorrect: correctTexts[0],
      priorityAction: priorityOf(args.brief),
      safety: firstOr(args.brief.redFlags, "Escalate new or worsening findings promptly."),
      education: firstOr(args.brief.teach, "Teach the client to report worsening symptoms."),
      strategy: "Identify what the question is really asking (priority, assessment, intervention, teaching or safety) before comparing options.",
      keyTakeaway: `${topicName}: ${priorityOf(args.brief)}`,
      relatedTopics: [topicName],
    },
    clinicalConcept: topicName,
    clinicalSetting: "Medical-surgical unit",
    tags: ["generated", `topic:${args.topicId}`, `module:${moduleNo}`, args.kind, ...args.tags],
    references: "Generated from the QREXq NCLEX-RN study book; independent clinical review pending.",
    code: `NCLEXRN-GEN-${args.topicId}-${args.suffix}`,
  };
}

function buildForTopic(topic: (typeof ALL_TOPICS)[number], brief: Brief): (SeedQuestion & { code: string })[] {
  const out: (SeedQuestion & { code: string })[] = [];
  const seed = hash(topic.id);

  // 1. Priority action (MCQ)
  {
    const correct = priorityOf(brief);
    const ds = distractors("care", topic.name, topic.moduleNo, [correct], 3, seed + 1);
    if (ds.length >= 2) {
      out.push(buildItem({
        topicId: topic.id, topicName: topic.name, moduleNo: topic.moduleNo, groupName: topic.groupName, brief,
        suffix: "P", kind: "priority", type: "mcq", difficulty: "difficult",
        stem: `A client's care involves ${topic.name}. The case is set in ${topic.moduleName} (${topic.groupName}). Which action should the nurse take first?`,
        correctTexts: [correct], distractors: ds.slice(0, 3),
        correctRationale: `The priority action is to ${correct.charAt(0).toLowerCase()}${correct.slice(1)}`,
        tags: ["priority"],
      }));
    }
  }

  // 2. Expected assessment findings (SATA)
  {
    const facts = [...brief.assess, ...brief.redFlags, ...brief.key].filter((x) => x && x.length > 10);
    const correct = [...new Set(facts)].slice(0, 2 + (seed % 2));
    const ds = distractors("assess", topic.name, topic.moduleNo, correct, 5 - correct.length, seed + 2);
    if (correct.length >= 2 && ds.length >= 2) {
      out.push(buildItem({
        topicId: topic.id, topicName: topic.name, moduleNo: topic.moduleNo, groupName: topic.groupName, brief,
        suffix: "A", kind: "assessment", type: "sata", difficulty: "moderate",
        stem: `Which findings should the nurse expect when assessing a client with ${topic.name} in ${topic.moduleName} (${topic.groupName})? Select all that apply.`,
        correctTexts: correct, distractors: ds.slice(0, Math.min(3, 5 - correct.length)),
        correctRationale: `Assessment for ${topic.name} focuses on ${correct.join("; ")}.`,
        tags: ["assessment", "clinical_judgment"],
      }));
    }
  }

  // 3. Appropriate nursing intervention (MCQ)
  {
    const correct = firstOr(brief.care, priorityOf(brief));
    const ds = distractors("care", topic.name, topic.moduleNo, [correct], 3, seed + 3);
    if (ds.length >= 2) {
      out.push(buildItem({
        topicId: topic.id, topicName: topic.name, moduleNo: topic.moduleNo, groupName: topic.groupName, brief,
        suffix: "C", kind: "intervention", type: "mcq", difficulty: "easy",
        stem: `Which nursing intervention is appropriate for a client with ${topic.name} in ${topic.moduleName}?`,
        correctTexts: [correct], distractors: ds.slice(0, 3),
        correctRationale: `The nurse should ${correct.charAt(0).toLowerCase()}${correct.slice(1)}`,
        tags: ["intervention"],
      }));
    }
  }

  // 4. Patient teaching (MCQ)
  {
    const correct = firstOr(brief.teach, firstOr(brief.care, "Teach the client to report new or worsening symptoms."));
    const ds = distractors("teach", topic.name, topic.moduleNo, [correct], 3, seed + 4);
    if (ds.length >= 2) {
      out.push(buildItem({
        topicId: topic.id, topicName: topic.name, moduleNo: topic.moduleNo, groupName: topic.groupName, brief,
        suffix: "T", kind: "teaching", type: "mcq", difficulty: "easy",
        stem: `Which instruction should the nurse include when teaching a client about ${topic.name} in ${topic.moduleName} (${topic.groupName})?`,
        correctTexts: [correct], distractors: ds.slice(0, 3),
        correctRationale: `Client teaching for ${topic.name} includes: ${correct}`,
        tags: ["education"],
      }));
    }
  }

  // 5. Safety / escalation (MCQ)
  {
    const correct = firstOr(brief.redFlags, firstOr(brief.assess, priorityOf(brief)));
    const ds = distractors("redFlags", topic.name, topic.moduleNo, [correct], 3, seed + 5);
    if (ds.length >= 2) {
      out.push(buildItem({
        topicId: topic.id, topicName: topic.name, moduleNo: topic.moduleNo, groupName: topic.groupName, brief,
        suffix: "S", kind: "safety", type: "mcq", difficulty: "advanced",
        stem: `Which finding in a client with ${topic.name} in ${topic.moduleName} (${topic.groupName}) requires immediate escalation by the nurse?`,
        correctTexts: [correct], distractors: ds.slice(0, 3),
        correctRationale: `This finding is a red flag for ${topic.name} and requires prompt escalation: ${correct}`,
        tags: ["safety", "priority"],
      }));
    }
  }
  return out;
}

export async function generateTopicQuestions() {
  const [exam] = await db.select().from(exams).where(eq(exams.slug, "nclex-rn")).limit(1);
  if (!exam) throw new Error("NCLEX-RN exam not found");
  console.log(`Study book: ${ALL_TOPICS.length} topics, ${TOPIC_BRIEFS.length} with briefs.`);

  const all = TOPIC_BRIEFS.flatMap(({ brief, topic }) => buildForTopic(topic, brief));
  console.log(`Generated ${all.length} candidate items.`);

  // Resolve taxonomy once, creating only names that do not exist yet.
  const existing = await db.select().from(taxonomy).where(eq(taxonomy.examId, exam.id));
  const byKey = new Map(existing.map((t) => [`${t.kind}|${t.name.toLowerCase()}`, t.id]));
  async function ensure(kind: string, name: string): Promise<number> {
    const key = `${kind}|${name.toLowerCase()}`;
    const hit = byKey.get(key);
    if (hit) return hit;
    const [row] = await db.insert(taxonomy).values({ examId: exam.id, kind, name }).returning({ id: taxonomy.id });
    byKey.set(key, row.id);
    return row.id;
  }
  const categoryCache = new Map<number, number>();
  const subjectCache = new Map<number, number>();
  const systemCache = new Map<string, number>();
  const topicCache = new Map<string, number>();

  const rows: (typeof questions.$inferInsert)[] = [];
  for (const q of all) {
    const moduleNo = Number((q.tags ?? []).find((t) => t.startsWith("module:"))?.split(":")[1] ?? 2);
    if (!categoryCache.has(moduleNo)) categoryCache.set(moduleNo, await ensure("category", CATEGORY_BY_MODULE[moduleNo] ?? "Physiological Adaptation"));
    if (!subjectCache.has(moduleNo)) subjectCache.set(moduleNo, await ensure("subject", SUBJECT_BY_MODULE[moduleNo] ?? "Adult Health"));
    if (!systemCache.has(q.system ?? "")) systemCache.set(q.system ?? "", await ensure("system", q.system ?? "Multisystem"));
    const topicName = q.topic ?? "Clinical Judgment";
    if (!topicCache.has(topicName)) topicCache.set(topicName, await ensure("topic", topicName));
    const seed = { ...q } as SeedQuestion;
    rows.push({
      code: q.code,
      examId: exam.id,
      categoryId: categoryCache.get(moduleNo)!,
      subjectId: subjectCache.get(moduleNo)!,
      systemId: systemCache.get(q.system ?? "")!,
      topicId: topicCache.get(topicName)!,
      type: q.type,
      difficulty: q.difficulty,
      stem: q.stem,
      content: q.content,
      answer: q.answer,
      rationale: q.rationale,
      optionExplanations: q.optionExplanations,
      extras: q.extras,
      clinicalConcept: q.clinicalConcept,
      clinicalSetting: q.clinicalSetting,
      tags: q.tags,
      references: q.references,
      source: "seed",
      status: "published",
      contentHash: contentHash(seed),
      createdAt: new Date(),
      approvedAt: new Date(),
    });
  }

  let inserted = 0;
  for (let i = 0; i < rows.length; i += 200) {
    const chunk = rows.slice(i, i + 200);
    const created = await db.insert(questions).values(chunk).onConflictDoNothing({ target: questions.code }).returning({ id: questions.id, code: questions.code });
    inserted += created.length;
    if (created.length) {
      const byCode = new Map(chunk.map((q) => [q.code, q]));
      await db.insert(questionVersions).values(
        created.map((r) => ({
          questionId: r.id,
          version: 1,
          snapshot: byCode.get(r.code) ?? {},
          note: "Generated from the NCLEX-RN digital study book",
        })),
      );
    }
    if ((i / 200) % 5 === 0) console.log(`  ${Math.min(i + 200, rows.length)}/${rows.length} processed`);
  }
  const [{ n }] = await db.select({ n: sql<number>`count(*)::int` }).from(questions).where(and(eq(questions.examId, exam.id), eq(questions.status, "published")));
  console.log(`Done. Added ${inserted} generated items; NCLEX-RN now has ${n} published questions.`);
  return inserted;
}

// Allow direct execution without importing the seeder.
if (process.argv[1]?.includes("generate-topic-questions")) {
  generateTopicQuestions()
    .then(() => process.exit(0))
    .catch((e) => {
      console.error(e);
      process.exit(1);
    });
}
