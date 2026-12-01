"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { TopicRow } from "@/lib/nclex-topics";

export type ModuleChip = { no: number; name: string; short: string; blurb: string; count: number; withBrief: number };

const PAGE = 120;

export function TopicBrowser({ examSlug, rows, modules, initialModule }: { examSlug: string; rows: TopicRow[]; modules: ModuleChip[]; initialModule?: number }) {
  const [q, setQ] = useState("");
  const [mod, setMod] = useState<number | null>(initialModule ?? null);
  const [onlyBrief, setOnlyBrief] = useState(false);
  const [shown, setShown] = useState(PAGE);

  const moduleName = useMemo(() => new Map(modules.map((m) => [m.no, m.short])), [modules]);

  const filtered = useMemo(() => {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return rows.filter((r) => {
      if (mod != null && r.moduleNo !== mod && !r.also.includes(mod)) return false;
      if (onlyBrief && !r.brief) return false;
      if (!words.length) return true;
      const hay = `${r.name} ${r.id} ${r.group} ${moduleName.get(r.moduleNo) ?? ""}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [q, mod, onlyBrief, rows, moduleName]);

  const active = mod != null ? modules.find((m) => m.no === mod) : undefined;

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <label className="relative block">
          <span className="sr-only">Search the topic library</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 faint" />
          <input
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setShown(PAGE);
            }}
            placeholder="Search by name, Topic ID or group, e.g. heart failure, M02-A-011, antidote…"
            className="field pl-9"
          />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by module">
          <Chip
            active={mod == null}
            onClick={() => {
              setMod(null);
              setShown(PAGE);
            }}
          >
            All modules ({rows.length})
          </Chip>
          {modules.map((m) => (
            <Chip
              key={m.no}
              active={mod === m.no}
              onClick={() => {
                setMod(mod === m.no ? null : m.no);
                setShown(PAGE);
              }}
            >
              {m.no}. {m.short} ({m.count})
            </Chip>
          ))}
        </div>
        {active && (
          <p className="text-xs muted">
            <strong className="text-foreground">Module {active.no} · {active.name}.</strong> {active.blurb}
          </p>
        )}
        <label className="inline-flex items-center gap-2 text-xs muted">
          <input type="checkbox" checked={onlyBrief} onChange={(e) => setOnlyBrief(e.target.checked)} />
          Only topics with a study brief
        </label>
      </div>

      <p className="text-xs muted" aria-live="polite">
        {filtered.length} topic{filtered.length === 1 ? "" : "s"}
      </p>

      {filtered.length === 0 ? (
        <div className="panel panel-pad text-sm muted">No topics match. Try fewer words, or clear the module filter.</div>
      ) : (
        <>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.slice(0, shown).map((r) => (
              <li key={r.id}>
                <Link href={`/exam/${examSlug}/topics/${r.id}`} className="panel flex h-full flex-col gap-1 p-3 transition hover:border-accent/60">
                  <span className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-mono font-semibold text-accent">{r.id}</span>
                    <span className="faint">{moduleName.get(r.moduleNo)}</span>
                  </span>
                  <span className="text-sm font-semibold leading-snug">{r.name}</span>
                  <span className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-0.5 pt-1 text-[11px] faint">
                    <span>{r.group}</span>
                    {r.also.length > 0 && <span title="Also listed in other modules">+ {r.also.length} more module{r.also.length > 1 ? "s" : ""}</span>}
                    {!r.brief && <span className="text-amber-700 dark:text-amber-300">brief in progress</span>}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {filtered.length > shown && (
            <div className="flex justify-center">
              <button type="button" className="btn btn-secondary" onClick={() => setShown((n) => n + PAGE)}>
                Show more ({filtered.length - shown} left)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${active ? "border-accent bg-accent text-white" : "border-border bg-surface hover:bg-muted"}`}
    >
      {children}
    </button>
  );
}
