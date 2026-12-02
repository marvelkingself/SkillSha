/** Pure maths helpers for Skillsha academic tools (unit-tested in scratch/test_academic.js). */

/* ---------------- Percentile ---------------- */

export function parseNumberList(raw: string): { values: number[]; invalid: string[] } {
  const tokens = raw.split(/[\s,;\t\n]+/).map((t) => t.trim()).filter(Boolean);
  const values: number[] = [];
  const invalid: string[] = [];
  for (const t of tokens) {
    const n = Number(t);
    if (t !== "" && Number.isFinite(n)) values.push(n);
    else invalid.push(t);
  }
  return { values, invalid };
}

/**
 * Percentile rank of x in data using the mid-rank (ties) definition:
 * PR = (B + 0.5·E) / N × 100, where B = values below x, E = values equal to x.
 */
export function percentileRank(data: number[], x: number) {
  const N = data.length;
  let below = 0;
  let equal = 0;
  for (const v of data) {
    if (v < x) below++;
    else if (v === x) equal++;
  }
  const pr = N ? ((below + 0.5 * equal) / N) * 100 : NaN;
  return { N, below, equal, above: N - below - equal, pr };
}

/** Value at percentile p (0–100) by linear interpolation – same as Excel PERCENTILE.INC / NumPy default. */
export function valueAtPercentile(data: number[], p: number) {
  const s = [...data].sort((a, b) => a - b);
  const N = s.length;
  if (!N) return { value: NaN, rank: NaN, lower: NaN, upper: NaN, sorted: s };
  const rank = (p / 100) * (N - 1); // 0-based
  const lo = Math.floor(rank);
  const hi = Math.ceil(rank);
  const frac = rank - lo;
  const value = s[lo] + (s[hi] - s[lo]) * frac;
  return { value, rank: rank + 1, lower: s[lo], upper: s[hi], frac, sorted: s };
}

/* ---------------- Attendance ---------------- */

export function attendanceStats(attended: number, total: number, targetPct: number, nearBand = 5) {
  const t = targetPct / 100;
  const pct = total > 0 ? (attended / total) * 100 : 0;
  const missed = total - attended;
  // classes needed consecutively to reach target: (a + x)/(n + x) >= t
  const need = t >= 1 ? (attended === total ? 0 : Infinity) : Math.max(0, Math.ceil((t * total - attended) / (1 - t) - 1e-9));
  // classes that can be missed while staying >= t: a/(n + y) >= t
  const canMiss = t <= 0 ? Infinity : Math.max(0, Math.floor(attended / t - total + 1e-9));
  const status: "safe" | "near" | "below" = pct < targetPct ? "below" : pct < targetPct + nearBand ? "near" : "safe";
  return { pct, missed, need, canMiss, status };
}

/* ---------------- Internal marks ---------------- */

export type InternalComponent = { name: string; max: number; obtained: number; weight: number };

/**
 * Weighted internal score out of `internalMax`.
 * Each component contributes (obtained/max) × weight, weights are normalised
 * so they always sum to 100%.
 */
export function weightedInternal(components: InternalComponent[], internalMax: number) {
  const valid = components.filter((c) => c.max > 0 && c.weight > 0);
  const wSum = valid.reduce((s, c) => s + c.weight, 0);
  const rows = valid.map((c) => {
    const ratio = Math.min(Math.max(c.obtained, 0), c.max) / c.max;
    const share = wSum ? c.weight / wSum : 0;
    return { ...c, ratio, share, contribution: ratio * share * internalMax };
  });
  const score = rows.reduce((s, r) => s + r.contribution, 0);
  return { rows, weightSum: wSum, score };
}

/**
 * Final exam marks required so that internal + final ≥ passTotal,
 * also respecting a minimum in the final itself.
 */
export function finalRequired(internalScore: number, finalMax: number, passTotal: number, finalMin = 0) {
  const needForTotal = passTotal - internalScore;
  const required = Math.max(0, needForTotal, finalMin);
  const reqRounded = Math.ceil(required - 1e-9);
  const possible = reqRounded <= finalMax;
  return { required, reqRounded, possible, alreadyMetTotal: needForTotal <= 0 };
}

/* ---------------- Anna University pass ---------------- */

export function annaPass(opts: { internal: number; internalMax: number; externalMax: number; extMinPct: number; totalMinPct: number }) {
  const { internal, internalMax, externalMax, extMinPct, totalMinPct } = opts;
  const total = internalMax + externalMax;
  const extMin = (extMinPct / 100) * externalMax;
  const totalMin = (totalMinPct / 100) * total;
  const forTotal = totalMin - internal;
  const required = Math.max(extMin, forTotal, 0);
  const requiredMarks = Math.ceil(required - 1e-9);
  const binding: "external" | "total" = forTotal > extMin ? "total" : "external";
  return { total, extMin, totalMin, forTotal, required, requiredMarks, binding, possible: requiredMarks <= externalMax };
}

/* ---------------- Marks percentage ---------------- */

export function marksPercent(rows: { obtained: number; max: number }[]) {
  const valid = rows.filter((r) => r.max > 0);
  const obtained = valid.reduce((s, r) => s + r.obtained, 0);
  const max = valid.reduce((s, r) => s + r.max, 0);
  const each = valid.map((r) => (r.obtained / r.max) * 100);
  return {
    obtained,
    max,
    overall: max > 0 ? (obtained / max) * 100 : NaN,
    average: each.length ? each.reduce((s, p) => s + p, 0) / each.length : NaN,
    each,
  };
}

/* ---------------- Generic internal + external pass rule (KTU etc.) ---------------- */

export function passRequired(o: { internal: number; internalMax: number; externalMax: number; minInternalPct: number; minExternalPct: number; minTotalPct: number; expectedExternal?: number }) {
  const total = o.internalMax + o.externalMax;
  const internalMin = (o.minInternalPct / 100) * o.internalMax;
  const internalOk = o.internal + 1e-9 >= internalMin;
  const extMin = (o.minExternalPct / 100) * o.externalMax;
  const totalMin = (o.minTotalPct / 100) * total;
  const forTotal = totalMin - o.internal;
  const required = Math.max(extMin, forTotal, 0);
  const requiredMarks = Math.ceil(required - 1e-9);
  const possible = internalOk && requiredMarks <= o.externalMax;
  let verdict: "pass" | "fail" | null = null;
  const reasons: string[] = [];
  if (o.expectedExternal !== undefined) {
    const e = o.expectedExternal;
    if (!internalOk) reasons.push(`Internal ${o.internal} is below the internal minimum ${internalMin.toFixed(2)}.`);
    if (e + 1e-9 < extMin) reasons.push(`External ${e} is below the external minimum ${extMin.toFixed(2)}.`);
    if (o.internal + e + 1e-9 < totalMin) reasons.push(`Total ${o.internal + e} is below the aggregate minimum ${totalMin.toFixed(2)}.`);
    verdict = reasons.length ? "fail" : "pass";
  }
  return { total, internalMin, internalOk, extMin, totalMin, forTotal, required, requiredMarks, possible, binding: forTotal > extMin ? "total" as const : "external" as const, verdict, reasons };
}
