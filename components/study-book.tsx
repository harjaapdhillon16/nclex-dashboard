import React from "react";
import { AlertTriangle, ArrowDown, ArrowRight, BookmarkCheck, CheckCircle2, Info, Lightbulb, Sparkles, Target } from "lucide-react";
import { renderInlineMarkdown } from "@/components/markdown-text";
import { FIGURE_BY_KEY } from "@/lib/medical-figures/registry";
import type { SubjectStyle } from "@/lib/subject-style";

/**
 * Chapter-style renderer for study notes and cheat sheets (a textbook page, not a wall of text).
 *
 * Plain Markdown works as before (# / ## / ### headings, lists, tables, > quotes, ![img](src), ```svg```).
 * Extra blocks, written by admins or the AI generator:
 *
 *   :::goals Chapter goals          :::mnemonic Valve order        :::tip Test tip
 *   - …                             "Try Pulling My Aorta" = …     1 kg ≈ 1 L of fluid
 *   :::                             :::                            :::
 *
 *   :::priority Priority rule       :::remember Remember           :::note Exception
 *   :::flow Blood flow through the heart
 *   Body (veins) -> Right Atrium -(tricuspid)-> Right Ventricle -(pulmonic)-> [teal]Lungs
 *   [red]Left Atrium -(mitral)-> [red]Left Ventricle -(aortic)-> [red]Aorta -> [red]Body (arteries)
 *   :::
 *   :::figure ecg-waveform-labelled Optional caption      (one line; key from the medical figure library)
 *   :::question
 *   A nurse is assessing a client with left-sided heart failure. Which finding does the nurse expect?
 *   A. Peripheral edema
 *   B. Crackles in the lung bases
 *   Answer: B
 *   Left-sided failure backs blood into the lungs …
 *   :::
 *
 * A "> **Mnemonic:** …" style quote is also turned into the matching coloured box.
 */

type CalloutKind = "goals" | "mnemonic" | "tip" | "priority" | "remember" | "note";

const CALLOUT: Record<CalloutKind, { box: string; title: string; icon: typeof Info; label: string }> = {
  goals: { box: "border-teal-600 bg-teal-500/10", title: "text-teal-700 dark:text-teal-300", icon: Target, label: "Goals" },
  mnemonic: { box: "border-amber-500 bg-amber-400/15", title: "text-amber-700 dark:text-amber-300", icon: Lightbulb, label: "Mnemonic" },
  tip: { box: "border-blue-600 bg-blue-500/10", title: "text-blue-700 dark:text-blue-300", icon: Sparkles, label: "Test tip" },
  priority: { box: "border-rose-600 bg-rose-500/10", title: "text-rose-700 dark:text-rose-300", icon: AlertTriangle, label: "Priority" },
  remember: { box: "border-[#13213f] bg-sky-500/10 dark:border-sky-300", title: "text-[#13213f] dark:text-sky-200", icon: BookmarkCheck, label: "Remember" },
  note: { box: "border-accent bg-accent-subtle/70", title: "text-accent", icon: Info, label: "Note" },
};

const KIND_ALIASES: [RegExp, CalloutKind][] = [
  [/^(goals?|objectives?|chapter goals|learning goals|you will)/i, "goals"],
  [/^(mnemonic|memory|memory hook|memory aid|remember this)/i, "mnemonic"],
  [/^(test tip|exam tip|tip|pearl|nclex tip|clinical pearl)/i, "tip"],
  [/^(priority|priority rule|red flag|red flags|warning|caution|danger|alert|act now|safety)/i, "priority"],
  [/^(remember|recap|key points?|summary|takeaways?|key takeaways?|quick recap)/i, "remember"],
  [/^(note|exception|important)/i, "note"],
];

