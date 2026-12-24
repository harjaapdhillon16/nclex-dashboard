import Link from "next/link";
import { notFound } from "next/navigation";
import { and, asc, eq, ne } from "drizzle-orm";
import { ArrowLeft, BookOpen, ChevronRight, Clock, FileText, Video } from "lucide-react";
import { subjectStyle } from "@/lib/subject-style";
import { db } from "@/lib/db";
import { exams, studyMaterials } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { taxonomyNames } from "@/lib/tests";
import { syllabusSubjects } from "@/lib/syllabus";

export default async function ExamStudyMaterialsPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ kind?: string }>;
}) {
  const { slug } = await params;
  const { kind } = await searchParams;
  const user = await requireUser();

  const [exam] = await db.select().from(exams).where(eq(exams.slug, slug)).limit(1);
  if (!exam) notFound();

  const taxMap = await taxonomyNames(exam.id);
  const mats = await db
    .select()
    .from(studyMaterials)
    .where(and(eq(studyMaterials.examId, exam.id), eq(studyMaterials.status, "published"), ne(studyMaterials.kind, "cheatsheet")))
    .orderBy(asc(studyMaterials.id));

  const written = (await syllabusSubjects(exam.id, user.id)).reduce((a, s) => a + s.notes, 0);
  const filtered = kind ? mats.filter((m) => m.kind === kind) : mats;

  return (
    <div className="space-y-6">
      <div>
        <Link
          href={`/exam/${exam.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium muted hover:text-foreground mb-1.5"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to {exam.shortName} Home
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">{exam.shortName} study notes</h1>
        <p className="text-xs sm:text-sm muted max-w-2xl">
          Every lesson for this course in one list. If you&apos;re not sure where to begin, the{" "}
          <Link href={`/exam/${exam.slug}/learn`} className="text-accent underline">
            learning path
          </Link>{" "}
          puts them in order for you.
        </p>
      </div>

      {written > 0 && (
        <Link href={`/exam/${exam.slug}/syllabus`} className="panel flex items-center gap-4 border-accent/40 px-5 py-4 transition hover:border-accent">
          <BookOpen className="h-7 w-7 shrink-0 text-accent" />
          <span className="min-w-0 flex-1">
            <span className="block font-bold">{written.toLocaleString()} topic notes, by subject</span>
            <span className="block text-xs muted">Short notes with key points, exam traps and memory aids for each syllabus topic.</span>
          </span>
          <ChevronRight className="h-6 w-6 shrink-0 text-accent" />
        </Link>
      )}

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["", `All Resources (${mats.length})`],
            ["notes", `Topic-Wise Notes (${mats.filter((m) => m.kind === "notes").length})`],
            ["guide", `High-Yield Guides (${mats.filter((m) => m.kind === "guide").length})`],
            ["video", `Video Lectures (${mats.filter((m) => m.kind === "video").length})`],
          ] as const
        ).map(([k, label]) => (
          <Link
            key={k}
            href={k ? `/exam/${exam.slug}/study?kind=${k}` : `/exam/${exam.slug}/study`}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
              (kind ?? "") === k ? "border-accent bg-accent text-white" : "border-border bg-surface hover:bg-muted"
            }`}
          >
            {label}
          </Link>
        ))}
      </div>

      {/* Progressive Disclosure Accordion List */}
      {filtered.length === 0 && (
        <div className="panel panel-pad text-sm muted">There are no study notes for {exam.shortName} yet.</div>
      )}
      <div className="space-y-3">
        {filtered.map((m) => {
          const topicName = m.topicId ? taxMap.get(m.topicId)?.name : null;
          const st = subjectStyle(m.title, topicName);
          const Icon = st.icon;
          return (
            <Link key={m.id} href={`/exam/${exam.slug}/study/${m.id}`} className="panel group flex items-center gap-4 px-4 py-3.5 transition hover:-translate-y-px hover:border-accent/50 hover:shadow-sm">
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${st.tile}`}>
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1 space-y-1">
                <h2 className="text-base font-bold leading-snug">{m.title}</h2>
                <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs">
                  <span className="chip bg-accent-subtle text-accent border-accent/25 capitalize font-semibold">
                    {m.kind === "video" ? <Video className="h-3.5 w-3.5" /> : m.kind === "guide" ? <BookOpen className="h-3.5 w-3.5" /> : <FileText className="h-3.5 w-3.5" />}
                    {m.kind}
                  </span>
                  {topicName && <span className="chip bg-muted/60">{topicName}</span>}
                  {m.durationMinutes && <span className="inline-flex items-center gap-1 muted"><Clock className="h-3.5 w-3.5" /> {m.durationMinutes} min read</span>}
                </div>
              </div>
              <ChevronRight className="h-6 w-6 shrink-0 muted transition group-hover:translate-x-0.5 group-hover:text-accent" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
