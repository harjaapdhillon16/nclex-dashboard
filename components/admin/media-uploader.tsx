"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Crop, Loader2, RotateCw, Upload, X } from "lucide-react";

type Item = { id: string; file: File; preview?: string; status: "ready" | "uploading" | "done" | "error"; message?: string; url?: string };
type Box = { x: number; y: number; w: number; h: number }; // fractions 0..1 of the image

const ASPECTS: [string, number | null][] = [["Free", null], ["1:1", 1], ["4:3", 4 / 3], ["16:9", 16 / 9], ["3:4", 3 / 4]];
const isImage = (f: File) => /^image\/(png|jpeg|webp)$/.test(f.type);

/** Crops, rotates, resizes and re-encodes an image in the browser before upload. */
async function processImage(file: File, box: Box, rotate: number, maxSide: number, format: string, quality: number): Promise<{ file: File; width: number; height: number }> {
  const bmp = await createImageBitmap(file);
  // 1) rotate onto a canvas
  const rot = ((rotate % 360) + 360) % 360;
  const rw = rot % 180 === 0 ? bmp.width : bmp.height;
  const rh = rot % 180 === 0 ? bmp.height : bmp.width;
  const rc = document.createElement("canvas");
  rc.width = rw;
  rc.height = rh;
  const rctx = rc.getContext("2d")!;
  rctx.translate(rw / 2, rh / 2);
  rctx.rotate((rot * Math.PI) / 180);
  rctx.drawImage(bmp, -bmp.width / 2, -bmp.height / 2);
  // 2) crop + scale
  const sx = Math.round(box.x * rw), sy = Math.round(box.y * rh), sw = Math.max(1, Math.round(box.w * rw)), sh = Math.max(1, Math.round(box.h * rh));
  const scale = Math.min(1, maxSide / Math.max(sw, sh));
  const out = document.createElement("canvas");
  out.width = Math.round(sw * scale);
  out.height = Math.round(sh * scale);
  out.getContext("2d")!.drawImage(rc, sx, sy, sw, sh, 0, 0, out.width, out.height);
  const blob: Blob = await new Promise((res, rej) => out.toBlob((b) => (b ? res(b) : rej(new Error("encode"))), format, quality));
  const ext = format === "image/png" ? "png" : format === "image/jpeg" ? "jpg" : "webp";
  return { file: new File([blob], file.name.replace(/\.[^.]+$/, "") + "." + ext, { type: format }), width: out.width, height: out.height };
}

