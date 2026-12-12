import {
  Activity,
  Baby,
  Bed,
  BookOpen,
  Bone,
  Brain,
  Droplets,
  FlaskConical,
  HeartPulse,
  Pill,
  ShieldCheck,
  Stethoscope,
  Syringe,
  Users,
  Wind,
  type LucideIcon,
} from "lucide-react";

/**
 * One recognisable icon and colour theme per subject / body system, matched on the name.
 * Used by the dashboard, cheat sheets, flashcards and the chapter-style study notes.
 * `hero` is a solid banner gradient, `tile` a soft icon tile, `ink` the heading colour.
 */
export type SubjectStyle = { icon: LucideIcon; tile: string; hero: string; ink: string; soft: string };

const S = (icon: LucideIcon, color: string, hero: string, ink: string, soft: string): SubjectStyle => ({
  icon,
  tile: color,
  hero,
  ink,
  soft,
});

const RULES: [RegExp, SubjectStyle][] = [
  [/cardi|heart|coronary|ecg|dysrhythm|hypertens|vascular|\bmi\b|shock/i, S(HeartPulse, "bg-rose-500/12 text-rose-600 dark:text-rose-400", "from-[#b91c1c] to-[#e11d48]", "text-[#b91c1c] dark:text-rose-400", "bg-rose-500/8")],
  [/respir|lung|airway|asthma|copd|pneumon|oxygen|abg|breath/i, S(Wind, "bg-teal-500/12 text-teal-600 dark:text-teal-400", "from-[#0f766e] to-[#0891b2]", "text-[#0f766e] dark:text-teal-400", "bg-teal-500/8")],
  [/neuro|brain|stroke|seizure|psychosocial|mental|psych/i, S(Brain, "bg-violet-500/12 text-violet-600 dark:text-violet-400", "from-[#6d28d9] to-[#9333ea]", "text-[#6d28d9] dark:text-violet-400", "bg-violet-500/8")],
  [/endocr|diabet|thyroid|insulin|adrenal|dka|siadh/i, S(Syringe, "bg-amber-500/12 text-amber-600 dark:text-amber-400", "from-[#b45309] to-[#d97706]", "text-[#b45309] dark:text-amber-400", "bg-amber-500/8")],
  [/renal|kidney|urinar|fluid|electrolyte|sodium|potassium|calcium|magnes/i, S(Droplets, "bg-sky-500/12 text-sky-600 dark:text-sky-400", "from-[#0369a1] to-[#0284c7]", "text-[#0369a1] dark:text-sky-400", "bg-sky-500/8")],
  [/pharma|parenteral|drug|medicat|dosage/i, S(Pill, "bg-fuchsia-500/12 text-fuchsia-600 dark:text-fuchsia-400", "from-[#a21caf] to-[#c026d3]", "text-[#a21caf] dark:text-fuchsia-400", "bg-fuchsia-500/8")],
  [/matern|newborn|pregnan|obstet|labor|child|pediat|infant|growth/i, S(Baby, "bg-pink-500/12 text-pink-600 dark:text-pink-400", "from-[#be185d] to-[#db2777]", "text-[#be185d] dark:text-pink-400", "bg-pink-500/8")],
  [/safety|infection|isolation|precaution/i, S(ShieldCheck, "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400", "from-[#047857] to-[#059669]", "text-[#047857] dark:text-emerald-400", "bg-emerald-500/8")],
  [/management|leadership|delegat|priorit/i, S(Users, "bg-blue-500/12 text-blue-600 dark:text-blue-400", "from-[#1e3a8a] to-[#2563eb]", "text-[#1d4ed8] dark:text-blue-400", "bg-blue-500/8")],
  [/musculo|bone|fracture|orthop/i, S(Bone, "bg-stone-500/12 text-stone-600 dark:text-stone-300", "from-[#57534e] to-[#78716c]", "text-[#57534e] dark:text-stone-300", "bg-stone-500/8")],
  [/basic care|comfort|hygiene|mobility|nutrition/i, S(Bed, "bg-orange-500/12 text-orange-600 dark:text-orange-400", "from-[#c2410c] to-[#ea580c]", "text-[#c2410c] dark:text-orange-400", "bg-orange-500/8")],
  [/risk|lab|diagnost|complication/i, S(Activity, "bg-indigo-500/12 text-indigo-600 dark:text-indigo-400", "from-[#3730a3] to-[#4f46e5]", "text-[#4338ca] dark:text-indigo-400", "bg-indigo-500/8")],
  [/physiolog|adaptation|med-surg|adult/i, S(Stethoscope, "bg-indigo-500/12 text-indigo-600 dark:text-indigo-400", "from-[#312e81] to-[#4338ca]", "text-[#4338ca] dark:text-indigo-400", "bg-indigo-500/8")],
  [/health promotion|maintenance|prevent|immuni/i, S(HeartPulse, "bg-rose-500/12 text-rose-600 dark:text-rose-400", "from-[#9f1239] to-[#e11d48]", "text-[#be123c] dark:text-rose-400", "bg-rose-500/8")],
  [/case|clinical judgment/i, S(FlaskConical, "bg-cyan-500/12 text-cyan-600 dark:text-cyan-400", "from-[#155e75] to-[#0891b2]", "text-[#0e7490] dark:text-cyan-400", "bg-cyan-500/8")],
];

const DEFAULT: SubjectStyle = S(BookOpen, "bg-accent-subtle text-accent", "from-[#0b2447] to-[#1b5ea8]", "text-accent", "bg-accent-subtle/60");

/** Style for the first matching text (title first, then subject / topic names). */
export function subjectStyle(...texts: (string | null | undefined)[]): SubjectStyle {
  for (const t of texts) {
    if (!t) continue;
    const hit = RULES.find(([re]) => re.test(t));
    if (hit) return hit[1];
  }
  return DEFAULT;
}
