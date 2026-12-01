import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { and, asc, eq, ilike, inArray, or, sql } from "drizzle-orm";
import { AlertTriangle, ArrowLeft, ArrowRight, BookOpen, FileText, FlaskConical, PenLine, Pill, Stethoscope, Target, GraduationCap, ListChecks } from "lucide-react";
import { db } from "@/lib/db";
import { exams, questions, studyMaterials, taxonomy } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { MarkdownText } from "@/components/markdown-text";
import { PrintButton } from "@/components/print-button";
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

  // Existing guides / cheat sheets / questions that mention this topic.
  const [materials, taxRows] = searchable
    ? await Promise.all([
        db
          .select({ id: studyMaterials.id, kind: studyMaterials.kind, title: studyMaterials.title, summary: studyMaterials.summary, body: studyMaterials.body, minutes: studyMaterials.durationMinutes })
          .from(studyMaterials)
          .where(and(eq(studyMaterials.examId, exam.id), eq(studyMaterials.status, "published"), or(ilike(studyMaterials.title, `%${plain}%`), acronym ? ilike(studyMaterials.title, `%(${acronym})%`) : undefined)))
          .orderBy(asc(studyMaterials.id))
          .limit(6),
        db
          .select({ id: taxonomy.id })
          .from(taxonomy)
          .where(and(eq(taxonomy.examId, exam.id), eq(taxonomy.kind, "topic"), ilike(taxonomy.name, `%${plain}%`)))
          .limit(40),
      ])
    : [[], []];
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
  const related = relatedTopics(topic, 6);
  const refs = MODULE_REFERENCES[topic.moduleNo] ?? MODULE_REFERENCES[1];
  const alsoIn = topic.listings.filter((l) => l.moduleNo !== topic.moduleNo);

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <Link href={`/exam/${slug}/topics?module=${topic.moduleNo}`} className="no-print inline-flex items-center gap-1.5 text-xs font-medium muted hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" />
        {topic.moduleName}
      </Link>

      <article className="panel panel-pad space-y-5">
        <header className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="chip font-mono font-semibold text-accent">{topic.id}</span>
            <span className="chip bg-accent-subtle font-semibold text-accent">Module {topic.moduleNo} · {topic.moduleName}</span>
            <span className="chip">{topic.groupName}</span>
            {alsoIn.map((l) => (
              <Link key={l.id} href={`/exam/${slug}/topics?module=${l.moduleNo}`} className="chip hover:border-accent/60" title={`Also listed as ${l.id}`}>
                Also in {moduleNameOf(l.moduleNo)}
              </Link>
            ))}
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{topic.name}</h1>
          {brief && <p className="text-sm leading-relaxed">{brief.summary}</p>}
        </header>

        {brief ? (
          <div className="space-y-5">
            <div className="flex gap-3 rounded-xl border border-accent/40 bg-accent-subtle p-4">
              <Target className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <div className="space-y-0.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-accent">Priority nursing action</div>
                <p className="text-sm font-medium leading-relaxed">{brief.priority}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Block icon={<BookOpen className="h-4 w-4" />} title="Key concepts" items={brief.key} />
              <Block icon={<Stethoscope className="h-4 w-4" />} title="Assessment: what you will see" items={brief.assess} />
              <Block icon={<ListChecks className="h-4 w-4" />} title="Nursing care and interventions" items={brief.care} />
              {brief.labs && <Block icon={<FlaskConical className="h-4 w-4" />} title="Laboratory values and diagnostics" items={brief.labs} />}
              {brief.meds && <Block icon={<Pill className="h-4 w-4" />} title="Medication and safety considerations" items={brief.meds} />}
              <Block icon={<GraduationCap className="h-4 w-4" />} title="Patient education" items={brief.teach} />
              <Block icon={<AlertTriangle className="h-4 w-4" />} title="Emergency warning signs" items={brief.redFlags} tone="warn" />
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
                  <details key={m.id} className="panel group overflow-hidden">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-3 hover:bg-muted/40">
                      <span className="flex items-center gap-2 text-sm font-semibold">
                        <BookOpen className="h-4 w-4 text-accent" />
                        {m.title}
                      </span>
                      <span className="text-xs muted">{m.minutes ? `${m.minutes} min` : "Read"}</span>
                    </summary>
                    {m.body && (
                      <div className="border-t border-border bg-muted/20 px-4 py-3">
                        <MarkdownText text={m.body} />
                      </div>
                    )}
                  </details>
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

function Block({ icon, title, items, tone }: { icon: React.ReactNode; title: string; items: string[]; tone?: "warn" }) {
  return (
    <section className={`space-y-2 rounded-xl border p-3.5 ${tone === "warn" ? "border-rose-500/40 bg-rose-500/5" : "border-border"}`}>
      <h2 className={`flex items-center gap-2 text-sm font-bold ${tone === "warn" ? "text-rose-600 dark:text-rose-400" : ""}`}>
        {icon}
        {title}
      </h2>
      <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed marker:text-accent">
        {items.map((i, k) => (
          <li key={k}>{i}</li>
        ))}
      </ul>
    </section>
  );
}
