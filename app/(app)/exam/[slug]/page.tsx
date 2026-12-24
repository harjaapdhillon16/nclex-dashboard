import Link from "next/link";
import { publishedPapers } from "@/lib/papers";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { Activity, ArrowRight, BarChart3, Bed, BookOpen, Brain, Calendar, ChevronRight, ClipboardList, FileCheck2, FileText, Flame, FlaskConical, Gauge, HeartPulse, Info, Layers, PenLine, Pill, ShieldCheck, Stethoscope, Target, Users, Video, type LucideIcon } from "lucide-react";
import { db } from "@/lib/db";
import { enrollments, examCategories, exams } from "@/lib/db/schema";
import { getAccess, PREMIUM_TEST_KINDS } from "@/lib/access";
import { examMenuType } from "@/components/exam-menu";
import { CourseDashboard } from "./_course-dashboard";
import { syllabusSubjects } from "@/lib/syllabus";
import { requireUser } from "@/lib/auth";
import { startCustomTestAction } from "../../actions";
import { examAnalytics } from "@/lib/tests";
import { estimate } from "@/lib/scoring";
import { STAGE_LABEL, STAGE_STYLE, daysUntil, getLearningPath, pct, type Unit } from "@/lib/learning-path";
import type { ScoringModel } from "@/lib/seed/catalog";
import { Bar, Donut, SectionHeading, accTone } from "./_ui";
import { PASTEL, solidFor } from "@/lib/pastel";

const LEVEL_TEXT = {
  strong: "text-emerald-600 dark:text-emerald-400",
  moderate: "text-amber-600 dark:text-amber-400",
  weak: "text-rose-600 dark:text-rose-400",
} as const;

/** A recognisable icon per NCLEX client-needs subject, on a solid colour tile; anything else gets a book. */
const SUBJECT_ICONS: [RegExp, LucideIcon, string][] = [
  [/management|leadership|delegat/i, Users, "#6d5bd0"],
  [/safety|infection/i, ShieldCheck, "#c4573a"],
  [/pharma|parenteral|drug/i, Pill, "#2b8a63"],
  [/psychosocial|mental/i, Brain, "#c2457a"],
  [/physiolog/i, Stethoscope, "#3471c4"],
  [/basic care|comfort/i, Bed, "#d08a1e"],
  [/health promotion|maintenance/i, HeartPulse, "#e0457b"],
  [/risk/i, Activity, "#1f8a96"],
];
function subjectIcon(name: string, i: number): [LucideIcon, string] {
  const hit = SUBJECT_ICONS.find(([re]) => re.test(name));
  return hit ? [hit[1], hit[2]] : [BookOpen, solidFor(i)];
}

