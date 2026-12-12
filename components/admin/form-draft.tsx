"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Redo2, RotateCcw, Undo2 } from "lucide-react";

type Snap = Record<string, string | string[]>;
const SKIP = new Set(["hidden", "file", "submit", "button", "password"]);
const HISTORY = 100;

function fields(form: HTMLFormElement) {
  return Array.from(form.elements).filter(
    (el): el is HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement =>
      (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) && !!el.name && !SKIP.has((el as HTMLInputElement).type) && !el.disabled,
  );
}
function read(form: HTMLFormElement): Snap {
  const s: Snap = {};
  for (const el of fields(form)) {
    if (el instanceof HTMLInputElement && (el.type === "checkbox" || el.type === "radio")) {
      const cur = (s[el.name] as string[] | undefined) ?? [];
      if (el.checked) cur.push(el.value);
      s[el.name] = cur;
    } else s[el.name] = el.value;
  }
  return s;
}
/** Writes values in a way React notices, so controlled inputs update their state too. */
function write(form: HTMLFormElement, snap: Snap) {
  for (const el of fields(form)) {
    const v = snap[el.name];
    if (v === undefined) continue;
    if (el instanceof HTMLInputElement && (el.type === "checkbox" || el.type === "radio")) {
      const want = (v as string[]).includes(el.value);
      if (el.checked !== want) el.click();
    } else if (el.value !== v) {
      const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : el instanceof HTMLSelectElement ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
      Object.getOwnPropertyDescriptor(proto, "value")?.set?.call(el, v as string);
      el.dispatchEvent(new Event(el instanceof HTMLSelectElement ? "change" : "input", { bubbles: true }));
    }
  }
}
const same = (a: Snap, b: Snap) => JSON.stringify(a) === JSON.stringify(b);

/**
 * Drop inside any admin <form>: keeps a draft of the fields on this device as you type,
 * offers to restore it after a crash or closed tab, and adds Undo / Redo for the whole form.
 */
export function FormDraft({ storageKey, label = "this form" }: { storageKey: string; label?: string }) {
  const anchor = useRef<HTMLSpanElement>(null);
  const form = useRef<HTMLFormElement | null>(null);
  const history = useRef<Snap[]>([]);
  const pos = useRef(-1);
  const applying = useRef(false);
  const initial = useRef<Snap | null>(null);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [pending, setPending] = useState<{ at: number; snap: Snap } | null>(null);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const key = `qx-draft:${storageKey}`;

  const sync = () => {
    setCanUndo(pos.current > 0);
    setCanRedo(pos.current < history.current.length - 1);
  };
  const go = useCallback((delta: number) => {
    const f = form.current;
    const next = pos.current + delta;
    if (!f || next < 0 || next >= history.current.length) return;
    pos.current = next;
    applying.current = true;
    write(f, history.current[next]!);
    applying.current = false;
    sync();
  }, []);

  useEffect(() => {
    const f = anchor.current?.closest("form");
    if (!f) return;
    form.current = f;
    const start = read(f);
    initial.current = start;
    history.current = [start];
    pos.current = 0;
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const d = JSON.parse(raw) as { at: number; snap: Snap };
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (!same(d.snap, start)) setPending(d);
        else localStorage.removeItem(key);
      }
    } catch {
      /* storage unavailable */
    }
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onChange = () => {
      if (applying.current) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        const snap = read(f);
        if (same(snap, history.current[pos.current]!)) return;
        history.current = [...history.current.slice(0, pos.current + 1), snap].slice(-HISTORY);
        pos.current = history.current.length - 1;
        sync();
        try {
          if (same(snap, initial.current!)) localStorage.removeItem(key);
          else {
            localStorage.setItem(key, JSON.stringify({ at: Date.now(), snap }));
            setSavedAt(Date.now());
          }
        } catch {
          /* quota */
        }
      }, 600);
    };
    const onSubmit = () => {
      clearTimeout(timer);
      submitted = true;
      try {
        localStorage.removeItem(key);
      } catch {
        /* ignore */
      }
    };
    let submitted = false;
    const onLeave = (e: BeforeUnloadEvent) => {
      if (!submitted && !same(read(f), initial.current!)) e.preventDefault();
    };
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      // Text fields keep the browser's own undo; elsewhere Ctrl/Cmd+Z undoes form changes.
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "z" || /^(INPUT|TEXTAREA)$/.test(t.tagName) || !f.contains(t)) return;
      e.preventDefault();
      go(e.shiftKey ? 1 : -1);
    };
    f.addEventListener("input", onChange);
    f.addEventListener("change", onChange);
    f.addEventListener("submit", onSubmit);
    window.addEventListener("beforeunload", onLeave);
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      f.removeEventListener("input", onChange);
      f.removeEventListener("change", onChange);
      f.removeEventListener("submit", onSubmit);
      window.removeEventListener("beforeunload", onLeave);
      document.removeEventListener("keydown", onKey);
    };
  }, [key, go]);

  return (
    <span ref={anchor} className="no-print flex flex-wrap items-center gap-2 text-[11px]">
      {pending && (
        <span className="flex flex-wrap items-center gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1.5 text-amber-900 dark:text-amber-200">
          Unsaved changes to {label} from {new Date(pending.at).toLocaleString()}.
          <button
            type="button"
            className="font-semibold underline"
            onClick={() => {
              if (!form.current) return;
              write(form.current, pending.snap);
              history.current = [...history.current.slice(0, pos.current + 1), pending.snap];
              pos.current = history.current.length - 1;
              sync();
              setPending(null);
            }}
          >
            Restore
          </button>
          <button type="button" className="underline" onClick={() => { localStorage.removeItem(key); setPending(null); }}>Discard</button>
        </span>
      )}
      <button type="button" onClick={() => go(-1)} disabled={!canUndo} className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 disabled:opacity-40" title="Undo (Ctrl/Cmd+Z outside a text box)"><Undo2 className="h-3 w-3" /> Undo</button>
      <button type="button" onClick={() => go(1)} disabled={!canRedo} className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 disabled:opacity-40" title="Redo (Ctrl/Cmd+Shift+Z)"><Redo2 className="h-3 w-3" /> Redo</button>
      <button type="button" onClick={() => go(-pos.current)} disabled={!canUndo} className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 disabled:opacity-40" title="Back to how the form was when the page opened"><RotateCcw className="h-3 w-3" /> Reset</button>
      <span className="muted">{savedAt ? `Draft kept on this device ${new Date(savedAt).toLocaleTimeString()}` : "Changes are kept on this device as you type"}</span>
    </span>
  );
}
