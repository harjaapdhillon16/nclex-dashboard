import type { ReactNode } from "react";
import { FIGURE_BY_KEY } from "@/lib/medical-figures/registry";
import { EEG_CHANNELS, beatPath, ecgPath, ecgSpec, eegSignals, fhrSignals } from "@/lib/medical-figures/signals";

/**
 * Original vector medical figures, generated in code (no third-party images, no licensing issues).
 * Pure SVG with no hooks, so it renders on the server and in client components alike.
 * Rendered on light "paper" so tracings keep their familiar look in dark mode too.
 */
export function MedicalFigure({ figureKey, compact = false, className = "" }: { figureKey: string; compact?: boolean; className?: string }) {
  const def = FIGURE_BY_KEY[figureKey];
  if (!def) return null;
  const common = { alt: def.alt, className };
  switch (def.kind) {
    case "ecg": return <EcgStrip k={figureKey} compact={compact} {...common} />;
    case "eeg": return <EegTrace k={figureKey} compact={compact} {...common} />;
    case "fhr": return <FhrTrace k={figureKey} compact={compact} {...common} />;
    default: return <Diagram k={figureKey} {...common} />;
  }
}

type P = { k: string; alt: string; className?: string; compact?: boolean };

/* ---------------------------------------------------------------- */
function Frame({ vb, alt, className, children }: { vb: string; alt: string; className?: string; children: ReactNode }) {
  return (
    <svg viewBox={vb} role="img" aria-label={alt} className={`block h-auto w-full ${className ?? ""}`} xmlns="http://www.w3.org/2000/svg">
      {children}
    </svg>
  );
}

/* ---------------------------------------------------------------- */
/* ECG                                                               */
/* ---------------------------------------------------------------- */
function EcgStrip({ k, alt, className, compact }: P) {
  const d = ecgPath(ecgSpec(k), { fs: compact ? 150 : 300 });
  const id = `ecg-${k}`;
  return (
    <Frame vb="0 0 150 44" alt={alt} className={className}>
      <defs>
        <pattern id={`${id}-s`} width="1" height="1" patternUnits="userSpaceOnUse">
          <path d="M1 0H0V1" fill="none" stroke="#f3c6c1" strokeWidth="0.09" />
        </pattern>
        <pattern id={`${id}-b`} width="5" height="5" patternUnits="userSpaceOnUse">
          <rect width="5" height="5" fill={`url(#${id}-s)`} />
          <path d="M5 0H0V5" fill="none" stroke="#e58f88" strokeWidth="0.22" />
        </pattern>
      </defs>
      <rect width="150" height="44" fill="#fff8f6" />
      <rect width="150" height="44" fill={`url(#${id}-b)`} />
      <path d={d} fill="none" stroke="#161616" strokeWidth="0.42" strokeLinejoin="round" strokeLinecap="round" />
      {!compact && (
        <g fontSize="2.6" fill="#8a4b46" fontFamily="inherit">
          <text x="1.5" y="4">Lead II</text>
          <text x="148.5" y="42" textAnchor="end">25 mm/s · 10 mm/mV</text>
        </g>
      )}
    </Frame>
  );
}

/* ---------------------------------------------------------------- */
/* EEG                                                               */
/* ---------------------------------------------------------------- */
function EegTrace({ k, alt, className, compact }: P) {
  const fs = compact ? 60 : 100;
  const sig = eegSignals(k, fs, 10);
  const x0 = 24;
  const perSec = 11.4;
  const rowY = [14, 31, 48, 65];
  const scale = 0.085; // units per µV
  const paths = sig.map((ch, c) =>
    ch.map((v, i) => `${i === 0 ? "M" : "L"}${(x0 + (i / fs) * perSec).toFixed(1)} ${(rowY[c] - Math.max(-8.4, Math.min(8.4, v * scale))).toFixed(1)}`).join(""),
  );
  return (
    <Frame vb="0 0 150 80" alt={alt} className={className}>
      <rect width="150" height="80" fill="#fbfcff" />
      {Array.from({ length: 11 }, (_, s) => (
        <line key={s} x1={x0 + s * perSec} x2={x0 + s * perSec} y1="4" y2="72" stroke="#d6def0" strokeWidth="0.2" />
      ))}
      {paths.map((d, c) => (
        <g key={c}>
          <path d={d} fill="none" stroke="#1b1f2a" strokeWidth="0.3" strokeLinejoin="round" />
          {!compact && (
            <text x="2" y={rowY[c] + 1} fontSize="3" fill="#44506b" fontFamily="inherit">
              {EEG_CHANNELS[c]}
            </text>
          )}
        </g>
      ))}
      {!compact && (
        <g fontSize="2.6" fill="#44506b" fontFamily="inherit">
          {Array.from({ length: 11 }, (_, s) => (
            <text key={s} x={x0 + s * perSec} y="77" textAnchor="middle">{s}</text>
          ))}
          <text x="148" y="72.5" textAnchor="end">seconds</text>
          <line x1="146.5" x2="146.5" y1="5" y2={5 + 50 * scale} stroke="#44506b" strokeWidth="0.5" />
          <text x="149" y={11 + 50 * scale} textAnchor="end">50 µV</text>
        </g>
      )}
    </Frame>
  );
}

/* ---------------------------------------------------------------- */
/* Fetal heart rate + contractions                                   */
/* ---------------------------------------------------------------- */
function FhrTrace({ k, alt, className, compact }: P) {
  const pts = fhrSignals(k);
  const x = (t: number) => 14 + (t / 600) * 132;
  const yF = (b: number) => 58 - ((b - 80) / 120) * 52;
  const yU = (m: number) => 90 - (m / 100) * 24;
  const fhr = pts.map((p, i) => `${i ? "L" : "M"}${x(p.t).toFixed(1)} ${yF(p.fhr).toFixed(1)}`).join("");
  const uc = pts.map((p, i) => `${i ? "L" : "M"}${x(p.t).toFixed(1)} ${yU(p.uc).toFixed(1)}`).join("");
  return (
    <Frame vb="0 0 150 100" alt={alt} className={className}>
      <rect width="150" height="100" fill="#fbfdfb" />
      <rect x="14" y={yF(160)} width="132" height={yF(110) - yF(160)} fill="#dff3e3" opacity="0.8" />
      {[100, 120, 140, 160, 180].map((b) => (
        <g key={b}>
          <line x1="14" x2="146" y1={yF(b)} y2={yF(b)} stroke="#cfd8d1" strokeWidth="0.2" />
          {!compact && <text x="12.5" y={yF(b) + 1} fontSize="2.8" textAnchor="end" fill="#4a5b4f" fontFamily="inherit">{b}</text>}
        </g>
      ))}
      {Array.from({ length: 11 }, (_, m) => (
        <line key={m} x1={x(m * 60)} x2={x(m * 60)} y1="6" y2="90" stroke="#dfe6e0" strokeWidth="0.2" />
      ))}
      <line x1="14" x2="146" y1="62" y2="62" stroke="#9aa89d" strokeWidth="0.3" />
      <path d={fhr} fill="none" stroke="#c0261f" strokeWidth="0.55" strokeLinejoin="round" />
      <path d={uc} fill="none" stroke="#1b4f9c" strokeWidth="0.55" strokeLinejoin="round" />
      {!compact && (
        <g fontSize="2.8" fill="#4a5b4f" fontFamily="inherit">
          <text x="15" y="9.5" fill="#c0261f">FHR (bpm) · shaded band = 110–160</text>
          <text x="15" y="70" fill="#1b4f9c">Uterine contractions (mmHg)</text>
          {Array.from({ length: 6 }, (_, m) => (
            <text key={m} x={x(m * 120)} y="97" textAnchor={m === 5 ? "end" : "middle"}>{m * 2} min</text>
          ))}
        </g>
      )}
    </Frame>
  );
}

