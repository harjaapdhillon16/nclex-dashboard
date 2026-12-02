import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { and, asc, eq, ilike, inArray, or, sql } from "drizzle-orm";
import { AlertTriangle, ArrowLeft, ArrowRight, BookOpen, Clock, FileText, FlaskConical, PenLine, Pill, Stethoscope, Target, GraduationCap, ListChecks, PlayCircle } from "lucide-react";
import { db } from "@/lib/db";
import { exams, questions, studyMaterials, taxonomy } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { PrintButton } from "@/components/print-button";
import { AIVideoLesson } from "@/components/ai-video-lesson";
import { topicLessonScenes } from "@/lib/video-lessons";
import { ALL_TOPICS, CONTENT_REVIEWED_ON, CONTENT_STATUS, MODULE_REFERENCES, getBrief, getTopic, moduleNameOf, relatedTopics, topicsInModule } from "@/lib/nclex-topics";

export default async function TopicPage({ params }: { params: Promise<{ slug: string; topicId: string }> }) {
  const { slug, topicId } = await params;
  await requireUser();
  if (slug !== "nclex-rn") notFound();
  const topic = getTopic(topicId);
  if (!topic) notFound();
  // A cross-listed duplicate ID resolves to the one canonical topic.
  if (topic.id !== topicId) redirect(`/exam/${slug}/topics/${topic.id}`);

  const [exam] = await db.select().from(exams).where(eq(exams.slug, slug)).limit(1);
  if (!exam) notFound();

  const brief = getBrief(topic.id);
  const plain = topic.name.replace(/\s*\([^)]*\)/g, "").trim();
  const acronym = topic.name.match(/\(([A-Za-z][A-Za-z0-9\- ]{1,9})\)/)?.[1];
  const searchable = plain.length >= 5;

  // Existing guides / cheat sheets that mention this topic.
  const materials = searchable
    ? await db
        .select({ id: studyMaterials.id, kind: studyMaterials.kind, title: studyMaterials.title, summary: studyMaterials.summary, body: studyMaterials.body, minutes: studyMaterials.durationMinutes })
        .from(studyMaterials)
        .where(and(eq(studyMaterials.examId, exam.id), eq(studyMaterials.status, "published"), or(ilike(studyMaterials.title, `%${plain}%`), acronym ? ilike(studyMaterials.title, `%(${acronym})%`) : undefined)))
        .orderBy(asc(studyMaterials.id))
        .limit(6)
    : [];
  // Match the exact topic name so short topic names still get their question count.
  const taxRows = await db
    .select({ id: taxonomy.id })
    .from(taxonomy)
    .where(and(eq(taxonomy.examId, exam.id), eq(taxonomy.kind, "topic"), sql`lower(${taxonomy.name}) = lower(${topic.name})`))
    .limit(40);
  const topicIds = taxRows.map((t) => t.id);
  let questionCount = 0;
  if (topicIds.length) {
    const [{ n }] = await db
      .select({ n: sql<number>`count(*)::int` })
      .from(questions)
      .where(and(eq(questions.examId, exam.id), eq(questions.status, "published"), inArray(questions.topicId, topicIds)));
    questionCount = n;
  }

  const inModule = topicsInModule(topic.moduleNo);
  const at = inModule.findIndex((t) => t.id === topic.id);
  const prev = inModule[at - 1];
  const next = inModule[at + 1];
  const chapterNo = at + 1;
  const minutes = Math.max(4, Math.round(((brief?.summary.length ?? 0) + (brief?.key.join(" ").length ?? 0) + (brief?.care.join(" ").length ?? 0)) / 1100));
  const related = relatedTopics(topic, 6);
  const refs = MODULE_REFERENCES[topic.moduleNo] ?? MODULE_REFERENCES[1];
  const alsoIn = topic.listings.filter((l) => l.moduleNo !== topic.moduleNo);
  const dedupe = (items: (string | undefined)[], limit = 10) => [...new Set(items.filter((x): x is string => Boolean(x && x.trim())).map((x) => x.trim()))].slice(0, limit);
  const causes = brief
    ? dedupe(
        brief.key.filter((k) => /cause|risk|trigger|associated|due to|after|during|from |with |secondary/i.test(k)).length
          ? brief.key.filter((k) => /cause|risk|trigger|associated|due to|after|during|from |with |secondary/i.test(k))
          : brief.key.slice(0, 3),
        5,
      )
    : [];
  const labs = dedupe(brief?.labs ?? [], 8);
  const meds = dedupe(brief?.meds ?? [], 8);
  const highYield = brief ? dedupe([brief.priority, ...brief.key], 6) : [];
  const considerations = brief ? dedupe([...brief.teach.slice(0, 3), ...brief.redFlags.slice(0, 2)], 5) : [];

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <Link href={`/exam/${slug}/topics/chapter/${topic.moduleNo}`} className="no-print inline-flex items-center gap-1.5 text-xs font-medium muted hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" />
        Study book · Part {topic.moduleNo} · {topic.groupName}
      </Link>

      <article className="panel panel-pad space-y-5">
        <header className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="chip font-mono font-semibold text-accent">{topic.id}</span>
            <span className="chip bg-accent-subtle font-semibold text-accent">Module {topic.moduleNo} · {topic.moduleName}</span>
            <span className="chip">{topic.groupName}</span>
            {alsoIn.map((l) => (
              <Link key={l.id} href={`/exam/${slug}/topics/chapter/${l.moduleNo}`} className="chip hover:border-accent/60" title={`Also listed as ${l.id}`}>
                Also in {moduleNameOf(l.moduleNo)}
              </Link>
            ))}
          </div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
            Study book · Part {topic.moduleNo} · Chapter {chapterNo} of {inModule.length}
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{topic.name}</h1>
          {brief && <p className="text-sm leading-relaxed sm:text-base">{brief.summary}</p>}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
            <span className="chip"><Clock className="h-3.5 w-3.5" /> {minutes} min read</span>
            <span className="chip">{questionCount} practice question{questionCount === 1 ? "" : "s"}</span>
            <a href="#chapter" className="chip hover:border-accent/60"><BookOpen className="h-3.5 w-3.5" /> Read chapter</a>
            <a href="#video-lesson" className="chip hover:border-accent/60"><PlayCircle className="h-3.5 w-3.5" /> Watch AI video</a>
          </div>
        </header>

        {brief && (
          <details id="video-lesson" className="group overflow-hidden rounded-2xl border border-border bg-surface">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-bold hover:bg-muted/40">
              <span className="flex items-center gap-2"><PlayCircle className="h-4 w-4 text-accent" /> AI animated video lesson</span>
              <span className="text-[11px] font-medium muted">7 scenes · narration · no buffering</span>
            </summary>
            <div className="border-t border-border p-3 sm:p-4">
              <AIVideoLesson title={topic.name} scenes={topicLessonScenes(topic.name, brief)} />
            </div>
          </details>
        )}

        {brief ? (
          <div className="space-y-5">
            <div className="flex gap-3 rounded-xl border border-accent/40 bg-accent-subtle p-4">
              <Target className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <div className="space-y-0.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-accent">Priority nursing action</div>
                <p className="text-sm font-medium leading-relaxed">{brief.priority}</p>
              </div>
            </div>
            <div id="chapter" className="scroll-mt-24 space-y-6 border-t border-border pt-5">
              <nav aria-label="Chapter sections" className="flex flex-wrap gap-1.5 text-[11px]">
                {[
                  ["definition", "Definition"],
                  ["causes", "Causes & risk factors"],
                  ["signs", "Signs & symptoms"],
                  ["pathophysiology", "Pathophysiology"],
                  ["diagnostics", "Diagnostics"],
                  ["management", "Medical management"],
                  ["interventions", "Nursing interventions"],
                  ["priorities", "Nursing priorities"],
                  ["safety", "Patient safety"],
                  ["high-yield", "NCLEX high-yield"],
                  ["considerations", "Clinical considerations"],
                ].map(([id, label]) => (
                  <a key={id} href={`#${id}`} className="rounded-full border border-border px-2.5 py-1 font-semibold text-foreground/70 hover:border-accent/50 hover:text-accent">{label}</a>
                ))}
              </nav>

              <ChapterSection id="definition" title="Introduction and definition" icon={<BookOpen className="h-4 w-4" />}>
                <p className="text-sm leading-7">{brief.summary}</p>
                <p className="text-sm leading-7 muted">
                  <strong className="text-foreground">In plain language:</strong> focus on recognising the pattern, understanding why it
                  happens, and knowing the safest first action. The sections below build from the basic definition to the clinical
                  decisions you will make on the NCLEX.
                </p>
              </ChapterSection>

              <ChapterSection id="causes" title="Causes and risk factors" icon={<Stethoscope className="h-4 w-4" />} items={causes} lead="Look for the underlying cause and the client factors that make this problem more likely." />
              <ChapterSection id="signs" title="Signs and symptoms" icon={<ListChecks className="h-4 w-4" />} items={brief.assess} lead="These are the cues you would expect to find during assessment. Report new or worsening findings." tone="amber" />
              <ChapterSection id="pathophysiology" title="Pathophysiology made simple" icon={<BookOpen className="h-4 w-4" />} items={brief.key} lead="Use this sequence to explain what is happening in the body and why the clinical signs appear." />
              <ChapterSection id="diagnostics" title="Diagnostic tests and laboratory values" icon={<FlaskConical className="h-4 w-4" />} items={labs.length ? labs : ["Diagnosis is primarily clinical; use the assessment findings above.", "Check baseline laboratory values and the test most relevant to the suspected cause."]} lead="Know which result confirms the problem, which result you monitor, and which value means you must escalate." tone="blue" />
              <ChapterSection id="management" title="Medical management" icon={<Pill className="h-4 w-4" />} items={meds.length ? meds : ["Treat the underlying cause and provide supportive care.", "Escalate promptly when the red-flag findings appear."]} lead="Medical management targets the cause while the nurse monitors response, safety and complications." />
              <ChapterSection id="interventions" title="Nursing interventions" icon={<ListChecks className="h-4 w-4" />} items={brief.care} lead="These are the independent and collaborative actions you should be ready to perform or anticipate." tone="emerald" />
              <ChapterSection id="priorities" title="Nursing priorities" icon={<Target className="h-4 w-4" />} lead="When several actions are possible, use airway, breathing, circulation and safety first, then treat the cause.">
                <div className="rounded-xl border border-accent/40 bg-accent-subtle p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-accent">First action</div>
                  <p className="mt-1 text-sm font-semibold leading-relaxed">{brief.priority}</p>
                </div>
              </ChapterSection>
              <ChapterSection id="safety" title="Patient safety and red flags" icon={<AlertTriangle className="h-4 w-4" />} items={brief.redFlags} lead="These findings mean the client is deteriorating or at immediate risk. Escalate and intervene without delay." tone="rose" />
              <ChapterSection id="high-yield" title="NCLEX high-yield points" icon={<Target className="h-4 w-4" />} items={highYield} lead="The shortest possible revision list for this chapter." tone="violet" />
              <ChapterSection id="considerations" title="Important clinical considerations and patient teaching" icon={<GraduationCap className="h-4 w-4" />} items={considerations} lead="Use these points to prioritise care, teach the client and recognise when the plan needs to change." />
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border p-4 text-sm muted">
            The study brief for this topic is still being written. In the meantime, use the guides and practice questions below, or ask the AI tutor.
          </div>
        )}

        {materials.length > 0 && (
          <section className="space-y-2 border-t border-border pt-4">
            <h2 className="text-sm font-bold">Study guides that cover this topic</h2>
            <div className="space-y-2">
              {materials.map((m) =>
                m.kind === "cheatsheet" ? (
                  <Link key={m.id} href={`/exam/${slug}/cheat-sheets/${m.id}`} className="panel flex items-center justify-between gap-3 p-3 hover:border-accent/60">
                    <span className="flex items-center gap-2 text-sm font-semibold">
                      <FileText className="h-4 w-4 text-accent" />
                      {m.title}
                    </span>
                    <span className="text-xs muted">Cheat sheet</span>
                  </Link>
                ) : (
                  <Link key={m.id} href={`/exam/${slug}/study/${m.id}`} className="panel flex items-center justify-between gap-3 p-3 hover:border-accent/60">
                    <span className="flex items-center gap-2 text-sm font-semibold">
                      <BookOpen className="h-4 w-4 text-accent" />
                      {m.title}
                    </span>
                    <span className="text-xs muted">{m.minutes ? `${m.minutes} min · Read` : "Read"}</span>
                  </Link>
                ),
              )}
            </div>
          </section>
        )}

        <section className="space-y-2 border-t border-border pt-4 no-print">
          <h2 className="text-sm font-bold">Practice</h2>
          {questionCount > 0 && topicIds.length > 0 ? (
            <p className="text-sm muted">
              {questionCount} published question{questionCount === 1 ? "" : "s"} in the bank match this topic.{" "}
              <Link href={`/exam/${slug}/create?topicId=${topicIds[0]}`} className="inline-flex items-center gap-1 font-semibold text-accent hover:underline">
                <PenLine className="h-3.5 w-3.5" /> Practice this topic
              </Link>
            </p>
          ) : (
            <p className="text-sm muted">
              No bank questions are tagged to this topic yet.{" "}
              <Link href={`/exam/${slug}/create`} className="font-semibold text-accent hover:underline">
                Build a mixed practice test
              </Link>{" "}
              or take one of the{" "}
              <Link href={`/exam/${slug}/assessments`} className="font-semibold text-accent hover:underline">
                readiness exams
              </Link>
              .
            </p>
          )}
        </section>

        <footer className="space-y-1.5 border-t border-border pt-4 text-[11px] leading-snug faint">
          <p>
            <strong>Reviewed:</strong> {CONTENT_REVIEWED_ON} · <strong>Status:</strong> {CONTENT_STATUS}
          </p>
          <p>
            <strong>Reference sources for this module:</strong> {refs.join("; ")}.
          </p>
          <p>Quick-revision summary for exam preparation, not a substitute for your facility&apos;s policies or current clinical guidelines. Reference ranges vary by laboratory.</p>
        </footer>
      </article>

      {related.length > 0 && (
        <section className="no-print space-y-2">
          <h2 className="text-sm font-bold">More in {topic.groupName}</h2>
          <div className="flex flex-wrap gap-2">
            {related.map((t) => (
              <Link key={t.id} href={`/exam/${slug}/topics/${t.id}`} className="chip hover:border-accent/60">
                {t.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="no-print flex flex-wrap items-center justify-between gap-2">
        <PrintButton />
        <div className="flex items-center gap-2">
          {prev && (
            <Link href={`/exam/${slug}/topics/${prev.id}`} className="btn btn-secondary btn-sm" title={prev.name}>
              <ArrowLeft className="h-3.5 w-3.5" /> Previous
            </Link>
          )}
          {next && (
            <Link href={`/exam/${slug}/topics/${next.id}`} className="btn btn-secondary btn-sm" title={next.name}>
              Next <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
      <p className="sr-only">{ALL_TOPICS.length} topics in the library.</p>
    </div>
  );
}

function ChapterSection({
  id,
  title,
  icon,
  items,
  lead,
  tone,
  children,
}: {
  id: string;
  title: string;
  icon: React.ReactNode;
  items?: string[];
  lead?: string;
  tone?: "blue" | "emerald" | "amber" | "rose" | "violet";
  children?: React.ReactNode;
}) {
  const border =
    tone === "rose"
      ? "border-rose-500/30 bg-rose-500/[0.04]"
      : tone === "amber"
        ? "border-amber-500/30 bg-amber-500/[0.04]"
        : tone === "emerald"
          ? "border-emerald-500/30 bg-emerald-500/[0.04]"
          : tone === "violet"
            ? "border-violet-500/30 bg-violet-500/[0.04]"
            : tone === "blue"
              ? "border-sky-500/30 bg-sky-500/[0.04]"
              : "border-border";
  return (
    <section id={id} className={`scroll-mt-24 space-y-2 rounded-xl border p-4 sm:p-5 ${border}`}>
      <h2 className="flex items-center gap-2 text-base font-bold tracking-tight">
        <span className="text-accent">{icon}</span>
        {title}
      </h2>
      {lead && <p className="text-sm leading-7 muted">{lead}</p>}
      {children}
      {items && items.length > 0 && (
        <ul className="space-y-2 pl-1 text-sm leading-7">
          {items.map((item, i) => (
            <li key={`${item}-${i}`} className="flex gap-2.5">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
