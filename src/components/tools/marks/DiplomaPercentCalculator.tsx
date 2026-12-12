"use client";

import { useMemo, useState } from "react";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const cell = "w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-2.5 py-2 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const btn = "px-3.5 py-2 rounded-xl text-[13px] font-bold transition-colors";
const p2 = (n: number) => (Math.round(n * 100) / 100).toFixed(2);
const num = (s: string) => (/^\d+(\.\d+)?$/.test(s.trim()) ? Number(s) : NaN);

type Sub = { id: number; name: string; got: string; max: string };
type Sem = { id: number; mode: "total" | "subjects"; got: string; max: string; subs: Sub[]; weight: string };
let uid = 1;
const sub = (): Sub => ({ id: uid++, name: "", got: "", max: "100" });
const sem = (): Sem => ({ id: uid++, mode: "total", got: "", max: "", subs: [sub(), sub(), sub()], weight: "1" });

export default function DiplomaPercentCalculator() {
  const [n, setN] = useState(6);
  const [sems, setSems] = useState<Sem[]>(() => Array.from({ length: 6 }, sem));
  const [active, setActive] = useState(0);
  const [method, setMethod] = useState<"aggregate" | "average" | "final" | "weighted">("aggregate");
  const [threshold, setThreshold] = useState("45");
  const [copied, setCopied] = useState(false);

  const setCount = (k: number) => {
    setN(k);
    setSems((s) => (s.length >= k ? s : [...s, ...Array.from({ length: k - s.length }, sem)]));
    setActive((a) => Math.min(a, k - 1));
  };
  const upd = (i: number, p: Partial<Sem>) => setSems((s) => s.map((x, j) => (j === i ? { ...x, ...p } : x)));
  const updSub = (i: number, id: number, p: Partial<Sub>) => setSems((s) => s.map((x, j) => (j === i ? { ...x, subs: x.subs.map((y) => (y.id === id ? { ...y, ...p } : y)) } : x)));

  const res = useMemo(() => {
    const errors: string[] = [];
    const per = sems.slice(0, n).map((s, i) => {
      let got = 0, max = 0;
      if (s.mode === "total") {
        if (!s.got.trim() && !s.max.trim()) return null;
        got = num(s.got); max = num(s.max);
        if (!Number.isFinite(got) || !Number.isFinite(max) || max <= 0) { errors.push(`Semester ${i + 1}: enter obtained and maximum marks as numbers.`); return null; }
      } else {
        for (const [k, x] of s.subs.entries()) {
          if (!x.got.trim()) continue;
          const g = num(x.got), m = num(x.max);
          if (!Number.isFinite(g) || !Number.isFinite(m) || m <= 0) { errors.push(`Semester ${i + 1}, subject ${k + 1}: check the marks.`); continue; }
          if (g > m) { errors.push(`Semester ${i + 1}, subject ${k + 1}: obtained marks exceed maximum.`); continue; }
          got += g; max += m;
        }
        if (!max) return null;
      }
      if (got > max) { errors.push(`Semester ${i + 1}: obtained marks cannot exceed maximum marks.`); return null; }
      const w = num(s.weight);
      return { i, got, max, pct: (got / max) * 100, w: Number.isFinite(w) ? w : 1 };
    });
    const done = per.filter((x): x is NonNullable<typeof x> => !!x);
    const totG = done.reduce((a, x) => a + x.got, 0), totM = done.reduce((a, x) => a + x.max, 0);
    const aggregate = totM ? (totG / totM) * 100 : NaN;
    const average = done.length ? done.reduce((a, x) => a + x.pct, 0) / done.length : NaN;
    const lastTwo = done.filter((x) => x.i >= n - 2);
    const final = lastTwo.length ? (lastTwo.reduce((a, x) => a + x.got, 0) / lastTwo.reduce((a, x) => a + x.max, 0)) * 100 : NaN;
    const wSum = done.reduce((a, x) => a + x.w, 0);
    const weighted = wSum ? done.reduce((a, x) => a + x.pct * x.w, 0) / wSum : NaN;
    const values = { aggregate, average, final, weighted };
    return { per, done, totG, totM, values, chosen: values[method], errors };
  }, [sems, n, method]);

  const th = num(threshold);
  const ok = Number.isFinite(res.chosen);
  const eligible = ok && Number.isFinite(th) ? res.chosen >= th : null;
  const LABEL = { aggregate: "Aggregate (total ÷ total)", average: "Average of semester %", final: "Final-year (last 2 semesters)", weighted: "Weighted by semester" } as const;
  const summary = ok ? `Diploma ${LABEL[method]}: ${p2(res.chosen)}% (${res.totG}/${res.totM} over ${res.done.length} semesters). Threshold ${threshold}%: ${eligible ? "meets" : "below"}. Estimate only – check your admission notification. – Skillsha` : "";
  const copy = async () => { try { await navigator.clipboard.writeText(summary); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} };
  const reset = () => { setN(6); setSems(Array.from({ length: 6 }, sem)); setActive(0); setMethod("aggregate"); setThreshold("45"); };
  const s = sems[active];

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div className={`${card} p-5 sm:p-6`}>
        <div className="flex flex-wrap items-end gap-4 mb-4">
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Number of semesters
            <select className={`${cell} mt-1.5 w-32`} value={n} onChange={(e) => setCount(Number(e.target.value))}>{[2, 3, 4, 5, 6, 7, 8].map((k) => <option key={k} value={k}>{k}</option>)}</select>
          </label>
          <p className="text-[12.5px] text-zinc-500 flex-1 min-w-[200px]">Leave a semester blank to skip it (for example, if you joined in the second year).</p>
        </div>
        <div role="tablist" aria-label="Semesters" className="flex gap-2 overflow-x-auto pb-2">
          {sems.slice(0, n).map((x, i) => {
            const p = res.per[i];
            return (
              <button key={x.id} role="tab" type="button" aria-selected={active === i} onClick={() => setActive(i)}
                className={`shrink-0 rounded-2xl border px-3 py-2 text-left min-w-[92px] ${active === i ? "border-brand-orange bg-brand-orange/10" : "border-zinc-200 dark:border-white/10"}`}>
                <div className="text-[11px] font-bold uppercase text-zinc-500">Sem {i + 1}</div>
                <div className="text-[15px] font-black">{p ? `${p2(p.pct)}%` : "–"}</div>
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-2xl border border-zinc-200 dark:border-white/10 p-4">
          <div className="flex flex-wrap gap-2 items-center mb-3">
            <b className="mr-2">Semester {active + 1}</b>
            {([["total", "Enter totals"], ["subjects", "Subject-wise"]] as const).map(([k, l]) => (
              <button key={k} type="button" aria-pressed={s.mode === k} onClick={() => upd(active, { mode: k })} className={`${btn} border ${s.mode === k ? "bg-brand-orange text-white border-brand-orange" : "border-zinc-300 dark:border-white/15"}`}>{l}</button>
            ))}
            {method === "weighted" && <label className="ml-auto text-[13px] font-bold flex items-center gap-2">Weight<input className={`${cell} w-20`} inputMode="decimal" value={s.weight} onChange={(e) => upd(active, { weight: e.target.value })} /></label>}
          </div>
          {s.mode === "total" ? (
            <div className="grid grid-cols-2 gap-3 max-w-md">
              <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Marks obtained<input className={`${cell} mt-1.5`} inputMode="decimal" value={s.got} onChange={(e) => upd(active, { got: e.target.value })} /></label>
              <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Maximum marks<input className={`${cell} mt-1.5`} inputMode="decimal" value={s.max} onChange={(e) => upd(active, { max: e.target.value })} /></label>
            </div>
          ) : (
            <div className="space-y-2">
              {s.subs.map((x, k) => (
                <div key={x.id} className="grid grid-cols-[1fr_90px_90px_32px] gap-2">
                  <input aria-label={`Subject ${k + 1} name`} className={cell} placeholder={`Subject ${k + 1}`} value={x.name} onChange={(e) => updSub(active, x.id, { name: e.target.value })} />
                  <input aria-label={`Subject ${k + 1} obtained`} className={cell} inputMode="decimal" placeholder="Got" value={x.got} onChange={(e) => updSub(active, x.id, { got: e.target.value })} />
                  <input aria-label={`Subject ${k + 1} maximum`} className={cell} inputMode="decimal" placeholder="Max" value={x.max} onChange={(e) => updSub(active, x.id, { max: e.target.value })} />
                  <button type="button" aria-label={`Remove subject ${k + 1}`} onClick={() => upd(active, { subs: s.subs.length > 1 ? s.subs.filter((y) => y.id !== x.id) : s.subs })} className="rounded-lg border border-zinc-300 dark:border-white/15 text-zinc-500 hover:text-red-600">×</button>
                </div>
              ))}
              <button type="button" onClick={() => upd(active, { subs: [...s.subs, sub()] })} className={`${btn} border border-dashed border-zinc-300 dark:border-white/20`}>+ Add subject</button>
            </div>
          )}
        </div>
        {res.errors.length > 0 && <ul role="alert" className="mt-3 text-[12.5px] font-semibold text-red-600 space-y-1">{res.errors.slice(0, 4).map((e) => <li key={e}>{e}</li>)}</ul>}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]" aria-live="polite">
        <div className={`${card} p-5 sm:p-6`}>
          <h2 className="text-[17px] font-bold">Diploma percentage</h2>
          <div role="radiogroup" aria-label="Method" className="mt-3 grid sm:grid-cols-2 gap-2">
            {(Object.keys(LABEL) as (keyof typeof LABEL)[]).map((k) => (
              <button key={k} role="radio" type="button" aria-checked={method === k} onClick={() => setMethod(k)}
                className={`rounded-2xl border p-3 text-left ${method === k ? "border-brand-orange bg-brand-orange/10" : "border-zinc-200 dark:border-white/10"}`}>
                <div className="text-[12px] font-bold text-zinc-500">{LABEL[k]}</div>
                <div className="text-xl font-black">{Number.isFinite(res.values[k]) ? `${p2(res.values[k])}%` : "–"}</div>
              </button>
            ))}
          </div>
          <p className="mt-3 text-[12.5px] text-zinc-500">Total: {res.totG} / {res.totM} marks across {res.done.length} semester{res.done.length === 1 ? "" : "s"}. Use the method your university or counselling notification prescribes. Aggregate is the most common.</p>
        </div>
        <div className={`${card} p-5 sm:p-6`}>
          <h2 className="text-[17px] font-bold">Lateral entry eligibility check</h2>
          <label className="mt-3 block text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Minimum % in your admission notification
            <div className="mt-1.5 flex flex-wrap gap-2">
              {["40", "45", "50", "60"].map((x) => <button key={x} type="button" aria-pressed={threshold === x} onClick={() => setThreshold(x)} className={`${btn} border ${threshold === x ? "bg-brand-orange text-white border-brand-orange" : "border-zinc-300 dark:border-white/15"}`}>{x}%</button>)}
              <input aria-label="Custom threshold" className={`${cell} w-24`} inputMode="decimal" value={threshold} onChange={(e) => setThreshold(e.target.value)} />
            </div>
          </label>
          <div className={`mt-4 rounded-2xl p-4 ${eligible === null ? "bg-zinc-50 dark:bg-white/5" : eligible ? "bg-emerald-500/10" : "bg-red-500/10"}`}>
            <div className={`text-xl font-black ${eligible === null ? "text-zinc-500" : eligible ? "text-emerald-700 dark:text-emerald-400" : "text-red-600"}`}>
              {eligible === null ? "Enter marks and a threshold" : eligible ? `Meets ${threshold}% (by ${p2(res.chosen - th)} points)` : `Below ${threshold}% (short by ${p2(th - res.chosen)} points)`}
            </div>
            <p className="mt-1 text-[12px] text-zinc-600 dark:text-zinc-400">This only compares numbers. Final eligibility depends on your university, the state counselling authority and the admission notification, including category relaxations and subject requirements.</p>
          </div>
          <div className="mt-4 flex gap-2">
            <button type="button" onClick={copy} disabled={!ok} className={`${btn} bg-brand-orange text-white disabled:opacity-50`}>{copied ? "Copied!" : "Copy result"}</button>
            <button type="button" onClick={reset} className={`${btn} border border-zinc-300 dark:border-white/15`}>Reset</button>
          </div>
        </div>
      </div>
    </div>
  );
}
