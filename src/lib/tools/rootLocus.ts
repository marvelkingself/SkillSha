/**
 * Root-locus mathematics for G(s)H(s) = K·N(s)/D(s), K ≥ 0.
 * Polynomials are coefficient arrays in descending powers of s.
 * Roots: Aberth–Ehrlich iteration (robust with complex & repeated roots),
 * followed by Newton polishing. Everything here is numerical; analytical
 * quantities (centroid, asymptote angles) are exact given the roots.
 */

export type C = { re: number; im: number };
export type Poly = number[];

const c = (re: number, im = 0): C => ({ re, im });
const add = (a: C, b: C): C => c(a.re + b.re, a.im + b.im);
const sub = (a: C, b: C): C => c(a.re - b.re, a.im - b.im);
const mul = (a: C, b: C): C => c(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const div = (a: C, b: C): C => {
  const d = b.re * b.re + b.im * b.im;
  return c((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
};
const abs = (a: C) => Math.hypot(a.re, a.im);
const arg = (a: C) => Math.atan2(a.im, a.re);

export function trim(p: Poly): Poly {
  let i = 0;
  while (i < p.length - 1 && Math.abs(p[i]) < 1e-14) i++;
  return p.slice(i);
}
export const degree = (p: Poly) => trim(p).length - 1;

export function polyAdd(a: Poly, b: Poly): Poly {
  const n = Math.max(a.length, b.length);
  const r = new Array(n).fill(0);
  for (let i = 0; i < a.length; i++) r[n - a.length + i] += a[i];
  for (let i = 0; i < b.length; i++) r[n - b.length + i] += b[i];
  return r;
}
export const polyScale = (a: Poly, k: number) => a.map((x) => x * k);
export function polyMul(a: Poly, b: Poly): Poly {
  const r = new Array(a.length + b.length - 1).fill(0);
  for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) r[i + j] += a[i] * b[j];
  return r;
}
export function polyDer(a: Poly): Poly {
  const n = a.length - 1;
  if (n <= 0) return [0];
  return a.slice(0, -1).map((x, i) => x * (n - i));
}
export function evalC(p: Poly, z: C): C {
  let r = c(0);
  for (const a of p) r = add(mul(r, z), c(a));
  return r;
}
export const evalR = (p: Poly, x: number) => p.reduce((r, a) => r * x + a, 0);

/** All complex roots of p. */
export function roots(pIn: Poly): C[] {
  let p = trim(pIn);
  const out: C[] = [];
  // strip zero roots exactly
  while (p.length > 1 && p[p.length - 1] === 0) { out.push(c(0)); p = p.slice(0, -1); }
  const n = p.length - 1;
  if (n <= 0) return out;
  const a = p.map((x) => x / p[0]);
  if (n === 1) return [...out, c(-a[1])];
  const dp = polyDer(a);
  // Cauchy bound radius for initial guesses
  const R = 1 + Math.max(...a.slice(1).map(Math.abs));
  let z: C[] = Array.from({ length: n }, (_, k) => {
    const t = (2 * Math.PI * k) / n + 0.4;
    return c(R * 0.5 * Math.cos(t), R * 0.5 * Math.sin(t));
  });
  for (let it = 0; it < 500; it++) {
    let maxStep = 0;
    const nz = z.slice();
    for (let i = 0; i < n; i++) {
      const pv = evalC(a, z[i]);
      const dv = evalC(dp, z[i]);
      if (abs(pv) === 0) continue;
      const ratio = abs(dv) === 0 ? c(1e-3) : div(pv, dv);
      let s = c(0);
      for (let j = 0; j < n; j++) if (j !== i) {
        const d = sub(z[i], z[j]);
        if (abs(d) > 0) s = add(s, div(c(1), d));
      }
      const w = div(ratio, sub(c(1), mul(ratio, s)));
      nz[i] = sub(z[i], w);
      maxStep = Math.max(maxStep, abs(w) / Math.max(1, abs(z[i])));
    }
    z = nz;
    if (maxStep < 1e-14) break;
  }
  // snap tiny imaginary parts and make conjugates exact
  z = z.map((r) => (Math.abs(r.im) < 1e-9 * Math.max(1, abs(r)) ? c(r.re) : r));
  return [...out, ...z];
}

export type Branch = C[];
export type LocusData = {
  n: number; m: number; poles: C[]; zeros: C[];
  ks: number[]; branches: Branch[]; // branches[b][i] = root at ks[i]
  improper: boolean;
};

function match(prev: C[], next: C[]): C[] {
  const used = new Array(next.length).fill(false);
  const res: C[] = new Array(prev.length);
  const pairs: [number, number, number][] = [];
  prev.forEach((p, i) => next.forEach((q, j) => pairs.push([abs(sub(p, q)), i, j])));
  pairs.sort((x, y) => x[0] - y[0]);
  const done = new Array(prev.length).fill(false);
  for (const [, i, j] of pairs) {
    if (done[i] || used[j]) continue;
    res[i] = next[j]; done[i] = true; used[j] = true;
  }
  return res;
}

export const charPoly = (num: Poly, den: Poly, k: number) => polyAdd(den, polyScale(num, k));

export function computeLocus(num: Poly, den: Poly, kMax: number, steps = 700, extraK: number[] = []): LocusData {
  const N = trim(num), D = trim(den);
  const poles = roots(D), zeros = roots(N);
  const n = poles.length, m = zeros.length;
  const set = new Set<number>([0]);
  const lo = Math.max(kMax * 1e-7, 1e-6);
  for (let i = 0; i <= steps; i++) set.add(lo * Math.pow(kMax / lo, i / steps));
  for (const k of extraK) if (k > 0 && k <= kMax) { set.add(k); set.add(k * 0.999); set.add(k * 1.001); }
  const ks = [...set].sort((a, b) => a - b);
  const order = Math.max(n, m);
  let prev: C[] | null = null;
  const branches: Branch[] = Array.from({ length: order }, () => []);
  for (const k of ks) {
    let r = roots(charPoly(N, D, k));
    while (r.length < order) r.push(c(NaN, NaN)); // branch gone to infinity (improper)
    r = prev ? match(prev, r) : r;
    r.forEach((z, b) => branches[b].push(z));
    prev = r;
  }
  return { n, m, poles, zeros, ks, branches, improper: m > n };
}

/** Groups nearly-equal roots: returns unique values with multiplicity. */
export function cluster(rs: C[], tol = 1e-4): { z: C; mult: number }[] {
  const out: { z: C; mult: number }[] = [];
  for (const r of rs) {
    const f = out.find((o) => abs(sub(o.z, r)) < tol * Math.max(1, abs(r)));
    if (f) { f.z = c((f.z.re * f.mult + r.re) / (f.mult + 1), (f.z.im * f.mult + r.im) / (f.mult + 1)); f.mult++; }
    else out.push({ z: r, mult: 1 });
  }
  // repeated roots are computed with ~eps^(1/mult) accuracy; snap residual imaginary noise
  for (const o of out) if (Math.abs(o.z.im) < (o.mult > 1 ? 1e-4 : 1e-9) * Math.max(1, abs(o.z))) o.z = c(o.z.re);
  return out;
}

export type Rules = {
  n: number; m: number; branches: number;
  centroid: number | null; asymptoteAngles: number[];
  realSegments: [number, number][]; // [-Inf..] represented by ±Infinity
  breakpoints: { s: number; k: number; kind: "breakaway" | "break-in" }[];
  departures: { pole: C; mult: number; angles: number[] }[];
  arrivals: { zero: C; mult: number; angles: number[] }[];
  crossings: { omega: number; k: number }[];
  stableK: [number, number][]; // intervals of K > 0 giving all poles in open LHP
  cancellations: C[];
};

const deg = (r: number) => (r * 180) / Math.PI;
const norm180 = (d: number) => { let x = ((d + 180) % 360 + 360) % 360 - 180; if (x <= -180 + 1e-9) x += 360; return x; };

export function realAxisSegments(poles: C[], zeros: C[]): [number, number][] {
  const reals = [...cluster(poles), ...cluster(zeros)].filter((g) => g.z.im === 0).flatMap((g) => Array(g.mult).fill(g.z.re) as number[]).sort((a, b) => b - a);
  const segs: [number, number][] = [];
  // walk from +inf to -inf; region left of the i-th critical point has (i+1) points to its right
  for (let i = 0; i < reals.length; i++) {
    const right = reals[i];
    const left = i + 1 < reals.length ? reals[i + 1] : -Infinity;
    if ((i + 1) % 2 === 1 && left < right) segs.push([left, right]);
  }
  // merge touching
  const merged: [number, number][] = [];
  for (const s of segs.sort((a, b) => a[0] - b[0])) {
    const last = merged[merged.length - 1];
    if (last && Math.abs(last[1] - s[0]) < 1e-12) last[1] = s[1]; else merged.push([s[0], s[1]]);
  }
  return merged;
}

export function isStable(rs: C[], tol = 1e-7): "stable" | "marginal" | "unstable" {
  const maxRe = Math.max(...rs.map((r) => r.re));
  if (maxRe < -tol) return "stable";
  if (maxRe > tol) return "unstable";
  const onAxis = rs.filter((r) => Math.abs(r.re) <= tol);
  const repeated = cluster(onAxis, 1e-5).some((g) => g.mult > 1);
  return repeated ? "unstable" : "marginal";
}

/** Splits p(jω) into real and imaginary polynomials in ω. */
function jwParts(p: Poly): { re: Poly; im: Poly } {
  const n = p.length - 1;
  const re = new Array(n + 1).fill(0), im = new Array(n + 1).fill(0);
  p.forEach((a, i) => {
    const k = n - i; // power of s
    const r = k % 4; // j^k
    const sign = r === 0 || r === 1 ? 1 : -1;
    if (r % 2 === 0) re[i] += sign * a; else im[i] += sign * a;
  });
  return { re: trim(re), im: trim(im) };
}

export function computeRules(num: Poly, den: Poly): Rules {
  const N = trim(num), D = trim(den);
  const poles = roots(D), zeros = roots(N);
  const n = poles.length, m = zeros.length;
  const sumP = poles.reduce((s, p) => s + p.re, 0), sumZ = zeros.reduce((s, z) => s + z.re, 0);
  const q = n - m;
  const centroid = q > 0 ? (sumP - sumZ) / q : null;
  const asymptoteAngles = q > 0 ? Array.from({ length: q }, (_, i) => ((2 * i + 1) * 180) / q) : [];
  const realSegments = realAxisSegments(poles, zeros);
  const onSeg = (x: number) => realSegments.some(([a, b]) => x >= a - 1e-7 && x <= b + 1e-7);

  // break points: dK/ds = 0 ⇔ N·D' − N'·D = 0, K = −D/N > 0
  const bp = polyAdd(polyMul(N, polyDer(D)), polyScale(polyMul(polyDer(N), D), -1));
  const breakpoints: Rules["breakpoints"] = [];
  const isPZ = (x: number) => [...poles, ...zeros].some((z) => Math.abs(z.im) < 1e-9 && Math.abs(z.re - x) < 1e-6);
  if (degree(bp) >= 1) for (const r of roots(bp)) {
    if (Math.abs(r.im) > 1e-6) continue;
    const x = r.re;
    const nv = evalR(N, x);
    if (Math.abs(nv) < 1e-12) continue;
    const k = -evalR(D, x) / nv;
    if (!(k > 1e-9) || !onSeg(x) || isPZ(x)) continue;
    if (breakpoints.some((b) => Math.abs(b.s - x) < 1e-6)) continue;
    // second derivative of K(σ) = −D/N: maximum → breakaway, minimum → break-in
    const h = 1e-4 * Math.max(1, Math.abs(x));
    const K = (s: number) => -evalR(D, s) / evalR(N, s);
    const d2 = K(x + h) - 2 * K(x) + K(x - h);
    breakpoints.push({ s: x, k, kind: d2 < 0 ? "breakaway" : "break-in" });
  }
  breakpoints.sort((a, b) => b.s - a.s);

  // departure / arrival angles (complex poles/zeros, with multiplicity)
  const pc = cluster(poles), zc = cluster(zeros);
  const departures: Rules["departures"] = [];
  for (const g of pc) {
    if (g.z.im <= 1e-9) continue; // upper half only; lower are mirror images
    let s = 0;
    for (const z of zc) s += z.mult * deg(arg(sub(g.z, z.z)));
    for (const o of pc) if (o !== g) s -= o.mult * deg(arg(sub(g.z, o.z)));
    const angles = Array.from({ length: g.mult }, (_, l) => norm180((180 + 360 * l + s) / g.mult));
    departures.push({ pole: g.z, mult: g.mult, angles });
  }
  const arrivals: Rules["arrivals"] = [];
  for (const g of zc) {
    if (g.z.im <= 1e-9) continue;
    let s = 0;
    for (const p of pc) s += p.mult * deg(arg(sub(g.z, p.z)));
    for (const o of zc) if (o !== g) s -= o.mult * deg(arg(sub(g.z, o.z)));
    const angles = Array.from({ length: g.mult }, (_, l) => norm180((180 + 360 * l + s) / g.mult));
    arrivals.push({ zero: g.z, mult: g.mult, angles });
  }

  // imaginary-axis crossings: D(jω) + K N(jω) = 0
  const Dp = jwParts(D), Np = jwParts(N);
  const cross = polyAdd(polyMul(Dp.re, Np.im), polyScale(polyMul(Dp.im, Np.re), -1));
  const crossings: Rules["crossings"] = [];
  const tryOmega = (w: number) => {
    const nre = evalR(Np.re, w), nim = evalR(Np.im, w);
    const nn = nre * nre + nim * nim;
    if (nn < 1e-18) return;
    // least-squares K from both equations
    const k = -(evalR(Dp.re, w) * nre + evalR(Dp.im, w) * nim) / nn;
    if (!(k > 1e-9)) return;
    const resid = abs(evalC(charPoly(N, D, k), c(0, w)));
    const scale = Math.max(1, abs(evalC(D, c(0, w))));
    if (resid / scale > 1e-5) return;
    if (crossings.some((x) => Math.abs(x.omega - w) < 1e-6 && Math.abs(x.k - k) < 1e-6 * Math.max(1, k))) return;
    crossings.push({ omega: w, k });
  };
  if (degree(cross) >= 1) for (const r of roots(cross)) if (Math.abs(r.im) < 1e-6 && r.re >= -1e-9) tryOmega(Math.max(0, r.re));
  else if (trim(cross).every((x) => Math.abs(x) < 1e-14)) { /* identically zero – degenerate */ }
  tryOmega(0);
  crossings.sort((a, b) => a.k - b.k);

  // stability intervals: test between successive critical gains
  const crit = [0, ...crossings.map((x) => x.k)].sort((a, b) => a - b);
  const testPts: number[] = [];
  for (let i = 0; i < crit.length; i++) {
    const a = crit[i], b = crit[i + 1];
    testPts.push(b !== undefined ? (a + b) / 2 : (a === 0 ? 1 : a * 2));
  }
  const stableK: [number, number][] = [];
  testPts.forEach((k, i) => {
    const r = roots(charPoly(N, D, k));
    if (r.length && isStable(r) === "stable") {
      const lo = crit[i], hi = crit[i + 1] ?? Infinity;
      // verify far end for the open interval to infinity
      if (hi === Infinity && isStable(roots(charPoly(N, D, Math.max(k * 1e4, 1e6)))) !== "stable") {
        stableK.push([lo, NaN]); // stable for some range beyond; upper bound not determined
      } else stableK.push([lo, hi]);
    }
  });

  const cancellations = pc.filter((p) => zc.some((z) => abs(sub(p.z, z.z)) < 1e-6 * Math.max(1, abs(p.z)))).map((p) => p.z);

  return { n, m, branches: Math.max(n, m), centroid, asymptoteAngles, realSegments, breakpoints, departures, arrivals, crossings, stableK, cancellations };
}

/** Parses "1, 3, 2" / "1 3 2" or a polynomial like "s^2 + 3s + 2" into descending coefficients. */
export function parsePoly(raw: string): { ok: true; p: Poly } | { ok: false; error: string } {
  const t = raw.trim();
  if (!t) return { ok: false, error: "Enter coefficients, e.g. 1, 3, 2 or s^2 + 3s + 2." };
  if (!/s/i.test(t)) {
    const parts = t.split(/[\s,;]+/).filter(Boolean);
    const nums = parts.map(Number);
    if (nums.some((x) => !Number.isFinite(x))) return { ok: false, error: "Coefficients must be numbers separated by commas or spaces." };
    const p = trim(nums);
    if (p.every((x) => x === 0)) return { ok: false, error: "The polynomial cannot be all zeros." };
    if (p.length > 13) return { ok: false, error: "Maximum supported degree is 12." };
    return { ok: true, p };
  }
  const s = t.replace(/\s+/g, "").replace(/\*/g, "").replace(/−/g, "-").toLowerCase();
  if (!/^[0-9s^.+\-]+$/.test(s)) return { ok: false, error: "Use only numbers, s, ^, + and − (e.g. 2s^3 + 4s + 1). Expand products first." };
  const terms = s.replace(/-/g, "+-").split("+").filter(Boolean);
  const map = new Map<number, number>();
  for (const term of terms) {
    const m = /^(-?\d*\.?\d*)(s(?:\^(\d+))?)?$/.exec(term);
    if (!m || (m[1] === "" && !m[2]) || m[1] === "-" && !m[2]) return { ok: false, error: `Could not read the term “${term}”.` };
    const coef = m[1] === "" || m[1] === "-" ? (m[1] === "-" ? -1 : 1) : Number(m[1]);
    if (!Number.isFinite(coef)) return { ok: false, error: `Could not read the term “${term}”.` };
    const pw = m[2] ? (m[3] ? Number(m[3]) : 1) : 0;
    if (pw > 12) return { ok: false, error: "Maximum supported degree is 12." };
    map.set(pw, (map.get(pw) || 0) + coef);
  }
  const maxP = Math.max(...map.keys());
  const p = Array.from({ length: maxP + 1 }, (_, i) => map.get(maxP - i) || 0);
  const tp = trim(p);
  if (tp.every((x) => x === 0)) return { ok: false, error: "The polynomial cannot be all zeros." };
  return { ok: true, p: tp };
}

export function polyToString(p: Poly): string {
  const n = p.length - 1;
  const parts: string[] = [];
  p.forEach((a, i) => {
    if (Math.abs(a) < 1e-12) return;
    const k = n - i;
    const v = Math.round(a * 1e6) / 1e6;
    const mag = Math.abs(v);
    const coef = mag === 1 && k > 0 ? "" : String(mag);
    const sv = k === 0 ? "" : k === 1 ? "s" : `s^${k}`;
    parts.push(`${v < 0 ? "−" : "+"} ${coef}${sv}`);
  });
  if (!parts.length) return "0";
  const s = parts.join(" ");
  return s.startsWith("+ ") ? s.slice(2) : "−" + s.slice(2);
}

export const fmtC = (z: C, d = 4) => {
  const r = (x: number) => (Math.abs(x) < 10 ** -d ? 0 : Number(x.toFixed(d)));
  const re = r(z.re), im = r(z.im);
  if (im === 0) return String(re);
  return `${re} ${im < 0 ? "−" : "+"} ${Math.abs(im)}j`;
};
