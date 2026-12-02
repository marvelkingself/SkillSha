"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  charPoly, computeLocus, computeRules, fmtC, isStable, parsePoly, polyToString, roots, type C,
} from "@/lib/tools/rootLocus";

const EXAMPLES: { label: string; num: string; den: string }[] = [
  { label: "K / s(s+1)(s+2)", num: "1", den: "s^3 + 3s^2 + 2s" },
  { label: "K(s+2) / (s²+2s+2)", num: "s + 2", den: "s^2 + 2s + 2" },
  { label: "K(s+1) / s²", num: "s + 1", den: "s^2" },
  { label: "K / (s+1)³", num: "1", den: "s^3 + 3s^2 + 3s + 1" },
  { label: "K(s+3) / s(s+1)(s+2)(s+4)", num: "s + 3", den: "s^4 + 7s^3 + 14s^2 + 8s" },
  { label: "K / s(s²+4s+8)", num: "1", den: "s^3 + 4s^2 + 8s" },
];
const COLORS = ["#2563EB", "#DB2777", "#059669", "#D97706", "#7C3AED", "#0891B2", "#DC2626", "#65A30D", "#9333EA", "#0D9488", "#EA580C", "#4F46E5"];
const W = 640, H = 480;
const nice = (x: number) => (Math.abs(x) >= 1000 || (Math.abs(x) < 0.01 && x !== 0) ? x.toExponential(2) : String(Math.round(x * 1000) / 1000));

type View = { cx: number; cy: number; scale: number }; // scale = px per unit

