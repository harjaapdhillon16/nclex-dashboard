import type { Brief } from "@/lib/nclex-topics";

export type LessonScene = {
  kicker: string;
  title: string;
  lines: string[];
  tone?: "blue" | "emerald" | "amber" | "rose" | "violet";
  seconds?: number;
};

const clean = (s: string) =>
  s
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^[-*]\s+/, "")
    .replace(/^\d+[.)]\s+/, "")
    .replace(/^#+\s*/, "")
    .trim();

const unique = (items: string[], limit = 8) => {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of items) {
    const t = clean(item);
    if (!t || seen.has(t.toLowerCase())) continue;
    seen.add(t.toLowerCase());
    out.push(t);
    if (out.length >= limit) break;
  }
  return out;
};

/** Builds the animated lesson for a study-book topic from its brief. */
export function topicLessonScenes(topicName: string, brief: Brief): LessonScene[] {
  const definition = unique([brief.summary], 1)[0] ?? `${topicName} is an important NCLEX-RN topic.`;
  return [
    {
      kicker: "AI animated lesson",
      title: topicName,
      lines: [definition, "Watch each scene, then use the chapter below for the full study-book explanation."],
      tone: "blue",
      seconds: 9,
    },
    {
      kicker: "Definition & why it matters",
      title: `What is ${topicName}?`,
      lines: [definition, ...unique(brief.key, 3)],
      tone: "violet",
      seconds: 11,
    },
    {
      kicker: "Recognize the cues",
      title: "Signs, symptoms and assessment",
      lines: unique([...brief.assess, ...brief.redFlags], 6),
      tone: "amber",
      seconds: 12,
    },
    {
      kicker: "Diagnostics",
      title: "Tests, labs and clinical findings",
      lines: unique(
        brief.labs?.length
          ? brief.labs
          : ["Diagnosis is primarily clinical; use the findings above.", "Check the relevant baseline labs before treatment."],
        6,
      ),
      tone: "blue",
      seconds: 10,
    },
    {
      kicker: "Nursing care",
      title: "What the nurse does",
      lines: unique(brief.care, 6),
      tone: "emerald",
      seconds: 12,
    },
    {
      kicker: "Safety first",
      title: "Red flags and escalation",
      lines: unique(brief.redFlags, 5),
      tone: "rose",
      seconds: 10,
    },
    {
      kicker: "NCLEX high-yield",
      title: "Priority action and teaching",
      lines: unique([brief.priority, ...brief.teach, ...(brief.meds ?? [])], 6),
      tone: "violet",
      seconds: 12,
    },
  ];
}

/** Builds scenes for a video lecture outline or any Markdown lesson body. */
export function materialLessonScenes(title: string, summary: string | null | undefined, body: string | null | undefined): LessonScene[] {
  const raw = (body ?? "").split(/\r?\n/);
  const scenes: LessonScene[] = [];
  let current: { kicker: string; title: string; lines: string[] } | null = null;
  for (const line of raw) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith("#")) {
      const heading = clean(trimmed);
      if (current && current.lines.length) scenes.push({ ...current, tone: sceneTone(scenes.length), seconds: 11 });
      current = { kicker: "AI animated lecture", title: heading || title, lines: [] };
      continue;
    }
    if (!current) current = { kicker: "AI animated lecture", title, lines: [] };
    if (current.lines.length < 7) current.lines.push(trimmed);
    else {
      scenes.push({ ...current, tone: sceneTone(scenes.length), seconds: 11 });
      current = { kicker: "AI animated lecture", title, lines: [trimmed] };
    }
  }
  if (current && current.lines.length) scenes.push({ ...current, tone: sceneTone(scenes.length), seconds: 11 });
  if (!scenes.length) {
    scenes.push({
      kicker: "AI animated lecture",
      title,
      lines: [summary || "This lecture is being prepared.", "Open the written lesson below for the full outline."],
      tone: "blue",
      seconds: 9,
    });
  }
  scenes[0] = { ...scenes[0]!, title: scenes[0]!.title || title, lines: unique([summary ?? "", ...scenes[0]!.lines], 6), kicker: "AI animated lecture" };
  return scenes.slice(0, 10);
}

function sceneTone(i: number): LessonScene["tone"] {
  return (["blue", "violet", "amber", "emerald", "rose"] as const)[i % 5];
}
