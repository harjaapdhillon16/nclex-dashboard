import Link from "next/link";
import { Lock, Play } from "lucide-react";
import type { PlannedFormat } from "@/lib/exam-sittings";
import { openExamSectionAction } from "../study-actions";

/** Real exam layouts: every section with its official size and time, taken one after another. */
export function ExamFormats({ slug, formats, hasFullAccess }: { slug: string; formats: PlannedFormat[]; hasFullAccess: boolean }) {
  return (
    <section className="space-y-3" aria-label="Real exam format">
      <div>
        <h2 className="text-lg font-bold">Real exam format</h2>
        <p className="text-sm muted">Timed sections in the same order as the real exam. You can take a break between sections, but cannot go back to a finished one.</p>
      </div>
      {formats.map((f) => {
        const ready = f.sections.filter((s) => s.available);
        const short = ready.some((s) => s.count < s.realCount) || ready.length < f.sections.length;
        return (
          <div key={f.key} className="panel space-y-3 px-5 py-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="font-bold">{f.title}</h3>
                <p className="text-xs muted">{f.note}</p>
              </div>
              {ready.length === 0 ? (
                <span className="chip text-[11px]">Needs more questions</span>
              ) : hasFullAccess ? (
                <form action={openExamSectionAction}>
                  <input type="hidden" name="examSlug" value={slug} />
                  <input type="hidden" name="format" value={f.key} />
                  <button type="submit" className="btn btn-primary">
                    <Play className="h-4 w-4 fill-current" /> Start
                  </button>
                </form>
              ) : (
                <Link href="/plans?locked=mock" className="btn btn-secondary">
                  <Lock className="h-4 w-4" /> Upgrade
                </Link>
              )}
            </div>
            <ol className="divide-y divide-border text-sm">
              {f.sections.map((s, i) => (
                <li key={s.name} className="flex flex-wrap justify-between gap-x-4 py-2">
                  <span className={s.available ? "font-medium" : "muted"}>{i + 1}. {s.name}</span>
                  <span className="text-xs tabular-nums muted">
                    {!s.available
                      ? `Not enough questions yet (real exam: ${s.realCount})`
                      : s.count < s.realCount
                        ? `${s.count} of ${s.realCount} questions · ${s.minutes} of ${s.realMinutes} min`
                        : `${s.count} questions · ${s.minutes} min`}
                  </span>
                </li>
              ))}
            </ol>
            {ready.length > 0 && short && <p className="text-xs text-amber-700 dark:text-amber-300">Shortened: this course does not have enough questions for the full exam yet, so times are reduced to match.</p>}
          </div>
        );
      })}
    </section>
  );
}
