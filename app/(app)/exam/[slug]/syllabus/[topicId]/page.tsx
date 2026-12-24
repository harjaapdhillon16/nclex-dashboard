import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, PenLine } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { can } from "@/lib/permissions";
import { syllabusSubjects, syllabusTopic } from "@/lib/syllabus";
import { startCustomTestAction } from "../../../../actions";
import { courseFor } from "../../_course";
import { toggleStudiedAction } from "../../study-actions";
import "../notes.css";

export default async function SyllabusTopicPage({ params }: { params: Promise<{ slug: string; topicId: string }> }) {
  const { slug, topicId } = await params;
  const user = await requireUser();
  const id = Number(topicId);
  if (!Number.isInteger(id)) notFound();
  const c = await courseFor(slug);
  const staff = await can(user, "lessons", "view");
  const [topic, subjects] = await Promise.all([syllabusTopic(c.id, user.id, id, staff), syllabusSubjects(c.id, user.id)]);
  if (!topic) notFound();
  const base = `/exam/${c.slug}/syllabus`;
  const subject = subjects.find((s) => s.subject === topic.subject);
  const practise = Math.min(10, topic.practice.questions);

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <header className="space-y-1">
        <Link href={`${base}?subject=${subject?.order ?? 0}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
          <ArrowLeft className="h-4 w-4" /> {topic.subject}
        </Link>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{topic.name}</h1>
        <p className="text-sm muted">
          {c.shortName} · topic {topic.position} of {topic.total}
        </p>
      </header>

      {staff && topic.inReview && (
        <p className="panel border-amber-500/40 px-4 py-3 text-sm text-amber-700 dark:text-amber-300">
          Draft: only staff can see this note. <Link href="/admin/study-notes" className="font-semibold underline">Review and publish it</Link>.
        </p>
      )}

      {topic.html ? (
        // Cleaned by cleanNoteHtml (tag and attribute whitelist) before it was stored.
        <article className="note-doc" dangerouslySetInnerHTML={{ __html: topic.html }} />
      ) : (
        <div className="panel panel-pad text-sm muted">The written note for this topic is being prepared. You can still practice questions and mark the topic when you have studied it.</div>
      )}

      <div className="flex flex-wrap gap-2">
        <form action={toggleStudiedAction}>
          <input type="hidden" name="examSlug" value={c.slug} />
          <input type="hidden" name="topicId" value={topic.id} />
          <input type="hidden" name="done" value={topic.studied ? "0" : "1"} />
          <button type="submit" className={`btn ${topic.studied ? "btn-secondary" : "btn-primary"}`}>
            <Check className="h-4 w-4" /> {topic.studied ? "Studied (undo)" : "Mark as studied"}
          </button>
        </form>
        {practise > 0 ? (
          <form action={startCustomTestAction}>
            <input type="hidden" name="examSlug" value={c.slug} />
            <input type="hidden" name="kind" value="tutorial" />
            <input type="hidden" name="mode" value="tutor" />
            <input type="hidden" name="count" value={practise} />
            <input type="hidden" name="name" value={`${topic.name} practice`} />
            {topic.practice.topicIds.map((t) => (
              <input key={t} type="hidden" name="topicIds" value={t} />
            ))}
            <button type="submit" className="btn btn-secondary">
              <PenLine className="h-4 w-4" /> Practice {practise} question{practise === 1 ? "" : "s"}
            </button>
          </form>
        ) : (
          <Link href={`/exam/${c.slug}/create`} className="btn btn-secondary">
            <PenLine className="h-4 w-4" /> Create a practice test
          </Link>
        )}
      </div>

      <nav aria-label="More topics" className="flex items-center justify-between gap-4 border-t border-border pt-4 text-sm">
        {topic.prev ? (
          <Link href={`${base}/${topic.prev.id}`} className="inline-flex items-center gap-1.5 muted hover:text-foreground">
            <ArrowLeft className="h-4 w-4 shrink-0" /> {topic.prev.name}
          </Link>
        ) : (
          <span />
        )}
        {topic.next && (
          <Link href={`${base}/${topic.next.id}`} className="inline-flex items-center gap-1.5 text-right font-semibold text-accent hover:underline">
            {topic.next.name} <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        )}
      </nav>
    </div>
  );
}
