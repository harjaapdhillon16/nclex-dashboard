/**
 * NCLEX-RN topic library: Topic IDs, de-duplication, search and per-module references.
 * Pure data + helpers (no DB, safe to import from server and client components).
 */
import { MASTER_LIST } from "./master-list";
import { BRIEFS } from "./briefs";

export type Brief = {
  /** 1–2 sentence definition / why it matters for the NCLEX. */
  summary: string;
  /** Core concepts to know. */
  key: string[];
  /** Assessment findings or cues to recognize. */
  assess: string[];
  /** Nursing interventions and priority care. */
  care: string[];
  /** Relevant laboratory values / diagnostics, where applicable. */
  labs?: string[];
  /** Medication and safety considerations, where applicable. */
  meds?: string[];
  /** Patient education points. */
  teach: string[];
  /** Emergency warning signs — when to act or escalate. */
  redFlags: string[];
  /** The single highest-priority nursing action. */
  priority: string;
};

export type TopicListing = { id: string; moduleNo: number; groupKey: string };
export type Topic = {
  /** Unique, stable Topic ID of the canonical entry, e.g. M02-A-005. */
  id: string;
  name: string;
  moduleNo: number;
  moduleSlug: string;
  moduleName: string;
  groupKey: string;
  groupName: string;
  /** Every place this topic is listed, including the canonical one. Cross-listed topics have more than one. */
  listings: TopicListing[];
  /** True when brief content exists for this topic. */
  hasBrief: boolean;
};

export const CONTENT_REVIEWED_ON = "2026-12-01";
export const CONTENT_STATUS = "Drafted against the NCSBN NCLEX-RN Test Plan; awaiting independent clinical review";
export const TEST_PLAN_NOTE = "Aligned to the NCSBN NCLEX-RN Test Plan and Clinical Judgment Measurement Model. Re-check against the current Test Plan at each review.";

/** Modules 16–18 describe how items are asked, not clinical content, so they are exempt from clinical de-duplication. */
const STRATEGY_MODULES = new Set([16, 17, 18]);

/** Different spellings of the same topic → one canonical key (after normalisation). */
const ALIASES: Record<string, string> = {
  chesttubecare: "chesttubemanagement",
  totalparenteralnutrition: "parenteralnutrition",
  congestiveheartfailure: "heartfailure",
  antiemeticdrugs: "antiemetics",
  antiepileptics: "anticonvulsants",
  pediatricdosagecalculations: "pediatricdosage",
  pediatricmedicationdosagecalculation: "pediatricdosage",
  childabuseandneglect: "childabuse",
  herpes: "herpessimplex",
  hpvinfection: "humanpapillomavirus",
  coloncancer: "colorectalcancer",
  tracheostomycare: "tracheostomymanagement",
  oxygenadministration: "oxygentherapy",
  enteralfeeding: "enteralnutrition",
  ostomycare: "ostomymanagement",
  type1diabetesmellitus: "diabetesmellitustype1",
  endoflifenursing: "endoflifecare",
  evidencebasednursingpractice: "evidencebasedpractice",
  hypervolemia: "fluidvolumeexcess",
};

const norm = (s: string) => {
  const k = s.toLowerCase().replace(/\([^)]*\)/g, "").replace(/[^a-z0-9]+/g, "");
  return ALIASES[k] ?? k;
};

export type ModuleInfo = { no: number; slug: string; name: string; short: string; blurb: string; groups: { key: string; name: string }[]; topicCount: number };

const topics: Topic[] = [];
const byId = new Map<string, Topic>();
/** Any listing ID (canonical or duplicate) → canonical Topic. */
const resolveMap = new Map<string, Topic>();
const canonicalByKey = new Map<string, Topic>();

for (const mod of MASTER_LIST) {
  for (const grp of mod.groups) {
    grp.topics.forEach((name, i) => {
      const id = `M${String(mod.no).padStart(2, "0")}-${grp.key}-${String(i + 1).padStart(3, "0")}`;
      const key = STRATEGY_MODULES.has(mod.no) ? `${mod.no}:${norm(name)}` : norm(name);
      const existing = canonicalByKey.get(key);
      if (existing) {
        // The same item may appear twice in one group (e.g. "Respiratory Assessment"); list it once.
        if (!existing.listings.some((l) => l.moduleNo === mod.no && l.groupKey === grp.key)) existing.listings.push({ id, moduleNo: mod.no, groupKey: grp.key });
        resolveMap.set(id, existing);
        return;
      }
      const t: Topic = {
        id, name, moduleNo: mod.no, moduleSlug: mod.slug, moduleName: mod.name, groupKey: grp.key, groupName: grp.name,
        listings: [{ id, moduleNo: mod.no, groupKey: grp.key }], hasBrief: false,
      };
      t.hasBrief = Boolean(BRIEFS[id]);
      topics.push(t);
      byId.set(id, t);
      resolveMap.set(id, t);
      canonicalByKey.set(key, t);
    });
  }
}

export const MODULES: ModuleInfo[] = MASTER_LIST.map((m) => ({
  no: m.no, slug: m.slug, name: m.name, short: m.short, blurb: m.blurb,
  groups: m.groups.map((g) => ({ key: g.key, name: g.name })),
  topicCount: topics.filter((t) => t.listings.some((l) => l.moduleNo === m.no)).length,
}));

