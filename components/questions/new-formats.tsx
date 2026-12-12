"use client";

import { useRef, useState } from "react";
import { CheckCircle2, MousePointerClick, RotateCcw, XCircle } from "lucide-react";
import type { DragDropAnswer, DragDropContent, HotspotAnswer, HotspotContent, QuestionResponse } from "@/lib/questions/types";

type Props<C, A> = { qid: number; content: C; response: QuestionResponse | null; locked: boolean; answer?: A; onChange: (r: QuestionResponse) => void };

/** Click on the image. Each click is mapped to the region it falls in (or none). */
export function HotspotQuestion({ content, response, locked, answer, onChange }: Props<HotspotContent, HotspotAnswer>) {
  const ref = useRef<HTMLDivElement>(null);
  const points = response?.kind === "points" ? response.points : [];
  const correct = new Set(answer?.correct ?? []);
  const regionAt = (x: number, y: number) => content.regions.find((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h)?.id ?? null;

  const place = (clientX: number, clientY: number) => {
    if (locked || !ref.current) return;
    const b = ref.current.getBoundingClientRect();
    const x = Math.round(((clientX - b.left) / b.width) * 1000) / 10;
    const y = Math.round(((clientY - b.top) / b.height) * 1000) / 10;
    const p = { x, y, region: regionAt(x, y) };
    onChange({ kind: "points", points: content.multi ? [...points, p] : [p] });
  };

  return (
    <div className="space-y-2">
      <p className="flex items-center gap-1.5 text-xs font-medium muted">
        <MousePointerClick className="h-3.5 w-3.5" />
        {content.instruction ?? (content.multi ? "Click every area that applies. Click a marker to remove it." : "Click the correct area of the image.")}
      </p>
      <div
        ref={ref}
        role="button"
        tabIndex={0}
        aria-label={content.alt ?? "Image for hotspot question"}
        onClick={(e) => place(e.clientX, e.clientY)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && ref.current) {
            const b = ref.current.getBoundingClientRect();
            place(b.left + b.width / 2, b.top + b.height / 2);
          }
        }}
        className={`relative inline-block max-w-full select-none overflow-hidden rounded-xl border border-border ${locked ? "" : "cursor-crosshair"}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={content.imageUrl} alt={content.alt ?? ""} draggable={false} className="block max-h-[28rem] max-w-full" />
        {answer &&
          content.regions.map((r) => (
            <span
              key={r.id}
              className={`pointer-events-none absolute rounded-md border-2 ${correct.has(r.id) ? "border-emerald-500 bg-emerald-500/20" : "border-dashed border-slate-400/60"}`}
              style={{ left: `${r.x}%`, top: `${r.y}%`, width: `${r.w}%`, height: `${r.h}%` }}
            >
              {r.label && correct.has(r.id) && <span className="absolute -top-5 left-0 rounded bg-emerald-600 px-1 text-[10px] text-white">{r.label}</span>}
            </span>
          ))}
        {points.map((p, i) => {
          const ok = answer ? p.region != null && correct.has(p.region) : null;
          return (
            <button
              key={i}
              type="button"
              aria-label={`Marker ${i + 1}${locked ? "" : ", click to remove"}`}
              onClick={(e) => {
                e.stopPropagation();
                if (!locked) onChange({ kind: "points", points: points.filter((_, j) => j !== i) });
              }}
              className={`absolute grid h-6 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white text-[11px] font-bold text-white shadow ${ok === null ? "bg-[#2747c9]" : ok ? "bg-emerald-600" : "bg-rose-600"}`}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
            >
              {ok === null ? i + 1 : ok ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
            </button>
          );
        })}
      </div>
      {!locked && points.length > 0 && (
        <button type="button" onClick={() => onChange({ kind: "points", points: [] })} className="btn btn-secondary btn-sm"><RotateCcw className="h-3.5 w-3.5" /> Clear</button>
      )}
    </div>
  );
}

/** Drag items into groups. Click an item then a group also works (keyboard and touch). */
export function DragDropQuestion({ content, response, locked, answer, onChange }: Props<DragDropContent, DragDropAnswer>) {
  const map = response?.kind === "matrix" ? (response.map as Record<string, string>) : {};
  const [picked, setPicked] = useState<string | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const put = (item: string, group: string | null) => {
    if (locked) return;
    const next = { ...map };
    if (group) next[item] = group;
    else delete next[item];
    onChange({ kind: "matrix", map: next });
    setPicked(null);
  };
  const tone = (id: string) => {
    if (!answer) return picked === id ? "border-accent ring-2 ring-accent/40" : "border-border";
    return map[id] === answer.map[id] ? "border-emerald-500 bg-emerald-500/10" : "border-rose-500 bg-rose-500/10";
  };
  const Chip = ({ id, text }: { id: string; text: string }) => (
    <button
      type="button"
      draggable={!locked}
      onDragStart={(e) => e.dataTransfer.setData("text/plain", id)}
      onClick={() => !locked && setPicked(picked === id ? null : id)}
      aria-pressed={picked === id}
      className={`rounded-lg border bg-surface px-3 py-2 text-left text-sm shadow-sm transition ${locked ? "" : "cursor-grab hover:border-accent/50"} ${tone(id)}`}
    >
      {text}
      {answer && map[id] !== answer.map[id] && (
        <span className="mt-0.5 block text-[11px] text-emerald-700 dark:text-emerald-300">→ {content.groups.find((g) => g.id === answer.map[id])?.text}</span>
      )}
    </button>
  );
  const zone = (group: string | null, label: string, items: DragDropContent["items"]) => (
    <div
      key={group ?? "pool"}
      onDragOver={(e) => { e.preventDefault(); setOver(group ?? "pool"); }}
      onDragLeave={() => setOver(null)}
      onDrop={(e) => { e.preventDefault(); setOver(null); const id = e.dataTransfer.getData("text/plain"); if (id) put(id, group); }}
      onClick={() => picked && put(picked, group)}
      className={`min-h-24 rounded-xl border-2 border-dashed p-3 transition ${over === (group ?? "pool") ? "border-accent bg-accent-subtle" : group ? "border-border bg-muted/30" : "border-transparent bg-transparent"} ${picked ? "cursor-pointer" : ""}`}
    >
      <div className="mb-2 text-xs font-bold uppercase tracking-wider muted">{label}</div>
      <div className="flex flex-wrap gap-2" onClick={(e) => e.stopPropagation()}>
        {items.map((i) => <Chip key={i.id} id={i.id} text={i.text} />)}
        {items.length === 0 && group && <span className="text-xs muted">{picked ? "Click to place here" : "Drop items here"}</span>}
      </div>
    </div>
  );
  const unplaced = content.items.filter((i) => !map[i.id]);
  return (
    <div className="space-y-3">
      <p className="text-xs font-medium muted">{content.instruction ?? "Drag each item into the correct group, or click an item and then a group."}</p>
      {unplaced.length > 0 && zone(null, "Items", unplaced)}
      <div className={`grid gap-3 ${content.groups.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {content.groups.map((g) => zone(g.id, g.text, content.items.filter((i) => map[i.id] === g.id)))}
      </div>
    </div>
  );
}
