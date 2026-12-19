import { GraduationCap } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { courseFor } from "../_course";

export const metadata = { title: "After the exam" };

export default async function NextStepsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await requireUser();
  const c = await courseFor(slug);
  const steps =
    c.type === "english"
      ? [
          { title: "Getting your result", text: `Results arrive online from the test provider. Check the official ${c.shortName} website for the current timing.` },
          { title: "Sending your scores", text: "Send your score report to universities, employers or registration bodies through the provider's score-sending service." },
          { title: "Not the score you needed?", text: "Look at which skill held you back, practise it here and book a retake (or a single-skill retest where offered)." },
        ]
      : [
          { title: "Getting your result", text: `Your official result comes from the ${c.shortName} exam body. Check their website for how and when results are released.` },
          { title: "Licensure, registration or the next step", text: "Use your result for licensure, registration, school or the next exam in your pathway, following the official requirements." },
          { title: "If you need to retake", text: "Review your score report, focus on the weakest areas in Performance and build a new study schedule before you rebook." },
        ];
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">After the {c.shortName}</h1>
        <p className="text-sm muted">What happens once you have sat the {c.name}.</p>
      </header>
      <ol className="space-y-3">
        {steps.map((s, i) => (
          <li key={s.title} className="panel flex gap-4 px-5 py-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-subtle text-sm font-bold text-accent">{i + 1}</span>
            <div className="space-y-0.5">
              <h2 className="text-base font-bold">{s.title}</h2>
              <p className="text-sm muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="flex items-center gap-2 text-xs muted">
        <GraduationCap className="h-3.5 w-3.5 text-accent" /> Always confirm dates, fees and rules on the official {c.shortName} website; they change.
      </p>
    </div>
  );
}
