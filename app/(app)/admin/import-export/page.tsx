import { asc } from "drizzle-orm";
import { requirePermission } from "@/lib/permissions";
import { Download } from "lucide-react";
import { db } from "@/lib/db";
import { exams } from "@/lib/db/schema";
import { ImportForm } from "./import-form";
import { TEMPLATE_TYPES } from "@/lib/import-rows";
import { QUESTION_TYPE_LABELS, type QuestionType } from "@/lib/questions/types";

const EXPORTS = [
  ["questions", "All questions", "Every question with its status."],
  ["approved", "Live questions", "Only what learners can see."],
  ["cases", "Case studies", "All unfolding case studies."],
  ["results", "Learner results", "Scores and completion times."],
] as const;

export default async function ImportExportPage() {
  await requirePermission("import", "view");
  const allExams = await db.select({ slug: exams.slug, name: exams.name }).from(exams).orderBy(asc(exams.displayOrder));

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Import &amp; export</h1>
        <p className="text-sm muted">Bring questions in from a spreadsheet, or take your data out.</p>
      </header>

      <section className="space-y-3">
        <h2 className="h-section">Import questions</h2>
        <div className="panel panel-pad space-y-3 text-xs">
          <div>
            <div className="text-sm font-semibold">1. Download a template</div>
            <p className="muted">The Excel template has an example row for every question format, an instructions sheet and, for the chosen course, the exact unit, subject and topic names. Example rows are skipped on import.</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <a href="/api/admin/import/template?type=all&format=xlsx&exam=nclex-rn" className="btn btn-primary btn-sm"><Download className="h-3 w-3" /> All formats (Excel)</a>
            <a href="/api/admin/import/template?type=all&format=csv" className="btn btn-secondary btn-sm"><Download className="h-3 w-3" /> CSV</a>
            <a href="/api/admin/import/template?type=all&format=json" className="btn btn-secondary btn-sm"><Download className="h-3 w-3" /> JSON</a>
          </div>
          <details>
            <summary className="cursor-pointer font-semibold text-accent">One format only</summary>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {TEMPLATE_TYPES.map((t) => (
                <a key={t} href={`/api/admin/import/template?type=${t}&format=xlsx&exam=nclex-rn`} className="chip text-[11px] hover:border-accent">{QUESTION_TYPE_LABELS[t as QuestionType]}</a>
              ))}
            </div>
          </details>
          <div>
            <div className="text-sm font-semibold">2. Check, then import</div>
            <p className="muted">Tick “Check only” to see every problem without saving anything. Everything imports as a draft; duplicates of questions already in the course are skipped.</p>
          </div>
        </div>
        <ImportForm exams={allExams} />
      </section>

      <section className="panel panel-pad space-y-3">
        <h2 className="h-section">Export</h2>
        <ul className="divide-y divide-border text-xs">
          {EXPORTS.map(([entity, title, desc]) => (
            <li key={entity} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-sm font-semibold">{title}</div>
                <div className="muted">{desc}</div>
              </div>
              <div className="flex gap-1.5">
                {(["csv", "xlsx", "json"] as const).map((f) => (
                  <a key={f} href={`/api/admin/export?entity=${entity}&format=${f}`} className="btn btn-secondary btn-sm">
                    <Download className="h-3 w-3" />
                    {f === "xlsx" ? "Excel" : f.toUpperCase()}
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
