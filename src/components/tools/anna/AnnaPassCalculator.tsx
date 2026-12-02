"use client";

import { useState } from "react";
import { annaPass } from "@/lib/tools/academicMath";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const input = "w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-4 py-3 text-[16px] text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/40";

type Preset = { id: string; label: string; internalMax: number; externalMax: number; extMinPct: number; totalMinPct: number; note: string };

export const ANNA_PRESETS: Record<string, Preset[]> = {
  R2021: [
    { id: "theory", label: "Theory course", internalMax: 40, externalMax: 60, extMinPct: 45, totalMinPct: 50, note: "R2021 clause 14: ≥45% of end-semester marks and ≥50% overall." },
    { id: "practical", label: "Laboratory / practical course", internalMax: 60, externalMax: 40, extMinPct: 45, totalMinPct: 50, note: "Commonly cited R2021 lab split (60 internal / 40 end-semester). Confirm with your syllabus." },
    { id: "integrated", label: "Theory with lab (integrated)", internalMax: 50, externalMax: 50, extMinPct: 45, totalMinPct: 50, note: "Integrated-course weightage varies by programme. Edit the values to match your syllabus." },
  ],
  R2017: [
    { id: "theory", label: "Theory course", internalMax: 20, externalMax: 80, extMinPct: 45, totalMinPct: 50, note: "Commonly cited R2017 split (20/80) with ≥45% external and ≥50% overall." },
    { id: "practical", label: "Laboratory / practical course", internalMax: 20, externalMax: 80, extMinPct: 45, totalMinPct: 50, note: "Commonly cited R2017 lab split. Confirm with your syllabus." },
  ],
  Custom: [
    { id: "custom", label: "Custom values", internalMax: 40, externalMax: 60, extMinPct: 45, totalMinPct: 50, note: "Set every value yourself." },
  ],
};

