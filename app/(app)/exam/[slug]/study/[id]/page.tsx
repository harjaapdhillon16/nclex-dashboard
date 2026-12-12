import Link from "next/link";
import { VideoPlayer } from "@/components/video-player";
import { videoSource } from "@/lib/video";
import { notFound } from "next/navigation";
import { and, asc, eq, ne } from "drizzle-orm";
import { ArrowLeft, ArrowRight, BookOpen, Clock, ExternalLink, ListOrdered, PenLine, Target } from "lucide-react";
import { db } from "@/lib/db";
import { exams, studyMaterials, taxonomy } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { AIVideoLesson } from "@/components/ai-video-lesson";
import { materialLessonScenes } from "@/lib/video-lessons";
import { StudyBook, autoFigureKeys, studyOutline } from "@/components/study-book";
import { renderInlineMarkdown } from "@/components/markdown-text";
import { subjectStyle } from "@/lib/subject-style";

export default async function StudyMaterialPage({ params }: { params: Promise<{ slug: string; id: string }> }) {
  const { slug, id } = await params;
  await requireUser();
  const materialId = Number(id);
  if (!Number.isFinite(materialId)) notFound();

  const [exam] = await db.select().from(exams).where(eq(exams.slug, slug)).limit(1);
  if (!exam) notFound();
  const [material] = await db
    .select()
    .from(studyMaterials)
    .where(and(eq(studyMaterials.id, materialId), eq(studyMaterials.examId, exam.id), eq(studyMaterials.status, "published")))
    .limit(1);
  if (!material) notFound();

  const [tax, siblings] = await Promise.all([
    db.select({ id: taxonomy.id, name: taxonomy.name, parentId: taxonomy.parentId }).from(taxonomy).where(eq(taxonomy.examId, exam.id)),
    db
      .select({ id: studyMaterials.id, title: studyMaterials.title })
      .from(studyMaterials)
      .where(and(eq(studyMaterials.examId, exam.id), eq(studyMaterials.status, "published"), ne(studyMaterials.kind, "cheatsheet")))
      .orderBy(asc(studyMaterials.id)),
  ]);
  const byId = new Map(tax.map((t) => [t.id, t]));
  const topic = material.topicId ? byId.get(material.topicId) : undefined;
  const subject = topic?.parentId ? byId.get(topic.parentId) : undefined;
  const style = subjectStyle(material.title, topic?.name, subject?.name);
  const Icon = style.icon;
  const outline = studyOutline(material.body);
  const figures = autoFigureKeys(material.title, topic?.name);
  const idx = siblings.findIndex((s) => s.id === material.id);
  const prev = idx > 0 ? siblings[idx - 1] : undefined;
  const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : undefined;

  return (
    <div className="space-y-6">
      <Link href={`/exam/${exam.slug}/study`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
        <ArrowLeft className="h-4 w-4" /> All study notes
      </Link>

      {/* Chapter banner */}
      <header className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${style.hero} px-6 py-8 text-white shadow-lg sm:px-9 sm:py-10`}>
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-white/5" />
        <div className="relative flex items-start gap-6">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/80">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1">
                <BookOpen className="h-3.5 w-3.5" /> {material.kind === "guide" ? "Guide" : material.kind === "video" ? "Video lesson" : "Lesson"}
              </span>
              {material.durationMinutes ? (
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> {material.durationMinutes} min read
                </span>
              ) : null}
              <span>· {exam.shortName}</span>
            </div>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-[2.4rem]">{material.title}</h1>
            {(subject || topic) && <p className="mt-2 text-sm text-white/85">{[subject?.name, topic?.name].filter(Boolean).join("  |  ")}</p>}
          </div>
          <span className="hidden h-24 w-24 shrink-0 place-items-center rounded-full bg-white/15 sm:grid">
            <Icon className="h-12 w-12" strokeWidth={1.75} />
          </span>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_15rem]">
        <article className="panel min-w-0 px-5 py-6 sm:px-9 sm:py-8">
          {material.summary && (
            <section className="mb-6">
              <h2 className={`mb-2 flex items-center gap-2 text-xl font-extrabold ${style.ink}`}>
                <Target className="h-5 w-5" /> What you must know
              </h2>
              <p className="text-[1.02rem] leading-7">{renderInlineMarkdown(material.summary)}</p>
            </section>
          )}

          {material.kind === "video" && (
            <div className="mb-6">
              {videoSource(material.url) ? (
                <VideoPlayer url={material.url!} title={material.title} meta={material.meta} />
              ) : (
                <AIVideoLesson title={material.title} scenes={materialLessonScenes(material.title, material.summary, material.body)} src={material.url} />
              )}
            </div>
          )}
          {material.url && !videoSource(material.url) && (
            <a href={material.url} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm mb-6">
              <ExternalLink className="h-3.5 w-3.5" /> Open attached resource
            </a>
          )}

          {material.body ? <StudyBook body={material.body} style={style} figures={figures} /> : <p className="text-sm muted">This lesson has no written body yet.</p>}
        </article>

        {/* Lesson outline */}
        <aside className="hidden lg:block">
          <div className="sticky top-20 space-y-4">
            {outline.length > 1 && (
              <nav aria-label="In this lesson" className="panel p-4">
                <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider muted">
                  <ListOrdered className="h-4 w-4" /> In this lesson
                </div>
                <ol className="space-y-1">
                  {outline.map((o) => (
                    <li key={o.id}>
                      <a href={`#${o.id}`} className="block rounded-lg px-2 py-1.5 text-sm leading-snug hover:bg-muted">
                        {o.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <Link href={`/exam/${exam.slug}/create`} className="panel flex items-center gap-3 p-4 transition hover:border-accent/50">
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${style.tile}`}>
                <PenLine className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold leading-snug">Practice questions on this topic</span>
            </Link>
          </div>
        </aside>
      </div>

      {/* Previous / next lesson */}
      <nav aria-label="More lessons" className="grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link href={`/exam/${exam.slug}/study/${prev.id}`} className="panel group flex items-center gap-3 p-4 transition hover:border-accent/50">
            <ArrowLeft className="h-5 w-5 shrink-0 muted group-hover:text-accent" />
            <span className="min-w-0">
              <span className="block text-xs muted">Previous lesson</span>
              <span className="block truncate font-semibold">{prev.title}</span>
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/exam/${exam.slug}/study/${next.id}`} className="panel group flex items-center justify-end gap-3 p-4 text-right transition hover:border-accent/50">
            <span className="min-w-0">
              <span className="block text-xs muted">Next lesson</span>
              <span className="block truncate font-semibold">{next.title}</span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 muted group-hover:text-accent" />
          </Link>
        )}
      </nav>
    </div>
  );
}