/* ---------------------------------------------------------------- */
/* Diagrams                                                          */
/* ---------------------------------------------------------------- */
function Diagram({ k, alt, className }: P) {
  switch (k) {
    case "ecg-waveform-labelled": return <WaveformDiagram alt={alt} className={className} />;
    case "diagram-conduction-system": return <ConductionDiagram alt={alt} className={className} />;
    case "diagram-pressure-injury-stages": return <PressureDiagram alt={alt} className={className} />;
    case "diagram-burn-depth": return <BurnDiagram alt={alt} className={className} />;
    case "diagram-chest-drainage": return <ChestDrainDiagram alt={alt} className={className} />;
    case "clinical-cleft-lip": return <CleftLipPlate alt={alt} className={className} />;
    case "clinical-cleft-palate": return <CleftPalatePlate alt={alt} className={className} />;
    case "clinical-psoriasis-plaque": return <PsoriasisPlate alt={alt} className={className} />;
    case "clinical-eczema": return <EczemaPlate alt={alt} className={className} />;
    case "clinical-melanoma-abcde": return <MelanomaPlate alt={alt} className={className} />;
    case "clinical-herpes-zoster": return <ZosterPlate alt={alt} className={className} />;
    case "clinical-diabetic-foot-ulcer": return <FootUlcerPlate alt={alt} className={className} />;
    case "xray-chest-pneumonia": return <ChestXrayPlate alt={alt} className={className} variant="pneumonia" />;
    case "xray-chest-pneumothorax": return <ChestXrayPlate alt={alt} className={className} variant="pneumothorax" />;
    case "xray-bone-fracture": return <BoneXrayPlate alt={alt} className={className} />;
    case "ct-head-hemorrhage": return <HeadCtPlate alt={alt} className={className} variant="hemorrhage" />;
    case "ct-head-ischemic-stroke": return <HeadCtPlate alt={alt} className={className} variant="stroke" />;
    case "anatomy-heart-chambers": return <HeartPlate alt={alt} className={className} />;
    case "anatomy-lung-lobes": return <LungPlate alt={alt} className={className} />;
    case "anatomy-nephron": return <NephronPlate alt={alt} className={className} />;
    case "anatomy-brain-lobes": return <BrainPlate alt={alt} className={className} />;
    case "anatomy-gi-tract": return <GiPlate alt={alt} className={className} />;
    case "anatomy-skin-layers": return <SkinLayersPlate alt={alt} className={className} />;
    case "anatomy-thyroid": return <ThyroidPlate alt={alt} className={className} />;
    default: return null;
  }
}

/* ------------------------------------------------------------------ */
/* Clinical findings (original illustrative plates)                     */
/* ------------------------------------------------------------------ */
const paper = "#fbfcfe";

function Plate({ alt, className, children, vb = "0 0 270 150", title }: { alt: string; className?: string; children: ReactNode; vb?: string; title?: string }) {
  return (
    <Frame vb={vb} alt={alt} className={className}>
      <rect width="100%" height="100%" fill={paper} />
      {title && <text x="6" y="10" fontSize="5.4" fontWeight="700" fill="#334155" fontFamily="inherit">{title}</text>}
      {children}
    </Frame>
  );
}

function Note({ x, y, lines, w = 92 }: { x: number; y: number; lines: string[]; w?: number }) {
  return (
    <g fontFamily="inherit" fill="#475569">
      {lines.map((l, i) => (
        <text key={i} x={x} y={y + i * 7} fontSize="4.7" fontWeight={i === 0 ? 700 : 400} fill={i === 0 ? "#0f172a" : "#64748b"}>
          {l.length > 32 ? wrapText(l, 34) : l}
        </text>
      ))}
      <rect x={x - 3} y={y - 6} width={w} height={lines.length * 7 + 3} fill="none" stroke="#e2e8f0" rx="3" />
    </g>
  );
}

function wrapText(s: string, n: number): string {
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    if ((cur + " " + w).trim().length > n) {
      if (cur) out.push(cur.trim());
      cur = w;
    } else cur += " " + w;
  }
  if (cur.trim()) out.push(cur.trim());
  return out.slice(0, 2).join(" ");
}

function CleftLipPlate({ alt, className }: D) {
  return (
    <Plate alt={alt} className={className} title="Unilateral cleft lip — front view">
      <ellipse cx="78" cy="82" rx="43" ry="55" fill="#f2c7ac" stroke="#b77758" strokeWidth="1" />
      <path d="M48 61 q7 -6 15 0" fill="none" stroke="#5b3a2e" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M94 61 q7 -6 15 0" fill="none" stroke="#5b3a2e" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="79" cy="72" rx="6" ry="4" fill="#e7b49a" stroke="#b77758" strokeWidth="0.6" />
      <path d="M58 96 q20 -5 39 0" fill="none" stroke="#9b3d3d" strokeWidth="2" />
      <path d="M69 95 q-2 -12 4 -19 q4 -4 8 1 q3 5 -1 9 q-3 4 -9 4" fill="#a33a3a" stroke="#6b1f1f" strokeWidth="0.8" />
      <path d="M58 96 q5 6 12 4" fill="none" stroke="#9b3d3d" strokeWidth="1.6" />
      <path d="M84 68 l9 -13" stroke="#334155" strokeWidth="0.8" strokeDasharray="2 1.5" />
      <text x="96" y="54" fontSize="4.9" fill="#334155" fontFamily="inherit">cleft extends to nostril</text>
      <path d="M112 102 l10 -4" stroke="#334155" strokeWidth="0.8" strokeDasharray="2 1.5" />
      <text x="124" y="100" fontSize="4.9" fill="#334155" fontFamily="inherit">vermilion notch</text>
      <Note x={168} y={46} lines={["Cleft lip / palate", "Failure of fusion by week 10", "Feeding: wide-based nipple", "Repair ~3–6 months", "Watch ears, speech, growth"]} w={96} />
      <text x="6" y="145" fontSize="4.2" fill="#94a3b8" fontFamily="inherit">Original schematic for teaching — not a patient photograph.</text>
    </Plate>
  );
}

function CleftPalatePlate({ alt, className }: D) {
  return (
    <Plate alt={alt} className={className} title="Cleft palate — open-mouth view">
      <ellipse cx="82" cy="82" rx="53" ry="42" fill="#7c2d2d" stroke="#5a1e1e" />
      <ellipse cx="82" cy="82" rx="44" ry="33" fill="#f3b6b0" />
      <path d="M40 70 q40 -9 82 0" fill="#fff" stroke="#d1d5db" strokeWidth="0.5" />
      <path d="M42 95 q38 8 78 0" fill="#fff" stroke="#d1d5db" strokeWidth="0.5" />
      <path d="M60 60 q22 10 44 0 q-4 18 -22 18 q-18 0 -22 -18" fill="#fde2e0" stroke="#b91c1c" strokeWidth="0.8" />
      <path d="M82 68 q0 20 0 26" stroke="#7f1d1d" strokeWidth="4" strokeLinecap="round" />
      <text x="88" y="86" fontSize="4.6" fill="#7f1d1d" fontFamily="inherit">midline cleft</text>
      <path d="M74 52 l-10 -12" stroke="#334155" strokeWidth="0.8" strokeDasharray="2 1.5" />
      <text x="18" y="36" fontSize="4.7" fill="#334155" fontFamily="inherit">hard palate</text>
      <path d="M96 56 l17 -10" stroke="#334155" strokeWidth="0.8" strokeDasharray="2 1.5" />
      <text x="114" y="42" fontSize="4.7" fill="#334155" fontFamily="inherit">soft palate</text>
      <Note x={176} y={44} lines={["Cleft palate", "Oral–nasal communication", "Risk: aspiration, otitis media", "Feed upright; burp often", "Repair before speech"]} w={88} />
    </Plate>
  );
}

