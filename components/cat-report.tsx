import { CheckCircle2, Clock, Flag, Gauge, Hourglass, Info, ShieldAlert } from "lucide-react";
import { abilityTrajectory, askedCount, readinessFromTheta, type CatState } from "@/lib/adaptive";

/** Report for a computerized adaptive test: outcome, why it stopped and the ability path with its confidence band. */
export function CatReport({ state, minutes }: { state: CatState; minutes?: number }) {
  const asked = askedCount(state);
  const scored = state.history.length;
  const unscored = asked - scored;
  const short = asked < state.min;
  const above = state.decision === "above" && !short;
  const r = readinessFromTheta(state.theta, state.se, state.passingStandard);
  const path = abilityTrajectory(state);

  const tone = short
    ? { ring: "border-amber-500/40", chip: "bg-amber-500/15 text-amber-700 dark:text-amber-300", text: "text-amber-600 dark:text-amber-400", label: "Incomplete exam" }
    : above
      ? { ring: "border-emerald-500/40", chip: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300", text: "text-emerald-600 dark:text-emerald-400", label: "Above the passing standard" }
      : { ring: "border-rose-500/40", chip: "bg-rose-500/15 text-rose-700 dark:text-rose-300", text: "text-rose-600 dark:text-rose-400", label: "Below the passing standard" };

  const rules: { key: NonNullable<CatState["stop"]>; icon: typeof Gauge; title: string; text: string }[] = [
    { key: "confidence", icon: Gauge, title: "95% confidence rule", text: `After ${state.min} items, the exam stops as soon as your ability is clearly above or below the passing standard.` },
    { key: "max-length", icon: Flag, title: "Maximum length", text: `If the engine is still unsure, the exam runs to ${state.max} items and decides on your final estimate.` },
    { key: "time", icon: Hourglass, title: "Run-out-of-time rule", text: "If time expires first, the decision uses your last 60 scored items. Fewer than the minimum length is an incomplete exam." },
  ];

  // Chart geometry.
  const W = 680, H = 280, L = 44, R = 16, T = 16, B = 34;
  const xMax = Math.max(state.max, scored, 20);
  const yMin = -3, yMax = 3;
  const px = (n: number) => L + (n / xMax) * (W - L - R);
  const py = (v: number) => T + ((yMax - Math.max(yMin, Math.min(yMax, v))) / (yMax - yMin)) * (H - T - B);
  const band = path.length > 1
    ? `${path.map((d, i) => `${i ? "L" : "M"}${px(d.n).toFixed(1)} ${py(d.hi).toFixed(1)}`).join("")}${[...path].reverse().map((d) => `L${px(d.n).toFixed(1)} ${py(d.lo).toFixed(1)}`).join("")}Z`
    : "";
  const line = path.map((d, i) => `${i ? "L" : "M"}${px(d.n).toFixed(1)} ${py(d.theta).toFixed(1)}`).join("");
  const last = path.at(-1);
  const ticks = [0, 25, 50, 85, 100, 125, 150].filter((t) => t <= xMax);

  return (
    <section className="space-y-4" aria-label="Computerized adaptive test report">
      <div className={`panel panel-pad flex flex-col gap-5 border ${tone.ring} lg:flex-row lg:items-center lg:justify-between`}>
        <div className="space-y-2">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${tone.chip}`}>
            {short ? <ShieldAlert className="h-3.5 w-3.5" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
            CAT outcome
          </span>
          <h2 className={`text-2xl font-bold tracking-tight sm:text-3xl ${tone.text}`}>{tone.label}</h2>
          <p className="max-w-2xl text-sm leading-relaxed muted">
            {state.stop === "confidence" && `The engine became 95% confident of the outcome at item ${asked}, so the exam ended there, as the real NCLEX does once the minimum is met.`}
            {state.stop === "max-length" && `You reached the ${state.max}-item maximum, so the decision was made on your final ability estimate.`}
            {state.stop === "time" && (short ? `The exam ended at item ${asked}, before the ${state.min}-item minimum, so it counts as incomplete.` : `The clock ran out at item ${asked}; the run-out-of-time rule used your last 60 scored items.`)}
            {state.stop === "pool" && "The question bank ran out of eligible items, so the decision used your final ability estimate."}
            {!state.stop && "The decision uses your final ability estimate."}
          </p>
        </div>
        <dl className="grid shrink-0 grid-cols-2 gap-3 text-center sm:grid-cols-4 lg:w-[26rem]">
          {[
            ["Items", String(asked)],
            ["Scored", String(scored)],
            ["Pretest", String(unscored)],
            ["Likelihood", `${Math.round(r.probability * 100)}%`],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border border-border bg-muted/40 px-2 py-2.5">
              <dd className="text-xl font-bold tabular-nums">{v}</dd>
              <dt className="text-[10px] uppercase tracking-wide muted">{k}</dt>
            </div>
          ))}
        </dl>
      </div>

      <div className="panel panel-pad space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="h-section">Your ability across the exam</h3>
          <span className="text-[11px] muted">Line = ability estimate · shaded band = 95% confidence · dashed = passing standard</span>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" className="h-auto w-full" aria-label={`Ability estimate after each of ${scored} scored items, ending at ${state.theta.toFixed(2)} against a passing standard of ${state.passingStandard}.`}>
          {[-2, -1, 0, 1, 2].map((v) => (
            <g key={v}>
              <line x1={L} x2={W - R} y1={py(v)} y2={py(v)} stroke="currentColor" strokeOpacity={v === 0 ? 0 : 0.08} />
              <text x={L - 8} y={py(v) + 3} textAnchor="end" fontSize="10" fill="currentColor" opacity=".55">{v}</text>
            </g>
          ))}
          {ticks.map((t) => (
            <g key={t}>
              <line x1={px(t)} x2={px(t)} y1={H - B} y2={H - B + 4} stroke="currentColor" strokeOpacity=".35" />
              <text x={px(t)} y={H - B + 16} textAnchor="middle" fontSize="10" fill="currentColor" opacity=".55">{t}</text>
            </g>
          ))}
          <text x={(L + W - R) / 2} y={H - 4} textAnchor="middle" fontSize="10" fill="currentColor" opacity=".55">Scored items answered</text>
          {state.min <= xMax && (
            <g>
              <line x1={px(state.min)} x2={px(state.min)} y1={T} y2={H - B} stroke="currentColor" strokeOpacity=".25" strokeDasharray="2 4" />
              <text x={px(state.min) + 4} y={T + 10} fontSize="9" fill="currentColor" opacity=".55">{state.min}-item minimum</text>
            </g>
          )}
          {band && <path d={band} fill="var(--accent)" fillOpacity=".14" />}
          <line x1={L} x2={W - R} y1={py(state.passingStandard)} y2={py(state.passingStandard)} stroke="#e11d48" strokeWidth="1.5" strokeDasharray="6 4" />
          <text x={W - R - 2} y={py(state.passingStandard) - 5} textAnchor="end" fontSize="10" fontWeight="700" fill="#e11d48">Passing standard</text>
          {line && <path d={line} fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />}
          {last && (
            <g>
              <circle cx={px(last.n)} cy={py(last.theta)} r="5" fill="var(--accent)" stroke="white" strokeWidth="2" />
              <text x={Math.min(px(last.n), W - R - 40)} y={py(last.theta) - 11} textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">{last.theta.toFixed(2)}</text>
            </g>
          )}
        </svg>
        <p className="flex gap-2 text-[11px] leading-snug faint">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          The exam ends once the whole band sits on one side of the dashed line (after {state.min} items). A narrow band that straddles the line means you were close to the standard.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {rules.map((rule) => {
          const fired = state.stop === rule.key;
          return (
            <div key={rule.key} className={`panel p-4 ${fired ? "border-accent ring-1 ring-accent/40" : "opacity-80"}`}>
              <div className="flex items-center gap-2 text-sm font-bold">
                <rule.icon className={`h-4 w-4 ${fired ? "text-accent" : "muted"}`} />
                {rule.title}
                {fired && <span className="ml-auto rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase text-white">Ended here</span>}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed muted">{rule.text}</p>
            </div>
          );
        })}
      </div>
      {minutes ? (
        <p className="flex items-center gap-1.5 text-[11px] faint">
          <Clock className="h-3.5 w-3.5" />
          Exam clock: {Math.round(minutes / 60)} hours. Unscored pretest items are mixed in like the real exam; they never change your ability estimate.
        </p>
      ) : null}
    </section>
  );
}