export const ALL_TOPICS: readonly Topic[] = topics;
export const LISTED_ENTRIES = MASTER_LIST.reduce((n, m) => n + m.groups.reduce((a, g) => a + g.topics.length, 0), 0);

/** Resolve any Topic ID, including IDs of cross-listed duplicates, to the canonical topic. */
export function getTopic(id: string): Topic | undefined {
  return resolveMap.get(id.toUpperCase());
}
export function getBrief(id: string): Brief | undefined {
  return BRIEFS[id];
}
export function getModule(slugOrNo: string | number): ModuleInfo | undefined {
  return MODULES.find((m) => m.slug === slugOrNo || m.no === Number(slugOrNo));
}
export function topicsInModule(moduleNo: number): Topic[] {
  return topics.filter((t) => t.listings.some((l) => l.moduleNo === moduleNo));
}
export function moduleNameOf(no: number) {
  return MODULES.find((m) => m.no === no)?.name ?? `Module ${no}`;
}

/** Topics that mention the same words, used for "related topics" on a topic page. */
export function relatedTopics(topic: Topic, limit = 6): Topic[] {
  return topics
    .filter((t) => t.id !== topic.id && t.listings.some((l) => topic.listings.some((m) => m.moduleNo === l.moduleNo && m.groupKey === l.groupKey)))
    .slice(0, limit);
}

/** Compact row sent to the client-side search. */
export type TopicRow = { id: string; name: string; moduleNo: number; group: string; also: number[]; brief: boolean };
export function topicRows(): TopicRow[] {
  return topics.map((t) => ({
    id: t.id, name: t.name, moduleNo: t.moduleNo, group: t.groupName,
    also: t.listings.map((l) => l.moduleNo).filter((n) => n !== t.moduleNo),
    brief: t.hasBrief,
  }));
}

/** Standard, general-level reference sources per module. Shown on each topic page. */
export const MODULE_REFERENCES: Record<number, string[]> = {
  1: ["NCSBN NCLEX-RN Test Plan", "ANA Nursing: Scope and Standards of Practice", "CDC Guideline for Isolation Precautions", "WHO Guidelines on Hand Hygiene in Health Care", "The Joint Commission National Patient Safety Goals"],
  2: ["NCSBN NCLEX-RN Test Plan", "AHA/ACC clinical practice guidelines", "AHA/ASA stroke guidelines", "KDIGO clinical practice guidelines", "ADA Standards of Care in Diabetes", "CDC clinical guidance"],
  3: ["NCSBN NCLEX-RN Test Plan", "DSM-5-TR (American Psychiatric Association)", "SAMHSA treatment guidance", "ANA Psychiatric-Mental Health Nursing: Scope and Standards"],
  4: ["NCSBN NCLEX-RN Test Plan", "CDC/ACIP Child and Adolescent Immunization Schedule", "AAP clinical practice guidance", "AHA PALS guidelines"],
  5: ["NCSBN NCLEX-RN Test Plan", "ACOG practice bulletins", "AWHONN practice guidance", "AAP/ACOG Guidelines for Perinatal Care", "NICHD three-tier fetal heart rate interpretation"],
  6: ["NCSBN NCLEX-RN Test Plan", "ACOG practice bulletins", "CDC STI Treatment Guidelines", "USPSTF screening recommendations"],
  7: ["NCSBN NCLEX-RN Test Plan", "ISMP List of High-Alert Medications", "Current FDA-approved prescribing information", "AHA ACLS guidelines"],
  8: ["NCSBN NCLEX-RN Test Plan", "NCSBN/ANA Joint Statement on Delegation", "ANA Code of Ethics for Nurses", "HIPAA Privacy Rule (HHS)"],
  9: ["NCSBN NCLEX-RN Test Plan", "CDC public health surveillance guidance", "Healthy People objectives (HHS)", "ANA Public Health Nursing: Scope and Standards"],
  10: ["NCSBN NCLEX-RN Test Plan", "Dietary Guidelines for Americans (USDA/HHS)", "Academy of Nutrition and Dietetics guidance", "ASPEN clinical guidelines"],
  11: ["NCSBN NCLEX-RN Test Plan", "AGS Beers Criteria", "Hartford Institute for Geriatric Nursing guidance", "CDC STEADI fall prevention"],
  12: ["NCSBN NCLEX-RN Test Plan", "AHA Guidelines for CPR and ECC", "Surviving Sepsis Campaign guidelines", "Emergency Nurses Association guidance"],
  13: ["NCSBN NCLEX-RN Test Plan", "Reference ranges vary by laboratory — always use the performing laboratory's range", "ACR/ACC imaging and testing appropriateness guidance"],
  14: ["NCSBN NCLEX-RN Test Plan", "ISMP safe-practice guidance for dosing and infusions", "Current FDA-approved prescribing information"],
  15: ["NCSBN NCLEX-RN Test Plan", "ANA Code of Ethics for Nurses", "HIPAA Privacy Rule (HHS)", "Patient Self-Determination Act"],
  16: ["NCSBN NCLEX-RN Test Plan", "NCSBN Clinical Judgment Measurement Model"],
  17: ["NCSBN NCLEX-RN Test Plan", "NCSBN Next Generation NCLEX item-type documentation"],
  18: ["NCSBN Clinical Judgment Measurement Model", "NCSBN Next Generation NCLEX news and resources"],
};