function PsoriasisPlate({ alt, className }: D) {
  return (
    <Plate alt={alt} className={className} title="Chronic plaque psoriasis — close-up">
      <rect x="14" y="24" width="150" height="104" rx="10" fill="#f0c3ad" stroke="#c98f74" />
      <path d="M40 52 q30 -18 58 2 q20 16 6 36 q-14 22 -44 16 q-28 -6 -36 -24 q-8 -20 16 -30" fill="#e58f7f" stroke="#c2410c" strokeWidth="0.9" />
      <path d="M48 60 q22 -10 42 2 M52 72 q26 -6 38 4 M50 86 q24 -4 36 2 M58 54 q8 8 2 18 M74 52 q4 10 0 20 M90 56 q4 10 0 18" stroke="#f8fafc" strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
      <text x="20" y="140" fontSize="4.5" fill="#7f1d1d" fontFamily="inherit">well-demarcated salmon plaque with silvery scale</text>
      <Note x={178} y={42} lines={["Plaque psoriasis", "Extensor surfaces", "Auspitz sign if scratched", "Methotrexate / biologics", "Assess joints (PsA)"]} w={86} />
    </Plate>
  );
}

function EczemaPlate({ alt, className }: D) {
  return (
    <Plate alt={alt} className={className} title="Atopic dermatitis — flexural patch">
      <rect x="14" y="24" width="152" height="104" rx="10" fill="#f2cbb5" stroke="#c98f74" />
      <path d="M32 44 q46 -22 92 8 q22 16 10 40 q-14 30 -54 26 q-40 -4 -50 -30 q-8 -24 2 -44" fill="#e88f7d" opacity="0.85" />
      {Array.from({ length: 24 }, (_, i) => (
        <circle key={i} cx={36 + ((i * 23) % 122)} cy={50 + ((i * 17) % 70)} r={i % 3 === 0 ? 1.5 : 0.9} fill="#b91c1c" opacity="0.55" />
      ))}
      <path d="M52 60 q10 8 0 16 M76 84 q12 -4 18 4 M96 58 q8 10 0 18 M66 104 q10 2 16 -4" stroke="#7f1d1d" strokeWidth="1" fill="none" strokeLinecap="round" />
      <text x="20" y="140" fontSize="4.5" fill="#7f1d1d" fontFamily="inherit">dry, excoriated, lichenified skin</text>
      <Note x={178} y={42} lines={["Atopic dermatitis", "Flexural itch", "Emollients first-line", "Topical steroid flare", "Avoid triggers / soap"]} w={86} />
    </Plate>
  );
}

function MelanomaPlate({ alt, className }: D) {
  return (
    <Plate alt={alt} className={className} title="Melanoma — ABCDE warning signs">
      <rect x="12" y="24" width="150" height="106" rx="10" fill="#e8b69b" stroke="#c98f74" />
      <path d="M43 64 q16 -14 34 -8 q18 5 22 20 q4 18 -13 26 q-18 9 -34 1 q-16 -9 -17 -22 q-2 -10 8 -17" fill="#4a2c22" />
      <path d="M48 62 q12 2 18 10 q7 -12 22 -11 q-8 9 -6 18 q-11 -8 -20 -2 q-6 10 -16 4 q7 -9 2 -19" fill="#111827" opacity="0.85" />
      <circle cx="62" cy="84" r="5" fill="#9a6b3f" opacity="0.8" />
      <line x1="34" y1="127" x2="148" y2="127" stroke="#475569" strokeWidth="0.8" />
      {[0, 1, 2].map((i) => <line key={i} x1={40 + i * 18} x2={40 + i * 18} y1="124" y2="130" stroke="#475569" strokeWidth="0.6" />)}
      <text x="104" y="136" fontSize="4.2" fill="#475569" fontFamily="inherit">6 mm</text>
      <g fontFamily="inherit" fontSize="4.8" fill="#334155">
        <text x="178" y="42" fontWeight="700">A — Asymmetry</text>
        <text x="178" y="55">B — irregular Border</text>
        <text x="178" y="68">C — Colour variation</text>
        <text x="178" y="81">D — Diameter &gt; 6 mm</text>
        <text x="178" y="94">E — Evolving lesion</text>
        <text x="178" y="112" fill="#7f1d1d" fontWeight="700">Any E → urgent biopsy</text>
      </g>
    </Plate>
  );
}

function ZosterPlate({ alt, className }: D) {
  return (
    <Plate alt={alt} className={className} title="Herpes zoster — dermatomal distribution">
      <path d="M62 30 q18 -10 36 0 l10 18 q6 22 2 44 l-8 40 q-20 8 -38 0 l-8 -40 q-4 -24 2 -44 Z" fill="#f2c7ac" stroke="#b77758" />
      <line x1="80" y1="28" x2="80" y2="134" stroke="#94a3b8" strokeWidth="0.7" strokeDasharray="2 2" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <g key={i}>
          <circle cx={92 + (i % 2) * 7} cy={52 + i * 9} r="3.2" fill="#fecaca" stroke="#b91c1c" strokeWidth="0.7" />
          <circle cx={92 + (i % 2) * 7} cy={52 + i * 9} r="1.2" fill="#dc2626" />
        </g>
      ))}
      <text x="102" y="52" fontSize="4.5" fill="#7f1d1d" fontFamily="inherit">grouped vesicles</text>
      <text x="50" y="26" fontSize="4.4" fill="#475569" fontFamily="inherit">midline</text>
      <Note x={178} y={42} lines={["Herpes zoster", "Single dermatome", "Does not cross midline", "Contagious until crusted", "Postherpetic neuralgia"]} w={86} />
    </Plate>
  );
}

function FootUlcerPlate({ alt, className }: D) {
  return (
    <Plate alt={alt} className={className} title="Diabetic foot — neuropathic ulcer">
      <path d="M42 42 q6 -18 26 -16 q22 2 30 20 l12 42 q4 16 -8 24 q-12 8 -34 6 q-26 -2 -30 -18 q-4 -16 4 -30 Z" fill="#f2c7ac" stroke="#b77758" />
      <ellipse cx="84" cy="118" rx="26" ry="12" fill="#f8d7c6" stroke="#c98f74" />
      <ellipse cx="78" cy="112" rx="10" ry="7" fill="#9a3412" stroke="#7c2d12" />
      <ellipse cx="78" cy="112" rx="5" ry="3" fill="#fca5a5" />
      <circle cx="106" cy="73" r="7" fill="#eab308" opacity="0.5" />
      <text x="112" y="72" fontSize="4.3" fill="#854d0e" fontFamily="inherit">callus</text>
      <text x="40" y="136" fontSize="4.4" fill="#7f1d1d" fontFamily="inherit">punched-out ulcer over metatarsal head</text>
      <Note x={178} y={42} lines={["Diabetic foot ulcer", "Painless (neuropathy)", "Probe to bone if deep", "Offload, debride, treat infection", "Check perfusion + glucose"]} w={86} />
    </Plate>
  );
}