/** One compact row: soft icon tile, title and caption, chevron. */
function LinkRow({ href, icon: Icon, title, sub, tone }: { href: string; icon: LucideIcon; title: string; sub: string; tone: string }) {
  return (
    <Link href={href} className="panel group flex items-center gap-3 px-4 py-3 transition hover:-translate-y-px hover:border-accent/50 hover:shadow-sm">
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tone}`}>
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-semibold leading-tight">{title}</span>
        <span className="block truncate text-xs muted">{sub}</span>
      </span>
      <ChevronRight className="h-5 w-5 muted transition group-hover:translate-x-0.5 group-hover:text-accent" />
    </Link>
  );
}

/** A coloured quick-action tile, like a sticky note. */
function Tile({ tone, icon: Icon, title, sub, className = "" }: { tone: string; icon: LucideIcon; title: string; sub: string; className?: string }) {
  return (
    <span className={`group relative flex h-full min-h-[118px] flex-col justify-between overflow-hidden rounded-2xl p-4 text-left transition hover:-translate-y-0.5 hover:shadow-lg sm:p-5 ${tone} ${className}`}>
      <span>
        <span className="block text-base font-bold leading-tight sm:text-lg">{title}</span>
        <span className="mt-2 block text-[13px] leading-snug opacity-75">{sub}</span>
      </span>
      <span className="mt-3 flex items-center justify-between">
        <Icon className="h-5 w-5 opacity-60" />
        <ArrowRight className="h-4 w-4 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-70" />
      </span>
    </span>
  );
}

export default async function ExamHomePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [user, [row]] = await Promise.all([
    requireUser(),
    db
      .select({ exam: exams, categorySlug: examCategories.slug, categoryName: examCategories.name })
      .from(exams)
      .innerJoin(examCategories, eq(examCategories.id, exams.categoryId))
      .where(eq(exams.slug, slug))
      .limit(1),
  ]);
  if (!row) notFound();
  const { exam } = row;

  const [[enrollment], stats, path, papers] = await Promise.all([
    db.select().from(enrollments).where(and(eq(enrollments.userId, user.id), eq(enrollments.examId, exam.id))).limit(1),
    examAnalytics(user.id, exam.id),
    getLearningPath(user.id, exam),
    publishedPapers(exam.id),
  ]);
  // Opening a course enrols you in it so progress is tracked from the first question.
  if (!enrollment) {
    await db
      .insert(enrollments)
      .values({ userId: user.id, examId: exam.id, dailyGoal: user.dailyGoal, targetDate: user.targetExamDate })
      .onConflictDoNothing();
  }

  const { units, totals, nextStep, bank } = path;

  const est = estimate(exam.scoring as ScoringModel, stats.accuracy || 0, {
    difficultyWeighted: stats.readiness || stats.accuracy || 0,
  });

  const dailyGoal = enrollment?.dailyGoal ?? user.dailyGoal ?? 50;
  const dailyPct = Math.min(100, Math.round((stats.today / Math.max(1, dailyGoal)) * 100));
  const targetDateStr = enrollment?.targetDate ?? user.targetExamDate;
  const paperCount = papers.length;
  const daysUntilTarget = daysUntil(targetDateStr);

  const started = totals.attempts > 0;
  const used = bank.correct + bank.incorrect + bank.omitted;

  // Weakest first among units you've touched, then the ones still to start, in blueprint order.
  const touched = units.filter((u) => u.stage !== "not_started").sort((a, b) => (a.accuracy ?? 1) - (b.accuracy ?? 1));
  const untouched = units.filter((u) => u.stage === "not_started");
  const rankedUnits: Unit[] = [...touched, ...untouched];

  const recent = stats.recentTests.slice(0, 3);

  // Every course except NCLEX-RN and NCLEX-PN uses the prototype's course dashboard.
  if (exam.slug !== "nclex-rn" && exam.slug !== "nclex-pn") {
    const [access, subjects] = await Promise.all([getAccess(user), syllabusSubjects(exam.id, user.id)]);
    const syllabus = subjects.reduce((a, s) => ({ topics: a.topics + s.topics, notes: a.notes + s.notes, studied: a.studied + s.studied }), { topics: 0, notes: 0, studied: 0 });
    return (
      <CourseDashboard
        syllabus={syllabus.topics ? syllabus : null}
        exam={exam}
        categoryName={row.categoryName}
        type={examMenuType({ slug: exam.slug, categorySlug: row.categorySlug })}
        units={units}
        bankTotal={bank.total}
        lessons={totals.lessons + syllabus.notes}
        answered={totals.attempts}
        accuracy={stats.accuracy || 0}
        readiness={est.headline}
        daysUntilTarget={daysUntilTarget}
        hasFullAccess={access.hasFullAccess}
        premiumKinds={PREMIUM_TEST_KINDS}
        earlyAccess={path.isEarlyAccess}
        papers={papers.map((x) => ({ id: x.id, title: x.title }))}
        recent={recent.map((t) => ({ id: t.id, name: t.name, n: t.n, status: t.status }))}
      />
    );
  }
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <div className="text-xs font-semibold uppercase tracking-wider muted">{exam.shortName}</div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-[32px]">{greeting}, ready to study?</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {daysUntilTarget !== null && (
            <span className="chip">
              <Calendar className="h-3.5 w-3.5 text-accent" />
              {daysUntilTarget} days to your exam
            </span>
          )}
          {stats.streak > 0 && (
            <span className="chip">
              <Flame className="h-3.5 w-3.5 text-amber-500" />
              {stats.streak}-day streak
            </span>
          )}
        </div>
      </header>

      {path.isEarlyAccess && (
        <div className="flex gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs">
          <Info className="h-4 w-4 shrink-0 text-amber-600" />
          <p>
            <strong>Early-access course.</strong> {totals.lessons} lesson{totals.lessons === 1 ? "" : "s"} and {bank.total} practice
            question{bank.total === 1 ? "" : "s"} so far; more are being added.
          </p>
        </div>
      )}

      {/* Quick actions as colour tiles */}
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4 sm:gap-4">
        <form action={startCustomTestAction} className="col-span-2">
          <input type="hidden" name="examSlug" value={exam.slug} />
          <input type="hidden" name="kind" value="custom" />
          <input type="hidden" name="mode" value="tutor" />
          <input type="hidden" name="pool" value="unused" />
          <input type="hidden" name="count" value="5" />
          <input type="hidden" name="name" value="Daily warm-up" />
          <button type="submit" className="block h-full w-full">
            <Tile tone={PASTEL.ink} icon={Flame} title="Daily warm-up" sub="5 fresh questions to start your day" />
          </button>
        </form>
        {[
          { href: `/exam/${exam.slug}/create`, icon: PenLine, title: "Create test", sub: "Build a test from any subject", tone: PASTEL.lavender },
          { href: `/exam/${exam.slug}/assessments`, icon: Gauge, title: "Readiness exam", sub: "CAT simulation, 85 to 150 questions", tone: PASTEL.mint },
          { href: `/exam/${exam.slug}/analytics`, icon: BarChart3, title: "Performance", sub: "See if you are ready to pass", tone: PASTEL.sky },
          { href: `/exam/${exam.slug}/tests`, icon: ClipboardList, title: "Previous tests", sub: "Review past test attempts", tone: PASTEL.butter },
          { href: `/exam/${exam.slug}/flashcards`, icon: Layers, title: "Flashcards", sub: `${totals.cards} cards with spaced repetition`, tone: PASTEL.blush },
          exam.slug === "nclex-rn"
            ? { href: `/exam/${exam.slug}/topics`, icon: BookOpen, title: "Study book", sub: "Chapter-wise digital nursing notes", tone: PASTEL.sage }
            : { href: `/exam/${exam.slug}/study`, icon: Video, title: "Lessons & videos", sub: `${totals.lessons} lessons across every subject`, tone: PASTEL.sage },
        ].map((a) => (
          <Link key={a.title} href={a.href} className="block">
            <Tile tone={a.tone} icon={a.icon} title={a.title} sub={a.sub} />
          </Link>
        ))}
      </section>

      {/* The one thing to do now */}
      <section className="panel flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-accent">Your next step</div>
          <div className="text-[15px] font-bold">{nextStep.title}</div>
          <p className="line-clamp-1 text-xs muted">{nextStep.detail}</p>
        </div>
        <Link href={nextStep.href} className="btn btn-primary btn-sm shrink-0">
          {nextStep.cta}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {started && (
        <>
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {/* Question bank usage */}
            <div className="panel panel-pad space-y-4">
              <SectionHeading title="Question bank" caption={`${used} of ${bank.total} questions used`} />
              <div className="flex items-center gap-5">
                <Donut
                  segments={[
                    { label: "Correct", value: bank.correct, stroke: "stroke-emerald-500", dot: "bg-emerald-500" },
                    { label: "Incorrect", value: bank.incorrect, stroke: "stroke-rose-500", dot: "bg-rose-500" },
                    { label: "Omitted", value: bank.omitted, stroke: "stroke-amber-500", dot: "bg-amber-500" },
                  ]}
                  center={`${bank.total ? Math.round((used / bank.total) * 100) : 0}%`}
                  sub="used"
                />
                <ul className="flex-1 space-y-1.5 text-xs">
                  {[
                    { l: "Correct", v: bank.correct, d: "bg-emerald-500" },
                    { l: "Incorrect", v: bank.incorrect, d: "bg-rose-500" },
                    { l: "Omitted", v: bank.omitted, d: "bg-amber-500" },
                    { l: "Unused", v: bank.unused, d: "bg-muted border border-border" },
                  ].map((r) => (
                    <li key={r.l} className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full ${r.d}`} />
                        {r.l}
                      </span>
                      <span className="font-semibold tabular-nums">{r.v}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-[11px] leading-snug muted">
                Each question counts once, by your most recent answer. Omitted means you skipped it in a finished test.
              </p>
            </div>

            {/* Readiness */}
            <div className="panel panel-pad flex flex-col justify-between space-y-3">
              <SectionHeading title={est.label} caption="Practice estimate" />
              <div>
                <div className={`text-3xl font-bold ${est.level ? LEVEL_TEXT[est.level] : "text-accent"}`}>{est.headline}</div>
                <p className="mt-1 text-xs muted">
                  {totals.attempts < 30
                    ? `Based on only ${totals.attempts} answer${totals.attempts === 1 ? "" : "s"}. Answer at least 30 for a steadier read.`
                    : (est.detail ?? `Based on ${totals.attempts} answers.`)}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 border-t border-border pt-3 text-xs">
                <div>
                  <div className={`text-lg font-bold ${accTone(stats.accuracy).text}`}>{Math.round(stats.accuracy * 100)}%</div>
                  <div className="muted">overall accuracy</div>
                </div>
                <div>
                  <div className="text-lg font-bold">{Math.round(stats.avgTime)}s</div>
                  <div className="muted">per question</div>
                </div>
              </div>
              <p className="text-[11px] leading-snug faint">{est.disclaimer}</p>
            </div>

            {/* Today */}
            <div className="panel panel-pad space-y-4">
              <SectionHeading title="Today" caption="Questions answered vs. your daily goal" />
              <div>
                <div className="flex items-baseline justify-between">
                  <div className="text-3xl font-bold tabular-nums">
                    {stats.today}
                    <span className="text-base font-normal muted"> / {dailyGoal}</span>
                  </div>
                  <span className="text-xs muted">{dailyPct}%</span>
                </div>
                <div className="mt-2">
                  <Bar value={dailyPct} height="h-2" />
                </div>
              </div>
              <ul className="space-y-2 border-t border-border pt-3 text-xs">
                <li className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Flame className="h-3.5 w-3.5 text-amber-500" /> Streak
                  </span>
                  <span className="font-semibold">
                    {stats.streak} day{stats.streak === 1 ? "" : "s"}
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-accent" /> Exam date
                  </span>
                  <span className="font-semibold">
                    {daysUntilTarget !== null ? (
                      `${daysUntilTarget} days`
                    ) : (
                      <Link href="/profile" className="text-accent underline">
                        Set a date
                      </Link>
                    )}
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Target className="h-3.5 w-3.5 text-accent" /> Daily goal
                  </span>
                  <Link href="/profile" className="font-semibold text-accent underline">
                    {dailyGoal} questions
                  </Link>
                </li>
              </ul>
            </div>
          </section>

        </>
      )}

      {/* Study by subject */}
      <section className="space-y-3">
        <SectionHeading
          title={`Study by ${exam.axes?.includes("subject") ? "subject" : "unit"}`}
          caption="Open a subject to read its lessons, drill flashcards and practice its questions."
          right={
            <Link href={`/exam/${exam.slug}/learn`} className="text-sm font-semibold text-accent hover:underline">
              Learning path →
            </Link>
          }
        />
        <div className="space-y-2.5">
          {rankedUnits.map((u, i) => {
            const tone = accTone(u.accuracy);
            const [Icon, colour] = subjectIcon(u.name, i);
            const usedPct = u.questionTotal ? (u.answered / u.questionTotal) * 100 : 0;
            return (
              <Link
                key={u.id}
                href={`/exam/${exam.slug}/learn/${u.id}`}
                className="panel group flex items-center gap-3 px-4 py-3 transition hover:-translate-y-px hover:border-accent/50 hover:shadow-sm sm:gap-4"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white shadow-sm" style={{ background: colour }}>
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="truncate text-[15px] font-semibold">{u.name}</span>
                    <span className="hidden shrink-0 text-xs muted tabular-nums sm:inline">
                      {u.answered}/{u.questionTotal} used
                      {u.accuracy != null && (
                        <>
                          {" · "}
                          <span className={`font-bold ${tone.text}`}>{pct(u.accuracy)}%</span> correct
                        </>
                      )}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#efe9df] dark:bg-muted">
                    <div className="h-full rounded-full" style={{ width: `${Math.max(usedPct, u.answered ? 2 : 0)}%`, background: colour }} />
                  </div>
                  <div className="mt-1 text-xs muted">
                    {u.lessons.length} lesson{u.lessons.length === 1 ? "" : "s"} · {u.cardTotal} flashcards
                    {u.weight != null && ` · ${u.weight}% of exam`}
                  </div>
                </div>
                <span className={`chip hidden shrink-0 border text-[11px] font-semibold sm:inline-flex ${STAGE_STYLE[u.stage]}`}>{STAGE_LABEL[u.stage]}</span>
                <ChevronRight className="h-5 w-5 shrink-0 muted transition group-hover:translate-x-0.5 group-hover:text-accent" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Study by question type */}
      <section className="space-y-3">
        <SectionHeading title="Study by question type" />
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
            {[
              { href: `/exam/${exam.slug}/create`, icon: PenLine, title: "Standalone questions", sub: `${bank.total} questions in the bank` },
              ...(exam.features?.caseStudies !== false
                ? [{ href: `/exam/${exam.slug}/cases`, icon: FlaskConical, title: "Case studies", sub: "Multi-step clinical judgment cases" }]
                : []),
              { href: `/exam/${exam.slug}/assessments`, icon: Gauge, title: "Readiness exam", sub: "Adaptive 85–150 item simulation with a full report" },
              { href: `/exam/${exam.slug}/tests`, icon: ClipboardList, title: "Timed mock exams", sub: `${exam.mockQuestionCount} questions in ${exam.durationMinutes} minutes` },
              ...(paperCount ? [{ href: `/exam/${exam.slug}/papers`, icon: FileCheck2, title: "Exams from your institute", sub: `${paperCount} exam${paperCount === 1 ? "" : "s"} set by your instructors` }] : []),
            ].map((r, i) => (
              <LinkRow key={r.title} {...r} tone={[PASTEL.lavender, PASTEL.mint, PASTEL.sky, PASTEL.butter, PASTEL.blush, PASTEL.sage][i % 6]} />
            ))}
        </div>
      </section>

      {/* Resources */}
      <section className="space-y-3">
        <SectionHeading title="Resources" />
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
            {[
              { href: `/exam/${exam.slug}/study`, icon: Video, title: "Lessons & videos", sub: `${totals.lessons} lessons across every subject` },
              ...(exam.features?.guides !== false ? [{ href: `/exam/${exam.slug}/cheat-sheets`, icon: FileText, title: "Cheat sheets", sub: "High-yield one-page summaries" }] : []),
              { href: `/exam/${exam.slug}/flashcards`, icon: Layers, title: "Flashcards", sub: `${totals.cards} cards` },
              { href: `/exam/${exam.slug}/review`, icon: BookOpen, title: "Review my answers", sub: "Revisit incorrect and marked questions" },
            ].map((r, i) => (
              <LinkRow key={r.title} {...r} tone={[PASTEL.lavender, PASTEL.mint, PASTEL.sky, PASTEL.butter, PASTEL.blush, PASTEL.sage][i % 6]} />
            ))}
        </div>
      </section>

      {recent.length > 0 && (
        <section className="space-y-3">
          <SectionHeading
            title="Recent tests"
            right={
              <Link href={`/exam/${exam.slug}/tests`} className="text-xs font-semibold text-accent hover:underline">
                All tests →
              </Link>
            }
          />
          <div className="panel divide-y divide-border">
            {recent.map((t) => (
              <div key={t.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{t.name}</div>
                  <div className="text-xs muted">
                    {t.n} questions · {t.status === "completed" ? "Finished" : "In progress"}
                  </div>
                </div>
                <Link
                  href={t.status === "completed" ? `/test/${t.id}/results` : `/test/${t.id}`}
                  className="btn btn-secondary btn-sm shrink-0"
                >
                  {t.status === "completed" ? "Review" : "Resume"}
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
