import Link from "next/link";
import { and, eq, sql } from "drizzle-orm";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  ClipboardCheck,
  FlaskConical,
  GraduationCap,
  Layers,
  LineChart,
  LockKeyhole,
  Play,
  ShieldCheck,
  Sparkles,
  Timer,
} from "lucide-react";
import { EXAM_CATEGORIES, EXAMS } from "@/lib/seed/catalog";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { caseStudies, exams, questions, taxonomy } from "@/lib/db/schema";
import { startFreeTrialAction } from "@/app/(auth)/actions";
import { MedicalFigure } from "@/components/medical-figure";
import { getTestimonials } from "@/lib/testimonials";

export const metadata = {
  title: "NCLEX-RN Preparation Platform · QREXq",
  description:
    "An NCLEX-RN question bank, NGN case studies, a five-hour CAT readiness examination and clear study analytics. Start with 7 days of free access — no card required.",
};

const fmt = (n: number) => n.toLocaleString("en-US");

const CLIENT_NEEDS = [
  { name: "Management of Care", weight: 18 },
  { name: "Pharmacological & Parenteral Therapies", weight: 16 },
  { name: "Physiological Adaptation", weight: 14 },
  { name: "Safety & Infection Control", weight: 13 },
  { name: "Reduction of Risk Potential", weight: 12 },
  { name: "Health Promotion & Maintenance", weight: 9 },
  { name: "Psychosocial Integrity", weight: 9 },
  { name: "Basic Care & Comfort", weight: 9 },
];

const FEATURES = [
  {
    icon: BrainCircuit,
    title: "A five-hour CAT readiness exam",
    text: "85–150 adaptive items selected from your last answer, with a realistic NCLEX layout, timer and a full score report at the end.",
  },
  {
    icon: ClipboardCheck,
    title: "Question bank that explains everything",
    text: "Every item has the correct answer, why each distractor is wrong, a priority action, safety point and test-taking strategy.",
  },
  {
    icon: FlaskConical,
    title: "NGN case studies",
    text: "Multi-step clinical judgment cases with nurses' notes, orders, labs, vitals and progressive exhibits.",
  },
  {
    icon: BookOpen,
    title: "Organized lessons & cheat sheets",
    text: "Every subject, system and topic mapped, with concise guides and one-page cheat sheets so revision has a clear order instead of a random scroll.",
  },
  {
    icon: Layers,
    title: "Spaced-repetition flashcards",
    text: "Leitner-box review keeps high-yield facts in rotation and shows you exactly when each card is due.",
  },
  {
    icon: LineChart,
    title: "Analytics that find the gaps",
    text: "See accuracy by client need, body system and topic, then get a practical seven-day plan built from your misses.",
  },
];

const HOW = [
  { n: "1", title: "Start free in seconds", text: "One click opens a 7-day study pass with every course and exam unlocked. No card, no setup." },
  { n: "2", title: "Learn and practice", text: "Work the topic library, lessons, flashcards and tutor-mode questions at your own pace." },
  { n: "3", title: "Sit the readiness exam", text: "Take the five-hour adaptive exam, read the report, and follow the next-step plan until test day." },
];

const FAQ = [
  {
    q: "What does the 7-day free study pass include?",
    a: "The free pass unlocks every course, question, NGN case study, lesson, flashcard, cheat sheet, mock exam and the full 85–150 item readiness examination. You do not need a payment card to start.",
  },
  {
    q: "Is the readiness exam really 85 to 150 questions?",
    a: "Yes. It is a computerized adaptive test with an 85-item minimum, a 150-item maximum and a five-hour clock. The engine stops once the ability estimate is stable or when the item cap is reached.",
  },
  {
    q: "Does it look like the real NCLEX?",
    a: "The readiness screen uses a neutral, distraction-free layout, a fixed header with candidate name and timer, one question at a time, and no feedback until you submit. It is an educational simulation, not the official NCSBN delivery system.",
  },
  {
    q: "Can I explore a different exam course?",
    a: "Yes. Choose any course from the catalogue below and start your free pass directly in that course. Nursing, medical, dental, pharmacy, PA, English, college and professional exams are all available.",
  },
  {
    q: "What happens when the free pass ends?",
    a: "Lessons, cheat sheets and a daily practice allowance stay free. Timed readiness exams, mock exams and full assessments need a plan. An administrator can also extend access.",
  },
];

