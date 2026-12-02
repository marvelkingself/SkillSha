"use client";

import { useState } from "react";
import { marksPercent } from "@/lib/tools/academicMath";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const input = "w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3 py-2.5 text-[16px] text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/40";

type Row = { id: number; name: string; obtained: string; max: string };
const START: Row[] = [
  { id: 1, name: "English", obtained: "", max: "100" },
  { id: 2, name: "Mathematics", obtained: "", max: "100" },
  { id: 3, name: "Science", obtained: "", max: "100" },
];
const EX = ["78", "92", "85"];

function Ring({ pct }: { pct: number }) {
  const r = 52, c = 2 * Math.PI * r, v = Math.max(0, Math.min(100, pct));
  return (
    <svg viewBox="0 0 120 120" className="w-36 h-36" role="img" aria-label={`${v.toFixed(2)} percent`}>
      <circle cx="60" cy="60" r={r} fill="none" strokeWidth="12" className="stroke-zinc-200 dark:stroke-white/10" />
      <circle cx="60" cy="60" r={r} fill="none" strokeWidth="12" stroke="#2563EB" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v / 100)} transform="rotate(-90 60 60)" style={{ transition: "stroke-dashoffset .5s ease" }} />
      <text x="60" y="66" textAnchor="middle" fontSize="20" fontWeight="700" className="fill-zinc-900 dark:fill-white">{v.toFixed(1)}%</text>
    </svg>
  );
}

const num = (s: string) => (s.trim() === "" ? NaN : Number(s));

