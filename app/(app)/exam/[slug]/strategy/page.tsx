import Link from "next/link";
import { ArrowRight, Lightbulb } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { courseFor } from "../_course";

export const metadata = { title: "Study strategy" };

export default async function StudyStrategyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await requireUser();
  const c = await courseFor(slug);
  const base = `/exam/${c.slug}`;
  const tips =
    c.type === "english"
      ? [
          { title: "Practise all four skills every week", text: "Rotate Listening, Reading, Writing and Speaking so no skill falls behind.", href: `${base}/practice`, cta: "Practice sets" },
          { title: "Write one timed task every two days", text: "Use the band descriptors to check task response, coherence, vocabulary and grammar.", href: `${base}/practice`, cta: "Start a set" },
          { title: "Build vocabulary in small daily doses", text: "Ten new words a day, reviewed with spaced repetition, beats a weekly cram.", href: `${base}/flashcards`, cta: "Flashcards" },
          { title: "Take a full mock test every week", text: "Sit it in one go under exam timing, then review every mistake.", href: `${base}/practice?full=1`, cta: "Mock tests" },
        ]
      : [
          { title: "Start with your weakest subject", text: "Check Performance, pick the lowest subject and study it first while you are fresh.", href: `${base}/analytics`, cta: "See performance" },
          { title: "Do 10 unused questions every day", text: "Small daily sets in study mode, reading every rationale, build steady progress.", href: `${base}/create`, cta: "Create a test" },
          {
            title: c.type === "coursework" ? "Take a quiz after every chapter" : "Take one full-length test every week",
            text: c.type === "coursework" ? "Quizzing right after you study fixes the material in memory." : `Sit it under real ${c.shortName} timing to build stamina and pacing.`,
            href: c.type === "coursework" ? `${base}/practice` : `${base}/practice?full=1`,
            cta: c.type === "coursework" ? "Quizzes" : "Full-length tests",
          },
          { title: "Review every wrong answer", text: "Read why the right answer is right and why yours was wrong; save tricky ones to revisit.", href: `${base}/review`, cta: "Question bank" },
        ];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Study Strategy</h1>
        <p className="text-sm muted">How to prepare for the {c.name}, step by step.</p>
      </header>
      <ol className="space-y-3">
        {tips.map((t, i) => (
          <li key={t.title} className="panel flex flex-wrap items-center gap-4 px-5 py-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-subtle text-sm font-bold text-accent">{i + 1}</span>
            <div className="min-w-0 flex-1 space-y-0.5">
              <h2 className="text-base font-bold">{t.title}</h2>
              <p className="text-xs muted">{t.text}</p>
            </div>
            <Link href={t.href} className="btn btn-secondary btn-sm">
              {t.cta} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </li>
        ))}
      </ol>
      <p className="flex items-center gap-2 text-xs muted">
        <Lightbulb className="h-3.5 w-3.5 text-accent" /> Want a day-by-day plan? <Link href={`${base}/schedule`} className="font-semibold text-accent underline">Create your study schedule</Link>.
      </p>
    </div>
  );
}
