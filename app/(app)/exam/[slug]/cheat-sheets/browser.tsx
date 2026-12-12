"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Download, Search, Star } from "lucide-react";
import { subjectStyle } from "@/lib/subject-style";

export type SheetCard = { id: number; title: string; summary: string; category: string; topic: string; minutes: number };

export function CheatSheetBrowser({ examSlug, sheets, categories }: { examSlug: string; sheets: SheetCard[]; categories: { name: string; count: number }[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return sheets.filter((s) => (!cat || s.category === cat) && (!needle || `${s.title} ${s.topic} ${s.category}`.toLowerCase().includes(needle)));
  }, [q, cat, sheets]);

  return (
    <div className="grid gap-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
      {/* Subjects */}
      <nav aria-label="Filter by subject" className="lg:sticky lg:top-20 lg:self-start">
        <ul className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
          <li className="shrink-0">
            <SubjectButton active={cat === ""} onClick={() => setCat("")} icon={<Star className="h-4 w-4 text-amber-500" fill="currentColor" />} label="All" count={sheets.length} />
          </li>
          {categories.map((c) => {
            const st = subjectStyle(c.name);
            const Icon = st.icon;
            return (
              <li key={c.name} className="shrink-0">
                <SubjectButton
                  active={cat === c.name}
                  onClick={() => setCat(cat === c.name ? "" : c.name)}
                  icon={
                    <span className={`grid h-7 w-7 place-items-center rounded-lg ${st.tile}`}>
                      <Icon className="h-4 w-4" />
                    </span>
                  }
                  label={c.name}
                  count={c.count}
                />
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="min-w-0 space-y-4">
        <label className="relative block">
          <span className="sr-only">Search cheat sheets</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 faint" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter cheat sheets" className="field rounded-full py-3 pl-12 text-base" />
        </label>

        <p className="text-sm muted" aria-live="polite">
          {filtered.length} cheat sheet{filtered.length === 1 ? "" : "s"}
        </p>

        {filtered.length === 0 ? (
          <div className="panel panel-pad text-sm muted">No cheat sheets match that search. Try a shorter word or clear the filter.</div>
        ) : (
          <ul className="space-y-3">
            {filtered.map((s) => {
              const st = subjectStyle(s.title, s.topic, s.category);
              const Icon = st.icon;
              return (
                <li key={s.id} className="panel group flex items-center gap-4 px-4 py-3.5 transition hover:border-accent/50 hover:shadow-sm sm:px-5">
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${st.tile}`}>
                    <Icon className="h-6 w-6" />
                  </span>
                  <Link href={`/exam/${examSlug}/cheat-sheets/${s.id}`} className="min-w-0 flex-1">
                    <span className="block text-lg font-bold leading-snug group-hover:text-accent">{s.title}</span>
                    <span className="block truncate text-sm muted">{s.category}</span>
                  </Link>
                  <Link
                    href={`/exam/${examSlug}/cheat-sheets/${s.id}?download=1`}
                    className="btn btn-primary shrink-0 rounded-full px-5 py-2.5 text-sm"
                    aria-label={`Download ${s.title} as PDF`}
                  >
                    <Download className="h-4 w-4" />
                    <span className="hidden sm:inline">Download</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

function SubjectButton({ active, onClick, icon, label, count }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string; count: number }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm font-semibold transition ${
        active ? "border-accent bg-accent-subtle text-accent shadow-sm" : "border-border bg-surface hover:bg-muted"
      }`}
    >
      {icon}
      <span className="min-w-0 flex-1 leading-snug lg:truncate">{label}</span>
      <span className="text-xs font-medium muted tabular-nums">{count}</span>
    </button>
  );
}
