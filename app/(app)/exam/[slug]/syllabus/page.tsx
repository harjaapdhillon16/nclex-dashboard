import Link from "next/link";
import { ArrowLeft, CheckCircle2, ChevronRight, Circle, Search } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { syllabusSubjects, syllabusTopicList } from "@/lib/syllabus";
import { courseFor } from "../_course";

export const metadata = { title: "Syllabus and notes" };

/** Start Study: the course syllabus, subject by subject, with written notes and progress. */
export default async function SyllabusPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ subject?: string; q?: string }> }) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const user = await requireUser();
  const c = await courseFor(slug);
  const base = `/exam/${c.slug}/syllabus`;
  const q = (sp.q ?? "").trim().slice(0, 80);
  const subjects = await syllabusSubjects(c.id, user.id);
  const current = q ? undefined : subjects.find((s) => String(s.order) === sp.subject);
  const topics = q ? await syllabusTopicList(c.id, user.id, { search: q }) : current ? await syllabusTopicList(c.id, user.id, { subject: current.subject }) : null;
  const total = subjects.reduce((a, s) => ({ topics: a.topics + s.topics, notes: a.notes + s.notes, studied: a.studied + s.studied }), { topics: 0, notes: 0, studied: 0 });

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-1">
        {topics && (
          <Link href={base} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
            <ArrowLeft className="h-4 w-4" /> All subjects
          </Link>
        )}
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{q ? `Topics matching “${q}”` : (current?.subject ?? `${c.shortName} syllabus`)}</h1>
        <p className="text-sm muted">
          {q
            ? `${topics!.length}${topics!.length === 100 ? "+" : ""} topics found`
            : current
              ? `${current.studied} of ${current.topics} topics studied`
              : `${subjects.length} subjects, ${total.topics.toLocaleString()} topics${total.notes ? `, ${total.notes.toLocaleString()} with written notes` : ""}. You have studied ${total.studied.toLocaleString()}.`}
        </p>
      </header>

      {subjects.length > 0 && (
        <form action={base} role="search" className="flex gap-2">
          <input name="q" defaultValue={q} placeholder={`Search ${c.shortName} topics`} aria-label="Search topics" className="field flex-1" />
          <button type="submit" className="btn btn-primary">
            <Search className="h-4 w-4" /> Search
          </button>
        </form>
      )}

      {subjects.length === 0 && <div className="panel panel-pad text-sm muted">The syllabus for {c.shortName} has not been added yet.</div>}

      {topics ? (
        <ol className="panel divide-y divide-border overflow-hidden" aria-label="Topics">
          {topics.length === 0 && <li className="p-4 text-sm muted">No topic matches that search. Try a shorter word.</li>}
          {topics.map((t) => (
            <li key={t.id}>
              <Link href={`${base}/${t.id}`} className="flex items-center gap-3 px-4 py-3 hover:bg-muted/50">
                {t.studied ? <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-label="Studied" /> : <Circle className="h-5 w-5 shrink-0 opacity-40" aria-label="Not studied" />}
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">{t.name}</span>
                  <span className="block text-xs muted">{[q ? t.subject : null, t.hasNote ? `${t.minutes ?? 1} min read` : "Note coming soon"].filter(Boolean).join(" · ")}</span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 muted" />
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <ol className="space-y-3" aria-label="Subjects">
          {subjects.map((s) => (
            <li key={s.subject}>
              <Link href={`${base}?subject=${s.order}`} className="panel flex items-center gap-4 px-5 py-4 transition hover:border-accent/50">
                <span className="min-w-0 flex-1 space-y-1.5">
                  <span className="block font-bold">{s.subject}</span>
                  <span className="block text-xs muted">
                    {s.studied} of {s.topics} topics studied{s.notes ? ` · ${s.notes} notes` : ""}
                  </span>
                  <span className="block h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
                    <span className="block h-full rounded-full bg-accent" style={{ width: `${Math.round((s.studied / s.topics) * 100)}%` }} />
                  </span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 muted" />
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
