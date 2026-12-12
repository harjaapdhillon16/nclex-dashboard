import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { and, eq, isNull, sql } from "drizzle-orm";
import { ArrowLeft, Calculator, CheckCircle2, Clock, Flag, FlaskConical, Gauge, Layers3, Lock, MousePointerClick, ShieldCheck, Timer } from "lucide-react";
import { db } from "@/lib/db";
import { exams, questions } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { getAccess, getReadinessConfig } from "@/lib/access";
import { CAT_EXAM_COUNT, catExamTitle, isCatExamNumber, isFreeCatExam } from "@/lib/cat-exams";
import { StartCatForm } from "./start-form";

export const metadata = { title: "Before you begin · Readiness exam" };

export default async function CatStartPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ n?: string }> }) {
  const { slug } = await params;
  const n = Number((await searchParams).n);
  const user = await requireUser();
  if (!isCatExamNumber(n)) notFound();
  if (!isFreeCatExam(n) && !(await getAccess(user)).hasFullAccess) redirect("/plans?locked=readiness");
  const [exam] = await db.select().from(exams).where(eq(exams.slug, slug)).limit(1);
  if (!exam) notFound();
  const readiness = await getReadinessConfig();
  // Each exam draws standalone items from its own slice of the bank (question id mod 6).
  const [{ bankSize }] = await db
    .select({ bankSize: sql<number>`count(*)::int` })
    .from(questions)
    .where(and(eq(questions.examId, exam.id), eq(questions.status, "published"), isNull(questions.caseStudyId), sql`${questions.id} % ${CAT_EXAM_COUNT} = ${n - 1}`));
  const hours = readiness.minutes / 60;

  const rules = [
    { icon: Layers3, title: `${readiness.min} to ${readiness.max} items`, text: "The exam never ends before the minimum and never runs past the maximum. About 15 of the items are unscored pretest questions mixed in without warning, just like the real exam." },
    { icon: Gauge, title: "It adapts to you", text: "Each item is chosen from your previous answers and your estimated ability. A hard item usually means you are doing well." },
    { icon: ShieldCheck, title: "Three case studies", text: "Three NGN unfolding case studies (six linked items each) open the exam. New information appears as you move through each case." },
    { icon: Lock, title: "No going back, no counter", text: "Once you submit an answer it is final: you cannot return to an earlier item or change a response. Just like the real exam, the screen never shows which item you are on or how many remain." },
    { icon: MousePointerClick, title: "No feedback until the end", text: "Right and wrong are never shown during the exam. Your full report with rationales appears after it finishes." },
    { icon: Flag, title: "When it stops", text: `Once ${readiness.min} items are done, it stops as soon as you are clearly above or below the passing standard (95% confidence), at ${readiness.max} items, or when the clock runs out.` },
    { icon: Timer, title: `${hours} hours on the clock`, text: "The clock starts now and does not pause. You may step away briefly, but time keeps running, and the exam submits itself at zero." },
    { icon: Calculator, title: "Tools", text: "A calculator and the lab values reference are available from the toolbar, as on the real exam." },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link href={`/exam/${slug}/assessments`} className="inline-flex items-center gap-1.5 text-xs font-medium muted hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" />
        CAT Readiness Exams
      </Link>

      <header className="relative overflow-hidden rounded-3xl border border-[#1b5ea8]/30 bg-gradient-to-br from-[#0b2447] via-[#123a6b] to-[#1b5ea8] p-6 text-white sm:p-8">
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#7fb3ff]/15 blur-2xl" />
        <div className="relative space-y-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9cc4ff]">Before you begin</span>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{catExamTitle(n)}</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-white/75">
            This is a full simulation of the NCLEX-RN testing experience. Take a minute to read how it works, then settle in somewhere quiet. Plan for up to {hours} hours.
          </p>
        </div>
      </header>

      <section className="grid gap-3 sm:grid-cols-2" aria-label="Exam rules">
        {rules.map((r) => (
          <div key={r.title} className="panel flex gap-3 p-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-subtle text-accent">
              <r.icon className="h-4.5 w-4.5" />
            </span>
            <div className="space-y-0.5">
              <h2 className="text-sm font-bold">{r.title}</h2>
              <p className="text-xs leading-relaxed muted">{r.text}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="panel panel-pad space-y-4">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs muted">
          <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> Up to {hours} hours</span>
          <span className="inline-flex items-center gap-1.5"><FlaskConical className="h-3.5 w-3.5" /> All eight client-needs categories</span>
          <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5" /> Report with rationales afterwards</span>
        </div>
        {bankSize < readiness.min ? (
          <p className="text-sm text-amber-700 dark:text-amber-300">This bank has {bankSize} questions; at least {readiness.min} are needed to run the exam.</p>
        ) : null}
        <StartCatForm examSlug={slug} catExam={n} count={readiness.max} minutes={readiness.minutes} disabled={bankSize < readiness.min} />
        <p className="text-[11px] leading-snug faint">
          An educational simulation of computerized adaptive testing. It is not the official NCLEX and does not use NCSBN&apos;s scoring algorithm; any pass-likelihood shown is a practice estimate, not a prediction or guarantee.
        </p>
      </section>
    </div>
  );
}