function kindOf(word: string): CalloutKind | null {
  const w = word.trim();
  for (const [re, k] of KIND_ALIASES) if (re.test(w)) return k;
  return null;
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/\*\*/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/** Section headings (# and ##) outside ::: blocks, for the "In this lesson" list. */
export function studyOutline(body: string | null | undefined): { id: string; title: string }[] {
  if (!body) return [];
  const out: { id: string; title: string }[] = [];
  let inBlock = false;
  let inFence = false;
  for (const raw of body.replace(/\r\n/g, "\n").split("\n")) {
    const t = raw.trim();
    if (t.startsWith("```")) inFence = !inFence;
    if (inFence) continue;
    if (/^:::\s*$/.test(t)) inBlock = false;
    else if (/^:::[a-z]/i.test(t) && !/^:::figure\b/i.test(t)) inBlock = true;
    if (inBlock) continue;
    const m = t.match(/^(#{1,2})\s+(.+)$/);
    if (m) out.push({ id: slugify(m[2]!), title: m[2]!.replace(/\*\*/g, "") });
  }
  return out;
}

const NODE_COLORS: Record<string, string> = {
  blue: "bg-[#1565c0] text-white",
  red: "bg-[#c62828] text-white",
  teal: "bg-[#00897b] text-white",
  green: "bg-[#2e7d32] text-white",
  amber: "bg-[#f59e0b] text-[#1f1300]",
  navy: "bg-[#13213f] text-white",
  purple: "bg-[#6d28d9] text-white",
  grey: "bg-slate-500 text-white",
};
const ROW_DEFAULT = ["blue", "red", "teal", "purple", "navy"];

function Flow({ title, lines }: { title?: string; lines: string[] }) {
  const rows = lines
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      // Split on arrows, keeping optional labels: "A -(label)-> B -> C"
      const parts = l.split(/\s*(-\([^)]*\)->|->|→)\s*/);
      const nodes: { text: string; color?: string; label?: string }[] = [];
      let pendingLabel: string | undefined;
      for (const p of parts) {
        if (!p) continue;
        const lab = p.match(/^-\(([^)]*)\)->$/);
        if (lab) {
          pendingLabel = lab[1];
          continue;
        }
        if (p === "->" || p === "→") continue;
        const c = p.match(/^\[(\w+)\]\s*(.*)$/);
        nodes.push({ text: c ? c[2]! : p, color: c ? c[1]!.toLowerCase() : undefined, label: pendingLabel });
        pendingLabel = undefined;
      }
      return nodes;
    });
  return (
    <figure className="my-6 rounded-2xl border border-border bg-surface p-4 sm:p-5">
      {title && <figcaption className="mb-4 text-sm font-bold">{renderInlineMarkdown(title)}</figcaption>}
      <div className="space-y-3">
        {rows.map((nodes, ri) => (
          <React.Fragment key={ri}>
            {ri > 0 && (
              <div className="flex justify-center muted">
                <ArrowDown className="h-5 w-5 opacity-60" />
              </div>
            )}
            <div className="flex flex-wrap items-center justify-center gap-y-3">
              {nodes.map((n, ni) => (
                <React.Fragment key={ni}>
                  {ni > 0 && (
                    <span className="flex flex-col items-center px-1.5 sm:px-2.5">
                      {n.label && <span className="text-[11px] italic leading-none muted">{n.label}</span>}
                      <ArrowRight className="h-5 w-5 opacity-60" />
                    </span>
                  )}
                  <span className={`rounded-xl px-3.5 py-2.5 text-center text-sm font-bold shadow-sm ${NODE_COLORS[n.color ?? ROW_DEFAULT[ri % ROW_DEFAULT.length]!] ?? NODE_COLORS.blue}`}>
                    {renderInlineMarkdown(n.text)}
                  </span>
                </React.Fragment>
              ))}
            </div>
          </React.Fragment>
        ))}
      </div>
    </figure>
  );
}

function Fig({ src, caption, alt }: { src: string; caption?: string; alt?: string }) {
  return (
    <figure className="my-6 overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt || caption || "Illustration"} loading="lazy" className="mx-auto h-auto max-h-[460px] w-full object-contain p-3" />
      {caption ? <figcaption className="border-t border-slate-200 bg-slate-50 px-4 py-2 text-center text-xs font-medium text-slate-600">{caption}</figcaption> : null}
    </figure>
  );
}