export default function MarksPercentCalculator() {
  const [mode, setMode] = useState<"single" | "multi">("single");
  const [ob, setOb] = useState("");
  const [mx, setMx] = useState("");
  const [rows, setRows] = useState<Row[]>(START);
  const [nextId, setNextId] = useState(4);
  const [method, setMethod] = useState<"total" | "average">("total");

  // single
  let sErr = "";
  const so = num(ob), sm = num(mx);
  if (ob || mx) {
    if (!Number.isFinite(so) || !Number.isFinite(sm)) sErr = "Enter both marks as numbers.";
    else if (sm <= 0) sErr = "Maximum marks must be greater than 0.";
    else if (so < 0) sErr = "Marks obtained cannot be negative.";
    else if (so > sm) sErr = "Marks obtained cannot be more than maximum marks.";
  }
  const sPct = !sErr && ob && mx ? (so / sm) * 100 : null;

  // multi
  const errs: string[] = [];
  const valid: { name: string; obtained: number; max: number }[] = [];
  rows.forEach((r, i) => {
    if (r.obtained.trim() === "") return;
    const o = num(r.obtained), m = num(r.max);
    const n = r.name || `Subject ${i + 1}`;
    if (!Number.isFinite(o) || !Number.isFinite(m) || m <= 0 || o < 0) errs.push(`${n}: enter valid marks (max > 0).`);
    else if (o > m) errs.push(`${n}: obtained (${o}) is more than max (${m}).`);
    else valid.push({ name: n, obtained: o, max: m });
  });
  const mp = valid.length && !errs.length ? marksPercent(valid) : null;
  const shown = mp ? (method === "total" ? mp.overall : mp.average) : null;

  const upd = (id: number, k: keyof Row, v: string) => setRows(rows.map((r) => (r.id === id ? { ...r, [k]: v } : r)));

  return (
    <div className={`${card} p-5 sm:p-8 max-w-4xl mx-auto`}>
      <div role="tablist" aria-label="Mode" className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-zinc-100 dark:bg-white/5 max-w-md mx-auto">
        {([["single", "Single Exam Percentage"], ["multi", "Multiple Subjects Percentage"]] as const).map(([k, l]) => (
          <button key={k} type="button" role="tab" aria-selected={mode === k} onClick={() => setMode(k)} className={`py-2.5 rounded-xl text-[13.5px] font-bold ${mode === k ? "bg-white dark:bg-zinc-900 shadow text-brand-orange" : "text-zinc-600 dark:text-zinc-400"}`}>{l}</button>
        ))}
      </div>

      {mode === "single" ? (
        <div className="mt-6 grid sm:grid-cols-[1fr_auto] gap-6 items-center">
          <div className="grid grid-cols-2 gap-4">
            <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Marks obtained
              <input inputMode="decimal" value={ob} onChange={(e) => setOb(e.target.value)} placeholder="e.g. 432" className={`${input} mt-1.5`} />
            </label>
            <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Maximum marks
              <input inputMode="decimal" value={mx} onChange={(e) => setMx(e.target.value)} placeholder="e.g. 500" className={`${input} mt-1.5`} />
            </label>
            {sErr && <p role="alert" className="col-span-2 text-[13px] text-red-600 font-semibold">{sErr}</p>}
            {sPct !== null && <p className="col-span-2 font-mono text-[14px] text-zinc-800 dark:text-zinc-200">({so} ÷ {sm}) × 100 = <b>{sPct.toFixed(2)}%</b></p>}
          </div>
          <div className="flex justify-center" aria-live="polite">{sPct !== null ? <Ring pct={sPct} /> : <div className="w-36 h-36 rounded-full border-[12px] border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-400 text-sm">—</div>}</div>
        </div>
      ) : (
        <div className="mt-6">
          <div className="space-y-2">
            <div className="hidden sm:grid grid-cols-[1.5fr_1fr_1fr_90px_40px] gap-2 px-1 text-[12px] font-bold text-zinc-500"><span>Subject</span><span>Obtained</span><span>Max</span><span>%</span><span /></div>
            {rows.map((r) => {
              const o = num(r.obtained), m = num(r.max);
              const p = Number.isFinite(o) && m > 0 && o >= 0 && o <= m ? (o / m) * 100 : null;
              return (
                <div key={r.id} className="grid grid-cols-[1fr_1fr_40px] sm:grid-cols-[1.5fr_1fr_1fr_90px_40px] gap-2 p-3 sm:p-0 rounded-2xl border sm:border-0 border-zinc-200 dark:border-white/10 items-center">
                  <input aria-label="Subject name" value={r.name} onChange={(e) => upd(r.id, "name", e.target.value)} className={`${input} col-span-3 sm:col-span-1`} placeholder="Subject" />
                  <input aria-label={`${r.name} marks obtained`} inputMode="decimal" value={r.obtained} onChange={(e) => upd(r.id, "obtained", e.target.value)} className={input} placeholder="Obtained" />
                  <input aria-label={`${r.name} maximum marks`} inputMode="decimal" value={r.max} onChange={(e) => upd(r.id, "max", e.target.value)} className={input} placeholder="Max" />
                  <span className="hidden sm:block text-[14px] font-bold text-brand-orange text-center">{p !== null ? `${p.toFixed(1)}%` : "—"}</span>
                  <button type="button" aria-label={`Remove ${r.name}`} disabled={rows.length <= 1} onClick={() => setRows(rows.filter((x) => x.id !== r.id))} className="h-10 rounded-xl border border-zinc-300 dark:border-white/15 text-zinc-500 hover:text-red-600 disabled:opacity-40">✕</button>
                </div>
              );
            })}
          </div>
          <button type="button" onClick={() => { setRows([...rows, { id: nextId, name: "", obtained: "", max: "100" }]); setNextId(nextId + 1); }} className="mt-3 px-4 py-2 rounded-xl text-[14px] font-bold border border-dashed border-brand-orange/50 text-brand-orange">+ Add subject</button>

          <fieldset className="mt-5">
            <legend className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-2">Overall percentage method</legend>
            <div className="flex flex-wrap gap-3 text-[14px]">
              <label className="flex items-center gap-2"><input type="radio" name="method" checked={method === "total"} onChange={() => setMethod("total")} className="accent-blue-600" /> Total marks ÷ total maximum (standard)</label>
              <label className="flex items-center gap-2"><input type="radio" name="method" checked={method === "average"} onChange={() => setMethod("average")} className="accent-blue-600" /> Equal-weighted average of subject %</label>
            </div>
          </fieldset>
          {errs.length > 0 && <ul role="alert" className="mt-3 list-disc pl-5 text-[13px] text-red-600 font-semibold">{errs.map((e) => <li key={e}>{e}</li>)}</ul>}

          <div className="mt-6" aria-live="polite">
            {mp && shown !== null ? (
              <div className="grid sm:grid-cols-[auto_1fr] gap-6 items-center">
                <div className="flex justify-center"><Ring pct={shown} /></div>
                <div>
                  <div className="grid grid-cols-3 gap-3">
                    {[["Total obtained", mp.obtained], ["Total maximum", mp.max], ["Subjects", valid.length]].map(([k, v]) => (
                      <div key={String(k)} className="rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-3 text-center">
                        <div className="text-[11.5px] font-semibold text-zinc-500">{k}</div><div className="text-xl font-bold text-zinc-900 dark:text-white">{v}</div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 font-mono text-[13.5px] text-zinc-800 dark:text-zinc-200 break-words">
                    {method === "total" ? `(${mp.obtained} ÷ ${mp.max}) × 100 = ${mp.overall.toFixed(2)}%` : `(${mp.each.map((p) => p.toFixed(2)).join(" + ")}) ÷ ${mp.each.length} = ${mp.average.toFixed(2)}%`}
                  </p>
                  {method === "average" && Math.abs(mp.overall - mp.average) > 0.005 && <p className="mt-1 text-[12.5px] text-amber-700 dark:text-amber-400">Note: the standard total-based percentage is {mp.overall.toFixed(2)}%. The two differ because your subjects have different maximum marks.</p>}
                </div>
              </div>
            ) : !errs.length && <p className="text-[14px] text-zinc-500">Enter marks for at least one subject.</p>}
          </div>
        </div>
      )}

      <div className="mt-6 flex gap-3">
        <button type="button" onClick={() => { if (mode === "single") { setOb("432"); setMx("500"); } else setRows(START.map((r, i) => ({ ...r, obtained: EX[i] }))); }} className="px-4 py-2.5 rounded-xl text-[14px] font-bold border border-zinc-300 dark:border-white/15 hover:border-brand-orange/50">Try example</button>
        <button type="button" onClick={() => { setOb(""); setMx(""); setRows(START); setMethod("total"); }} className="px-4 py-2.5 rounded-xl text-[14px] font-bold bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">Reset</button>
      </div>
    </div>
  );
}
