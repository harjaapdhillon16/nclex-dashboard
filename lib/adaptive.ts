/**
 * Educational computerized-adaptive-testing simulation (1-parameter logistic / Rasch).
 * NOT an official NCLEX/NCSBN scoring algorithm — clearly labelled as a simulation in the UI.
 */
export const DIFFICULTY_B: Record<string, number> = { easy: -1.5, moderate: -0.5, difficult: 0.4, advanced: 1.1, challenge: 1.8 };

export type CatState = {
  theta: number;
  se: number;
  passingStandard: number;
  min: number;
  max: number;
  history: { qid: number; b: number; x: number }[];
  categoryCounts: Record<string, number>;
  done: boolean;
  decision?: "above" | "below" | "undetermined";
  /** Items presented so far, scored or not. Older saved states omit it; fall back to history.length. */
  asked?: number;
  /** Every item shown (scored and unscored), so none repeats. */
  seen?: number[];
  /** 1-based item numbers that are unscored pretest items (the real exam embeds 15 of these). They never move the ability estimate. */
  pretest?: number[];
  /** Why the exam ended. */
  stop?: "confidence" | "max-length" | "time" | "pool";
  /** Admin-set opening difficulty order: one difficulty per standalone item, used before adaptive selection takes over. */
  ramp?: string[];
  /** Items queued ahead of the ramp (the opening case-study block). */
  rampFrom?: number;
};

/** Difficulty levels in ascending order, as labelled in the admin. */
export const DIFFICULTY_LEVELS = ["easy", "moderate", "difficult", "advanced", "challenge"] as const;

/** Difficulty the admin's opening order asks for at the next pick, if any. */
export function rampDifficulty(s: CatState): string | undefined {
  if (!s.ramp?.length) return undefined;
  return s.ramp[askedCount(s) - (s.rampFrom ?? 0)];
}

export const askedCount = (s: CatState) => s.asked ?? s.history.length;
export const seenIds = (s: CatState) => s.seen ?? s.history.map((h) => h.qid);
/** True when the item about to be answered (the next one) is an unscored pretest item. */
export const nextIsPretest = (s: CatState) => Boolean(s.pretest?.includes(askedCount(s) + 1));

const p = (theta: number, b: number) => 1 / (1 + Math.exp(-(theta - b)));

export function initCat(min: number, max: number, passingStandard = 0, opts: { pretest?: number[]; ramp?: string[]; rampFrom?: number } = {}): CatState {
  return { theta: 0, se: 99, passingStandard, min, max, history: [], categoryCounts: {}, done: false, asked: 0, seen: [], pretest: opts.pretest, ramp: opts.ramp, rampFrom: opts.rampFrom };
}

/** Random distinct pretest positions inside [from, to] (1-based item numbers). */
export function pickPretestPositions(count: number, from: number, to: number): number[] {
  const pool: number[] = [];
  for (let i = Math.max(1, from); i <= to; i++) pool.push(i);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length)).sort((a, b) => a - b);
}

/** Maximum-likelihood ability from a response history (bounded Newton–Raphson). */
function mle(history: { b: number; x: number }[], start: number): number {
  if (!history.length) return start;
  const allSame = history.every((h) => h.x === history[0].x);
  let theta = start;
  if (allSame) return Math.max(-4, Math.min(4, theta + (history[0].x ? 0.6 : -0.6)));
  for (let i = 0; i < 20; i++) {
    let g = 0;
    let info = 0;
    for (const h of history) {
      const ph = p(theta, h.b);
      g += h.x - ph;
      info += ph * (1 - ph);
    }
    const step = g / Math.max(info, 1e-6);
    theta += Math.max(-1, Math.min(1, step));
    if (Math.abs(step) < 1e-3) break;
  }
  return Math.max(-4, Math.min(4, theta));
}
const seOf = (history: { b: number }[], theta: number) => 1 / Math.sqrt(Math.max(history.reduce((a, h) => a + p(theta, h.b) * (1 - p(theta, h.b)), 0), 1e-6));

/**
 * Ability path after each scored item, with the 95% confidence band. Used for the results chart.
 * (Recomputed from the history so nothing extra has to be stored.)
 */
export function abilityTrajectory(state: CatState): { n: number; theta: number; lo: number; hi: number }[] {
  const out: { n: number; theta: number; lo: number; hi: number }[] = [];
  let theta = 0;
  for (let i = 1; i <= state.history.length; i++) {
    const h = state.history.slice(0, i);
    const t = h.every((x) => x.x === h[0].x) ? Math.max(-4, Math.min(4, theta + (h[i - 1].x ? 0.6 : -0.6))) : mle(h, theta);
    theta = t;
    const se = seOf(h, t);
    out.push({ n: i, theta: t, lo: t - 1.96 * se, hi: t + 1.96 * se });
  }
  return out;
}

