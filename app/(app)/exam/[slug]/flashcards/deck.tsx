"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState, useTransition } from "react";
import { ArrowLeft, ArrowRight, LayoutGrid, Layers, PartyPopper, Printer, RotateCcw, Shuffle, Sparkles, SquareStack } from "lucide-react";
import { MarkdownText, renderInlineMarkdown } from "@/components/markdown-text";
import { gradeFlashcardAction } from "../../../actions";

export type DeckCard = { id: number; front: string; back: string; box: number; due: boolean; unit: string | null };
type Rating = "again" | "good" | "easy";

/** Front colours, rotating card by card like the printed QREXq deck. */
const FRONT_COLOURS = ["#2563eb", "#7c3aed", "#059669", "#db2777", "#d97706", "#0891b2"];
const frontColour = (n: number) => FRONT_COLOURS[(n - 1) % FRONT_COLOURS.length]!;
const pad = (n: number) => String(n).padStart(2, "0");

/** One flashcard face pair, styled like the printed deck: coloured question side, mint answer side. */
function CardFaces({ n, unit, front, back, examName, compact = false }: { n: number; unit: string | null; front: string; back: string; examName: string; compact?: boolean }) {
  return (
    <>
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center rounded-3xl text-center text-white shadow-lg ${compact ? "p-4" : "p-6 sm:p-10"}`}
        style={{ backfaceVisibility: "hidden", background: frontColour(n) }}
      >
        <div className={`${compact ? "text-[10px]" : "text-xs"} font-semibold uppercase tracking-[0.18em] opacity-85`}>{unit ?? "Quick review"}</div>
        <div className={`${compact ? "mt-1.5 text-xl" : "mt-3 text-3xl sm:text-4xl"} font-light tracking-wide`}>FLASHCARD {pad(n)}</div>
        <div className={`${compact ? "mt-3 line-clamp-5 text-sm" : "mt-6 text-xl sm:text-2xl"} font-medium leading-snug`}>{renderInlineMarkdown(front)}</div>
        <div className={`${compact ? "mt-3 text-[9px]" : "mt-6 text-[11px]"} font-semibold uppercase tracking-[0.25em] opacity-60`}>Think · Recall · Flip</div>
      </div>
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-[#d1fae5] text-center text-[#065f46] shadow-lg ${compact ? "p-4" : "p-6 sm:p-10"}`}
        style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
      >
        <div className={`${compact ? "text-[10px]" : "text-xs"} font-bold uppercase tracking-[0.2em] text-emerald-600/80`}>Answer</div>
        <div
          className={`${compact ? "mt-2 line-clamp-6 text-sm [&_p]:text-sm" : "mt-4 max-h-[60%] overflow-y-auto text-lg sm:text-xl [&_li]:my-1 [&_p]:my-1.5 [&_p]:text-lg [&_ul]:text-left"} w-full font-medium leading-snug`}
        >
          <MarkdownText text={back} />
        </div>
        <div className={`${compact ? "mt-2 text-[9px]" : "mt-5 text-[11px]"} font-semibold uppercase tracking-[0.18em] text-slate-500`}>{examName} quick review</div>
      </div>
    </>
  );
}

/** A small card in the grid view that flips on click. */
function GridCard({ n, card, examName }: { n: number; card: DeckCard; examName: string }) {
  const [flip, setFlip] = useState(false);
  return (
    <button type="button" onClick={() => setFlip((f) => !f)} className="block aspect-[4/5] w-full text-left" style={{ perspective: "1200px" }} aria-label={`Flashcard ${n}: ${flip ? "show question" : "show answer"}`}>
      <div className="relative h-full w-full transition-transform duration-500" style={{ transformStyle: "preserve-3d", transform: flip ? "rotateY(180deg)" : "none" }}>
        <CardFaces n={n} unit={card.unit} front={card.front} back={card.back} examName={examName} compact />
      </div>
    </button>
  );
}

const BOX_LABELS = ["New", "Learning", "Reviewing", "Almost there", "Mastered"];
const BOX_COLORS = ["bg-slate-400", "bg-rose-500", "bg-amber-500", "bg-sky-500", "bg-emerald-500"];
const INTERVAL_HOURS = [0.2, 24, 72, 168, 336];
const nextBox = (box: number, r: Rating) => (r === "again" ? 0 : r === "easy" ? Math.min(4, box + 2) : Math.min(4, box + 1));
const fmt = (h: number) => (h < 1 ? `${Math.round(h * 60)} min` : h < 48 ? `${Math.round(h / 24)} day` : h < 168 ? `${Math.round(h / 24)} days` : `${Math.round(h / 168)} wk`);