export default function RootLocusPlotter() {
  const [numRaw, setNumRaw] = useState(EXAMPLES[0].num);
  const [denRaw, setDenRaw] = useState(EXAMPLES[0].den);
  const [input, setInput] = useState({ num: EXAMPLES[0].num, den: EXAMPLES[0].den });
  const [view, setView] = useState<View | null>(null);
  const [kT, setKT] = useState(500); // slider 0..1000
  const [hover, setHover] = useState<{ x: number; y: number; re: number; im: number } | null>(null);
  const [showAsym, setShowAsym] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);
  const drag = useRef<{ x: number; y: number; v: View } | null>(null);

  const parsed = useMemo(() => {
    const n = parsePoly(input.num), d = parsePoly(input.den);
    if (!n.ok) return { error: `Numerator: ${n.error}` } as const;
    if (!d.ok) return { error: `Denominator: ${d.error}` } as const;
    if (d.p.length < 2) return { error: "Denominator must have degree ≥ 1 (at least one open-loop pole)." } as const;
    return { num: n.p, den: d.p } as const;
  }, [input]);

  const model = useMemo(() => {
    if ("error" in parsed) return null;
    const { num, den } = parsed;
    const rules = computeRules(num!, den!);
    const crit = [...rules.crossings.map((c) => c.k), ...rules.breakpoints.map((b) => b.k)].filter((k) => k > 0);
    const poles = roots(den!), zeros = roots(num!);
    const R0 = Math.max(1, ...[...poles, ...zeros].map((z) => Math.hypot(z.re, z.im)), Math.abs(rules.centroid ?? 0));
    let kMax = Math.max(50, 10 * Math.max(0, ...crit));
    for (let i = 0; i < 8; i++) {
      const r = roots(charPoly(num!, den!, kMax));
      const far = rules.n > rules.m ? Math.max(...r.map((z) => Math.hypot(z.re, z.im))) > 4 * R0 : true;
      if (far) break;
      kMax *= 10;
    }
    const locus = computeLocus(num!, den!, kMax, 600, crit);
    // default view from the interesting points
    const pts: C[] = [...poles, ...zeros, ...rules.breakpoints.map((b) => ({ re: b.s, im: 0 })), ...rules.crossings.map((c) => ({ re: 0, im: c.omega }))];
    if (rules.centroid !== null) pts.push({ re: rules.centroid, im: 0 });
    locus.branches.flat().forEach((z) => { if (Number.isFinite(z.re) && Math.hypot(z.re, z.im) < 2.5 * R0) pts.push(z); });
    const xs = pts.map((p) => p.re), ys = pts.map((p) => Math.abs(p.im));
    let x0 = Math.min(...xs, 0), x1 = Math.max(...xs, 0), y1 = Math.max(...ys, 1);
    const pad = Math.max(0.5, 0.2 * Math.max(x1 - x0, 2 * y1));
    x0 -= pad; x1 += pad; y1 += pad;
    const scale = Math.min(W / (x1 - x0), H / (2 * y1));
    return { num: num!, den: den!, rules, locus, kMax, home: { cx: (x0 + x1) / 2, cy: 0, scale } as View };
  }, [parsed]);

  const v = view ?? model?.home ?? { cx: 0, cy: 0, scale: 40 };
  const toX = (re: number) => W / 2 + (re - v.cx) * v.scale;
  const toY = (im: number) => H / 2 - (im - v.cy) * v.scale;

  const kMin = model ? Math.max(model.kMax * 1e-6, 1e-6) : 1e-6;
  const K = !model || kT === 0 ? 0 : kMin * Math.pow(model.kMax / kMin, kT / 1000);
  const setKFromValue = (k: number) => {
    if (!model) return;
    if (k <= 0) return setKT(0);
    const t = (Math.log(k / kMin) / Math.log(model.kMax / kMin)) * 1000;
    setKT(Math.max(1, Math.min(1000, Math.round(t))));
  };
  const cl = useMemo(() => (model ? roots(charPoly(model.num, model.den, K)) : []), [model, K]);
  const stab = cl.length ? isStable(cl) : null;

  const paths = useMemo(() => {
    if (!model) return [];
    return model.locus.branches.map((b) => {
      let d = "", pen = false;
      for (const z of b) {
        if (!Number.isFinite(z.re) || Math.abs(z.re - v.cx) * v.scale > 4 * W || Math.abs(z.im - v.cy) * v.scale > 4 * H) { pen = false; continue; }
        d += `${pen ? "L" : "M"}${toX(z.re).toFixed(1)},${toY(z.im).toFixed(1)}`;
        pen = true;
      }
      return d;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [model, v.cx, v.cy, v.scale]);

  const ticks = (lo: number, hi: number) => {
    const span = hi - lo;
    const raw = span / 8;
    const p = Math.pow(10, Math.floor(Math.log10(raw)));
    const step = [1, 2, 5, 10].map((m) => m * p).find((s) => s >= raw) ?? p * 10;
    const out: number[] = [];
    for (let t = Math.ceil(lo / step) * step; t <= hi; t += step) out.push(Math.round(t / step) * step);
    return out;
  };
  const xLo = v.cx - W / 2 / v.scale, xHi = v.cx + W / 2 / v.scale;
  const yLo = v.cy - H / 2 / v.scale, yHi = v.cy + H / 2 / v.scale;

  const zoom = (f: number, px = W / 2, py = H / 2) => {
    const re = v.cx + (px - W / 2) / v.scale, im = v.cy - (py - H / 2) / v.scale;
    const s = Math.min(1e6, Math.max(1e-3, v.scale * f));
    setView({ scale: s, cx: re - (px - W / 2) / s, cy: im + (py - H / 2) / s });
  };
  const svgPoint = (e: { clientX: number; clientY: number }) => {
    const r = svgRef.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H };
  };

  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;
  const hasModel = !!model;
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      zoomRef.current(e.deltaY < 0 ? 1.15 : 1 / 1.15, ((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [hasModel]);

  const download = useCallback(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const xml = new XMLSerializer().serializeToString(svg);
    const img = new Image();
    const url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml;charset=utf-8" }));
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = W * 2; c.height = H * 2;
      const ctx = c.getContext("2d")!;
      ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      const a = document.createElement("a");
      a.download = "root-locus.png";
      a.href = c.toDataURL("image/png");
      a.click();
    };
    img.src = url;
  }, []);

  const plot = () => { setInput({ num: numRaw, den: denRaw }); setView(null); setKT(500); };
  const loadEx = (i: number) => { setNumRaw(EXAMPLES[i].num); setDenRaw(EXAMPLES[i].den); setInput({ num: EXAMPLES[i].num, den: EXAMPLES[i].den }); setView(null); setKT(500); };
  const inputCls = "w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3 py-2.5 text-[15px] font-mono focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
  const r = model?.rules;

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 p-5 sm:p-6">
        <div className="grid gap-4 md:grid-cols-[1fr_1fr_auto] items-end">
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Numerator N(s)
            <input value={numRaw} onChange={(e) => setNumRaw(e.target.value)} onKeyDown={(e) => e.key === "Enter" && plot()} className={`${inputCls} mt-1.5`} placeholder="e.g. s + 2   or   1, 2" />
          </label>
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Denominator D(s)
            <input value={denRaw} onChange={(e) => setDenRaw(e.target.value)} onKeyDown={(e) => e.key === "Enter" && plot()} className={`${inputCls} mt-1.5`} placeholder="e.g. s^3 + 3s^2 + 2s   or   1, 3, 2, 0" />
          </label>
          <div className="flex gap-2">
            <button type="button" onClick={plot} className="px-5 py-2.5 rounded-xl text-[14px] font-bold bg-brand-orange text-white">Plot</button>
            <button type="button" onClick={() => { setNumRaw(""); setDenRaw(""); setInput({ num: "", den: "" }); setView(null); }} className="px-4 py-2.5 rounded-xl text-[14px] font-bold border border-zinc-300 dark:border-white/15">Clear</button>
          </div>
        </div>
        <p className="mt-2 text-[12px] text-zinc-500">G(s)H(s) = K · N(s) / D(s), K ≥ 0. Enter expanded polynomials (s^2 + 3s + 2) or coefficients in descending powers of s (1, 3, 2). Degree up to 12.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {EXAMPLES.map((e, i) => <button key={e.label} type="button" onClick={() => loadEx(i)} className="px-3 py-1.5 rounded-lg text-[12px] font-semibold border border-zinc-300 dark:border-white/15 hover:border-brand-orange/50">{e.label}</button>)}
        </div>
        {"error" in parsed && (input.num || input.den) && <p role="alert" className="mt-3 text-[13px] font-semibold text-red-600">{parsed.error}</p>}
      </div>

      {model && r && (
        <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr]">
          <div className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900/60 p-3 sm:p-4">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-[13px] font-mono text-zinc-700 dark:text-zinc-300">G(s) = K({polyToString(model.num)}) / ({polyToString(model.den)})</span>
              <div className="ml-auto flex gap-1">
                <button type="button" onClick={() => zoom(1.4)} aria-label="Zoom in" className="w-8 h-8 rounded-lg border border-zinc-300 dark:border-white/15"><span className="material-symbols-outlined text-[18px]" aria-hidden="true">add</span></button>
                <button type="button" onClick={() => zoom(1 / 1.4)} aria-label="Zoom out" className="w-8 h-8 rounded-lg border border-zinc-300 dark:border-white/15"><span className="material-symbols-outlined text-[18px]" aria-hidden="true">remove</span></button>
                <button type="button" onClick={() => setView(null)} aria-label="Reset view" className="w-8 h-8 rounded-lg border border-zinc-300 dark:border-white/15"><span className="material-symbols-outlined text-[18px]" aria-hidden="true">fit_screen</span></button>
                <button type="button" onClick={download} aria-label="Download PNG" className="w-8 h-8 rounded-lg border border-zinc-300 dark:border-white/15"><span className="material-symbols-outlined text-[18px]" aria-hidden="true">download</span></button>
              </div>
            </div>
            <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} xmlns="http://www.w3.org/2000/svg" className="w-full h-auto touch-none select-none rounded-2xl bg-white cursor-crosshair" role="img"
              aria-label="Root locus plot. Drag to pan, scroll to zoom."
              onPointerDown={(e) => { (e.target as Element).setPointerCapture?.(e.pointerId); const p = svgPoint(e); drag.current = { x: p.x, y: p.y, v }; }}
              onPointerMove={(e) => {
                const p = svgPoint(e);
                if (drag.current) { const d = drag.current; setView({ ...d.v, cx: d.v.cx - (p.x - d.x) / d.v.scale, cy: d.v.cy + (p.y - d.y) / d.v.scale }); }
                setHover({ x: p.x, y: p.y, re: v.cx + (p.x - W / 2) / v.scale, im: v.cy - (p.y - H / 2) / v.scale });
              }}
              onPointerUp={() => { drag.current = null; }} onPointerLeave={() => { drag.current = null; setHover(null); }}>
              <rect x="0" y="0" width={W} height={H} fill="#ffffff" />
              {ticks(xLo, xHi).map((t) => <g key={`x${t}`}><line x1={toX(t)} y1={0} x2={toX(t)} y2={H} stroke="#f1f5f9" /><text x={toX(t) + 2} y={Math.min(H - 4, Math.max(12, toY(0) + 12))} fontSize="10" fill="#64748b">{nice(t)}</text></g>)}
              {ticks(yLo, yHi).map((t) => <g key={`y${t}`}><line x1={0} y1={toY(t)} x2={W} y2={toY(t)} stroke="#f1f5f9" />{t !== 0 && <text x={Math.min(W - 30, Math.max(2, toX(0) + 3))} y={toY(t) - 2} fontSize="10" fill="#64748b">{nice(t)}j</text>}</g>)}
              <rect x={0} y={0} width={Math.max(0, Math.min(W, toX(0)))} height={H} fill="#10b981" opacity="0.04" />
              <line x1={0} y1={toY(0)} x2={W} y2={toY(0)} stroke="#334155" strokeWidth="1.2" />
              <line x1={toX(0)} y1={0} x2={toX(0)} y2={H} stroke="#334155" strokeWidth="1.2" />
              {showAsym && r.centroid !== null && r.asymptoteAngles.map((a) => {
                const rad = (a * Math.PI) / 180, L = 4 * (W + H) / v.scale;
                return <line key={a} x1={toX(r.centroid!)} y1={toY(0)} x2={toX(r.centroid! + L * Math.cos(rad))} y2={toY(L * Math.sin(rad))} stroke="#94a3b8" strokeDasharray="6 5" strokeWidth="1" />;
              })}
              {paths.map((d, i) => <path key={i} d={d} fill="none" stroke={COLORS[i % COLORS.length]} strokeWidth="2.2" strokeLinejoin="round" />)}
              {r.breakpoints.map((b) => <circle key={b.s} cx={toX(b.s)} cy={toY(0)} r="4.5" fill="#fff" stroke="#0f172a" strokeWidth="1.5" />)}
              {r.crossings.filter((c) => c.omega > 0).map((c) => <g key={c.omega}><rect x={toX(0) - 4} y={toY(c.omega) - 4} width="8" height="8" fill="#f59e0b" /><rect x={toX(0) - 4} y={toY(-c.omega) - 4} width="8" height="8" fill="#f59e0b" /></g>)}
              {model.locus.poles.map((p, i) => <g key={`p${i}`} stroke="#dc2626" strokeWidth="2.4"><line x1={toX(p.re) - 6} y1={toY(p.im) - 6} x2={toX(p.re) + 6} y2={toY(p.im) + 6} /><line x1={toX(p.re) - 6} y1={toY(p.im) + 6} x2={toX(p.re) + 6} y2={toY(p.im) - 6} /></g>)}
              {model.locus.zeros.map((z, i) => <circle key={`z${i}`} cx={toX(z.re)} cy={toY(z.im)} r="6" fill="#fff" stroke="#2563eb" strokeWidth="2.4" />)}
              {cl.map((z, i) => <circle key={`c${i}`} cx={toX(z.re)} cy={toY(z.im)} r="5.5" fill={stab === "unstable" ? "#ef4444" : stab === "marginal" ? "#f59e0b" : "#10b981"} stroke="#0f172a" strokeWidth="1.2" />)}
              {hover && !drag.current && <g pointerEvents="none"><rect x={Math.min(W - 150, hover.x + 10)} y={Math.max(4, hover.y - 28)} width="140" height="20" rx="5" fill="#0f172a" opacity="0.85" /><text x={Math.min(W - 150, hover.x + 10) + 6} y={Math.max(4, hover.y - 28) + 14} fontSize="11" fill="#fff">s = {nice(hover.re)} {hover.im < 0 ? "−" : "+"} {nice(Math.abs(hover.im))}j</text></g>}
            </svg>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-zinc-600 dark:text-zinc-400">
              <span><b className="text-red-600">×</b> open-loop pole</span><span><b className="text-blue-600">○</b> zero</span><span>◌ break point</span><span><b className="text-amber-500">■</b> jω crossing</span><span><b className="text-emerald-600">●</b> closed-loop poles at K</span>
              <label className="ml-auto flex items-center gap-1"><input type="checkbox" checked={showAsym} onChange={(e) => setShowAsym(e.target.checked)} /> asymptotes</label>
            </div>

            <div className="mt-4 rounded-2xl bg-zinc-50 dark:bg-white/5 p-4">
              <div className="flex flex-wrap items-center gap-3">
                <label htmlFor="kslider" className="text-[13px] font-bold">Gain K</label>
                <input id="kslider" type="range" min={0} max={1000} value={kT} onChange={(e) => setKT(Number(e.target.value))} className="flex-1 min-w-[10rem] accent-[#2563EB]" aria-valuetext={`K = ${nice(K)}`} />
                <input aria-label="K value" inputMode="decimal" key={nice(K)} defaultValue={nice(K)} onBlur={(e) => { const k = Number(e.target.value); if (Number.isFinite(k) && k >= 0) setKFromValue(k); }} onKeyDown={(e) => { if (e.key === "Enter") { const k = Number((e.target as HTMLInputElement).value); if (Number.isFinite(k) && k >= 0) setKFromValue(k); } }} className="w-28 rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-2 py-1.5 font-mono text-[14px]" />
              </div>
              <div className="mt-3 text-[13px] font-mono break-words">1 + K·G(s) = 0 → {polyToString(charPoly(model.num, model.den, K))} = 0</div>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-[13px]">
                <span className={`px-2.5 py-1 rounded-full font-bold ${stab === "stable" ? "bg-emerald-500/10 text-emerald-700" : stab === "marginal" ? "bg-amber-500/15 text-amber-700" : "bg-red-500/10 text-red-700"}`}>{stab === "stable" ? "Stable" : stab === "marginal" ? "Marginally stable" : "Unstable"}</span>
                <span className="text-zinc-600 dark:text-zinc-400">Closed-loop poles: {cl.map((z) => fmtC(z, 3)).join(",  ")}</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 p-5 sm:p-6 text-[14px] text-zinc-700 dark:text-zinc-300 space-y-4">
            <h3 className="text-[16px] font-bold text-zinc-900 dark:text-white">Root locus rules for this system</h3>
            <Rule n={1} t="Branches">n = {r.n} poles, m = {r.m} zeros → <b>{r.branches}</b> branches{r.n > r.m ? `; ${r.n - r.m} go to infinity` : r.m > r.n ? " (improper: more zeros than poles)" : ""}.</Rule>
            <Rule n={2} t="Start & end">Branches start at the open-loop poles (K = 0): {model.locus.poles.map((p) => fmtC(p, 3)).join(", ")}. They end at the zeros{model.locus.zeros.length ? ` (${model.locus.zeros.map((z) => fmtC(z, 3)).join(", ")})` : ""}{r.n > r.m ? " or along the asymptotes to infinity" : ""} as K → ∞.</Rule>
            <Rule n={3} t="Real-axis segments">{r.realSegments.length ? r.realSegments.map(([a, b]) => `[${a === -Infinity ? "−∞" : nice(a)}, ${nice(b)}]`).join(" ∪ ") : "None"} (points with an odd number of real poles + zeros to the right).</Rule>
            <Rule n={4} t="Asymptotes & centroid">{r.centroid !== null ? <>σ = (Σp − Σz)/(n − m) = <b>{nice(r.centroid)}</b>; angles = (2q+1)·180°/(n−m) = <b>{r.asymptoteAngles.map((a) => `${nice(a)}°`).join(", ")}</b>.</> : "No asymptotes (n ≤ m)."}</Rule>
            <Rule n={5} t="Breakaway / break-in">{r.breakpoints.length ? r.breakpoints.map((b) => <span key={b.s} className="block">{b.kind} at s = <b>{nice(b.s)}</b> (K = {nice(b.k)})</span>) : "None on the real-axis locus."} <span className="block text-[12px] text-zinc-500">From dK/ds = 0, i.e. N·D′ − N′·D = 0, keeping roots on the locus with K &gt; 0.</span></Rule>
            <Rule n={6} t="Departure / arrival angles">
              {r.departures.length || r.arrivals.length ? <>
                {r.departures.map((d) => <span key={`d${d.pole.re},${d.pole.im}`} className="block">Departure from {fmtC(d.pole, 3)}{d.mult > 1 ? ` (×${d.mult})` : ""}: <b>{d.angles.map((a) => `${nice(a)}°`).join(", ")}</b></span>)}
                {r.arrivals.map((d) => <span key={`a${d.zero.re},${d.zero.im}`} className="block">Arrival at {fmtC(d.zero, 3)}{d.mult > 1 ? ` (×${d.mult})` : ""}: <b>{d.angles.map((a) => `${nice(a)}°`).join(", ")}</b></span>)}
                <span className="block text-[12px] text-zinc-500">Conjugate poles/zeros have mirror-image angles.</span>
              </> : "Not applicable – no complex poles or zeros."}
            </Rule>
            <Rule n={7} t="Imaginary-axis crossing">{r.crossings.filter((c) => c.omega > 1e-9).length ? r.crossings.filter((c) => c.omega > 1e-9).map((c) => <span key={c.omega} className="block">s = ±<b>{nice(c.omega)}j</b> at K = <b>{nice(c.k)}</b></span>) : "The locus does not cross the jω axis for K > 0."}{r.crossings.some((c) => c.omega <= 1e-9) && <span className="block">Passes through s = 0 at K = {nice(r.crossings.find((c) => c.omega <= 1e-9)!.k)}.</span>}</Rule>
            <Rule n={8} t="Stability range">{r.stableK.length ? r.stableK.map(([a, b], i) => <span key={i} className="block">Stable for <b>{nice(a)} &lt; K &lt; {Number.isNaN(b) ? "(upper limit beyond plotted range)" : b === Infinity ? "∞" : nice(b)}</b></span>) : "No K > 0 makes the closed loop stable."} <span className="block text-[12px] text-zinc-500">Found by testing pole locations between the critical gains (Routh-equivalent).</span></Rule>
            <Rule n={9} t="Characteristic equation">D(s) + K·N(s) = 0 → ({polyToString(model.den)}) + K({polyToString(model.num)}) = 0</Rule>
            {r.cancellations.length > 0 && <p className="text-[13px] text-amber-700 dark:text-amber-400">Pole–zero cancellation at {r.cancellations.map((z) => fmtC(z, 3)).join(", ")}: that closed-loop pole stays fixed and is hidden in the transfer function.</p>}
            <p className="text-[12px] text-zinc-500">Centroid and asymptote angles are exact once poles and zeros are known. Roots, break points, crossings and the plotted branches are numerical (Aberth iteration, ~6 significant digits; repeated roots are less precise).</p>
          </div>
        </div>
      )}
    </div>
  );
}

function Rule({ n, t, children }: { n: number; t: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="shrink-0 w-6 h-6 rounded-full bg-brand-orange/10 text-brand-orange text-[12px] font-bold flex items-center justify-center">{n}</span>
      <div><div className="font-bold text-zinc-900 dark:text-white">{t}</div><div>{children}</div></div>
    </div>
  );
}