function Cropper({ src, aspect, box, setBox }: { src: string; aspect: number | null; box: Box; setBox: (b: Box) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ mode: "move" | "resize"; sx: number; sy: number; start: Box } | null>(null);
  const [ratio, setRatio] = useState(1); // image width / height after rotation

  const onDown = (mode: "move" | "resize", e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { mode, sx: e.clientX, sy: e.clientY, start: box };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const el = ref.current;
    if (!d || !el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - d.sx) / r.width, dy = (e.clientY - d.sy) / r.height;
    if (d.mode === "move") {
      setBox({ ...d.start, x: Math.min(1 - d.start.w, Math.max(0, d.start.x + dx)), y: Math.min(1 - d.start.h, Math.max(0, d.start.y + dy)) });
    } else {
      let w = Math.min(1 - d.start.x, Math.max(0.05, d.start.w + dx));
      let h = Math.min(1 - d.start.y, Math.max(0.05, d.start.h + dy));
      if (aspect) {
        h = (w * ratio) / aspect;
        if (d.start.y + h > 1) { h = 1 - d.start.y; w = (h * aspect) / ratio; }
      }
      setBox({ ...d.start, w, h });
    }
  };
  return (
    <div ref={ref} className="relative mx-auto w-full select-none overflow-hidden rounded-lg bg-black/80" style={{ aspectRatio: String(ratio) }} onPointerMove={onMove} onPointerUp={() => (drag.current = null)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        draggable={false}
        onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
        className="absolute inset-0 h-full w-full"
      />
      <div
        onPointerDown={(e) => onDown("move", e)}
        className="absolute cursor-move border-2 border-white shadow-[0_0_0_9999px_rgba(0,0,0,0.5)]"
        style={{ left: `${box.x * 100}%`, top: `${box.y * 100}%`, width: `${box.w * 100}%`, height: `${box.h * 100}%` }}
      >
        <span onPointerDown={(e) => onDown("resize", e)} className="absolute -bottom-2 -right-2 h-4 w-4 cursor-nwse-resize rounded-full border-2 border-white bg-[#2747c9]" />
      </div>
    </div>
  );
}

export function MediaUploader({ folders, defaultFolder = "general", storage }: { folders: string[]; defaultFolder?: string; storage: "r2" | "db" }) {
  const router = useRouter();
  const [items, setItems] = useState<Item[]>([]);
  const [folder, setFolder] = useState(defaultFolder);
  const [alt, setAlt] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [box, setBox] = useState<Box>({ x: 0, y: 0, w: 1, h: 1 });
  const [aspect, setAspect] = useState<number | null>(null);
  const [rotate, setRotate] = useState(0);
  const [maxSide, setMaxSide] = useState(2000);
  const [format, setFormat] = useState("image/webp");
  const [over, setOver] = useState(false);
  const [edits, setEdits] = useState<Record<string, { box: Box; rotate: number }>>({});

  const add = useCallback((files: FileList | File[]) => {
    const next = Array.from(files).map((file) => ({ id: crypto.randomUUID(), file, preview: file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined, status: "ready" as const }));
    setItems((cur) => [...cur, ...next]);
  }, []);
  useEffect(() => () => items.forEach((i) => i.preview && URL.revokeObjectURL(i.preview)), [items]);

  const openCrop = (it: Item) => {
    const e = edits[it.id];
    setBox(e?.box ?? { x: 0, y: 0, w: 1, h: 1 });
    setRotate(e?.rotate ?? 0);
    setEditing(it.id);
  };
  const saveCrop = () => {
    if (editing) setEdits((m) => ({ ...m, [editing]: { box, rotate } }));
    setEditing(null);
  };

  const uploadAll = async () => {
    for (const it of items.filter((i) => i.status === "ready" || i.status === "error")) {
      setItems((cur) => cur.map((x) => (x.id === it.id ? { ...x, status: "uploading", message: undefined } : x)));
      try {
        let file = it.file;
        let width: number | undefined, height: number | undefined;
        if (isImage(it.file)) {
          const e = edits[it.id];
          const r = await processImage(it.file, e?.box ?? { x: 0, y: 0, w: 1, h: 1 }, e?.rotate ?? 0, maxSide, format, 0.86);
          if (e || r.file.size < it.file.size) ({ file, width, height } = r);
          else ({ width, height } = r);
        }
        const fd = new FormData();
        fd.set("file", file);
        fd.set("folder", folder);
        fd.set("alt", alt);
        if (width) fd.set("width", String(width));
        if (height) fd.set("height", String(height));
        const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
        const data = (await res.json()) as { url?: string; error?: string };
        if (!res.ok) throw new Error(data.error ?? "Upload failed");
        setItems((cur) => cur.map((x) => (x.id === it.id ? { ...x, status: "done", url: data.url } : x)));
      } catch (err) {
        setItems((cur) => cur.map((x) => (x.id === it.id ? { ...x, status: "error", message: (err as Error).message } : x)));
      }
    }
    router.refresh();
  };

  const current = items.find((i) => i.id === editing);
  const [rotatedSrc, setRotatedSrc] = useState<string | null>(null);
  useEffect(() => {
    if (!current?.preview) return;
    let url: string | null = null;
    let live = true;
    (async () => {
      if (rotate === 0) return setRotatedSrc(current.preview!);
      const bmp = await createImageBitmap(current.file);
      const c = document.createElement("canvas");
      c.width = rotate % 180 === 0 ? bmp.width : bmp.height;
      c.height = rotate % 180 === 0 ? bmp.height : bmp.width;
      const ctx = c.getContext("2d")!;
      ctx.translate(c.width / 2, c.height / 2);
      ctx.rotate((rotate * Math.PI) / 180);
      ctx.drawImage(bmp, -bmp.width / 2, -bmp.height / 2);
      const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", 0.8));
      if (!blob || !live) return;
      url = URL.createObjectURL(blob);
      setRotatedSrc(url);
    })();
    return () => {
      live = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [current, rotate]);
  const pending = items.filter((i) => i.status === "ready" || i.status === "error").length;

  return (
    <div className="space-y-3">
      <label
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); add(e.dataTransfer.files); }}
        className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed px-4 py-8 text-center text-sm transition ${over ? "border-accent bg-accent-subtle" : "border-border hover:border-accent/50"}`}
      >
        <Upload className="h-6 w-6 text-accent" />
        <span className="font-semibold">Drop files here or click to choose</span>
        <span className="text-xs muted">
          Images (PNG, JPG, WebP, GIF, SVG), PDF{storage === "r2" ? ", video (MP4, WebM), audio and captions (.vtt) up to 95 MB" : " and audio up to 4 MB. Video needs Cloudflare R2."}
        </span>
        <input type="file" multiple className="sr-only" accept="image/*,application/pdf,video/mp4,video/webm,audio/*,.vtt" onChange={(e) => e.target.files && add(e.target.files)} />
      </label>

      {items.length > 0 && (
        <div className="panel space-y-3 p-3">
          <div className="grid gap-2 text-xs sm:grid-cols-4">
            <div>
              <label className="label text-xs">Folder</label>
              <input list="media-folders" value={folder} onChange={(e) => setFolder(e.target.value)} className="field text-sm" />
              <datalist id="media-folders">{folders.map((f) => <option key={f} value={f} />)}</datalist>
            </div>
            <div><label className="label text-xs">Alt text (for all)</label><input value={alt} onChange={(e) => setAlt(e.target.value)} className="field text-sm" placeholder="Describe the image" /></div>
            <div><label className="label text-xs">Resize longest side to</label><select value={maxSide} onChange={(e) => setMaxSide(Number(e.target.value))} className="field text-sm">{[800, 1200, 1600, 2000, 3000, 6000].map((n) => <option key={n} value={n}>{n}px</option>)}</select></div>
            <div><label className="label text-xs">Save images as</label><select value={format} onChange={(e) => setFormat(e.target.value)} className="field text-sm"><option value="image/webp">WebP (smallest)</option><option value="image/jpeg">JPG</option><option value="image/png">PNG (lossless)</option></select></div>
          </div>
          <ul className="divide-y divide-border">
            {items.map((it) => (
              <li key={it.id} className="flex items-center gap-3 py-2 text-sm">
                {it.preview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={it.preview} alt="" className="h-12 w-12 rounded-lg object-cover" />
                ) : (
                  <span className="grid h-12 w-12 place-items-center rounded-lg bg-muted text-[10px] font-bold uppercase">{it.file.name.split(".").pop()}</span>
                )}
                <div className="min-w-0 flex-1">
                  <div className="truncate font-medium">{it.file.name}</div>
                  <div className="text-xs muted">
                    {(it.file.size / 1024 / 1024).toFixed(2)} MB
                    {edits[it.id] && " · cropped"}
                    {it.status === "error" && <span className="text-rose-600"> · {it.message}</span>}
                    {it.status === "done" && <span className="text-emerald-600"> · uploaded</span>}
                  </div>
                </div>
                {isImage(it.file) && it.status !== "done" && (
                  <button type="button" onClick={() => openCrop(it)} className="btn btn-secondary btn-sm"><Crop className="h-3.5 w-3.5" /> Crop</button>
                )}
                {it.status === "uploading" && <Loader2 className="h-4 w-4 animate-spin text-accent" />}
                {it.status !== "uploading" && (
                  <button type="button" aria-label="Remove" onClick={() => setItems((cur) => cur.filter((x) => x.id !== it.id))} className="rounded p-1 hover:bg-muted"><X className="h-4 w-4" /></button>
                )}
              </li>
            ))}
          </ul>
          <div className="flex gap-2">
            <button type="button" onClick={uploadAll} disabled={!pending} className="btn btn-primary btn-sm"><Upload className="h-3.5 w-3.5" /> Upload {pending || ""}</button>
            <button type="button" onClick={() => setItems((cur) => cur.filter((x) => x.status !== "done"))} className="btn btn-secondary btn-sm">Clear finished</button>
          </div>
        </div>
      )}

      {current?.preview && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" role="dialog" aria-modal="true" aria-label="Crop image">
          <div className="w-full max-w-3xl space-y-3 rounded-2xl bg-surface p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold">Crop</span>
              {ASPECTS.map(([l, a]) => (
                <button key={l} type="button" onClick={() => { setAspect(a); setBox({ x: 0, y: 0, w: 1, h: 1 }); }} className={`chip text-xs ${aspect === a ? "bg-accent text-white" : ""}`}>{l}</button>
              ))}
              <button type="button" onClick={() => { setRotate((r) => (r + 90) % 360); setBox({ x: 0, y: 0, w: 1, h: 1 }); }} className="btn btn-secondary btn-sm ml-auto"><RotateCw className="h-3.5 w-3.5" /> Rotate</button>
            </div>
            <div className="max-h-[65vh] overflow-auto">
              {rotatedSrc && <Cropper key={rotatedSrc} src={rotatedSrc} aspect={aspect} box={box} setBox={setBox} />}
            </div>
            <p className="text-xs muted">Drag the box to move it and the blue dot to resize.</p>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="btn btn-secondary btn-sm">Cancel</button>
              <button type="button" onClick={() => { setEdits((m) => { const n = { ...m }; delete n[current.id]; return n; }); setEditing(null); }} className="btn btn-secondary btn-sm">Reset</button>
              <button type="button" onClick={saveCrop} className="btn btn-primary btn-sm">Use crop</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
