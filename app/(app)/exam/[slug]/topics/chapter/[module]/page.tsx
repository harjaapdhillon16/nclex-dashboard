import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { getBrief, getModule, MODULES, topicsInModule } from "@/lib/nclex-topics";

export default async function StudyBookChapterPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; module: string }>;
  searchParams: Promise<{ group?: string }>;
}) {
  const { slug, module: moduleParam } = await params;
  const sp = await searchParams;
  await requireUser();
  if (slug !== "nclex-rn") notFound();
  const moduleNo = Number(moduleParam);
  const part = getModule(moduleNo);
  if (!part) notFound();

  const topics = topicsInModule(moduleNo);
  const groups = part.groups
    .map((g) => ({
      ...g,
      topics: topics.filter((t) => t.listings.some((l) => l.moduleNo === moduleNo && l.groupKey === g.key)),
    }))
    .filter((g) => g.topics.length > 0);
  const prev = MODULES.find((m) => m.no === moduleNo - 1);
  const next = MODULES.find((m) => m.no === moduleNo + 1);
  const first = topics[0];
  const activeGroup = sp.group ? groups.find((g) => g.key === sp.group) : undefined;
  const PAGE_GROUP = 8;
  const displayedGroups = activeGroup ? [{ ...activeGroup, hidden: 0 }] : groups.map((g) => ({ ...g, topics: g.topics.slice(0, PAGE_GROUP), hidden: Math.max(0, g.topics.length - PAGE_GROUP) }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link href={`/exam/${slug}/topics`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" /> Study book contents
        </Link>
        <div className="flex items-center gap-2 text-[11px] muted">
          <span>Part {part.no} of {MODULES.length}</span>
          {prev && <Link href={`/exam/${slug}/topics/chapter/${prev.no}`} className="rounded-lg border border-border px-2 py-1 hover:bg-muted">← Part {prev.no}</Link>}
          {next && <Link href={`/exam/${slug}/topics/chapter/${next.no}`} className="rounded-lg border border-border px-2 py-1 hover:bg-muted">Part {next.no} →</Link>}
        </div>
      </div>

      <header className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-[#0b2a4a] to-[#1b5ea8] p-6 text-white sm:p-8">
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="relative space-y-3">
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-cyan-200">Part {String(part.no).padStart(2, "0")}</div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{part.name}</h1>
          <p className="max-w-3xl text-sm leading-relaxed text-white/75">{part.blurb}</p>
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-white/65">
            <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1">{topics.length} chapters</span>
            <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1">{groups.length} subject groups</span>
            <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1">Complete study-book content</span>
          </div>
          {first && (
            <Link href={`/exam/${slug}/topics/${first.id}`} className="btn bg-white font-bold text-[#0b2447] hover:bg-[#eaf2ff]">
              <BookOpen className="h-4 w-4" /> Start reading Part {part.no}
            </Link>
          )}
        </div>
      </header>

      <div className="space-y-5">
        {activeGroup && (
          <Link href={`/exam/${slug}/topics/chapter/${moduleNo}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" /> All subject groups in Part {moduleNo}
          </Link>
        )}
        {displayedGroups.map((group) => (
          <section key={group.key} className="space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-base font-bold tracking-tight">{group.name}</h2>
              <span className="text-[11px] muted">{group.topics.length + group.hidden} chapter{group.topics.length + group.hidden === 1 ? "" : "s"}</span>
            </div>
            <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
              {group.topics.map((topic) => {
                const brief = getBrief(topic.id);
                const minutes = brief ? Math.max(4, Math.round((brief.summary.length + brief.key.join(" ").length + brief.care.join(" ").length) / 1100)) : 4;
                return (
                  <Link key={topic.id} href={`/exam/${slug}/topics/${topic.id}`} className="group flex items-start gap-3 p-4 transition hover:bg-muted/40">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent-subtle font-mono text-[10px] font-bold text-accent">
                      {topic.id.split("-").pop()}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold leading-snug">{topic.name}</span>
                        <span className="font-mono text-[10px] text-accent">{topic.id}</span>
                        {brief && <CheckCircle2 className="h-3 w-3 text-emerald-600" aria-label="Full chapter content available" />}
                      </span>
                      {brief && <span className="mt-1 block line-clamp-2 text-xs leading-relaxed muted">{brief.summary.slice(0, 170)}{brief.summary.length > 170 ? "…" : ""}</span>}
                      <span className="mt-1 inline-flex items-center gap-1 text-[10px] faint"><Clock className="h-3 w-3" /> {minutes} min read</span>
                    </span>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-foreground/25 transition group-hover:text-accent" />
                  </Link>
                );
              })}
            </div>
            {!activeGroup && group.hidden > 0 && (
              <div className="flex justify-end">
                <Link href={`/exam/${slug}/topics/chapter/${moduleNo}?group=${encodeURIComponent(group.key)}`} className="text-[11px] font-semibold text-accent hover:underline">
                  Show all {group.topics.length + group.hidden} chapters in this group →
                </Link>
              </div>
            )}
          </section>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
        {prev ? <Link href={`/exam/${slug}/topics/chapter/${prev.no}`} className="btn btn-secondary btn-sm"><ArrowLeft className="h-3.5 w-3.5" /> Part {prev.no}: {prev.short}</Link> : <span />}
        {next ? <Link href={`/exam/${slug}/topics/chapter/${next.no}`} className="btn btn-primary btn-sm">Part {next.no}: {next.short} <ArrowRight className="h-3.5 w-3.5" /></Link> : <Link href={`/exam/${slug}/topics`} className="btn btn-secondary btn-sm">Back to contents</Link>}
      </div>
    </div>
  );
}
