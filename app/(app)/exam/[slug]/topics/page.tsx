import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { exams } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { ALL_TOPICS, LISTED_ENTRIES, MODULES, topicRows } from "@/lib/nclex-topics";
import { TopicBrowser, type ModuleChip } from "./browser";

export const metadata = { title: "Topic library" };

export default async function TopicLibraryPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ module?: string }> }) {
  const { slug } = await params;
  const { module: moduleParam } = await searchParams;
  await requireUser();
  if (slug !== "nclex-rn") notFound();
  const [exam] = await db.select().from(exams).where(eq(exams.slug, slug)).limit(1);
  if (!exam) notFound();

  const rows = topicRows();
  const modules: ModuleChip[] = MODULES.map((m) => ({
    no: m.no,
    name: m.name,
    short: m.short,
    blurb: m.blurb,
    count: m.topicCount,
    withBrief: ALL_TOPICS.filter((t) => t.hasBrief && t.listings.some((l) => l.moduleNo === m.no)).length,
  }));
  const withBrief = ALL_TOPICS.filter((t) => t.hasBrief).length;
  const initialModule = moduleParam && MODULES.some((m) => m.no === Number(moduleParam)) ? Number(moduleParam) : undefined;

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Topic library</h1>
        <p className="max-w-3xl text-sm muted">
          Every NCLEX-RN subject in {MODULES.length} modules, with a unique Topic ID for each one. Open a topic for a quick study brief: key concepts, what to assess, nursing care, labs, medication safety, patient teaching, emergency warning signs and the priority action.
        </p>
        <p className="text-xs faint">
          {ALL_TOPICS.length.toLocaleString()} topics ({LISTED_ENTRIES.toLocaleString()} listings; topics that belong to several modules are shown once and cross-listed) · {withBrief.toLocaleString()} with a study brief.
        </p>
      </header>
      <TopicBrowser examSlug={exam.slug} rows={rows} modules={modules} initialModule={initialModule} />
    </div>
  );
}
