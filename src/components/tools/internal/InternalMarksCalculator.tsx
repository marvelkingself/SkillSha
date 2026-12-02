"use client";

import { useState } from "react";
import { weightedInternal, finalRequired, type InternalComponent } from "@/lib/tools/academicMath";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const input = "w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3 py-2.5 text-[15px] text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/40";

type Row = { id: number; name: string; max: string; obtained: string; weight: string };
const DEFAULT_ROWS: Row[] = [
  { id: 1, name: "Assignments", max: "10", obtained: "", weight: "20" },
  { id: 2, name: "Quizzes", max: "10", obtained: "", weight: "10" },
  { id: 3, name: "Mid-term exam", max: "50", obtained: "", weight: "50" },
  { id: 4, name: "Attendance", max: "5", obtained: "", weight: "10" },
  { id: 5, name: "Practical / project", max: "20", obtained: "", weight: "10" },
];
const EXAMPLE = ["8", "7", "34", "4", "16"];
const SUGGEST = ["Assignments", "Quizzes", "Attendance", "Practicals", "Mid-term exam", "Project", "Seminar", "Lab record"];

export default function InternalMarksCalculator() {
  const [rows, setRows] = useState<Row[]>(DEFAULT_ROWS);
  const [internalMax, setInternalMax] = useState("40");
  const [finalMax, setFinalMax] = useState("60");
  const [passMode, setPassMode] = useState<"percent" | "marks">("percent");
  const [passVal, setPassVal] = useState("40");
  const [finalMinPct, setFinalMinPct] = useState("0");
  const [nextId, setNextId] = useState(6);

  const upd = (id: number, k: keyof Row, v: string) => setRows(rows.map((r) => (r.id === id ? { ...r, [k]: v } : r)));
  const num = (s: string) => (s.trim() === "" ? NaN : Number(s));

  const errors: string[] = [];
  const comps: InternalComponent[] = [];
  rows.forEach((r) => {
    const max = num(r.max), ob = num(r.obtained), w = num(r.weight);
    if (r.obtained.trim() === "") return;
    if (![max, ob, w].every(Number.isFinite) || max <= 0 || ob < 0 || w < 0) errors.push(`${r.name || "Component"}: enter valid non-negative numbers (max > 0).`);
    else if (ob > max) errors.push(`${r.name || "Component"}: obtained (${ob}) is more than max (${max}).`);
    else comps.push({ name: r.name || "Component", max, obtained: ob, weight: w });
  });
  const iMax = num(internalMax), fMax = num(finalMax), pv = num(passVal), fMinP = num(finalMinPct);
  if (!(iMax > 0) || !(fMax > 0)) errors.push("Internal and final exam maximum marks must be greater than 0.");
  if (!Number.isFinite(pv) || pv < 0 || (passMode === "percent" && pv > 100) || (passMode === "marks" && pv > iMax + fMax)) errors.push("Enter a valid pass requirement.");
  if (!Number.isFinite(fMinP) || fMinP < 0 || fMinP > 100) errors.push("Final-exam minimum % must be 0–100.");

  const ready = errors.length === 0 && comps.length > 0;
  const w = ready ? weightedInternal(comps, iMax) : null;
  const passTotal = passMode === "percent" ? (pv / 100) * (iMax + fMax) : pv;
  const fr = w ? finalRequired(w.score, fMax, passTotal, (fMinP / 100) * fMax) : null;

  return (
    <div className={`${card} p-5 sm:p-8 max-w-4xl mx-auto`}>
      <h2 className="text-[15px] font-bold text-zinc-900 dark:text-white mb-3">1. Internal assessment components</h2>
      <datalist id="im-suggest">{SUGGEST.map((s) => <option key={s} value={s} />)}</datalist>
      <div className="space-y-3">
        <div className="hidden sm:grid grid-cols-[1.6fr_1fr_1fr_1fr_40px] gap-2 text-[12px] font-bold text-zinc-500 px-1">
          <span>Component</span><span>Max marks</span><span>Obtained</span><span>Weight %</span><span />
        </div>
        {rows.map((r) => (
          <div key={r.id} className="grid grid-cols-2 sm:grid-cols-[1.6fr_1fr_1fr_1fr_40px] gap-2 p-3 sm:p-0 rounded-2xl border sm:border-0 border-zinc-200 dark:border-white/10">
            <input aria-label="Component name" list="im-suggest" value={r.name} onChange={(e) => upd(r.id, "name", e.target.value)} className={`${input} col-span-2 sm:col-span-1`} />
            <input aria-label={`${r.name} max marks`} inputMode="decimal" value={r.max} onChange={(e) => upd(r.id, "max", e.target.value)} className={input} placeholder="Max" />
            <input aria-label={`${r.name} marks obtained`} inputMode="decimal" value={r.obtained} onChange={(e) => upd(r.id, "obtained", e.target.value)} className={input} placeholder="Obtained" />
            <input aria-label={`${r.name} weight percent`} inputMode="decimal" value={r.weight} onChange={(e) => upd(r.id, "weight", e.target.value)} className={input} placeholder="Weight %" />
            <button type="button" aria-label={`Remove ${r.name}`} onClick={() => setRows(rows.filter((x) => x.id !== r.id))} disabled={rows.length <= 1}
              className="rounded-xl border border-zinc-300 dark:border-white/15 text-zinc-500 hover:text-red-600 disabled:opacity-40">✕</button>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => { setRows([...rows, { id: nextId, name: "", max: "10", obtained: "", weight: "10" }]); setNextId(nextId + 1); }}
        className="mt-3 px-4 py-2 rounded-xl text-[14px] font-bold border border-dashed border-brand-orange/50 text-brand-orange">+ Add component</button>
      <p className="mt-2 text-[12px] text-zinc-500">Leave “Obtained” empty to skip a component. Weights are normalised, so they don’t have to add up to exactly 100.</p>

      <h2 className="text-[15px] font-bold text-zinc-900 dark:text-white mt-7 mb-3">2. Marks scheme &amp; pass rule</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Internal out of
          <input inputMode="decimal" value={internalMax} onChange={(e) => setInternalMax(e.target.value)} className={`${input} mt-1.5`} />
        </label>
        <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Final exam out of
          <input inputMode="decimal" value={finalMax} onChange={(e) => setFinalMax(e.target.value)} className={`${input} mt-1.5`} />
        </label>
        <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Pass requirement
          <div className="mt-1.5 flex gap-1">
            <input inputMode="decimal" value={passVal} onChange={(e) => setPassVal(e.target.value)} className={input} />
            <select aria-label="Pass requirement type" value={passMode} onChange={(e) => setPassMode(e.target.value as "percent" | "marks")} className={`${input} w-auto`}>
              <option value="percent">%</option><option value="marks">marks</option>
            </select>
          </div>
        </label>
        <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Min. % in final
          <input inputMode="decimal" value={finalMinPct} onChange={(e) => setFinalMinPct(e.target.value)} className={`${input} mt-1.5`} />
        </label>
      </div>

      {errors.length > 0 && <ul role="alert" className="mt-4 text-[13px] text-red-600 font-semibold list-disc pl-5">{errors.map((e) => <li key={e}>{e}</li>)}</ul>}

      <div className="mt-6 rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-5" aria-live="polite">
        {w && fr ? (
          <>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <div className="text-[13px] font-bold uppercase tracking-wider text-zinc-500">Weighted internal score</div>
                <div className="text-4xl font-bold text-zinc-900 dark:text-white">{w.score.toFixed(2)} <span className="text-xl text-zinc-500">/ {iMax}</span></div>
              </div>
              <div>
                <div className="text-[13px] font-bold uppercase tracking-wider text-zinc-500">Marks needed in final</div>
                <div className={`text-4xl font-bold ${fr.possible ? "text-brand-orange" : "text-red-600"}`}>{fr.possible ? `${fr.reqRounded} / ${fMax}` : "Not reachable"}</div>
              </div>
            </div>
            <div className={`mt-3 inline-block px-3 py-1 rounded-full text-[13px] font-bold ${!fr.possible ? "bg-red-500/10 text-red-700" : fr.reqRounded / fMax > 0.7 ? "bg-amber-500/10 text-amber-700 dark:text-amber-400" : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"}`}>
              {!fr.possible ? "Pass target not reachable with current internals" : fr.reqRounded === 0 ? "Pass target already met by internals" : fr.reqRounded / fMax > 0.7 ? "Challenging – you need a strong final exam" : "On track – pass target is reachable"}
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-[13.5px] text-left">
                <thead className="text-zinc-500"><tr><th className="py-1.5 pr-3">Component</th><th className="pr-3">Score</th><th className="pr-3">Weight</th><th>Contribution</th></tr></thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-white/10 text-zinc-800 dark:text-zinc-200">
                  {w.rows.map((r) => (
                    <tr key={r.name + r.max}><td className="py-1.5 pr-3">{r.name}</td><td className="pr-3">{r.obtained}/{r.max} ({(r.ratio * 100).toFixed(1)}%)</td><td className="pr-3">{(r.share * 100).toFixed(1)}%</td><td>{r.contribution.toFixed(2)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[13.5px] text-zinc-700 dark:text-zinc-300">Pass total = {passTotal.toFixed(2)} of {iMax + fMax}. Needed in final = max({passTotal.toFixed(2)} − {w.score.toFixed(2)}, {((fMinP / 100) * fMax).toFixed(2)} final minimum, 0) = {fr.required.toFixed(2)} → <b>{fr.reqRounded}</b>.</p>
          </>
        ) : <p className="text-[14px] text-zinc-500">Enter at least one obtained mark to calculate.</p>}
      </div>
      <div className="mt-5 flex gap-3">
        <button type="button" onClick={() => setRows(DEFAULT_ROWS.map((r, i) => ({ ...r, obtained: EXAMPLE[i] })))} className="px-4 py-2.5 rounded-xl text-[14px] font-bold border border-zinc-300 dark:border-white/15 hover:border-brand-orange/50">Try example</button>
        <button type="button" onClick={() => { setRows(DEFAULT_ROWS); setInternalMax("40"); setFinalMax("60"); setPassMode("percent"); setPassVal("40"); setFinalMinPct("0"); }} className="px-4 py-2.5 rounded-xl text-[14px] font-bold bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">Reset</button>
      </div>
    </div>
  );
}
