"use client";

import { useState } from "react";
import { parseNumberList, percentileRank, valueAtPercentile } from "@/lib/tools/academicMath";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const input = "w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-4 py-3 text-[16px] text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/40";

const SAMPLES = [
  { label: "Class test scores (20)", data: "45, 52, 58, 61, 61, 64, 67, 70, 70, 70, 72, 75, 78, 80, 82, 85, 88, 90, 93, 97", x: "70", p: "90" },
  { label: "Monthly salaries (₹k)", data: "18 22 25 25 28 30 32 35 40 45 55 70", x: "35", p: "50" },
  { label: "Exam marks with ties", data: "60, 60, 60, 65, 70, 70, 75, 80", x: "60", p: "25" },
];

const r2 = (n: number) => Math.round(n * 100) / 100;
const ord = (n: number) => { const k = Math.round(n); const s = ["th", "st", "nd", "rd"], v = k % 100; return k + (s[(v - 20) % 10] || s[v] || s[0]); };

export default function PercentileCalculator() {
  const [mode, setMode] = useState<"rank" | "value">("rank");
  const [data, setData] = useState("");
  const [x, setX] = useState("");
  const [p, setP] = useState("");

  const { values, invalid } = parseNumberList(data);
  const sorted = [...values].sort((a, b) => a - b);
  let error = "";
  if (data.trim()) {
    if (invalid.length) error = `Not numbers: ${invalid.slice(0, 5).join(", ")}${invalid.length > 5 ? "…" : ""}`;
    else if (values.length < 2) error = "Enter at least 2 values.";
  }
  const xn = Number(x), pn = Number(p);
  let res: React.ReactNode = null;
  if (!error && values.length >= 2) {
    if (mode === "rank" && x.trim()) {
      if (!Number.isFinite(xn)) error = "Score must be a number.";
      else {
        const r = percentileRank(values, xn);
        res = (
          <>
            <div className="text-[13px] font-bold uppercase tracking-wider text-zinc-500">Percentile rank of {xn}</div>
            <div className="text-5xl font-bold text-brand-orange">{r2(r.pr)}</div>
            <p className="mt-1 text-[14px] text-zinc-700 dark:text-zinc-300">{xn} is at the <b>{ord(r.pr)} percentile</b> – it is higher than about {r2((r.below / r.N) * 100)}% of the values.</p>
            <p className="mt-3 font-mono text-[13.5px] text-zinc-800 dark:text-zinc-200">PR = (B + 0.5 × E) ÷ N × 100 = ({r.below} + 0.5 × {r.equal}) ÷ {r.N} × 100 = {r2(r.pr)}</p>
            <p className="mt-1 text-[12.5px] text-zinc-500">B = values below ({r.below}), E = values equal ({r.equal}), above = {r.above}, N = {r.N}{r.equal === 0 ? ". The score is not in the dataset, so it is ranked by where it would fall." : "."}</p>
          </>
        );
      }
    } else if (mode === "value" && p.trim()) {
      if (!Number.isFinite(pn) || pn < 0 || pn > 100) error = "Percentile must be between 0 and 100.";
      else {
        const v = valueAtPercentile(values, pn);
        res = (
          <>
            <div className="text-[13px] font-bold uppercase tracking-wider text-zinc-500">Value at the {ord(pn)} percentile</div>
            <div className="text-5xl font-bold text-brand-orange">{r2(v.value)}</div>
            <p className="mt-3 font-mono text-[13.5px] text-zinc-800 dark:text-zinc-200">rank = P/100 × (N − 1) + 1 = {pn}/100 × {values.length - 1} + 1 = {r2(v.rank)}</p>
            <p className="mt-1 font-mono text-[13.5px] text-zinc-800 dark:text-zinc-200">value = {v.lower} + {r2(v.frac ?? 0)} × ({v.upper} − {v.lower}) = {r2(v.value)}</p>
            <p className="mt-1 text-[12.5px] text-zinc-500">Linear interpolation between the neighbouring sorted values (same as Excel PERCENTILE.INC).</p>
          </>
        );
      }
    }
  }

  const min = sorted[0], max = sorted[sorted.length - 1];
  const markVal = mode === "rank" ? (Number.isFinite(xn) && x.trim() ? xn : null) : (res && Number.isFinite(pn) ? valueAtPercentile(values, pn).value : null);
  const pos = (v: number) => (max === min ? 50 : ((v - min) / (max - min)) * 100);

  return (
    <div className={`${card} p-5 sm:p-8 max-w-3xl mx-auto`}>
      <div role="tablist" aria-label="Calculation mode" className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-zinc-100 dark:bg-white/5">
        {([["rank", "Percentile rank of a score"], ["value", "Value at a percentile"]] as const).map(([k, l]) => (
          <button key={k} role="tab" aria-selected={mode === k} type="button" onClick={() => setMode(k)}
            className={`py-2.5 rounded-xl text-[13.5px] font-bold ${mode === k ? "bg-white dark:bg-zinc-900 shadow text-brand-orange" : "text-zinc-600 dark:text-zinc-400"}`}>{l}</button>
        ))}
      </div>

      <label htmlFor="pc-data" className="block mt-5 text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Dataset (comma, space or new-line separated)</label>
      <textarea id="pc-data" rows={4} value={data} onChange={(e) => setData(e.target.value)} placeholder="e.g. 45, 52, 58, 61, 70, 72, 88" className={`${input} mt-1.5 font-mono text-[14px]`} />
      <div className="mt-2 flex flex-wrap gap-2">
        {SAMPLES.map((s) => (
          <button key={s.label} type="button" onClick={() => { setData(s.data); setX(s.x); setP(s.p); }} className="px-3 py-1.5 rounded-full text-[12.5px] font-semibold border border-zinc-300 dark:border-white/15 hover:border-brand-orange/50">{s.label}</button>
        ))}
      </div>

      <div className="mt-4">
        {mode === "rank" ? (
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Score to rank
            <input inputMode="decimal" value={x} onChange={(e) => setX(e.target.value)} placeholder="e.g. 70" className={`${input} mt-1.5`} />
          </label>
        ) : (
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Percentile (0–100)
            <input inputMode="decimal" value={p} onChange={(e) => setP(e.target.value)} placeholder="e.g. 90" className={`${input} mt-1.5`} />
          </label>
        )}
      </div>
      {error && <p role="alert" className="mt-3 text-[13px] text-red-600 font-semibold">{error}</p>}

      <div className="mt-6 rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-5" aria-live="polite">
        {res ?? <p className="text-[14px] text-zinc-500">Paste a dataset and enter a {mode === "rank" ? "score" : "percentile"} – or pick an example above.</p>}
      </div>

      {sorted.length >= 2 && !invalid.length && (
        <div className="mt-6">
          <div className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-2">Sorted dataset (N = {sorted.length}, min {min}, max {max})</div>
          <div className="flex flex-wrap gap-1.5 max-h-40 overflow-auto">
            {sorted.map((v, i) => (
              <span key={i} className={`px-2 py-0.5 rounded-md font-mono text-[12.5px] border ${mode === "rank" && markVal !== null && v === markVal ? "bg-brand-orange text-white border-brand-orange" : mode === "rank" && markVal !== null && v < markVal ? "bg-blue-500/10 border-blue-500/20 text-zinc-800 dark:text-zinc-200" : "border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300"}`}>{v}</span>
            ))}
          </div>
          <svg viewBox="0 0 100 18" className="mt-4 w-full h-16" role="img" aria-label="Dot plot of the dataset">
            <line x1="2" y1="12" x2="98" y2="12" stroke="currentColor" className="text-zinc-300 dark:text-zinc-700" strokeWidth="0.4" />
            {sorted.map((v, i) => <circle key={i} cx={2 + pos(v) * 0.96} cy={12 - (sorted.slice(0, i).filter((u) => u === v).length) * 2.2} r="1" className="fill-blue-500/70" />)}
            {markVal !== null && Number.isFinite(markVal) && (
              <g>
                <line x1={2 + Math.min(100, Math.max(0, pos(markVal))) * 0.96} y1="1" x2={2 + Math.min(100, Math.max(0, pos(markVal))) * 0.96} y2="14" stroke="#2563EB" strokeWidth="0.5" />
              </g>
            )}
            <text x="2" y="17.5" fontSize="2.6" className="fill-zinc-500">{min}</text>
            <text x="98" y="17.5" fontSize="2.6" textAnchor="end" className="fill-zinc-500">{max}</text>
          </svg>
        </div>
      )}

      <div className="mt-5 flex gap-3">
        <button type="button" onClick={() => { setData(""); setX(""); setP(""); }} className="px-4 py-2.5 rounded-xl text-[14px] font-bold bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">Reset</button>
      </div>
    </div>
  );
}
