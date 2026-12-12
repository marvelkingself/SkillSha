"use client";

import { useState } from "react";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const inp = "w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const btn = "px-4 py-2 rounded-xl text-[14px] font-bold transition-colors";
const r2 = (n: number) => Math.round(n * 100) / 100;

/** Official MAKAUT (formerly WBUT) certificate: grade point → minimum assured % of marks. */
export const MAKAUT_TABLE: [number, number][] = [[6.25, 55], [6.75, 60], [7.25, 65], [7.75, 70], [8.25, 75]];

export default function MakautDgpaConverter() {
  const [raw, setRaw] = useState("8.00");
  const [reg, setReg] = useState<"wbut" | "aicte" | "custom">("wbut");
  const [a, setA] = useState("0.75");
  const [b, setB] = useState("10");
  const [copied, setCopied] = useState(false);

  const v = Number(raw);
  const err = !raw.trim() ? "Enter your DGPA." : !/^\d+(\.\d+)?$/.test(raw.trim()) ? "DGPA must be a number like 7.85." : v <= 0 || v > 10 ? "DGPA must be between 0 and 10." : "";
  const A = reg === "custom" ? Number(a) : 0.75, B = reg === "custom" ? Number(b) : 10;
  const okF = Number.isFinite(A) && Number.isFinite(B) && B > 0;
  const raw_pct = (v - A) * B;
  const pct = !err && okF ? r2(Math.min(100, Math.max(0, raw_pct))) : null;
  const inTable = v >= 6.25 && v <= 8.25;
  const exact = MAKAUT_TABLE.find(([g]) => g === v);
  const copy = async () => { if (pct === null) return; try { await navigator.clipboard.writeText(`MAKAUT DGPA ${v} → ${pct}% using (DGPA − ${A}) × ${B}${reg === "wbut" ? " (consistent with MAKAUT's official grade-point/percentage table)" : ""}. Official transcript prevails. – Skillsha`); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} };
  const reset = () => { setRaw("8.00"); setReg("wbut"); setA("0.75"); setB("10"); };

  // Chart geometry: DGPA 5–10 on x, % 40–95 on y.
  const W = 340, H = 190, P = 30;
  const x = (g: number) => P + ((g - 5) / 5) * (W - 2 * P);
  const y = (p: number) => H - P - ((p - 40) / 55) * (H - 2 * P);

  return (
    <div className="max-w-5xl mx-auto grid gap-5 md:grid-cols-2">
      <div className={`${card} p-6`}>
        <label htmlFor="dgpa" className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Your DGPA (Degree Grade Point Average)</label>
        <input id="dgpa" className={`${inp} mt-1.5 text-4xl font-black py-3`} inputMode="decimal" value={raw} onChange={(e) => setRaw(e.target.value)} />
        <input aria-label="DGPA slider" type="range" min={4} max={10} step={0.01} value={!err ? v : 8} onChange={(e) => setRaw(Number(e.target.value).toFixed(2))} className="mt-3 w-full accent-[#2563EB]" />
        <fieldset className="mt-4">
          <legend className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-2">Regulation / scheme</legend>
          <div className="space-y-2">
            {([["wbut", "MAKAUT (formerly WBUT) – grading as per official certificate"], ["aicte", "AICTE-model regulations (2018 onwards) – confirm with transcript"], ["custom", "Custom formula from my transcript"]] as const).map(([k, l]) => (
              <label key={k} className={`flex items-start gap-2 rounded-xl border p-2.5 text-[13.5px] cursor-pointer ${reg === k ? "border-brand-orange bg-brand-orange/5" : "border-zinc-200 dark:border-white/10"}`}>
                <input type="radio" name="reg" checked={reg === k} onChange={() => setReg(k)} className="mt-1" />{l}
              </label>
            ))}
          </div>
        </fieldset>
        {reg === "custom" && (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[15px] font-semibold">% = (DGPA − <input aria-label="Subtract" className={`${inp} w-20`} value={a} onChange={(e) => setA(e.target.value)} />) × <input aria-label="Multiply" className={`${inp} w-20`} value={b} onChange={(e) => setB(e.target.value)} /></div>
        )}
        {err && <p role="alert" className="mt-3 text-[13px] font-semibold text-red-600">{err}</p>}
        <div className="mt-5 flex gap-2">
          <button type="button" onClick={copy} disabled={pct === null} className={`${btn} bg-brand-orange text-white disabled:opacity-50`}>{copied ? "Copied!" : "Copy result"}</button>
          <button type="button" onClick={reset} className={`${btn} border border-zinc-300 dark:border-white/15`}>Reset</button>
        </div>
      </div>

      <div className={`${card} p-6`} aria-live="polite">
        <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">Equivalent percentage</div>
        <div className="text-6xl font-black text-brand-orange mt-1">{pct !== null ? `${pct}%` : "–"}</div>
        {pct !== null && <p className="mt-2 font-mono text-[13px]">({v} − {A}) × {B} = {r2(v - A)} × {B} = {r2(raw_pct)}{raw_pct !== pct ? " → limited to 0–100" : ""}</p>}
        {reg === "wbut" && pct !== null && (
          <p className={`mt-2 text-[12.5px] ${inTable ? "text-emerald-700 dark:text-emerald-400" : "text-amber-700 dark:text-amber-400"}`}>
            {exact ? `Exactly matches the official table: ${exact[0]} → ${exact[1]}% minimum assured.` : inTable ? "Within the range of the official table (6.25–8.25); the formula reproduces every official point." : "Outside 6.25–8.25: this extends the formula beyond the official table – confirm with the university if it matters."}
          </p>
        )}
        {reg === "aicte" && <p className="mt-2 text-[12.5px] text-amber-700 dark:text-amber-400">Skillsha could not confirm a separate conversion rule for MAKAUT&apos;s newer AICTE-model regulations. The figure uses the same (DGPA − 0.75) × 10 relationship – check your grade card or ask the Controller of Examinations.</p>}
        <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full" role="img" aria-label="Chart of MAKAUT official grade point to percentage table with your DGPA marked">
          {[50, 60, 70, 80, 90].map((p) => <g key={p}><line x1={P} x2={W - P} y1={y(p)} y2={y(p)} className="stroke-zinc-200 dark:stroke-white/10" /><text x={4} y={y(p) + 4} className="fill-zinc-400 text-[10px]">{p}%</text></g>)}
          {[5, 6, 7, 8, 9, 10].map((g) => <text key={g} x={x(g) - 4} y={H - 10} className="fill-zinc-400 text-[10px]">{g}</text>)}
          <line x1={x(5.25)} y1={y(45)} x2={x(9.75)} y2={y(90)} strokeDasharray="4 4" className="stroke-zinc-400" />
          <line x1={x(6.25)} y1={y(55)} x2={x(8.25)} y2={y(75)} strokeWidth={3} className="stroke-emerald-500" />
          {MAKAUT_TABLE.map(([g, p]) => <circle key={g} cx={x(g)} cy={y(p)} r={4.5} className="fill-emerald-500" />)}
          {pct !== null && v >= 5 && <circle cx={x(Math.min(10, v))} cy={y(Math.max(40, Math.min(95, pct)))} r={6} className="fill-brand-orange stroke-white" strokeWidth={2} />}
        </svg>
        <p className="text-[11.5px] text-zinc-500">Green dots: MAKAUT&apos;s official table. Dashed: the same line extended. Orange: your DGPA.</p>
      </div>
    </div>
  );
}
