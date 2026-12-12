import Link from "next/link";
import { notFound } from "next/navigation";
import { and, asc, eq } from "drizzle-orm";
import { ArrowLeft, ArrowRight, Clock, PenLine } from "lucide-react";
import { db } from "@/lib/db";
import { exams, studyMaterials, taxonomy } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { AutoPrint, PrintButton } from "@/components/print-button";
import { StudyBook } from "@/components/study-book";
import { subjectStyle } from "@/lib/subject-style";

export default async function CheatSheetPage({ params, searchParams }: { params: Promise<{ slug: string; id: string }>; searchParams: Promise<{ download?: string }> }) {
  const { slug, id } = await params;
  const { download } = await searchParams;
  await requireUser();
  const sheetId = Number(id);
  if (!Number.isFinite(sheetId)) notFound();

  const [exam] = await db.select().from(exams).where(eq(exams.slug, slug)).limit(1);
  if (!exam) notFound();

  const all = await db
    .select({ id: studyMaterials.id, title: studyMaterials.title })
    .from(studyMaterials)
    .where(and(eq(studyMaterials.examId, exam.id), eq(studyMaterials.kind, "cheatsheet"), eq(studyMaterials.status, "published")))
    .orderBy(asc(studyMaterials.id));
  const idx = all.findIndex((s) => s.id === sheetId);
  if (idx < 0) notFound();
  const [sheet] = await db.select().from(studyMaterials).where(eq(studyMaterials.id, sheetId)).limit(1);

  let topicName: string | undefined;
  let categoryName: string | undefined;
  if (sheet.topicId) {
    const [t] = await db.select().from(taxonomy).where(eq(taxonomy.id, sheet.topicId)).limit(1);
    topicName = t?.name;
    if (t?.parentId) categoryName = (await db.select().from(taxonomy).where(eq(taxonomy.id, t.parentId)).limit(1))[0]?.name;
  }
  const style = subjectStyle(sheet.title, topicName, categoryName);
  const Icon = style.icon;
  const prev = all[idx - 1];
  const next = all[idx + 1];

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link href={`/exam/${exam.slug}/cheat-sheets`} className="no-print inline-flex items-center gap-1.5 text-xs font-medium muted hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" />
        All cheat sheets
      </Link>

      {download ? <AutoPrint /> : null}
      <article className="panel overflow-hidden">
        <header className={`relative overflow-hidden bg-gradient-to-br ${style.hero} px-6 py-6 text-white sm:px-8`}>
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
          <div className="relative flex items-center gap-5">
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-white/85">
                <span className="rounded-full bg-white/15 px-2.5 py-1 uppercase tracking-wider">Cheat sheet</span>
                {categoryName && <span>{categoryName}</span>}
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {sheet.durationMinutes ?? 2} min
                </span>
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{sheet.title}</h1>
              {topicName && <p className="text-sm text-white/80">{topicName}</p>}
            </div>
            <span className="hidden h-16 w-16 shrink-0 place-items-center rounded-full bg-white/15 sm:grid">
              <Icon className="h-8 w-8" />
            </span>
          </div>
        </header>
        <div className="space-y-4 px-5 py-5 sm:px-8">
          <StudyBook body={sheet.body ?? ""} style={style} />
        <p className="border-t border-border pt-3 text-[11px] leading-snug faint">
          Quick-revision summary for exam preparation. Always follow your facility&apos;s policies and current guidelines in practice. {exam.name} study material from QREXq, an independent
          education platform.
        </p>
        </div>
      </article>

      <div className="no-print flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <PrintButton label="Download PDF" download />
          {sheet.topicId && (
            <Link href={`/exam/${exam.slug}/create?topicId=${sheet.topicId}`} className="btn btn-primary btn-sm">
              <PenLine className="h-3.5 w-3.5" />
              Practice this topic
            </Link>
          )}
        </div>
        <div className="flex items-center gap-2">
          {prev && (
            <Link href={`/exam/${exam.slug}/cheat-sheets/${prev.id}`} className="btn btn-secondary btn-sm" title={prev.title}>
              <ArrowLeft className="h-3.5 w-3.5" /> Previous
            </Link>
          )}
          {next && (
            <Link href={`/exam/${exam.slug}/cheat-sheets/${next.id}`} className="btn btn-secondary btn-sm" title={next.title}>
              Next <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
