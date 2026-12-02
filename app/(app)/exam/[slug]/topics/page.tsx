import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq, sql } from "drizzle-orm";
import { ArrowRight, BookOpen, Library, Search, Sparkles } from "lucide-react";
import { db } from "@/lib/db";
import { exams, questions } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { ALL_TOPICS, LISTED_ENTRIES, MODULES, topicRows } from "@/lib/nclex-topics";
import { TopicBrowser, type ModuleChip } from "./browser";

export const metadata = { title: "Digital nursing study book" };

export default async function TopicLibraryPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ module?: string }> }) {
  const { slug } = await params;
  const { module: moduleParam } = await searchParams;
  await requireUser();
  if (slug !== "nclex-rn") notFound();
  const [exam] = await db.select().from(exams).where(eq(exams.slug, slug)).limit(1);
  if (!exam) notFound();

  const [{ n: questionCount }] = await db
    .select({ n: sql<number>`count(*)::int` })
    .from(questions)
    .where(and(eq(questions.examId, exam.id), eq(questions.status, "published")));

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
    <div className="space-y-7">
      <header className="relative overflow-hidden rounded-3xl border border-[#1b5ea8]/30 bg-gradient-to-br from-[#071a33] via-[#0b2a4a] to-[#1b5ea8] p-6 text-white shadow-[0_24px_60px_-30px_rgba(11,36,71,.7)] sm:p-9">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#7fb3ff]/20 blur-3xl" />
        <div className="relative grid gap-7 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-100">
              <Library className="h-3.5 w-3.5" /> Digital study book · 2026 edition
            </span>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">NCLEX-RN Digital Nursing Study Book</h1>
            <p className="max-w-2xl text-sm leading-relaxed text-white/75">
              A complete, chapter-wise nursing textbook. Every one of the {MODULES.length} parts opens into subject chapters written in
              simple nursing language, with definitions, causes, signs, pathophysiology, diagnostics, management, nursing priorities,
              safety, high-yield points and clinical considerations.
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Link href={`/exam/${slug}/topics/chapter/1`} className="btn bg-white font-bold text-[#0b2447] hover:bg-[#eaf2ff]">
                <BookOpen className="h-4 w-4" /> Start with Part 1
              </Link>
              <a href="#book-search" className="btn border border-white/25 bg-white/5 text-white hover:bg-white/10">
                <Search className="h-4 w-4" /> Search all chapters
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["18", "parts in the book"],
              [ALL_TOPICS.length.toLocaleString(), "nursing chapters"],
              [questionCount.toLocaleString(), "topic-wise practice questions"],
              [`${withBrief.toLocaleString()}`, "chapters with full content"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                <div className="text-2xl font-extrabold tracking-tight">{v}</div>
                <div className="mt-0.5 text-[10px] leading-tight text-white/55">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold tracking-tight">Contents</h2>
            <p className="text-xs muted">Open a part to see its subject chapters. Every chapter links to the full explanation and practice questions.</p>
          </div>
          <span className="text-[11px] muted">{LISTED_ENTRIES.toLocaleString()} listings · cross-listed chapters appear once</span>
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {MODULES.map((m) => {
            const briefCount = ALL_TOPICS.filter((t) => t.hasBrief && t.listings.some((l) => l.moduleNo === m.no)).length;
            return (
              <Link key={m.no} href={`/exam/${slug}/topics/chapter/${m.no}`} className="group flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 transition hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md">
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent-subtle font-mono text-xs font-extrabold text-accent">
                    {String(m.no).padStart(2, "0")}
                  </span>
                  <ArrowRight className="h-4 w-4 text-foreground/25 transition group-hover:text-accent" />
                </div>
                <div>
                  <h3 className="text-sm font-bold leading-snug">{m.name}</h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed muted">{m.blurb}</p>
                </div>
                <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-2 text-[10px]">
                  <span className="font-semibold text-accent">{m.topicCount} chapters</span>
                  <span className="muted">{briefCount} with full content</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section id="book-search" className="scroll-mt-24 space-y-3 border-t border-border pt-7">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-subtle text-accent"><Sparkles className="h-5 w-5" /></span>
          <div>
            <h2 className="text-lg font-bold tracking-tight">Search the complete topic index</h2>
            <p className="text-xs muted">Browse all {ALL_TOPICS.length.toLocaleString()} chapters by module, group or Topic ID.</p>
          </div>
        </div>
        <TopicBrowser examSlug={exam.slug} rows={rows} modules={modules} initialModule={initialModule} />
      </section>
    </div>
  );
}
