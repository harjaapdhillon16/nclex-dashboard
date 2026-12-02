import { Info } from "lucide-react";

/** Shared, exam-safe instructions. No client state, so it can appear on any server page. */
export function ExamInstructions({
  title = "Examination instructions",
  items,
  minutes,
  adaptive = false,
  notes,
}: {
  title?: string;
  items: string;
  minutes?: number;
  adaptive?: boolean;
  notes?: string;
}) {
  const rows = [
    ["Format", adaptive ? "Computerized adaptive test (CAT): each item is selected from your previous answer." : "Fixed test: the questions are selected before you begin."],
    ["Length", items],
    ...(minutes ? [["Time", `${minutes} minutes. The clock starts when the test opens and submits automatically when it reaches zero.`]] : []),
    ["Navigation", adaptive ? "One item at a time. Past CAT items cannot be reviewed or changed, and the item number and total are never shown, as on the real exam." : "Use Previous, Next and Navigate to move between items before submitting."],
    ["Feedback", "No answers or rationales are shown during the exam. The full report appears after submission."],
    ["Tools", "Calculator, lab values and a personal note are available from the toolbar when the course enables them."],
    ["Submission", "Use End exam or the final Next/Finish control. You will be asked to confirm before the test is scored."],
    ["Results", "You receive an overall score, category and clinical-judgment breakdown, strengths and weaknesses, and a revision plan."],
  ];
  return (
    <details className="panel overflow-hidden">
      <summary className="flex cursor-pointer list-none items-center gap-2 p-4 text-sm font-bold hover:bg-muted/40">
        <Info className="h-4 w-4 text-accent" />
        {title}
      </summary>
      <div className="border-t border-border p-4">
        {notes && <p className="mb-3 rounded-lg bg-accent-subtle px-3 py-2 text-xs leading-relaxed text-foreground/80">{notes}</p>}
        <dl className="grid gap-2 text-xs sm:grid-cols-[140px_1fr]">
          {rows.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="font-semibold text-foreground/70">{k}</dt>
              <dd className="mb-1 leading-relaxed muted">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-[10px] leading-relaxed faint">
          This is an educational preparation assessment, not the official NCLEX or an official NCSBN result. Practice scores and
          readiness estimates are not guarantees.
        </p>
      </div>
    </details>
  );
}