function safeImageSrc(src: string): string | null {
  const s = src.trim();
  if (s.startsWith("/") && !s.startsWith("//")) return s;
  if (/^https:\/\//i.test(s)) return s;
  if (/^data:image\/(png|jpeg|webp|gif);base64,[a-z0-9+/=]+$/i.test(s)) return s;
  return null;
}

function Question({ n, lines }: { n: number; lines: string[] }) {
  const stem: string[] = [];
  const options: { key: string; text: string }[] = [];
  let answer = "";
  const rationale: string[] = [];
  let phase: "stem" | "opts" | "rat" = "stem";
  for (const raw of lines) {
    const t = raw.trim();
    if (!t) continue;
    const ans = t.match(/^\**answer\**\s*[:\-]\s*\**(.+?)\**$/i);
    if (ans) {
      answer = ans[1]!.trim();
      phase = "rat";
      continue;
    }
    if (phase === "rat") {
      rationale.push(t.replace(/^\**rationale\**\s*[:\-]\s*/i, ""));
      continue;
    }
    const opt = t.match(/^([A-H]|\d{1,2})[.)]\s+(.+)$/);
    if (opt) {
      phase = "opts";
      options.push({ key: opt[1]!, text: opt[2]! });
      continue;
    }
    if (phase === "stem") stem.push(t);
    else rationale.push(t);
  }
  const correct = new Set(answer.split(/[,\s]+/).map((x) => x.trim().toUpperCase()).filter(Boolean));
  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="flex items-stretch">
        <span className="flex w-12 shrink-0 items-center justify-center bg-[#c62828] text-sm font-bold text-white">Q{n}</span>
        <p className="flex-1 bg-muted/50 px-4 py-3 text-[0.97rem] font-medium leading-relaxed">{renderInlineMarkdown(stem.join(" "))}</p>
      </div>
      <ol className="space-y-1.5 px-5 py-3">
        {options.map((o) => (
          <li key={o.key} className="flex gap-2.5 text-[0.95rem] leading-relaxed">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-border text-xs font-bold muted">{o.key}</span>
            <span>{renderInlineMarkdown(o.text)}</span>
          </li>
        ))}
      </ol>
      {answer && (
        <details className="group border-t border-border">
          <summary className="flex cursor-pointer list-none items-center gap-2 px-5 py-3 text-sm font-semibold text-accent hover:bg-muted/40">
            <CheckCircle2 className="h-4 w-4" />
            <span className="group-open:hidden">Show answer &amp; rationale</span>
            <span className="hidden group-open:inline">Hide answer</span>
          </summary>
          <div className="mx-5 mb-4 rounded-r-xl border-l-4 border-emerald-600 bg-emerald-500/10 px-4 py-3">
            <div className="font-bold text-emerald-700 dark:text-emerald-300">Answer: {answer}</div>
            {rationale.length > 0 && <p className="mt-1 text-sm leading-relaxed">{renderInlineMarkdown(rationale.join(" "))}</p>}
            {options.length > 0 && correct.size > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {options.map((o) => (
                  <span key={o.key} className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${correct.has(o.key.toUpperCase()) ? "bg-emerald-600 text-white" : "bg-muted muted"}`}>
                    {o.key}
                  </span>
                ))}
              </div>
            )}
          </div>
        </details>
      )}
    </div>
  );
}

function Callout({ kind, title, children }: { kind: CalloutKind; title?: string; children: React.ReactNode }) {
  const c = CALLOUT[kind];
  const Icon = c.icon;
  return (
    <aside className={`my-5 rounded-r-2xl border-l-4 px-4 py-3.5 sm:px-5 ${c.box}`}>
      <div className={`mb-1 flex items-center gap-2 font-bold ${c.title}`}>
        <Icon className="h-4 w-4 shrink-0" />
        {renderInlineMarkdown(kind === "mnemonic" && title && !/mnemonic/i.test(title) ? `Mnemonic: ${title}` : title || c.label)}
      </div>
      <div className="text-[0.95rem] leading-relaxed [&_li]:my-0.5 [&_p]:my-1 [&_ul]:my-1">{children}</div>
    </aside>
  );
}

type Ctx = { style: SubjectStyle; q: { n: number } };

function render(lines: string[], ctx: Ctx, prefix: string): React.ReactNode[] {
  const blocks: React.ReactNode[] = [];
  let i = 0;
  const k = () => `${prefix}-${i}-${blocks.length}`;
  const isStart = (t: string) =>
    !t || t.startsWith("#") || t.startsWith(">") || t.startsWith("|") || t.startsWith("```") || t.startsWith(":::") || /^!\[[^\]]*\]\(/.test(t) || /^[-*•]\s+/.test(t) || /^\d+[.)]\s+/.test(t);

  while (i < lines.length) {
    const t = lines[i]!.trim();
    if (!t) {
      i++;
      continue;
    }

    // ::: blocks
    const dir = t.match(/^:::\s*([a-z-]+)\s*(.*)$/i);
    if (dir) {
      const name = dir[1]!.toLowerCase();
      const arg = dir[2]!.trim();
      if (name === "figure") {
        const [key, ...cap] = arg.split(/\s+/);
        const def = key ? FIGURE_BY_KEY[key] : undefined;
        if (def) blocks.push(<Fig key={k()} src={`/figures/${def.key}.svg`} caption={cap.join(" ") || def.title} alt={def.alt} />);
        i++;
        continue;
      }
      const inner: string[] = [];
      i++;
      while (i < lines.length && !/^:::\s*$/.test(lines[i]!.trim())) {
        inner.push(lines[i]!);
        i++;
      }
      i++;
      if (name === "flow") blocks.push(<Flow key={k()} title={arg || undefined} lines={inner} />);
      else if (name === "question") blocks.push(<Question key={k()} n={++ctx.q.n} lines={inner} />);
      else {
        const kind = (Object.keys(CALLOUT) as CalloutKind[]).find((x) => x === name) ?? kindOf(name) ?? "note";
        blocks.push(
          <Callout key={k()} kind={kind} title={arg || undefined}>
            {render(inner, ctx, `${prefix}-c${i}`)}
          </Callout>,
        );
      }
      continue;
    }

    // ```svg fenced illustration (shown through <img>, so nothing inside runs)
    if (t.startsWith("```")) {
      const info = t.slice(3).trim();
      const body: string[] = [];
      i++;
      while (i < lines.length && !lines[i]!.trim().startsWith("```")) body.push(lines[i++]!);
      i++;
      const lang = info.split(/\s+/)[0]?.toLowerCase();
      const code = body.join("\n").trim();
      if (lang === "svg" && code.startsWith("<svg")) blocks.push(<Fig key={k()} src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(code)}`} caption={info.slice(3).trim() || undefined} />);
      else if (code) blocks.push(<pre key={k()} className="my-4 overflow-x-auto rounded-xl bg-muted p-3 font-mono text-xs">{code}</pre>);
      continue;
    }

    const img = t.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
    if (img) {
      const src = safeImageSrc(img[2]!);
      if (src) blocks.push(<Fig key={k()} src={src} caption={img[1] || undefined} />);
      i++;
      continue;
    }

    const h = t.match(/^(#{1,4})\s+(.+)$/);
    if (h) {
      const level = h[1]!.length;
      const text = h[2]!;
      if (level <= 2) {
        blocks.push(
          <h2 key={k()} id={slugify(text)} className={`scroll-mt-24 ${blocks.length ? "mt-10" : "mt-2"} mb-3 text-[1.55rem] font-extrabold leading-tight tracking-tight ${ctx.style.ink}`}>
            {renderInlineMarkdown(text)}
          </h2>,
        );
      } else {
        blocks.push(
          <h3 key={k()} className="mt-6 mb-2 text-lg font-bold tracking-tight text-foreground">
            {renderInlineMarkdown(text)}
          </h3>,
        );
      }
      i++;
      continue;
    }

    if (t.startsWith(">")) {
      const q: string[] = [];
      while (i < lines.length && lines[i]!.trim().startsWith(">")) q.push(lines[i++]!.trim().replace(/^>\s?/, ""));
      const joined = q.join(" ");
      const lead = joined.match(/^\*\*([^*]{2,40}?)[:.]?\*\*[:.]?\s*(.*)$/) ?? joined.match(/^([A-Z][A-Za-z ]{2,24}):\s+(.*)$/);
      const kind = lead ? kindOf(lead[1]!) : null;
      blocks.push(
        <Callout key={k()} kind={kind ?? "note"} title={kind && lead ? lead[1] : undefined}>
          <p>{renderInlineMarkdown(kind && lead ? lead[2]! : joined)}</p>
        </Callout>,
      );
      continue;
    }

    if (t.startsWith("|") && t.endsWith("|")) {
      const rows: string[] = [];
      while (i < lines.length && lines[i]!.trim().startsWith("|")) rows.push(lines[i++]!.trim());
      const parsed = rows.filter((l) => !/^\|[\s\-:|]+\|$/.test(l)).map((l) => l.replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
      if (parsed.length) {
        const [head, ...body] = parsed;
        blocks.push(
          <div key={k()} className="my-6 overflow-x-auto rounded-2xl border border-border shadow-sm" tabIndex={0} role="region" aria-label="Reference table">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#13213f] text-white">
                  {head!.map((c, ci) => (
                    <th key={ci} className="px-4 py-3 font-semibold">{renderInlineMarkdown(c)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.map((r, ri) => (
                  <tr key={ri} className="border-t border-border even:bg-muted/40">
                    {r.map((c, ci) => (
                      <td key={ci} className={`px-4 py-3 align-top leading-relaxed ${ci === 0 ? "font-semibold" : ""}`}>{renderInlineMarkdown(c)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>,
        );
      }
      continue;
    }

    if (/^[-*•]\s+/.test(t)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i]!.trim())) items.push(lines[i++]!.trim().replace(/^[-*•]\s+/, ""));
      blocks.push(
        <ul key={k()} className="my-3 space-y-2">
          {items.map((it, idx) => (
            <li key={idx} className="flex gap-3 text-[0.97rem] leading-relaxed">
              <span className={`mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-current ${ctx.style.ink}`} />
              <span>{renderInlineMarkdown(it)}</span>
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+[.)]\s+/.test(t)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i]!.trim())) items.push(lines[i++]!.trim().replace(/^\d+[.)]\s+/, ""));
      blocks.push(
        <ol key={k()} className="my-3 space-y-2">
          {items.map((it, idx) => (
            <li key={idx} className="flex gap-3 text-[0.97rem] leading-relaxed">
              <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold ${ctx.style.tile}`}>{idx + 1}</span>
              <span>{renderInlineMarkdown(it)}</span>
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    const para: string[] = [t];
    i++;
    while (i < lines.length && !isStart(lines[i]!.trim())) para.push(lines[i++]!.trim());
    blocks.push(
      <p key={k()} className="my-3 text-[0.97rem] leading-7">
        {renderInlineMarkdown(para.join(" "))}
      </p>,
    );
  }
  return blocks;
}

/** Medical-library figures that fit a lesson, for notes that have no picture of their own. */
const AUTO_FIGURES: [RegExp, string][] = [
  [/atrial fib/i, "ecg-atrial-fibrillation"],
  [/hyperkal/i, "ecg-hyperkalemia"],
  [/hypokal/i, "ecg-hypokalemia"],
  [/\becg\b|dysrhythm|arrhythm|rhythm strip/i, "ecg-waveform-labelled"],
  [/conduction|heart block|pacemaker/i, "diagram-conduction-system"],
  [/heart|cardi|valve|coronary|myocard/i, "anatomy-heart-chambers"],
  [/pneumothorax|chest tube|chest drain/i, "diagram-chest-drainage"],
  [/pneumonia/i, "xray-chest-pneumonia"],
  [/lung|respirat|asthma|copd|airway|oxygen/i, "anatomy-lung-lobes"],
  [/kidney|renal|nephr|diuretic|urinary/i, "anatomy-nephron"],
  [/stroke|cva/i, "ct-head-ischemic-stroke"],
  [/seizure|epilep/i, "eeg-tonic-clonic"],
  [/brain|neuro|intracranial/i, "anatomy-brain-lobes"],
  [/thyroid/i, "anatomy-thyroid"],
  [/pressure (injur|ulcer)|wound/i, "diagram-pressure-injury-stages"],
  [/burn/i, "diagram-burn-depth"],
  [/fetal|labor|decelerat/i, "fhr-late-decel"],
  [/bowel|liver|stomach|gastro|\bgi\b|pancrea/i, "anatomy-gi-tract"],
  [/skin|integument|derma/i, "anatomy-skin-layers"],
  [/melanoma/i, "clinical-melanoma-abcde"],
  [/fracture|bone/i, "xray-bone-fracture"],
];

export function autoFigureKeys(...texts: (string | null | undefined)[]): string[] {
  const hay = texts.filter(Boolean).join(" ");
  const keys: string[] = [];
  for (const [re, key] of AUTO_FIGURES) if (re.test(hay) && !keys.includes(key) && FIGURE_BY_KEY[key]) keys.push(key);
  return keys.slice(0, 2);
}

export function StudyBook({ body, style, figures = [] }: { body: string; style: SubjectStyle; figures?: string[] }) {
  let lines = body.replace(/\r\n/g, "\n").split("\n");
  const hasPicture = /:::figure|```svg|!\[[^\]]*\]\(/.test(body);
  if (!hasPicture && figures.length) {
    // Place the illustration(s) at the end of the first section, before the second heading.
    const heads = lines.map((l, idx) => (/^#{1,2}\s/.test(l.trim()) ? idx : -1)).filter((x) => x >= 0);
    const at = heads.length >= 2 ? heads[1]! : lines.length;
    lines = [...lines.slice(0, at), "", ...figures.map((f) => `:::figure ${f}`), "", ...lines.slice(at)];
  }
  return <div className="study-book">{render(lines, { style, q: { n: 0 } }, "sb")}</div>;
}
