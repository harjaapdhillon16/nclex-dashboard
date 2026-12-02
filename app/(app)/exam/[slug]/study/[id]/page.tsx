import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { ArrowLeft, BookOpen, Clock, ExternalLink } from "lucide-react";
import { db } from "@/lib/db";
import { exams, studyMaterials } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { taxonomyNames } from "@/lib/tests";
import { MarkdownText } from "@/components/markdown-text";
import { AIVideoLesson } from "@/components/ai-video-lesson";
import { materialLessonScenes } from "@/lib/video-lessons";

export default async function StudyMaterialPage({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}) {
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
  const taxMap = await taxonomyNames(exam.id);
  const topic = material.topicId ? taxMap.get(material.topicId)?.name : null;

  return (
    <div className="space-y-5">
      <Link href={`/exam/${exam.slug}/study`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline">
        <ArrowLeft className="h-3.5 w-3.5" /> All study notes
      </Link>

      <article className="panel overflow-hidden">
        <header className="border-b border-border bg-muted/20 p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="chip bg-accent-subtle text-accent border-accent/25 capitalize font-semibold">
              <BookOpen className="h-3.5 w-3.5" /> {material.kind}
            </span>
            {topic && <span className="chip">{topic}</span>}
            {material.durationMinutes && (
              <span className="inline-flex items-center gap-1 muted"><Clock className="h-3 w-3" /> {material.durationMinutes} min read</span>
            )}
            <span className="ml-auto text-[10px] muted">{exam.shortName}</span>
          </div>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">{material.title}</h1>
          {material.summary && <p className="mt-2 max-w-3xl text-sm leading-relaxed muted">{material.summary}</p>}
        </header>
        <div className="p-5 sm:p-7">
          {material.kind === "video" && (
            <div className="mb-5">
              <AIVideoLesson title={material.title} scenes={materialLessonScenes(material.title, material.summary, material.body)} src={material.url} />
            </div>
          )}
          {material.url && (
            <a href={material.url} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm mb-5">
              <ExternalLink className="h-3.5 w-3.5" /> Open attached resource
            </a>
          )}
          {material.body ? (
            <div className="prose-qx">
              <MarkdownText text={material.body} />
            </div>
          ) : (
            <p className="text-sm muted">This lesson has no written body yet.</p>
          )}
        </div>
      </article>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4 text-xs">
        <span className="muted">Continue with the unit path or test yourself on this topic.</span>
        <div className="flex gap-2">
          <Link href={`/exam/${exam.slug}/learn`} className="btn btn-secondary btn-sm">Learning path</Link>
          <Link href={`/exam/${exam.slug}/create`} className="btn btn-primary btn-sm">Practice this course</Link>
        </div>
      </div>
    </div>
  );
}