function shuffled<T>(a: T[]) {
  const out = [...a];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

export function FlashcardDeck({ examSlug, examName, cards: initial }: { examSlug: string; examName: string; cards: DeckCard[] }) {
  const [cards, setCards] = useState(initial);
  const [view, setView] = useState<"study" | "grid">("study");
  const numberOf = useMemo(() => new Map(initial.map((c, i) => [c.id, i + 1])), [initial]);
  const dueCount = cards.filter((c) => c.due).length;
  const [mode, setMode] = useState<"due" | "all">(dueCount ? "due" : "all");
  const [queue, setQueue] = useState<number[]>(() => (dueCount ? initial.filter((c) => c.due) : initial).map((c) => c.id));
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [tally, setTally] = useState<Record<Rating, number>>({ again: 0, good: 0, easy: 0 });
  const [, startTransition] = useTransition();

  const byId = useMemo(() => new Map(cards.map((c) => [c.id, c])), [cards]);
  const current = byId.get(queue[pos] ?? -1);
  const done = pos >= queue.length;
  const boxCounts = [0, 1, 2, 3, 4].map((b) => cards.filter((c) => c.box === b).length);

  const start = useCallback(
    (m: "due" | "all", mix = false) => {
      const list = (m === "due" ? cards.filter((c) => c.due) : cards).map((c) => c.id);
      setMode(m);
      setQueue(mix ? shuffled(list) : list);
      setPos(0);
      setFlipped(false);
      setTally({ again: 0, good: 0, easy: 0 });
    },
    [cards],
  );

  const rate = useCallback(
    (r: Rating) => {
      if (!current || !flipped) return;
      const nb = nextBox(current.box, r);
      setCards((cs) => cs.map((c) => (c.id === current.id ? { ...c, box: nb, due: r === "again" } : c)));
      setTally((t) => ({ ...t, [r]: t[r] + 1 }));
      // "Again" cards come back at the end of this session.
      if (r === "again") setQueue((q) => [...q, current.id]);
      setFlipped(false);
      setPos((p) => p + 1);
      const fd = new FormData();
      fd.set("flashcardId", String(current.id));
      fd.set("rating", r);
      fd.set("examSlug", examSlug);
      startTransition(() => {
        void gradeFlashcardAction(fd);
      });
    },
    [current, flipped, examSlug],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;
      if (view !== "study") return;
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        if (!done) setFlipped((f) => !f);
      } else if (e.key === "1") rate("again");
      else if (e.key === "2") rate("good");
      else if (e.key === "3") rate("easy");
      else if (e.key === "ArrowRight" && !done) {
        setFlipped(false);
        setPos((p) => Math.min(queue.length, p + 1));
      } else if (e.key === "ArrowLeft") {
        setFlipped(false);
        setPos((p) => Math.max(0, p - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [rate, done, queue.length, view]);

  const progress = queue.length ? Math.round((Math.min(pos, queue.length) / queue.length) * 100) : 0;

  return (
    <div className="space-y-6">
    <div className="no-print space-y-6">
      {/* Mastery overview */}
      <div className="panel p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold">Your progress</h2>
          <span className="text-sm muted">
            <span className="font-bold text-emerald-600 dark:text-emerald-400">{boxCounts[4]}</span> of {cards.length} mastered
          </span>
        </div>
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-muted">
          {boxCounts.map((n, b) => (n ? <div key={b} className={BOX_COLORS[b]} style={{ width: `${(n / Math.max(1, cards.length)) * 100}%` }} title={`${BOX_LABELS[b]}: ${n}`} /> : null))}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
          {BOX_LABELS.map((l, b) => (
            <span key={l} className="inline-flex items-center gap-1.5">
              <span className={`h-2.5 w-2.5 rounded-full ${BOX_COLORS[b]}`} />
              {l} <span className="font-bold tabular-nums">{boxCounts[b]}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Mode */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="mr-2 inline-flex rounded-full border border-border bg-surface p-1">
          <button type="button" onClick={() => setView("study")} className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${view === "study" ? "bg-[#1f1d2e] text-white dark:bg-white dark:text-[#1f1d2e]" : "hover:bg-muted"}`}>
            <SquareStack className="h-4 w-4" /> Study
          </button>
          <button type="button" onClick={() => setView("grid")} className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${view === "grid" ? "bg-[#1f1d2e] text-white dark:bg-white dark:text-[#1f1d2e]" : "hover:bg-muted"}`}>
            <LayoutGrid className="h-4 w-4" /> All cards
          </button>
        </div>
        {view === "study" && (<>
        <button type="button" onClick={() => start("due")} className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${mode === "due" ? "border-accent bg-accent text-white" : "border-border bg-surface hover:bg-muted"}`}>
          Due now ({dueCount})
        </button>
        <button type="button" onClick={() => start("all")} className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${mode === "all" ? "border-accent bg-accent text-white" : "border-border bg-surface hover:bg-muted"}`}>
          All cards ({cards.length})
        </button>
        <button type="button" onClick={() => start(mode, true)} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold hover:bg-muted">
          <Shuffle className="h-4 w-4" /> Shuffle
        </button>
        </>)}
        <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold hover:bg-muted">
          <Printer className="h-4 w-4" /> Print deck
        </button>
        <span className={`ml-auto hidden text-xs muted ${view === "study" ? "xl:inline" : ""}`}>
          <kbd className="rounded border border-border px-1.5">Space</kbd> flip · <kbd className="rounded border border-border px-1.5">1</kbd>
          <kbd className="ml-0.5 rounded border border-border px-1.5">2</kbd>
          <kbd className="ml-0.5 rounded border border-border px-1.5">3</kbd> rate · <kbd className="rounded border border-border px-1.5">←</kbd>
          <kbd className="ml-0.5 rounded border border-border px-1.5">→</kbd> move
        </span>
      </div>

      {view === "grid" ? (
        <div className="space-y-3">
          <p className="text-sm muted">Tap any card to flip it. Print the deck to get question pages and answer pages for double-sided printing.</p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
            {cards.map((c) => (
              <GridCard key={c.id} n={numberOf.get(c.id) ?? 0} card={c} examName={examName} />
            ))}
          </div>
        </div>
      ) : queue.length === 0 ? (
        <div className="panel flex flex-col items-center gap-3 px-6 py-14 text-center">
          <PartyPopper className="h-10 w-10 text-emerald-500" />
          <h3 className="text-xl font-bold">Nothing due right now</h3>
          <p className="max-w-md text-sm muted">You have reviewed every card that is due. Come back later, or study all cards now.</p>
          <button type="button" onClick={() => start("all")} className="btn btn-primary mt-2">
            Study all cards
          </button>
        </div>
      ) : done ? (
        <div className="panel flex flex-col items-center gap-4 px-6 py-12 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-600">
            <Sparkles className="h-8 w-8" />
          </span>
          <h3 className="text-2xl font-bold">Session complete</h3>
          <div className="grid w-full max-w-md grid-cols-3 gap-3">
            {(
              [
                ["Again", tally.again, "text-rose-600"],
                ["Good", tally.good, "text-sky-600"],
                ["Easy", tally.easy, "text-emerald-600"],
              ] as const
            ).map(([l, n, c]) => (
              <div key={l} className="rounded-2xl border border-border p-3">
                <div className={`text-2xl font-bold tabular-nums ${c}`}>{n}</div>
                <div className="text-xs muted">{l}</div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <button type="button" onClick={() => start(mode, true)} className="btn btn-primary">
              <RotateCcw className="h-4 w-4" /> Study again
            </button>
            <Link href={`/exam/${examSlug}`} className="btn btn-secondary">
              Back to home
            </Link>
          </div>
        </div>
      ) : current ? (
        <div className="mx-auto max-w-xl space-y-4">
          <div className="flex items-center gap-3 text-sm">
            <span className="font-semibold tabular-nums">
              Card {pos + 1} of {queue.length}
            </span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${progress}%` }} />
            </div>
            <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-white ${BOX_COLORS[current.box]}`}>
              <Layers className="h-3.5 w-3.5" /> {BOX_LABELS[current.box]}
            </span>
          </div>

          {/* The card */}
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            aria-label={flipped ? "Show question" : "Show answer"}
            className="mx-auto block h-[26rem] w-full max-w-xl text-left sm:h-[28rem]"
            style={{ perspective: "1600px" }}
          >
            <div className="relative h-full w-full transition-transform duration-500" style={{ transformStyle: "preserve-3d", transform: flipped ? "rotateY(180deg)" : "none" }}>
              <CardFaces n={numberOf.get(current.id) ?? pos + 1} unit={current.unit} front={current.front} back={current.back} examName={examName} />
            </div>
          </button>
          <p className="text-center text-sm muted">{flipped ? "How well did you know it?" : "Tap the card or press Space to flip"}</p>

          {/* Rating */}
          {flipped ? (
            <div className="grid grid-cols-3 gap-3">
              {(
                [
                  ["again", "Again", "1", "border-rose-500/40 bg-rose-500/10 text-rose-700 hover:bg-rose-500/20 dark:text-rose-300"],
                  ["good", "Good", "2", "border-sky-500/40 bg-sky-500/10 text-sky-700 hover:bg-sky-500/20 dark:text-sky-300"],
                  ["easy", "Easy", "3", "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300"],
                ] as const
              ).map(([r, label, key, cls]) => (
                <button key={r} type="button" onClick={() => rate(r)} className={`rounded-2xl border-2 px-3 py-3 text-center transition active:scale-[0.98] ${cls}`}>
                  <span className="block text-base font-bold">{label}</span>
                  <span className="block text-xs opacity-80">
                    {fmt(INTERVAL_HOURS[nextBox(current.box, r)]!)} · key {key}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setPos((p) => Math.max(0, p - 1))}
                disabled={pos === 0}
                className="btn btn-secondary disabled:opacity-40"
                aria-label="Previous card"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => setFlipped(true)} className="btn btn-primary flex-1 py-3 text-base">
                Show answer
              </button>
              <button type="button" onClick={() => setPos((p) => p + 1)} className="btn btn-secondary" aria-label="Skip card">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      ) : null}
    </div>

      {/* Print layout: a page of question fronts, then the matching answers, two cards per page. */}
      <div className="hidden print:block">
        {Array.from({ length: Math.ceil(cards.length / 2) }, (_, i) => cards.slice(i * 2, i * 2 + 2)).map((pair, i) => (
          <div key={i}>
            {(["front", "back"] as const).map((side) => (
              <section key={side} style={{ breakAfter: "page", padding: "24px 8px" }}>
                <div style={{ textAlign: "center", color: "#1e3a8a", fontSize: 16, marginBottom: 28 }}>QREXq | {examName.toUpperCase()} FLASHCARDS</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                  {pair.map((c) => {
                    const n = numberOf.get(c.id) ?? 0;
                    return side === "front" ? (
                      <div key={c.id} style={{ background: frontColour(n), color: "#fff", borderRadius: 16, height: 380, padding: 28, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}>
                        <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase" }}>{c.unit ?? "Quick review"}</div>
                        <div style={{ fontSize: 26, margin: "12px 0 22px" }}>FLASHCARD {pad(n)}</div>
                        <div style={{ fontSize: 18, lineHeight: 1.35 }}>{c.front}</div>
                        <div style={{ fontSize: 9, letterSpacing: 3, marginTop: 22, opacity: 0.6 }}>THINK · RECALL · FLIP</div>
                      </div>
                    ) : (
                      <div key={c.id} style={{ background: "#d1fae5", color: "#065f46", borderRadius: 16, height: 380, padding: 28, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}>
                        <div style={{ fontSize: 11, letterSpacing: 2, color: "#059669" }}>ANSWER</div>
                        <div style={{ fontSize: 17, lineHeight: 1.4, margin: "16px 0", whiteSpace: "pre-line" }}>{c.back.replace(/[*_#>`]/g, "")}</div>
                        <div style={{ fontSize: 10, letterSpacing: 1.5, color: "#64748b" }}>{examName.toUpperCase()} QUICK REVIEW</div>
                      </div>
                    );
                  })}
                </div>
                <div style={{ textAlign: "center", fontSize: 10, color: "#64748b", marginTop: 18 }}>Print front and answer pages double-sided, or use on-screen as a study deck.</div>
              </section>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