export default function AnnaPassCalculator() {
  const [reg, setReg] = useState("R2021");
  const [typeId, setTypeId] = useState("theory");
  const preset = ANNA_PRESETS[reg].find((p) => p.id === typeId) ?? ANNA_PRESETS[reg][0];
  const [vals, setVals] = useState({ internal: "", internalMax: "40", externalMax: "60", extMinPct: "45", totalMinPct: "50" });

  const applyPreset = (p: Preset) => setVals((v) => ({ ...v, internalMax: String(p.internalMax), externalMax: String(p.externalMax), extMinPct: String(p.extMinPct), totalMinPct: String(p.totalMinPct) }));
  const set = (k: keyof typeof vals) => (e: React.ChangeEvent<HTMLInputElement>) => setVals({ ...vals, [k]: e.target.value });

  const n = Object.fromEntries(Object.entries(vals).map(([k, v]) => [k, Number(v)])) as Record<keyof typeof vals, number>;
  let error = "";
  if (vals.internal !== "") {
    if (Object.entries(vals).some(([, v]) => v.trim() === "" || !Number.isFinite(Number(v)) || Number(v) < 0)) error = "All fields must be non-negative numbers.";
    else if (n.internalMax <= 0 || n.externalMax <= 0) error = "Maximum marks must be greater than 0.";
    else if (n.internal > n.internalMax) error = `Internal marks cannot exceed ${n.internalMax}.`;
    else if (n.extMinPct > 100 || n.totalMinPct > 100) error = "Percentages cannot exceed 100.";
  }
  const r = vals.internal !== "" && !error ? annaPass({ internal: n.internal, internalMax: n.internalMax, externalMax: n.externalMax, extMinPct: n.extMinPct, totalMinPct: n.totalMinPct }) : null;

  return (
    <div className={`${card} p-5 sm:p-8 max-w-3xl mx-auto`}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Regulation
          <select value={reg} onChange={(e) => { const nr = e.target.value; setReg(nr); const p = ANNA_PRESETS[nr][0]; setTypeId(p.id); applyPreset(p); }} className={`${input} mt-1.5`}>
            {Object.keys(ANNA_PRESETS).map((k) => <option key={k} value={k}>{k === "Custom" ? "Custom / other" : `Regulation ${k}`}</option>)}
          </select>
        </label>
        <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Course type
          <select value={preset.id} onChange={(e) => { setTypeId(e.target.value); applyPreset(ANNA_PRESETS[reg].find((p) => p.id === e.target.value)!); }} className={`${input} mt-1.5`}>
            {ANNA_PRESETS[reg].map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
          </select>
        </label>
      </div>
      <p className="mt-2 text-[12px] text-zinc-500">{preset.note}</p>

      <div className="mt-5 grid gap-4 grid-cols-2 sm:grid-cols-3">
        <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300 col-span-2 sm:col-span-1">Internal marks obtained
          <input inputMode="decimal" value={vals.internal} onChange={set("internal")} placeholder="e.g. 28" className={`${input} mt-1.5`} />
        </label>
        <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Internal max
          <input inputMode="decimal" value={vals.internalMax} onChange={set("internalMax")} className={`${input} mt-1.5`} />
        </label>
        <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">End-semester max
          <input inputMode="decimal" value={vals.externalMax} onChange={set("externalMax")} className={`${input} mt-1.5`} />
        </label>
        <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Min. end-sem %
          <input inputMode="decimal" value={vals.extMinPct} onChange={set("extMinPct")} className={`${input} mt-1.5`} />
        </label>
        <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Min. overall %
          <input inputMode="decimal" value={vals.totalMinPct} onChange={set("totalMinPct")} className={`${input} mt-1.5`} />
        </label>
      </div>
      {error && <p role="alert" className="mt-3 text-[13px] text-red-600 font-semibold">{error}</p>}

      <div className="mt-6 rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-5" aria-live="polite">
        {r ? (
          <>
            <div className="text-[13px] font-bold uppercase tracking-wider text-zinc-500">Minimum end-semester marks needed</div>
            <div className={`mt-1 text-5xl font-bold ${r.possible ? "text-brand-orange" : "text-red-600"}`}>{r.possible ? `${r.requiredMarks} / ${n.externalMax}` : "Not possible"}</div>
            <div className={`mt-2 inline-block px-3 py-1 rounded-full text-[13px] font-bold ${r.possible ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : "bg-red-500/10 text-red-700"}`}>
              {r.possible ? `Pass is achievable – score at least ${r.requiredMarks} in the end-semester exam` : `Even full marks (${n.externalMax}) would not meet the overall minimum this attempt`}
            </div>
            <ul className="mt-4 space-y-1 text-[14px] text-zinc-700 dark:text-zinc-300">
              <li>End-semester minimum: {n.extMinPct}% × {n.externalMax} = <b>{r.extMin.toFixed(2)}</b></li>
              <li>Overall minimum: {n.totalMinPct}% × {r.total} = <b>{r.totalMin.toFixed(2)}</b> → {r.totalMin.toFixed(2)} − {n.internal} internal = <b>{Math.max(0, r.forTotal).toFixed(2)}</b></li>
              <li>Required = higher of the two = {r.required.toFixed(2)} → rounded up to <b>{r.requiredMarks}</b> ({r.binding === "total" ? "overall total is the binding rule" : "end-semester minimum is the binding rule"})</li>
            </ul>
          </>
        ) : <p className="text-[14px] text-zinc-500">Enter your internal marks to see the end-semester marks you need.</p>}
      </div>
      <div className="mt-5 flex gap-3">
        <button type="button" onClick={() => setVals({ ...vals, internal: "28" })} className="px-4 py-2.5 rounded-xl text-[14px] font-bold border border-zinc-300 dark:border-white/15 hover:border-brand-orange/50">Try example</button>
        <button type="button" onClick={() => { setReg("R2021"); setTypeId("theory"); setVals({ internal: "", internalMax: "40", externalMax: "60", extMinPct: "45", totalMinPct: "50" }); }} className="px-4 py-2.5 rounded-xl text-[14px] font-bold bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">Reset</button>
      </div>
      <p className="mt-5 text-[12px] text-zinc-500">Estimates only. Rules for arrear attempts, moderation and specific programmes can differ – your Anna University or college regulation document is final.</p>
    </div>
  );
}