/* ------------------------------------------------------------------ */
/* Radiology plates                                                    */
/* ------------------------------------------------------------------ */
function ChestXrayPlate({ alt, className, variant }: D & { variant: "pneumonia" | "pneumothorax" }) {
  const pneumonia = variant === "pneumonia";
  return (
    <Plate alt={alt} className={className} vb="0 0 250 160" title={pneumonia ? "Chest X-ray — right lower lobe pneumonia" : "Chest X-ray — tension pneumothorax"}>
      <rect x="16" y="18" width="150" height="134" rx="4" fill="#1e293b" stroke="#0f172a" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} d={`M${22 + i * 2} ${32 + i * 14} q72 ${-10 + i * 3} 138 0`} fill="none" stroke="#64748b" strokeWidth="1.2" opacity="0.55" />
      ))}
      <line x1="91" y1="22" x2="91" y2="148" stroke="#94a3b8" strokeWidth="2" opacity="0.6" />
      {pneumonia ? (
        <>
          <path d="M28 58 q22 -20 56 0 l0 82 q-28 12 -56 0 Z" fill="#334155" />
          <path d="M98 58 q22 -20 56 0 l0 82 q-28 12 -56 0 Z" fill="#334155" />
          <path d="M26 92 q30 -8 56 6 l0 38 q-28 10 -56 -2 Z" fill="#e2e8f0" opacity="0.82" />
          <path d="M38 108 q14 -4 28 2 M36 116 q16 -4 30 2" stroke="#94a3b8" strokeWidth="1.2" fill="none" />
          <text x="22" y="88" fontSize="4.4" fill="#f8fafc" fontFamily="inherit">right lower</text>
          <text x="22" y="94" fontSize="4.4" fill="#f8fafc" fontFamily="inherit">lobe opacity</text>
        </>
      ) : (
        <>
          <path d="M98 52 q24 -14 54 0 l0 84 q-28 10 -54 0 Z" fill="#334155" opacity="0.75" />
          <path d="M96 50 q26 -16 58 0" fill="none" stroke="#f8fafc" strokeWidth="1.6" />
          <path d="M30 50 q18 -14 46 0" fill="none" stroke="#94a3b8" strokeWidth="1" />
          <path d="M40 62 q10 24 0 62 M54 58 q8 30 0 70" stroke="#94a3b8" strokeWidth="0.6" fill="none" opacity="0.5" />
          <line x1="96" y1="20" x2="96" y2="148" stroke="#f8fafc" strokeWidth="1.6" strokeDasharray="3 2" />
          <text x="26" y="36" fontSize="4.4" fill="#fca5a5" fontFamily="inherit">no lung markings</text>
          <text x="110" y="86" fontSize="4.4" fill="#fca5a5" fontFamily="inherit">collapsed lung</text>
        </>
      )}
      <g fill="#0f172a" fontFamily="inherit">
        <text x="172" y="38" fontSize="4.8" fontWeight="700">{pneumonia ? "Airspace consolidation" : "Tension physiology"}</text>
        <text x="172" y="50" fontSize="4.4" fill="#475569">{pneumonia ? "Fever, cough, hypoxia" : "Sudden dyspnoea, chest pain"}</text>
        <text x="172" y="58" fontSize="4.4" fill="#475569">{pneumonia ? "Give antibiotics + O₂" : "Needle decompression first"}</text>
        <text x="172" y="70" fontSize="4.4" fill="#475569">{pneumonia ? "Assess CURB-65 / sepsis" : "Then chest tube"}</text>
      </g>
      <text x="172" y="88" fontSize="4.2" fill="#94a3b8" fontFamily="inherit">Schematic radiograph</text>
      <text x="172" y="96" fontSize="4.2" fill="#94a3b8" fontFamily="inherit">for teaching, not a patient image.</text>
    </Plate>
  );
}

function BoneXrayPlate({ alt, className }: D) {
  return (
    <Plate alt={alt} className={className} vb="0 0 250 160" title="X-ray — distal radius fracture">
      <rect x="22" y="18" width="116" height="134" rx="4" fill="#111827" stroke="#0f172a" />
      <path d="M64 26 l0 54 q0 18 6 26" fill="none" stroke="#e5e7eb" strokeWidth="7" strokeLinecap="round" />
      <path d="M86 26 l0 50 q0 20 -4 28" fill="none" stroke="#d1d5db" strokeWidth="5" strokeLinecap="round" />
      <g fill="#e5e7eb" stroke="#9ca3af" strokeWidth="0.7">
        <circle cx="50" cy="106" r="6" /><circle cx="60" cy="114" r="5" /><circle cx="70" cy="120" r="4" /><circle cx="82" cy="112" r="5" /><circle cx="92" cy="104" r="6" />
      </g>
      <path d="M58 78 l22 8 M80 72 l-18 14" stroke="#fbbf24" strokeWidth="1.6" />
      <circle cx="70" cy="80" r="13" fill="none" stroke="#fbbf24" strokeWidth="0.8" strokeDasharray="2 2" />
      <text x="24" y="144" fontSize="4.4" fill="#fca5a5" fontFamily="inherit">distal radius fracture — dorsal angulation</text>
      <g fill="#0f172a" fontFamily="inherit">
        <text x="152" y="42" fontSize="4.8" fontWeight="700">Colles-type injury</text>
        <text x="152" y="54" fontSize="4.4" fill="#475569">FOOSH mechanism</text>
        <text x="152" y="62" fontSize="4.4" fill="#475569">Check radial pulse + median nerve</text>
        <text x="152" y="70" fontSize="4.4" fill="#475569">Neurovascular obs after reduction</text>
        <text x="152" y="82" fontSize="4.4" fill="#475569">Analgesia + immobilisation</text>
      </g>
    </Plate>
  );
}

function HeadCtPlate({ alt, className, variant }: D & { variant: "hemorrhage" | "stroke" }) {
  const hemorrhage = variant === "hemorrhage";
  return (
    <Plate alt={alt} className={className} vb="0 0 250 160" title={hemorrhage ? "Non-contrast CT head — haemorrhage" : "Non-contrast CT head — ischaemic stroke"}>
      <rect x="18" y="18" width="140" height="136" rx="4" fill="#111827" />
      <circle cx="88" cy="86" r="53" fill="#f8fafc" stroke="#0f172a" strokeWidth="3" />
      <circle cx="88" cy="86" r="45" fill="#cbd5e1" />
      <path d="M88 42 q-22 16 -22 44 q0 26 22 42 q22 -16 22 -42 q0 -28 -22 -44" fill="#94a3b8" opacity="0.8" />
      <path d="M70 78 q18 -10 36 0 q-6 14 -18 14 q-12 0 -18 -14" fill="#64748b" />
      {hemorrhage ? (
        <>
          <ellipse cx="62" cy="77" rx="16" ry="11" fill="#f8fafc" stroke="#e5e7eb" />
          <ellipse cx="64" cy="78" rx="8" ry="5" fill="#f1f5f9" />
          <path d="M48 88 q22 -8 36 6 q-8 16 -26 12 q-14 -4 -10 -18" fill="#f8fafc" opacity="0.35" />
          <text x="22" y="60" fontSize="4.3" fill="#fca5a5" fontFamily="inherit">hyperdense blood</text>
        </>
      ) : (
        <>
          <path d="M42 70 q26 -16 54 0 q-2 30 -26 40 q-24 -10 -28 -40" fill="#64748b" opacity="0.55" />
          <path d="M44 70 q24 -14 50 0" fill="none" stroke="#e2e8f0" strokeWidth="0.8" strokeDasharray="2 2" />
          <text x="22" y="60" fontSize="4.3" fill="#93c5fd" fontFamily="inherit">loss of grey-white</text>
          <text x="22" y="66" fontSize="4.3" fill="#93c5fd" fontFamily="inherit">differentiation</text>
        </>
      )}
      <line x1="88" y1="38" x2="88" y2="134" stroke="#f8fafc" strokeWidth="0.7" strokeDasharray="3 2" opacity="0.7" />
      <g fill="#f8fafc" fontFamily="inherit">
        <text x="168" y="38" fontSize="4.8" fontWeight="700" fill="#0f172a">{hemorrhage ? "Intracerebral haemorrhage" : "Acute ischaemic stroke"}</text>
        <text x="168" y="50" fontSize="4.4" fill="#475569">{hemorrhage ? "Sudden headache, vomiting" : "Focal deficit, sudden onset"}</text>
        <text x="168" y="58" fontSize="4.4" fill="#475569">{hemorrhage ? "BP control, reverse anticoagulation" : "Thrombolysis window assessment"}</text>
        <text x="168" y="66" fontSize="4.4" fill="#475569">{hemorrhage ? "Neurosurgery consult" : "CT excludes bleed first"}</text>
        <text x="168" y="74" fontSize="4.4" fill="#475569">{hemorrhage ? "Neuro obs, airway, ICP" : "Stroke unit + swallow screen"}</text>
      </g>
    </Plate>
  );
}

