import { ArrowRight, CheckCircle2, Circle } from "lucide-react";
import { inArray } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/lib/db";
import { results } from "@/lib/db/schema";
import { sittingState } from "@/lib/exam-sittings";
import type { TestConfig } from "@/lib/tests";
import { openExamSectionAction } from "../../../exam/[slug]/study-actions";

/** Shown after each section of a real-format exam: section scores so far and the way into the next one. */
export async function SittingProgress({ userId, exam, sitting }: { userId: string; exam: { id: number; slug: string }; sitting: NonNullable<TestConfig["sitting"]> }) {
  const state = await sittingState(userId, exam, sitting);
  if (!state) return null;
  const taken = [...state.byIndex.values()];
  const scores = new Map((await db.select({ testId: results.testId, percent: results.percent }).from(results).where(inArray(results.testId, taken.map((t) => t.id)))).map((r) => [r.testId, r.percent]));
  const open = taken.find((t) => t.status === "in_progress");
  const next = open ? null : state.format.sections[state.nextIndex];
  return (
    <section className="no-print panel panel-pad space-y-3 border-accent/40" aria-label="Exam sections">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">{state.format.title}</h2>
          <p className="text-sm muted">{open || next ? "This was one section of the exam. Continue when you are ready." : "You have finished every section of this exam."}</p>
        </div>
        {(open || next) && (
          <form action={openExamSectionAction}>
            <input type="hidden" name="examSlug" value={exam.slug} />
            <input type="hidden" name="format" value={sitting.format} />
            <input type="hidden" name="sitting" value={sitting.id} />
            <button type="submit" className="btn btn-primary">
              {open ? "Resume section" : `Start ${next!.name}`} <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}
      </div>
      <ol className="divide-y divide-border text-sm">
        {state.format.sections.map((s, i) => {
          const t = state.byIndex.get(i);
          const score = t ? scores.get(t.id) : undefined;
          return (
            <li key={s.name} className="flex items-center gap-2 py-2">
              {t?.status === "completed" ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : <Circle className="h-4 w-4 opacity-40" />}
              <span className="flex-1">{s.name}</span>
              <span className="text-xs muted">
                {t?.status === "completed" && score != null ? (
                  <Link href={`/test/${t.id}/results`} className="font-semibold text-accent underline">{Math.round(score)}%</Link>
                ) : t ? "In progress" : s.available ? `${s.count} questions · ${s.minutes} min` : "Not enough questions yet"}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
