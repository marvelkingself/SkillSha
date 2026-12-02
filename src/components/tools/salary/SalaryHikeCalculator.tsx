"use client";

import { useState } from "react";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const input = "w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-4 py-3 text-[16px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const r2 = (n: number) => Math.round(n * 100) / 100;
const num = (s: string) => (s.trim() === "" ? NaN : Number(s.replace(/[,₹\s]/g, "")));

export function hikeFromNew(oldS: number, newS: number) { return ((newS - oldS) / oldS) * 100; }
export function newFromHike(oldS: number, pct: number) { return oldS * (1 + pct / 100); }

type Scenario = { label: string; pct: string };

export default function SalaryHikeCalculator() {
  const [period, setPeriod] = useState<"monthly" | "annual">("annual");
  const [by, setBy] = useState<"percent" | "new">("percent");
  const [oldRaw, setOldRaw] = useState("");
  const [pctRaw, setPctRaw] = useState("");
  const [newRaw, setNewRaw] = useState("");
  const [scen, setScen] = useState<Scenario[]>([{ label: "Expected", pct: "10" }, { label: "Good", pct: "15" }, { label: "Switch job", pct: "30" }]);

  const oldS = num(oldRaw);
  let error = "";
  let newS = NaN, pct = NaN;
  if (oldRaw.trim()) {
    if (!Number.isFinite(oldS) || oldS <= 0) error = "Enter your current salary as a positive number.";
    else if (by === "percent") {
      const p = num(pctRaw);
      if (pctRaw.trim()) {
        if (!Number.isFinite(p) || p <= -100) error = "Hike % must be a number greater than −100.";
        else if (p > 1000) error = "Hike above 1000% looks like a typo – please check.";
        else { pct = p; newS = newFromHike(oldS, p); }
      }
    } else {
      const n = num(newRaw);
      if (newRaw.trim()) {
        if (!Number.isFinite(n) || n < 0) error = "Enter the revised salary as a positive number.";
        else { newS = n; pct = hikeFromNew(oldS, n); }
      }
    }
  }
  const ok = !error && Number.isFinite(newS);
  const inc = newS - oldS;
  const toM = (x: number) => (period === "annual" ? x / 12 : x);
  const toA = (x: number) => (period === "annual" ? x : x * 12);
  const maxBar = ok ? Math.max(oldS, newS) : 1;

  return (
    <div className="max-w-5xl mx-auto grid gap-5 lg:grid-cols-[1fr_1.1fr]">
      <div className={`${card} p-5 sm:p-7`}>
        <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Salary period">
          {(["annual", "monthly"] as const).map((p) => (
            <button key={p} type="button" role="radio" aria-checked={period === p} onClick={() => setPeriod(p)} className={`px-3 py-2.5 rounded-xl text-[14px] font-bold border ${period === p ? "bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-zinc-900" : "border-zinc-300 dark:border-white/15"}`}>{p === "annual" ? "Annual CTC" : "Monthly salary"}</button>
          ))}
        </div>
        <label className="block mt-5 text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Current {period === "annual" ? "annual CTC" : "monthly salary"} (₹)
          <input inputMode="decimal" value={oldRaw} onChange={(e) => setOldRaw(e.target.value)} placeholder={period === "annual" ? "e.g. 600000" : "e.g. 50000"} className={`${input} mt-1.5`} />
        </label>
        <div className="mt-5 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Calculate from">
          {([["percent", "I know the hike %"], ["new", "I know the new salary"]] as const).map(([id, l]) => (
            <button key={id} type="button" role="radio" aria-checked={by === id} onClick={() => setBy(id)} className={`px-3 py-2.5 rounded-xl text-[13px] font-bold border ${by === id ? "bg-brand-orange/10 border-brand-orange text-brand-orange" : "border-zinc-300 dark:border-white/15"}`}>{l}</button>
          ))}
        </div>
        {by === "percent" ? (
          <label className="block mt-4 text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Hike percentage (%)
            <input inputMode="decimal" value={pctRaw} onChange={(e) => setPctRaw(e.target.value)} placeholder="e.g. 12" className={`${input} mt-1.5`} />
            <div className="mt-2 flex flex-wrap gap-1.5">{[5, 8, 10, 15, 20, 30, 50].map((v) => <button key={v} type="button" onClick={() => setPctRaw(String(v))} className="px-2.5 py-1 rounded-lg text-[12px] font-bold border border-zinc-300 dark:border-white/15 hover:border-brand-orange/50">{v}%</button>)}</div>
          </label>
        ) : (
          <label className="block mt-4 text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Revised {period === "annual" ? "annual CTC" : "monthly salary"} (₹)
            <input inputMode="decimal" value={newRaw} onChange={(e) => setNewRaw(e.target.value)} placeholder={period === "annual" ? "e.g. 690000" : "e.g. 57500"} className={`${input} mt-1.5`} />
          </label>
        )}
        {error && <p role="alert" className="mt-3 text-[13px] font-semibold text-red-600">{error}</p>}
        <div className="mt-5 flex gap-2">
          <button type="button" onClick={() => { setPeriod("annual"); setBy("percent"); setOldRaw("600000"); setPctRaw("12"); }} className="px-4 py-2.5 rounded-xl text-[14px] font-bold border border-zinc-300 dark:border-white/15">Try example</button>
          <button type="button" onClick={() => { setOldRaw(""); setPctRaw(""); setNewRaw(""); }} className="px-4 py-2.5 rounded-xl text-[14px] font-bold bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">Reset</button>
        </div>
      </div>

      <div className="space-y-5" aria-live="polite">
        <div className={`${card} p-5 sm:p-7`}>
          {ok ? (
            <>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">{pct >= 0 ? "Your raise" : "Salary change"}</div>
                  <div className={`text-4xl font-bold ${pct >= 0 ? "text-emerald-600" : "text-red-600"}`}>{pct >= 0 ? "+" : ""}{r2(pct)}%</div>
                </div>
                <div className="text-right">
                  <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">Increase</div>
                  <div className="text-2xl font-bold text-zinc-900 dark:text-white">{inc >= 0 ? "+" : "−"}{inr(Math.abs(inc))}</div>
                  <div className="text-[12px] text-zinc-500">{period === "annual" ? "per year" : "per month"}</div>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                {[["Old", oldS, "bg-zinc-400"], ["New", newS, "bg-gradient-to-r from-emerald-500 to-teal-500"]].map(([k, v, cl]) => (
                  <div key={k as string}>
                    <div className="flex justify-between text-[13px] font-semibold"><span>{k} {period === "annual" ? "CTC" : "salary"}</span><span>{inr(v as number)}</span></div>
                    <div className="mt-1 h-6 rounded-lg bg-zinc-100 dark:bg-white/10 overflow-hidden"><div className={`h-full rounded-lg ${cl}`} style={{ width: `${((v as number) / maxBar) * 100}%`, transition: "width .4s" }} /></div>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-2 gap-2 text-center">
                {[["Old monthly", inr(toM(oldS))], ["New monthly", inr(toM(newS))], ["Monthly increment", inr(toM(inc))], ["Annual increment", inr(toA(inc))]].map(([k, v]) => (
                  <div key={k} className="rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-3"><div className="text-[12px] font-semibold text-zinc-500">{k}</div><div className="text-lg font-bold">{v}</div></div>
                ))}
              </div>
              <p className="mt-4 text-[13px] font-mono text-zinc-600 dark:text-zinc-400 break-words">
                {by === "percent" ? `New = ${inr(oldS)} × (1 + ${r2(pct)} ÷ 100) = ${inr(newS)}` : `Hike % = (${inr(newS)} − ${inr(oldS)}) ÷ ${inr(oldS)} × 100 = ${r2(pct)}%`}
              </p>
            </>
          ) : <p className="text-[14px] text-zinc-500">Enter your current salary and either a hike % or the revised salary.</p>}
        </div>

        <div className={`${card} p-5 sm:p-7`}>
          <h3 className="text-[15px] font-bold text-zinc-900 dark:text-white">Compare hike scenarios</h3>
          {Number.isFinite(oldS) && oldS > 0 ? (
            <div className="mt-3 space-y-2">
              {scen.map((s, i) => {
                const p = num(s.pct);
                const n = Number.isFinite(p) && p > -100 ? newFromHike(oldS, p) : NaN;
                return (
                  <div key={i} className="grid grid-cols-[1fr_80px_1fr_auto] gap-2 items-center">
                    <input aria-label="Scenario name" value={s.label} onChange={(e) => setScen(scen.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))} className="rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-2.5 py-2 text-[14px]" />
                    <input aria-label={`${s.label} hike %`} inputMode="decimal" value={s.pct} onChange={(e) => setScen(scen.map((x, j) => (j === i ? { ...x, pct: e.target.value } : x)))} className="rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-2.5 py-2 text-[14px]" />
                    <div className="text-[14px] font-bold text-right">{Number.isFinite(n) ? <>{inr(n)} <span className="block text-[11px] font-semibold text-emerald-600">+{inr(toM(n - oldS))}/mo</span></> : "—"}</div>
                    <button type="button" onClick={() => setScen(scen.filter((_, j) => j !== i))} aria-label={`Remove ${s.label}`} className="text-zinc-400 hover:text-red-600"><span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span></button>
                  </div>
                );
              })}
              {scen.length < 6 && <button type="button" onClick={() => setScen([...scen, { label: `Scenario ${scen.length + 1}`, pct: "" }])} className="text-[13px] font-bold text-brand-orange">+ Add scenario</button>}
            </div>
          ) : <p className="mt-2 text-[13px] text-zinc-500">Enter your current salary to compare several hike percentages side by side.</p>}
        </div>
        <p className="text-[12px] text-zinc-500">These are gross (pre-deduction) figures. The calculator does not estimate take-home pay, income tax, PF, professional tax or variable-pay payouts.</p>
      </div>
    </div>
  );
}