/* ------------------------------------------------------------------ */
/* Anatomy plates                                                      */
/* ------------------------------------------------------------------ */
function HeartPlate({ alt, className }: D) {
  return (
    <Plate alt={alt} className={className} vb="0 0 280 160" title="Heart — chambers, valves and great vessels">
      <path d="M104 34 q-26 -6 -38 18 q-16 30 8 54 q22 22 42 34 q22 -14 42 -36 q20 -24 8 -50 q-12 -26 -38 -20 q-14 4 -24 14 q-8 -10 -24 -14" fill="#f7c6c6" stroke="#9f1239" strokeWidth="1" />
      <path d="M100 40 q-22 6 -26 24 q-4 18 6 30" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="0.8" />
      <path d="M84 48 q-14 12 -6 28" fill="none" stroke="#1d4ed8" strokeWidth="0.8" />
      <path d="M112 58 q-20 10 -14 30" fill="#fca5a5" stroke="#b91c1c" strokeWidth="0.8" />
      <path d="M126 58 q20 10 14 30" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="0.8" />
      <path d="M104 112 q-10 10 -10 24 M132 112 q10 10 10 24" fill="none" stroke="#9f1239" strokeWidth="4" strokeLinecap="round" />
      <g fontFamily="inherit" fontSize="4.7" fill="#334155">
        <text x="148" y="30" fontWeight="700">Right heart → lungs</text>
        <text x="148" y="39">RA · tricuspid · RV</text>
        <text x="148" y="48" fontWeight="700">Left heart → body</text>
        <text x="148" y="57">LA · mitral · LV</text>
        <text x="148" y="68">Aortic valve · pulmonary valve</text>
        <text x="148" y="80">SVC / IVC return</text>
        <text x="148" y="92" fill="#7f1d1d">Systemic afterload → LV work</text>
        <text x="148" y="104" fill="#1d4ed8">Pulmonary oedema when LV fails</text>
      </g>
      <g stroke="#475569" strokeWidth="0.6" fill="none">
        <path d="M138 40 h8" /><path d="M138 50 h8" /><path d="M138 60 h8" /><path d="M138 70 h8" />
      </g>
    </Plate>
  );
}

function LungPlate({ alt, className }: D) {
  return (
    <Plate alt={alt} className={className} vb="0 0 270 160" title="Lung lobes and airways">
      <rect x="112" y="24" width="10" height="66" rx="4" fill="#cbd5e1" stroke="#64748b" />
      <path d="M117 88 l-26 24 M117 88 l26 24" stroke="#64748b" strokeWidth="4" fill="none" />
      <path d="M92 46 q-50 4 -62 44 q-6 26 12 44 q26 10 50 -8 q12 -10 12 -28 Z" fill="#bfdbfe" stroke="#2563eb" />
      <path d="M144 46 q50 4 62 44 q6 26 -12 44 q-26 10 -50 -8 q-12 -10 -12 -28 Z" fill="#bfdbfe" stroke="#2563eb" />
      <path d="M84 64 q-20 18 -24 46 M94 74 q-18 18 -20 40 M152 64 q20 18 24 46 M142 74 q18 18 20 40" stroke="#2563eb" strokeWidth="0.7" fill="none" opacity="0.55" />
      <text x="40" y="58" fontSize="4.8" fill="#1e3a8a" fontFamily="inherit">R upper</text>
      <text x="38" y="88" fontSize="4.8" fill="#1e3a8a" fontFamily="inherit">R middle</text>
      <text x="38" y="118" fontSize="4.8" fill="#1e3a8a" fontFamily="inherit">R lower</text>
      <text x="176" y="58" fontSize="4.8" fill="#1e3a8a" fontFamily="inherit">L upper</text>
      <text x="176" y="104" fontSize="4.8" fill="#1e3a8a" fontFamily="inherit">L lower</text>
      <text x="98" y="146" fontSize="4.4" fill="#475569" fontFamily="inherit">Right main bronchus is wider and more vertical → aspiration risk.</text>
    </Plate>
  );
}

function NephronPlate({ alt, className }: D) {
  return (
    <Plate alt={alt} className={className} vb="0 0 270 160" title="Nephron — filtration and reabsorption">
      <circle cx="60" cy="52" r="19" fill="#fecaca" stroke="#b91c1c" />
      <circle cx="60" cy="52" r="10" fill="#fca5a5" stroke="#7f1d1d" />
      <path d="M78 52 h18 q14 0 14 16 v10 q0 14 -14 14 h-8" fill="none" stroke="#1d4ed8" strokeWidth="3" />
      <path d="M88 92 q-12 16 0 30 q12 12 26 2 q10 -10 0 -22" fill="none" stroke="#1d4ed8" strokeWidth="3" />
      <path d="M118 102 q22 2 26 22 q4 20 -8 26" fill="none" stroke="#1d4ed8" strokeWidth="3" />
      <path d="M134 150 q-2 0 -2 0" stroke="#1d4ed8" />
      <path d="M42 52 h-18 M42 46 h-18" stroke="#b91c1c" strokeWidth="2" />
      <text x="8" y="42" fontSize="4.8" fill="#7f1d1d" fontFamily="inherit">afferent</text>
      <text x="8" y="60" fontSize="4.8" fill="#7f1d1d" fontFamily="inherit">efferent</text>
      <text x="86" y="44" fontSize="4.8" fill="#1e3a8a" fontFamily="inherit">proximal tubule</text>
      <text x="92" y="120" fontSize="4.8" fill="#1e3a8a" fontFamily="inherit">loop of Henle</text>
      <text x="128" y="134" fontSize="4.8" fill="#1e3a8a" fontFamily="inherit">distal / collecting duct</text>
      <text x="82" y="66" fontSize="4.4" fill="#475569" fontFamily="inherit">glomerulus filters plasma</text>
      <text x="6" y="150" fontSize="4.3" fill="#94a3b8" fontFamily="inherit">Filtered Na⁺, glucose, water are reabsorbed; creatinine is not.</text>
    </Plate>
  );
}

