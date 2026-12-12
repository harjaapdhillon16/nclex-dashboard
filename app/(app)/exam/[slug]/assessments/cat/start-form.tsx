"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { startCustomTestAction } from "../../../../actions";

export function StartCatForm({ examSlug, catExam, count, minutes, disabled }: { examSlug: string; catExam: number; count: number; minutes: number; disabled?: boolean }) {
  const [ready, setReady] = useState(false);
  return (
    <form action={startCustomTestAction} className="space-y-4">
      <input type="hidden" name="examSlug" value={examSlug} />
      <input type="hidden" name="kind" value="readiness" />
      <input type="hidden" name="mode" value="exam" />
      <input type="hidden" name="adaptive" value="true" />
      <input type="hidden" name="catExam" value={String(catExam)} />
      <input type="hidden" name="count" value={String(count)} />
      <input type="hidden" name="timeLimitMin" value={String(minutes)} />
      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-muted/40 p-3.5 text-sm leading-relaxed">
        <input type="checkbox" checked={ready} onChange={(e) => setReady(e.target.checked)} className="mt-1 h-4 w-4 accent-[var(--accent)]" />
        <span>
          I have read the rules above. I understand that I cannot go back to change an answer, that no feedback is shown during the exam, and that the clock keeps running once I begin.
        </span>
      </label>
      <button type="submit" disabled={!ready || disabled} className="btn btn-primary w-full sm:w-auto">
        <Play className="h-4 w-4 fill-current" />
        Begin the exam
      </button>
    </form>
  );
}
