"use client";

import { useRef, useState } from "react";
import { Plus, Trash2, Upload, Loader2 } from "lucide-react";
import type { DragDropAnswer, DragDropContent, HotspotAnswer, HotspotContent, HotspotRegion } from "@/lib/questions/types";

const nextId = (prefix: string, used: string[]) => {
  for (let i = 1; ; i++) if (!used.includes(`${prefix}${i}`)) return `${prefix}${i}`;
};

/** Draw rectangles on an image and tick the correct ones. Writes contentJson/answerJson for the save action. */
export function HotspotEditor({ content, answer }: { content?: HotspotContent | null; answer?: HotspotAnswer | null }) {
  const [imageUrl, setImageUrl] = useState(content?.imageUrl ?? "");
  const [alt, setAlt] = useState(content?.alt ?? "");
  const [regions, setRegions] = useState<HotspotRegion[]>(content?.regions ?? []);
  const [correct, setCorrect] = useState<Set<string>>(new Set(answer?.correct ?? []));
  const [multi, setMulti] = useState(Boolean(content?.multi));
  const [instruction, setInstruction] = useState(content?.instruction ?? "");
  const [draft, setDraft] = useState<{ x0: number; y0: number; x: number; y: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  const pt = (e: React.PointerEvent) => {
    const b = ref.current!.getBoundingClientRect();
    return { x: Math.min(100, Math.max(0, ((e.clientX - b.left) / b.width) * 100)), y: Math.min(100, Math.max(0, ((e.clientY - b.top) / b.height) * 100)) };
  };
  const round = (n: number) => Math.round(n * 10) / 10;
  const finish = () => {
    if (!draft) return;
    const x = Math.min(draft.x0, draft.x), y = Math.min(draft.y0, draft.y), w = Math.abs(draft.x - draft.x0), h = Math.abs(draft.y - draft.y0);
    setDraft(null);
    if (w < 2 || h < 2) return;
    const id = nextId("r", regions.map((r) => r.id));
    setRegions((rs) => [...rs, { id, x: round(x), y: round(y), w: round(w), h: round(h), label: "" }]);
    if (!multi && correct.size === 0) setCorrect(new Set([id]));
  };
  const toggle = (id: string) =>
    setCorrect((prev) => {
      if (!multi) return new Set([id]);
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const contentOut: HotspotContent = { imageUrl, alt: alt || undefined, regions, multi: multi || undefined, instruction: instruction || undefined };
  const answerOut: HotspotAnswer = { correct: [...correct].filter((c) => regions.some((r) => r.id === c)) };

  return (
    <div className="space-y-3 rounded-xl border border-border bg-muted/20 p-3">
      <input type="hidden" name="contentJson" value={JSON.stringify(contentOut)} />
      <input type="hidden" name="answerJson" value={JSON.stringify(answerOut)} />
      <div className="grid gap-2 sm:grid-cols-2">
        <div>
          <label className="label text-xs">Hotspot image</label>
          <div className="flex gap-2">
            <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="field min-w-0 flex-1 font-mono text-xs" placeholder="/api/media/… or /figures/…svg" />
            <label className="btn btn-secondary btn-sm cursor-pointer">
              {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />} Upload
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  setBusy(true);
                  setErr("");
                  const fd = new FormData();
                  fd.set("file", f);
                  fd.set("folder", "hotspots");
                  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
                  const data = (await res.json()) as { url?: string; error?: string };
                  setBusy(false);
                  if (data.url) setImageUrl(data.url);
                  else setErr(data.error ?? "Upload failed");
                }}
              />
            </label>
          </div>
          {err && <p className="mt-1 text-[11px] text-rose-600">{err}</p>}
        </div>
        <div><label className="label text-xs">Image description (alt text)</label><input value={alt} onChange={(e) => setAlt(e.target.value)} className="field text-sm" /></div>
        <div className="sm:col-span-2"><label className="label text-xs">Instruction (optional)</label><input value={instruction} onChange={(e) => setInstruction(e.target.value)} className="field text-sm" placeholder="Click where you would place the stethoscope to hear the mitral valve." /></div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={multi} onChange={(e) => { setMulti(e.target.checked); if (!e.target.checked) setCorrect((c) => new Set([...c].slice(0, 1))); }} className="h-4 w-4" /> Allow several clicks (several correct areas)</label>
      </div>
      {imageUrl ? (
        <>
          <p className="text-[11px] muted">Drag on the image to draw an area. Draw the correct area(s) and a few wrong ones; students do not see the boxes.</p>
          <div
            ref={ref}
            onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture(e.pointerId); const p = pt(e); setDraft({ x0: p.x, y0: p.y, ...p }); }}
            onPointerMove={(e) => draft && setDraft({ ...draft, ...pt(e) })}
            onPointerUp={finish}
            className="relative inline-block max-w-full cursor-crosshair select-none overflow-hidden rounded-lg border border-border bg-white"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageUrl} alt="" draggable={false} className="block max-h-[26rem] max-w-full" />
            {regions.map((r, i) => (
              <span key={r.id} className={`pointer-events-none absolute rounded border-2 ${correct.has(r.id) ? "border-emerald-500 bg-emerald-500/25" : "border-rose-400 bg-rose-400/15"}`} style={{ left: `${r.x}%`, top: `${r.y}%`, width: `${r.w}%`, height: `${r.h}%` }}>
                <span className="absolute left-0.5 top-0.5 rounded bg-black/60 px-1 text-[10px] text-white">{i + 1}</span>
              </span>
            ))}
            {draft && (
              <span className="pointer-events-none absolute border-2 border-dashed border-[#2747c9] bg-[#2747c9]/10" style={{ left: `${Math.min(draft.x0, draft.x)}%`, top: `${Math.min(draft.y0, draft.y)}%`, width: `${Math.abs(draft.x - draft.x0)}%`, height: `${Math.abs(draft.y - draft.y0)}%` }} />
            )}
          </div>
          <ul className="space-y-1.5">
            {regions.map((r, i) => (
              <li key={r.id} className="flex items-center gap-2 text-xs">
                <span className="w-5 font-bold">{i + 1}</span>
                <label className="flex items-center gap-1"><input type={multi ? "checkbox" : "radio"} checked={correct.has(r.id)} onChange={() => toggle(r.id)} className="h-4 w-4" /> Correct</label>
                <input value={r.label ?? ""} onChange={(e) => setRegions((rs) => rs.map((x) => (x.id === r.id ? { ...x, label: e.target.value } : x)))} placeholder="Label shown after answering (e.g. Mitral area)" className="field flex-1 py-1 text-xs" />
                <button type="button" aria-label={`Remove area ${i + 1}`} onClick={() => setRegions((rs) => rs.filter((x) => x.id !== r.id))} className="rounded p-1 text-rose-600 hover:bg-muted"><Trash2 className="h-3.5 w-3.5" /></button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="text-xs muted">Add an image to start drawing areas.</p>
      )}
    </div>
  );
}

/** Items and groups with the correct group chosen for each item. */
export function DragDropEditor({ content, answer }: { content?: DragDropContent | null; answer?: DragDropAnswer | null }) {
  const [groups, setGroups] = useState(content?.groups?.length ? content.groups : [{ id: "g1", text: "" }, { id: "g2", text: "" }]);
  const [items, setItems] = useState(
    (content?.items?.length ? content.items : [{ id: "i1", text: "" }, { id: "i2", text: "" }, { id: "i3", text: "" }, { id: "i4", text: "" }]).map((i) => ({ ...i, group: answer?.map?.[i.id] ?? "g1" })),
  );
  const [instruction, setInstruction] = useState(content?.instruction ?? "");
  const contentOut: DragDropContent = { groups: groups.filter((g) => g.text.trim()), items: items.filter((i) => i.text.trim()).map(({ id, text }) => ({ id, text })), instruction: instruction || undefined };
  const answerOut: DragDropAnswer = { map: Object.fromEntries(items.filter((i) => i.text.trim()).map((i) => [i.id, i.group])) };
  return (
    <div className="grid gap-4 rounded-xl border border-border bg-muted/20 p-3 lg:grid-cols-[16rem_1fr]">
      <input type="hidden" name="contentJson" value={JSON.stringify(contentOut)} />
      <input type="hidden" name="answerJson" value={JSON.stringify(answerOut)} />
      <div className="space-y-2">
        <div className="text-sm font-semibold">Groups</div>
        {groups.map((g, i) => (
          <div key={g.id} className="flex gap-1">
            <input value={g.text} onChange={(e) => setGroups((gs) => gs.map((x) => (x.id === g.id ? { ...x, text: e.target.value } : x)))} placeholder={`Group ${i + 1} (e.g. Expected finding)`} className="field py-1.5 text-sm" />
            {groups.length > 2 && <button type="button" aria-label="Remove group" onClick={() => setGroups((gs) => gs.filter((x) => x.id !== g.id))} className="rounded p-1 text-rose-600"><Trash2 className="h-3.5 w-3.5" /></button>}
          </div>
        ))}
        {groups.length < 5 && <button type="button" onClick={() => setGroups((gs) => [...gs, { id: nextId("g", gs.map((x) => x.id)), text: "" }])} className="btn btn-secondary btn-sm"><Plus className="h-3.5 w-3.5" /> Group</button>}
      </div>
      <div className="space-y-2">
        <div className="text-sm font-semibold">Items and their correct group</div>
        {items.map((it, i) => (
          <div key={it.id} className="flex gap-2">
            <input value={it.text} onChange={(e) => setItems((xs) => xs.map((x) => (x.id === it.id ? { ...x, text: e.target.value } : x)))} placeholder={`Item ${i + 1}`} className="field py-1.5 text-sm" />
            <select value={it.group} onChange={(e) => setItems((xs) => xs.map((x) => (x.id === it.id ? { ...x, group: e.target.value } : x)))} className="field w-48 py-1.5 text-sm" aria-label={`Group for item ${i + 1}`}>
              {groups.map((g, gi) => <option key={g.id} value={g.id}>{g.text || `Group ${gi + 1}`}</option>)}
            </select>
            {items.length > 2 && <button type="button" aria-label="Remove item" onClick={() => setItems((xs) => xs.filter((x) => x.id !== it.id))} className="rounded p-1 text-rose-600"><Trash2 className="h-3.5 w-3.5" /></button>}
          </div>
        ))}
        {items.length < 12 && <button type="button" onClick={() => setItems((xs) => [...xs, { id: nextId("i", xs.map((x) => x.id)), text: "", group: groups[0]!.id }])} className="btn btn-secondary btn-sm"><Plus className="h-3.5 w-3.5" /> Item</button>}
        <div><label className="label text-xs">Instruction (optional)</label><input value={instruction} onChange={(e) => setInstruction(e.target.value)} className="field text-sm" placeholder="Sort each finding into expected or requires follow-up." /></div>
      </div>
    </div>
  );
}