function BrainPlate({ alt, className }: D) {
  return (
    <Plate alt={alt} className={className} vb="0 0 270 160" title="Brain — lateral lobes">
      <path d="M36 92 q-6 -48 42 -62 q46 -14 84 10 q34 20 30 56 q-4 34 -42 42 q-40 8 -74 -6 q-32 -12 -40 -40" fill="#fde68a" stroke="#92400e" strokeWidth="1.2" />
      <path d="M84 40 q10 26 4 54 q-4 22 -18 38" fill="none" stroke="#92400e" strokeWidth="0.9" strokeDasharray="2 2" />
      <path d="M118 34 q-12 38 0 68" fill="none" stroke="#92400e" strokeWidth="0.9" strokeDasharray="2 2" />
      <path d="M150 54 q22 8 22 32" fill="none" stroke="#92400e" strokeWidth="0.9" strokeDasharray="2 2" />
      <path d="M62 114 q18 22 44 26 q-8 12 -24 12 q-20 0 -30 -16" fill="#fca5a5" stroke="#9f1239" />
      <g fontFamily="inherit" fontSize="5" fill="#334155">
        <text x="56" y="62" fontWeight="700">Frontal</text>
        <text x="96" y="46" fontWeight="700">Parietal</text>
        <text x="150" y="76" fontWeight="700">Occipital</text>
        <text x="78" y="102" fontWeight="700">Temporal</text>
        <text x="42" y="136" fontWeight="700" fill="#9f1239">Cerebellum</text>
      </g>
      <g fontFamily="inherit" fontSize="4.6" fill="#475569">
        <text x="198" y="46" fontWeight="700" fill="#0f172a">Localising signs</text>
        <text x="198" y="58">Frontal: behaviour, motor</text>
        <text x="198" y="68">Parietal: sensation, neglect</text>
        <text x="198" y="78">Temporal: memory, hearing</text>
        <text x="198" y="88">Occipital: vision</text>
        <text x="198" y="98">Cerebellum: balance, ataxia</text>
      </g>
    </Plate>
  );
}

function GiPlate({ alt, className }: D) {
  return (
    <Plate alt={alt} className={className} vb="0 0 270 160" title="Gastrointestinal tract">
      <path d="M104 18 v28 q0 10 -14 16 q-20 8 -20 26 q0 18 18 24 l42 12" fill="none" stroke="#c2410c" strokeWidth="6" strokeLinecap="round" />
      <path d="M74 62 q-26 14 -18 42 q6 22 32 22 q24 0 30 -22" fill="#fdba74" stroke="#c2410c" strokeWidth="1.2" />
      <path d="M126 68 q22 -12 34 4 q12 16 -6 28 q-16 10 -30 0" fill="#a16207" stroke="#713f12" />
      <path d="M154 80 q10 -28 28 -30 q14 6 2 22 q-8 8 -12 16" fill="#65a30d" stroke="#3f6212" />
      <path d="M118 100 q-16 22 6 34 q22 12 34 -4 q12 -16 -4 -30" fill="none" stroke="#c2410c" strokeWidth="5" />
      <path d="M158 104 q22 18 32 6" fill="none" stroke="#c2410c" strokeWidth="4" />
      <path d="M92 128 q-18 4 -34 -8" fill="none" stroke="#c2410c" strokeWidth="3" />
      <g fontFamily="inherit" fontSize="4.6" fill="#334155">
        <text x="132" y="64" fontWeight="700">Oesophagus</text>
        <text x="30" y="56" fontWeight="700">Stomach</text>
        <text x="162" y="72" fontWeight="700">Liver</text>
        <text x="176" y="94" fontWeight="700" fill="#3f6212">Gallbladder</text>
        <text x="160" y="118" fontWeight="700">Pancreas</text>
        <text x="70" y="146" fontWeight="700">Small intestine</text>
        <text x="196" y="132" fontWeight="700">Colon → rectum</text>
      </g>
    </Plate>
  );
}

function SkinLayersPlate({ alt, className }: D) {
  return (
    <Plate alt={alt} className={className} vb="0 0 270 150" title="Skin — layers and appendages">
      <rect x="18" y="26" width="180" height="14" fill="#f0a98f" />
      <rect x="18" y="40" width="180" height="34" fill="#f5c3ae" />
      <rect x="18" y="74" width="180" height="30" fill="#fde68a" />
      <rect x="18" y="104" width="180" height="18" fill="#e07a7a" />
      <path d="M122 26 v78" stroke="#7c2d12" strokeWidth="1.4" />
      <path d="M118 104 q8 6 8 14" stroke="#7c2d12" strokeWidth="1.4" fill="none" />
      <circle cx="126" cy="92" r="5" fill="#fbbf24" stroke="#92400e" />
      <path d="M62 40 q-2 22 8 30 M152 40 q2 22 -6 32" stroke="#1d4ed8" strokeWidth="1.2" fill="none" />
      <g fontFamily="inherit" fontSize="5" fill="#334155">
        <text x="204" y="34" fontWeight="700">Epidermis</text>
        <text x="204" y="52" fontWeight="700">Dermis</text>
        <text x="204" y="86" fontWeight="700">Subcutaneous fat</text>
        <text x="204" y="114" fontWeight="700">Muscle / fascia</text>
        <text x="112" y="22" fill="#7c2d12">hair follicle</text>
        <text x="46" y="84" fill="#1d4ed8">sweat gland</text>
      </g>
    </Plate>
  );
}

function ThyroidPlate({ alt, className }: D) {
  return (
    <Plate alt={alt} className={className} vb="0 0 270 150" title="Thyroid gland">
      <rect x="92" y="20" width="28" height="108" rx="12" fill="#e2e8f0" stroke="#94a3b8" />
      <path d="M92 52 q-34 -2 -40 22 q-4 24 22 28 q18 4 24 -14" fill="#fb923c" stroke="#9a3412" />
      <path d="M120 52 q34 -2 40 22 q4 24 -22 28 q-18 4 -24 -14" fill="#fb923c" stroke="#9a3412" />
      <rect x="104" y="88" width="14" height="10" rx="3" fill="#fb923c" stroke="#9a3412" />
      <circle cx="106" cy="112" r="4" fill="#fca5a5" stroke="#9a3412" />
      <circle cx="118" cy="112" r="4" fill="#fca5a5" stroke="#9a3412" />
      <g fontFamily="inherit" fontSize="4.8" fill="#334155">
        <text x="10" y="42" fontWeight="700">Right lobe</text>
        <text x="190" y="42" fontWeight="700">Left lobe</text>
        <text x="10" y="54">T3 / T4 production</text>
        <text x="190" y="54">Isthmus over trachea</text>
        <text x="152" y="80" fill="#7f1d1d">Parathyroids posterior</text>
        <text x="152" y="90" fill="#7f1d1d">→ Ca²⁺ regulation</text>
        <text x="152" y="108">Enlarges in goitre</text>
        <text x="152" y="118">TSH is the control hormone</text>
      </g>
    </Plate>
  );
}
type D = { alt: string; className?: string };