export default async function LandingPage() {
  const user = await getCurrentUser();
  const testimonials = await getTestimonials({ publishedOnly: true }).catch(() => []);

  const [nclex] = await db.select({ id: exams.id }).from(exams).where(eq(exams.slug, "nclex-rn")).limit(1);
  const [[liveQuestions], caseRows, [topicRow]] = await Promise.all([
    db
      .select({ n: sql<number>`count(*)::int` })
      .from(questions)
      .innerJoin(exams, eq(exams.id, questions.examId))
      .where(and(eq(exams.slug, "nclex-rn"), eq(questions.status, "published"))),
    nclex
      ? db
          .select({ n: sql<number>`count(*)::int` })
          .from(caseStudies)
          .where(and(eq(caseStudies.examId, nclex.id), eq(caseStudies.status, "published")))
      : Promise.resolve([{ n: 0 }]),
    db.select({ n: sql<number>`count(*)::int` }).from(taxonomy).where(eq(taxonomy.kind, "topic")),
  ]);

  const nclexQuestions = Number(liveQuestions?.n ?? 0);
  const nclexCases = Number(caseRows[0]?.n ?? 0);
  const visibleExams = EXAMS;
  const totalTopics = Number(topicRow?.n ?? 0);
  const categories = EXAM_CATEGORIES.map((cat) => ({
    ...cat,
    exams: visibleExams.filter((e) => e.category === cat.slug),
  })).filter((c) => c.exams.length > 0);

  const startFree = (examSlug?: string, label = "START STUDY FREE") => (
    <form action={startFreeTrialAction}>
      {examSlug && <input type="hidden" name="examSlug" value={examSlug} />}
      <button
        type="submit"
        className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide text-[#1a1302] shadow-[0_10px_30px_-10px_rgba(251,191,36,.65)] transition hover:-translate-y-0.5 hover:bg-amber-300 sm:w-auto"
      >
        {label}
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
      </button>
    </form>
  );

  return (
    <div className="min-h-screen bg-[#f7f9fc] text-[#0d1b2e]">
      {/* Sticky header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0b2a4a] text-white">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span>
              QREXq
              <span className="ml-2 hidden rounded-full bg-[#1b5ea8]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1b5ea8] sm:inline">
                NCLEX Prep
              </span>
            </span>
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
            <a href="#readiness" className="hover:text-[#0b2a4a]">Readiness exam</a>
            <a href="#features" className="hover:text-[#0b2a4a]">Features</a>
            <a href="#courses" className="hover:text-[#0b2a4a]">Courses</a>
            <a href="#faq" className="hover:text-[#0b2a4a]">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            {user ? (
              <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-xl bg-[#0b2a4a] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#123a6b]">
                My dashboard <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <>
                <Link href="/login" className="hidden rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50 sm:inline-block">
                  Sign in
                </Link>
                <a href="#start" className="rounded-xl bg-[#1b5ea8] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#164d8a]">
                  Start free
                </a>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#071a33] text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_80%_0%,rgba(59,130,246,.28),transparent_60%),radial-gradient(50%_50%_at_10%_90%,rgba(14,116,144,.18),transparent_70%)]" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:pb-24 lg:pt-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-cyan-200">
              <Sparkles className="h-3.5 w-3.5" />
              Built for the 2026 NCLEX-RN test plan
            </span>
            <h1 className="mt-5 text-[2.6rem] font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-6xl">
              NCLEX-RN
              <span className="block text-[#8ec5ff]">Preparation Platform</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Pass the NCLEX with a complete preparation system: an adaptive five-hour readiness exam, {fmt(nclexQuestions)}+
              exam-style questions, NGN case studies, organized lessons and analytics that turn every miss into a next step.
            </p>
            <div id="start" className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              {user ? (
                <Link href="/dashboard" className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide text-[#1a1302] hover:bg-amber-300">
                  Continue studying <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                startFree(undefined, "START STUDY FREE")
              )}
              <a href="#readiness" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/10">
                <Play className="h-4 w-4" />
                See the readiness exam
              </a>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> 7 days free</span>
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-400" /> No card required</span>
              <span className="inline-flex items-center gap-1.5"><LockKeyhole className="h-4 w-4 text-emerald-400" /> Cancel anytime</span>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {[
                [fmt(nclexQuestions), "NCLEX-RN questions"],
                [String(nclexCases), "NGN case studies"],
                ["85–150", "CAT exam items"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="text-2xl font-extrabold tracking-tight text-white">{v}</dt>
                  <dd className="mt-0.5 text-[11px] leading-tight text-slate-400">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Exam screen preview */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white text-slate-900 shadow-[0_35px_90px_-25px_rgba(0,0,0,.7)]">
              <div className="flex items-center justify-between bg-[#0b2a4a] px-4 py-2.5 text-[11px] font-semibold text-white">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  NCLEX-RN Readiness Examination
                </span>
                <span className="flex items-center gap-1.5 rounded bg-white/10 px-2 py-0.5 font-mono">
                  <Timer className="h-3 w-3" /> 04:52:18
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-200 bg-[#f4f7fb] px-4 py-1.5 text-[10px] font-semibold text-slate-500">
                <span>Candidate · Alex R.</span>
                <span>Item 42 of 85–150</span>
              </div>
              <div className="space-y-3 p-4 text-[11px] leading-relaxed sm:p-5">
                <div className="flex gap-2">
                  <span className="mt-0.5 text-[#1b5ea8]">▶</span>
                  <p className="font-semibold">
                    A client with atrial fibrillation is admitted with palpitations. Which ECG finding should the nurse expect?
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#fffaf8] p-2">
                  <MedicalFigure figureKey="ecg-atrial-fibrillation" compact />
                </div>
                <div className="space-y-1.5">
                  {[
                    "Irregularly irregular rhythm with no distinct P waves",
                    "Regular rhythm with sawtooth flutter waves",
                    "Wide QRS complexes with no visible P waves",
                  ].map((o, i) => (
                    <div key={o} className={`flex items-start gap-2 rounded-lg border px-2.5 py-2 ${i === 0 ? "border-[#1b5ea8] bg-[#eaf2fb]" : "border-slate-200"}`}>
                      <span className={`mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border text-[8px] font-bold ${i === 0 ? "border-[#1b5ea8] bg-[#1b5ea8] text-white" : "border-slate-300 text-slate-400"}`}>
                        {String.fromCharCode(65 + i)}
                      </span>
                      {o}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 bg-[#f4f7fb] px-4 py-2 text-[10px] font-bold text-slate-500">
                <span className="rounded bg-white px-2 py-0.5 ring-1 ring-slate-200">Calculator</span>
                <span className="rounded bg-[#0b2a4a] px-3 py-1 text-white">Next →</span>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-3 hidden w-[240px] rounded-2xl border border-white/15 bg-[#0d2745]/95 p-4 shadow-2xl backdrop-blur sm:block">
              <div className="flex items-center justify-between text-[10px] font-semibold text-slate-300">
                <span>Readiness estimate</span>
                <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-emerald-300">On track</span>
              </div>
              <div className="mt-2 flex items-end gap-2">
                <span className="text-3xl font-extrabold tracking-tight text-white">78%</span>
                <span className="pb-1 text-[10px] text-slate-400">pass likelihood</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-emerald-500 to-cyan-300" />
              </div>
              <p className="mt-2 text-[9px] leading-snug text-slate-500">Sample report. Practice estimate only.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Candidate dashboard shortcuts */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          <div className="mb-3 flex items-end justify-between gap-3">
            <h2 className="text-sm font-extrabold uppercase tracking-[0.12em] text-slate-500">Everything in your study dashboard</h2>
            <span className="hidden text-[11px] text-slate-400 sm:block">Open any module during the free pass</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
            {[
              ["Start Studying", "Learn", "/exam/nclex-rn/learn"],
              ["Practice Questions", "Bank", "/exam/nclex-rn/create"],
              ["Readiness Examination", "85–150", "/exam/nclex-rn/assessments"],
              ["Subject-wise Tests", "Units", "/exam/nclex-rn/learn"],
              ["CAT Simulator", "5 hours", "/exam/nclex-rn/assessments"],
              ["Performance Analytics", "Reports", "/exam/nclex-rn/analytics"],
              ["Study Progress", "Streak", "/dashboard"],
            ].map(([label, tag, href]) => (
              <a key={label} href={user ? href : "#start"} className="group rounded-xl border border-slate-200 bg-[#fbfcfe] p-3 transition hover:-translate-y-0.5 hover:border-[#1b5ea8]/40 hover:shadow-sm">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1b5ea8]/10 text-[#1b5ea8]"><BookOpen className="h-3.5 w-3.5" /></span>
                <span className="mt-2 block text-[11px] font-bold leading-tight">{label}</span>
                <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-wide text-slate-400">{tag}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-7 sm:px-6 md:grid-cols-4">
          {[
            [fmt(totalTopics), "mapped syllabus topics"],
            [String(visibleExams.length), "exam courses"],
            ["8", "NCLEX client-needs areas"],
            ["7 days", "free full access"],
          ].map(([v, l]) => (
            <div key={l} className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1b5ea8]/10 text-[#1b5ea8]">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <div>
                <div className="text-xl font-extrabold tracking-tight">{v}</div>
                <div className="text-[11px] font-medium text-slate-500">{l}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Readiness exam */}
      <section id="readiness" className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1b5ea8]">The real thing, simulated</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              A readiness examination that behaves like exam day.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              The CAT engine selects every question from your previous response. It covers all eight client-needs categories,
              never stops before 85 items and caps at 150. The five-hour clock and neutral exam chrome are designed to build
              stamina and reduce surprises.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                ["85–150 adaptive items", "A minimum of 85, a maximum of 150, and an ability estimate updated after every answer."],
                ["Five-hour exam clock", "A fixed countdown, item counter and candidate header with no distractions."],
                ["NGN-ready item formats", "Single best answer, SATA, matrix, bow-tie, cloze, highlight, trend and calculation items."],
                ["A report you can act on", "Pass likelihood, client-need breakdown, strongest and weakest areas and a seven-day plan."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <div className="text-sm font-bold">{t}</div>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-500">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
            {!user && <div className="mt-7">{startFree(undefined, "TRY THE EXAM FREE")}</div>}
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_20px_60px_-35px_rgba(15,23,42,.35)] sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Sample readiness report</div>
                <div className="mt-1 text-lg font-extrabold">NCLEX-RN Readiness Examination</div>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-700">On track</span>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                ["78%", "Pass likelihood"],
                ["142", "Adaptive items"],
                ["72%", "Correct"],
              ].map(([v, l]) => (
                <div key={l} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="text-xl font-extrabold tabular-nums">{v}</div>
                  <div className="text-[10px] font-medium text-slate-500">{l}</div>
                </div>
              ))}
            </div>
            <div className="mt-5 space-y-3">
              {CLIENT_NEEDS.slice(0, 5).map((c, i) => {
                const value = [86, 61, 74, 92, 68][i]!;
                return (
                  <div key={c.name}>
                    <div className="mb-1 flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-slate-600">{c.name}</span>
                      <span className={`font-bold tabular-nums ${value >= 75 ? "text-emerald-600" : "text-amber-600"}`}>{value}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div className={`h-full rounded-full ${value >= 75 ? "bg-emerald-500" : "bg-amber-500"}`} style={{ width: `${value}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-5 rounded-xl bg-[#f1f6fd] p-3 text-[11px] leading-relaxed text-slate-600">
              <strong className="text-[#0b2a4a]">Next step:</strong> your lowest area is Pharmacological &amp; Parenteral Therapies.
              The seven-day plan starts with medication safety and dosage calculation drills.
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1b5ea8]">Everything in one place</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Built to replace the scattered study pile.</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              One system for learning, practice, exam simulation and review, with the same question, explanation and image
              everywhere.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="group rounded-2xl border border-slate-200 bg-[#fbfcfe] p-5 transition hover:-translate-y-0.5 hover:border-[#1b5ea8]/40 hover:shadow-md">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1b5ea8]/10 text-[#1b5ea8]">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client needs */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1b5ea8]">The blueprint, organized</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Every client-needs category, mapped and weighted.</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              The question bank, readiness exam and analytics all use the same blueprint weights. You can see where you stand
              in each area instead of guessing from one overall percentage.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              {["Management of Care", "Safety", "Pharmacology", "Physiological Adaptation", "Psychosocial", "Health Promotion"].map((t) => (
                <span key={t} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-600">{t}</span>
              ))}
            </div>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {CLIENT_NEEDS.map((c) => (
              <div key={c.name} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
                <span className="text-sm font-semibold text-slate-700">{c.name}</span>
                <span className="shrink-0 rounded-full bg-[#1b5ea8]/10 px-2.5 py-0.5 text-xs font-extrabold tabular-nums text-[#1b5ea8]">
                  {c.weight}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-slate-200 bg-[#0b2a4a] text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8ec5ff]">How it works</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">From first click to test day.</h2>
            </div>
            <p className="max-w-md text-sm text-slate-300">
              You do not need to configure anything. The free pass starts with a complete NCLEX-RN course, then you choose how
              to study.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {HOW.map((s) => (
              <div key={s.n} className="rounded-2xl border border-white/10 bg-white/[0.05] p-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8ec5ff] text-sm font-extrabold text-[#071a33]">{s.n}</div>
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials (managed in Admin → Testimonials; hidden when there are none) */}
      {testimonials.length > 0 && (
        <section id="testimonials" className="bg-[#f6f8fc]">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-[#1b5ea8]">Learner stories</p>
            <h2 className="mt-3 text-center text-3xl font-extrabold tracking-tight sm:text-4xl">What learners say</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t, i) => (
                <figure key={t.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex gap-0.5 text-amber-500" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }, (_, k) => (
                      <svg key={k} viewBox="0 0 20 20" className={`h-4 w-4 ${k < t.rating ? "fill-current" : "fill-slate-200"}`} aria-hidden>
                        <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-slate-700">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full text-sm font-bold text-white" style={{ background: ["#2563eb", "#7c3aed", "#059669", "#db2777", "#d97706", "#0891b2"][i % 6] }}>
                      {t.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase()}
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-slate-900">{t.name}</span>
                      {t.role && <span className="block text-xs text-slate-500">{t.role}</span>}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Courses */}
      <section id="courses" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1b5ea8]">Choose your course</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">One free pass. Every available course.</h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              Start in NCLEX-RN or explore any other examination module. Your free pass applies to the whole catalogue.
            </p>
          </div>
          <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600">
            {visibleExams.length} courses · {fmt(totalTopics)} topics
          </span>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {categories.map((cat) => (
            <div key={cat.slug} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-base font-extrabold">{cat.name}</h3>
                <span className="text-[11px] font-medium text-slate-400">{cat.exams.length} exams</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">{cat.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {cat.exams.map((e) => {
                  const label = e.shortName;
                  return user ? (
                    <Link key={e.slug} href={`/exam/${e.slug}`} className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:border-[#1b5ea8]/40 hover:bg-[#eef5fd] hover:text-[#1b5ea8]">
                      {label}
                    </Link>
                  ) : (
                    <form key={e.slug} action={startFreeTrialAction}>
                      <input type="hidden" name="examSlug" value={e.slug} />
                      <button type="submit" className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:border-[#1b5ea8]/40 hover:bg-[#eef5fd] hover:text-[#1b5ea8]" title={`Start a free pass in ${e.name}`}>
                        {label}
                      </button>
                    </form>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {!user && (
          <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-2xl border border-amber-300/70 bg-amber-50 px-5 py-4 sm:flex-row">
            <p className="text-sm font-semibold text-amber-950">
              Every course above is included in the 7-day free study pass. No card, no setup.
            </p>
            {startFree(undefined, "START STUDY FREE")}
          </div>
        )}
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
          <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-[#1b5ea8]">Questions</p>
          <h2 className="mt-3 text-center text-3xl font-extrabold tracking-tight sm:text-4xl">Before you start</h2>
          <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200">
            {FAQ.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold">
                  {f.q}
                  <span className="text-lg leading-none text-slate-400 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#071a33] px-6 py-12 text-white sm:px-12 sm:py-14">
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#3b82f6]/20 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-200">
                <Sparkles className="h-3.5 w-3.5" /> 7-day study pass
              </div>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Start studying free today.</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Open the full NCLEX-RN course, sit the five-hour readiness examination and see exactly where you stand. Upgrade
                only if it helps.
              </p>
            </div>
            <div className="w-full max-w-xs space-y-2">
              {!user ? startFree(undefined, "START STUDY FREE") : (
                <Link href="/dashboard" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide text-[#1a1302] hover:bg-amber-300">
                  Open my dashboard <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              <p className="text-center text-[10px] text-slate-400">No payment details · full access for 7 days</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-4 py-10 text-xs text-slate-500 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#0b2a4a]">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#0b2a4a] text-white">
                <GraduationCap className="h-4 w-4" />
              </span>
              QREXq
            </div>
            <p className="leading-relaxed">
              Independent educational preparation platform. Not affiliated with or endorsed by NCSBN, NCLEX, Pearson VUE, NBME,
              USMLE, IELTS partners, OET, ETS, AAMC, ADA, NABP, NCCPA, College Board, ACT, GMAC or AICPA. All practice content is
              original writing for study purposes.
            </p>
          </div>
          <nav aria-label="Legal" className="flex shrink-0 flex-wrap gap-5 font-semibold text-slate-600">
            <Link href="/privacy" className="hover:text-[#0b2a4a]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#0b2a4a]">Terms &amp; Conditions</Link>
            <Link href="/login" className="hover:text-[#0b2a4a]">Sign in</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