/**
 * The real exam's run-out-of-time rule: if time expires after the minimum length but before a stopping rule fired,
 * the decision uses the final ability estimate from the last 60 scored items only.
 */
export function timeoutDecision(state: CatState): { decision: "above" | "below"; theta: number; se: number; incomplete: boolean } {
  const asked = askedCount(state);
  const last = state.history.slice(-60);
  const theta = mle(last, state.theta);
  const se = seOf(last, theta);
  if (asked < state.min) return { decision: "below", theta, se, incomplete: true };
  return { decision: theta > state.passingStandard ? "above" : "below", theta, se, incomplete: false };
}

/**
 * Record one answer. `scored = false` marks an unscored pretest item: it counts toward the exam length
 * and is never shown again, but it does not move the ability estimate.
 */
export function updateCat(state: CatState, qid: number, difficulty: string, x: number, category?: string, scored = true): CatState {
  const b = DIFFICULTY_B[difficulty] ?? 0;
  const asked = askedCount(state) + 1;
  const seen = [...seenIds(state), qid];
  const history = scored ? [...state.history, { qid, b, x }] : state.history;
  const theta = scored ? mle(history, state.theta) : state.theta;
  const se = history.length ? seOf(history, theta) : state.se;
  const categoryCounts = { ...state.categoryCounts };
  if (category && scored) categoryCounts[category] = (categoryCounts[category] ?? 0) + 1;

  // Stopping rules, in the order the real exam applies them (length is counted in all items, scored or not):
  //  1) 95% confidence rule after the minimum length, 2) maximum length. (Time-out is applied when the clock expires.)
  const confident = history.length > 0 && Math.abs(theta - state.passingStandard) > 1.96 * se;
  let done = false;
  let decision: CatState["decision"];
  let stop: CatState["stop"];
  if (asked >= state.min && confident) {
    done = true;
    stop = "confidence";
    decision = theta > state.passingStandard ? "above" : "below";
  } else if (asked >= state.max) {
    done = true;
    stop = "max-length";
    decision = theta > state.passingStandard ? "above" : "below";
  }
  return { ...state, theta, se, history, asked, seen, categoryCounts, done, decision, stop };
}

/** Pick the next item: most under-represented category vs blueprint weight, then closest difficulty to theta. */
export function pickNext<T extends { id: number; difficulty: string; categoryId: number | null }>(
  state: CatState,
  pool: T[],
  weights: Record<string, number>,
): T | null {
  const used = new Set(seenIds(state));
  const unseen = pool.filter((q) => !used.has(q.id));
  if (!unseen.length) return null;
  // The admin's opening order (easy first, then harder) wins while it lasts; fall back to the whole pool if that level is empty.
  const level = rampDifficulty(state);
  const ramped = level ? unseen.filter((q) => q.difficulty === level) : [];
  const avail = ramped.length ? ramped : unseen;
  const totalW = Object.values(weights).reduce((a, b) => a + b, 0) || 1;
  const n = askedCount(state) + 1;
  const deficit = (cat: string) => (weights[cat] ?? 0) / totalW * n - (state.categoryCounts[cat] ?? 0);
  const cats = [...new Set(avail.map((q) => String(q.categoryId)))].sort((a, b) => deficit(b) - deficit(a));
  const target = cats[0];
  const inCat = avail.filter((q) => String(q.categoryId) === target);
  inCat.sort((a, b) => Math.abs((DIFFICULTY_B[a.difficulty] ?? 0) - state.theta) - Math.abs((DIFFICULTY_B[b.difficulty] ?? 0) - state.theta) || Math.random() - 0.5);
  return inCat[0];
}

export function readinessFromTheta(theta: number, se: number, passing = 0) {
  // Probability ability exceeds passing standard under normal approx — educational indicator only.
  const z = (theta - passing) / Math.max(se, 0.05);
  const prob = 0.5 * (1 + erf(z / Math.SQRT2));
  return { probability: prob, level: prob >= 0.9 ? "Very high" : prob >= 0.7 ? "High" : prob >= 0.4 ? "Borderline" : "Low" };
}

function erf(x: number) {
  const s = Math.sign(x);
  x = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * x);
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return s * y;
}