function WaveformDiagram({ alt, className }: D) {
  const X = (t: number) => 14 + t * 150;
  const base = 78;
  const Y = (v: number) => base - v * 46;
  const d = beatPath(0.32, X, Y, 0.95);
  const lbl = { fontSize: 5.2, fill: "currentColor", fontFamily: "inherit" } as const;
  const bracket = (t1: number, t2: number, y: number, text: string, color: string) => (
    <g>
      <line x1={X(t1)} x2={X(t2)} y1={y} y2={y} stroke={color} strokeWidth="1" />
      <line x1={X(t1)} x2={X(t1)} y1={y - 2} y2={y + 2} stroke={color} strokeWidth="1" />
      <line x1={X(t2)} x2={X(t2)} y1={y - 2} y2={y + 2} stroke={color} strokeWidth="1" />
      <text x={(X(t1) + X(t2)) / 2} y={y + 7} textAnchor="middle" fontSize="4.6" fill={color} fontFamily="inherit" fontWeight="600">{text}</text>
    </g>
  );
  return (
    <Frame vb="0 0 170 132" alt={alt} className={className}>
      <rect width="170" height="132" fill="#fff8f6" rx="3" />
      {Array.from({ length: 34 }, (_, i) => <line key={`v${i}`} x1={i * 5} x2={i * 5} y1="0" y2="120" stroke="#f0c4bf" strokeWidth={i % 5 === 0 ? 0.35 : 0.15} />)}
      {Array.from({ length: 27 }, (_, i) => <line key={`h${i}`} y1={i * 5} y2={i * 5} x1="0" x2="170" stroke="#f0c4bf" strokeWidth={i % 5 === 0 ? 0.35 : 0.15} />)}
      <path d={d} fill="none" stroke="#161616" strokeWidth="0.9" strokeLinejoin="round" />
      <g {...lbl} fill="#161616" fontWeight="700">
        <text x={X(0.15)} y={Y(0.18) - 3} textAnchor="middle">P</text>
        <text x={X(0.296)} y={Y(-0.16) + 6} textAnchor="middle">Q</text>
        <text x={X(0.32)} y={Y(1.1) - 3} textAnchor="middle">R</text>
        <text x={X(0.355) + 1} y={Y(-0.22) + 6} textAnchor="middle">S</text>
        <text x={X(0.56)} y={Y(0.34) - 3} textAnchor="middle">T</text>
      </g>
      {bracket(0.1, 0.285, 106, "PR interval", "#1d4ed8")}
      {bracket(0.285, 0.375, 96, "QRS", "#b91c1c")}
      {bracket(0.375, 0.45, 106, "ST segment", "#047857")}
      {bracket(0.285, 0.67, 120, "QT interval", "#7c3aed")}
      <g fontSize="4.2" fill="#6b3b36" fontFamily="inherit">
        <text x="166" y="9" textAnchor="end">PR 0.12–0.20 s · QRS &lt; 0.12 s</text>
        <text x="166" y="15" textAnchor="end">1 small box = 0.04 s</text>
      </g>
    </Frame>
  );
}

function ConductionDiagram({ alt, className }: D) {
  const stroke = "currentColor";
  const marker = (n: number, x: number, y: number) => (
    <g>
      <circle cx={x} cy={y} r="5.2" fill="#fff" stroke="#92400e" strokeWidth="1" />
      <text x={x} y={y + 2} textAnchor="middle" fontSize="6" fontWeight="700" fill="#92400e" fontFamily="inherit">{n}</text>
    </g>
  );
  const legend: [number, string, string][] = [
    [1, "SA node", "Natural pacemaker, 60–100/min"],
    [2, "Atrial pathways", "Impulse spreads; atria contract"],
    [3, "AV node", "Delays impulse ~0.1 s; 40–60/min"],
    [4, "Bundle of His", "Carries impulse into the septum"],
    [5, "Bundle branches", "Right and left, down the septum"],
    [6, "Purkinje fibers", "Ventricles contract; 20–40/min"],
  ];
  return (
    <Frame vb="0 0 310 150" alt={alt} className={className}>
      <rect x="38" y="20" width="56" height="46" rx="16" fill="#bcd5fb" stroke={stroke} strokeOpacity=".5" />
      <rect x="106" y="20" width="56" height="46" rx="16" fill="#f7bcbc" stroke={stroke} strokeOpacity=".5" />
      <rect x="34" y="70" width="64" height="64" rx="22" fill="#9cc0f7" stroke={stroke} strokeOpacity=".5" />
      <rect x="102" y="70" width="72" height="68" rx="24" fill="#f1a0a0" stroke={stroke} strokeOpacity=".5" />
      <g fontSize="7" fill={stroke} opacity=".55" fontFamily="inherit" fontWeight="600">
        <text x="66" y="62" textAnchor="middle">RA</text>
        <text x="134" y="62" textAnchor="middle">LA</text>
        <text x="66" y="130" textAnchor="middle">RV</text>
        <text x="138" y="132" textAnchor="middle">LV</text>
      </g>
      {/* conduction pathway */}
      <g fill="none" stroke="#b45309" strokeWidth="1.8" strokeLinecap="round">
        <path d="M54 30 C 70 34 86 48 98 64" strokeDasharray="3 2" />
        <path d="M100 70 L100 90" strokeWidth="2.6" />
        <path d="M100 90 L70 116 M100 90 L132 116" />
        <path d="M70 116 L50 124 M70 116 L62 130 M70 116 L80 130 M132 116 L152 126 M132 116 L140 134 M132 116 L120 132 M132 116 L162 108" strokeWidth="1.2" />
        <path d="M58 30 C 80 22 108 22 126 28" strokeDasharray="3 2" strokeWidth="1.2" />
      </g>
      <circle cx="54" cy="30" r="4.2" fill="#facc15" stroke="#92400e" strokeWidth="1" />
      <circle cx="100" cy="66" r="4.2" fill="#fb923c" stroke="#92400e" strokeWidth="1" />
      {marker(1, 44, 22)}
      {marker(2, 82, 44)}
      {marker(3, 112, 60)}
      {marker(4, 114, 82)}
      {marker(5, 82, 108)}
      {marker(6, 160, 122)}
      <g fontFamily="inherit">
        {legend.map(([n, h, t], i) => (
          <g key={n} transform={`translate(190 ${22 + i * 21})`}>
            <circle cx="5" cy="3" r="5.2" fill="#fff" stroke="#92400e" strokeWidth="1" />
            <text x="5" y="5" textAnchor="middle" fontSize="6" fontWeight="700" fill="#92400e">{n}</text>
            <text x="15" y="2" fontSize="6" fontWeight="700" fill={stroke}>{h}</text>
            <text x="15" y="10" fontSize="5" fill={stroke} opacity=".75">{t}</text>
          </g>
        ))}
      </g>
    </Frame>
  );
}

/** Shared skin cross-section: epidermis / dermis / fat / muscle / bone, with an optional crater. */
function SkinPanel({ x, w, crater, tint, blister, children }: { x: number; w: number; crater?: { depth: number; wide: number; bed: string }; tint?: string; blister?: boolean; children?: ReactNode }) {
  const cx = x + w / 2;
  const layers: [number, number, string][] = [[0, 4, "#f0a98f"], [4, 16, "#f5c3ae"], [16, 38, "#fde68a"], [38, 58, "#e07a7a"], [58, 68, "#f1ebe0"]];
  return (
    <g>
      {layers.map(([a, b, f], i) => <rect key={i} x={x} y={18 + a} width={w} height={b - a} fill={f} />)}
      <rect x={x} y="18" width={w} height="50" fill="none" stroke="currentColor" strokeOpacity=".35" />
      {tint && <rect x={cx - w * 0.28} y="18" width={w * 0.56} height="4" fill={tint} />}
      {blister && <path d={`M${cx - 9} 18 Q ${cx} 5 ${cx + 9} 18 Z`} fill="#fde8e0" stroke="#c58a7a" strokeWidth=".8" />}
      {crater && (
        <path
          d={`M${cx - crater.wide} 18 Q ${cx - crater.wide + 2} ${18 + crater.depth} ${cx} ${18 + crater.depth} Q ${cx + crater.wide - 2} ${18 + crater.depth} ${cx + crater.wide} 18 Z`}
          fill={crater.bed}
          stroke="#7f1d1d"
          strokeWidth=".8"
        />
      )}
      {children}
    </g>
  );
}

function SkinLegend() {
  const items: [string, number][] = [["Epidermis", 20], ["Dermis", 29], ["Fat", 45], ["Muscle", 59], ["Bone", 66]];
  return (
    <g fontSize="4.6" fill="currentColor" fontFamily="inherit" opacity=".85">
      {items.map(([t, y]) => <text key={t} x="2" y={y + 1.5}>{t}</text>)}
    </g>
  );
}

function PanelCaption({ x, w, title, lines }: { x: number; w: number; title: string; lines: string[] }) {
  return (
    <g fontFamily="inherit" textAnchor="middle" fill="currentColor">
      <text x={x + w / 2} y="81" fontSize="6" fontWeight="700">{title}</text>
      {lines.map((l, i) => <text key={i} x={x + w / 2} y={88 + i * 5.6} fontSize="4.6" opacity=".8">{l}</text>)}
    </g>
  );
}

function PressureDiagram({ alt, className }: D) {
  const xs = [34, 86, 138, 190];
  const w = 46;
  return (
    <Frame vb="0 0 240 112" alt={alt} className={className}>
      <SkinLegend />
      <SkinPanel x={xs[0]} w={w} tint="#dc2626" />
      <SkinPanel x={xs[1]} w={w} crater={{ depth: 8, wide: 9, bed: "#f7b3b3" }} blister />
      <SkinPanel x={xs[2]} w={w} crater={{ depth: 24, wide: 13, bed: "#f4a3a3" }} />
      <SkinPanel x={xs[3]} w={w} crater={{ depth: 46, wide: 15, bed: "#e58a8a" }}>
        <rect x={xs[3] + w / 2 - 9} y="58" width="18" height="6" rx="2" fill="#fffaf0" stroke="#8a7f6a" strokeWidth=".7" />
      </SkinPanel>
      <PanelCaption x={xs[0]} w={w} title="Stage 1" lines={["Intact skin, red", "Does not blanch"]} />
      <PanelCaption x={xs[1]} w={w} title="Stage 2" lines={["Partial thickness", "Blister / shallow open"]} />
      <PanelCaption x={xs[2]} w={w} title="Stage 3" lines={["Full thickness", "Fat visible"]} />
      <PanelCaption x={xs[3]} w={w} title="Stage 4" lines={["Muscle, tendon", "or bone exposed"]} />
    </Frame>
  );
}

function BurnDiagram({ alt, className }: D) {
  const xs = [34, 106, 178];
  const w = 60;
  return (
    <Frame vb="0 0 250 112" alt={alt} className={className}>
      <SkinLegend />
      <SkinPanel x={xs[0]} w={w} tint="#ef4444" />
      <SkinPanel x={xs[1]} w={w} blister tint="#ef4444">
        <rect x={xs[1] + 6} y="22" width={w - 12} height="12" fill="#f28b82" opacity=".55" />
      </SkinPanel>
      <SkinPanel x={xs[2]} w={w}>
        <rect x={xs[2]} y="18" width={w} height="20" fill="#cbc5bd" />
        <path d={`M${xs[2]} 18 L${xs[2] + w} 18`} stroke="#4b4540" strokeWidth="2" />
        <path d={`M${xs[2] + 10} 22 l6 8 M${xs[2] + 30} 20 l-4 10 M${xs[2] + 46} 22 l5 9`} stroke="#6b6259" strokeWidth=".9" />
      </SkinPanel>
      <PanelCaption x={xs[0]} w={w} title="Superficial (1st)" lines={["Epidermis only", "Red, dry, painful"]} />
      <PanelCaption x={xs[1]} w={w} title="Partial (2nd)" lines={["Into the dermis", "Blisters, very painful"]} />
      <PanelCaption x={xs[2]} w={w} title="Full (3rd)" lines={["Through the dermis", "Leathery, little pain"]} />
    </Frame>
  );
}

function ChestDrainDiagram({ alt, className }: D) {
  const c = "currentColor";
  const ch = (x: number) => ({ x, y: 40, width: 40, height: 84 });
  const items: [string, string, string][] = [
    ["1", "Collection chamber", "Drainage collects here. Mark level, time and colour each shift."],
    ["2", "Water-seal chamber", "One-way seal; water rises and falls with breathing (tidaling). Constant bubbling = air leak."],
    ["3", "Suction-control chamber", "Suction set by water level, usually –20 cm H₂O. Gentle bubbling is expected."],
  ];
  const wrap = (s: string, n: number) => {
    const words = s.split(" ");
    const lines: string[] = [];
    let cur = "";
    for (const w of words) {
      if ((cur + " " + w).trim().length > n) { lines.push(cur.trim()); cur = w; } else cur += " " + w;
    }
    if (cur.trim()) lines.push(cur.trim());
    return lines;
  };
  return (
    <Frame vb="0 0 320 150" alt={alt} className={className}>
      {/* tubing */}
      <g fill="none" stroke={c} strokeOpacity=".8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 22 H26 V40" />
        <path d="M46 40 V30 H74 V40" strokeWidth="1.6" />
        <path d="M90 40 V30 H122 V40" strokeWidth="1.6" />
        <path d="M142 40 V24 H174" strokeWidth="1.6" />
      </g>
      <text x="4" y="16" fontSize="5.4" fill={c} fontFamily="inherit">From patient&apos;s chest</text>
      <text x="178" y="24" fontSize="5.4" fill={c} fontFamily="inherit">To suction source</text>
      {/* collection */}
      <g>
        <rect {...ch(14)} rx="5" fill="#eef2f7" stroke={c} strokeOpacity=".6" />
        <rect x="15" y="86" width="38" height="37" rx="4" fill="#e8908a" opacity=".85" />
        {[50, 62, 74, 86, 98, 110].map((y) => <line key={y} x1="14" x2="22" y1={y} y2={y} stroke={c} strokeOpacity=".5" strokeWidth=".7" />)}
      </g>
      {/* water seal */}
      <g>
        <rect {...ch(62)} rx="5" fill="#eef2f7" stroke={c} strokeOpacity=".6" />
        <rect x="63" y="104" width="38" height="19" rx="4" fill="#8cc4f0" opacity=".9" />
        <line x1="62" x2="102" y1="104" y2="104" stroke="#1d4ed8" strokeWidth=".9" strokeDasharray="2 1.5" />
        <text x="82" y="100" textAnchor="middle" fontSize="4.6" fill="#1d4ed8" fontFamily="inherit">2 cm</text>
        {[[76, 96], [84, 90], [80, 82], [88, 76]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2" fill="none" stroke="#1d4ed8" strokeWidth=".8" />)}
        <path d="M94 108 v8 M92 111 l2 -3 l2 3 M92 113 l2 3 l2 -3" stroke="#1d4ed8" strokeWidth=".8" fill="none" />
      </g>
      {/* suction control */}
      <g>
        <rect {...ch(110)} rx="5" fill="#eef2f7" stroke={c} strokeOpacity=".6" />
        <rect x="111" y="70" width="38" height="53" rx="4" fill="#8cc4f0" opacity=".9" />
        <line x1="110" x2="150" y1="70" y2="70" stroke="#1d4ed8" strokeWidth=".9" strokeDasharray="2 1.5" />
        <text x="130" y="66" textAnchor="middle" fontSize="4.6" fill="#1d4ed8" fontFamily="inherit">–20 cm</text>
        {[[122, 78], [130, 72], [138, 80]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.8" fill="none" stroke="#1d4ed8" strokeWidth=".8" />)}
      </g>
      {[38, 86, 134].map((x, i) => (
        <g key={i}>
          <circle cx={x} cy="132" r="5" fill="#fff" stroke="#92400e" strokeWidth="1" />
          <text x={x} y="134" textAnchor="middle" fontSize="6" fontWeight="700" fill="#92400e" fontFamily="inherit">{i + 1}</text>
        </g>
      ))}
      {items.map(([n, h, t], i) => (
        <g key={n} transform={`translate(176 ${44 + i * 33})`} fontFamily="inherit" fill={c}>
          <text x="0" y="0" fontSize="6" fontWeight="700">{n}. {h}</text>
          {wrap(t, 40).map((l, j) => <text key={j} x="0" y={7 + j * 5.6} fontSize="4.8" opacity=".8">{l}</text>)}
        </g>
      ))}
    </Frame>
  );
}
