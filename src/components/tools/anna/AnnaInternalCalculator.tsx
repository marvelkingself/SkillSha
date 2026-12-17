"use client";

import { useMemo, useState } from "react";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const cell = "w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-2.5 py-2 text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const btn = "px-3.5 py-2 rounded-xl text-[13px] font-bold transition-colors";
const r2 = (n: number) => Math.round(n * 100) / 100;

type Comp = { id: number; name: string; max: string; got: string; weight: string };
type Tpl = { label: string; status: "reported" | "unsupported" | "custom"; internal: number; note: string; comps: [string, number, number][] };

/** Templates. All R2021 patterns are "as reported" – Skillsha could not open the official regulation text. */
const TPL: Record<string, Tpl> = {
  "r21-theory": { label: "R2021 – Theory course (as reported)", status: "reported", internal: 40, note: "Reported pattern: two assessments of 100 marks each (written test 60 + assignment / case study / seminar / mini project 40); the 200 marks are scaled to 40 internal marks.", comps: [["Assessment I – written test", 60, 12], ["Assessment I – assignment / experiential", 40, 8], ["Assessment II – written test", 60, 12], ["Assessment II – assignment / experiential", 40, 8]] },
  "r21-lab": { label: "R2021 – Laboratory course (as reported)", status: "reported", internal: 60, note: "Reported pattern: laboratory work (observation, record, viva) 75% and a model/practical test 25% of the internal 60. Confirm the split with your department.", comps: [["Lab observation, record & viva", 100, 45], ["Model practical test", 100, 15]] },
  "r21-integrated": { label: "R2021 – Theory with lab / integrated (as reported)", status: "reported", internal: 50, note: "Reported pattern: theory assessments (200 marks) scaled to 25 and lab evaluation scaled to 25, for 50 internal marks. Confirm with your syllabus.", comps: [["Theory Assessment I (out of 100)", 100, 12.5], ["Theory Assessment II (out of 100)", 100, 12.5], ["Lab evaluation (out of 100)", 100, 25]] },
  "r17": { label: "R2017 – not supported (enter components manually)", status: "unsupported", internal: 20, note: "Skillsha has not verified the R2017 pattern. Enter each component, its maximum and the marks it contributes yourself.", comps: [["Component 1", 100, 10], ["Component 2", 100, 10]] },
  "r13": { label: "R2013 – not supported (enter components manually)", status: "unsupported", internal: 20, note: "Skillsha has not verified the R2013 pattern. Enter each component manually.", comps: [["Component 1", 100, 10], ["Component 2", 100, 10]] },
  "custom": { label: "Custom / college-specific pattern", status: "custom", internal: 40, note: "Build your own pattern: each component's weight is the internal marks it contributes.", comps: [["Test 1", 50, 20], ["Test 2", 50, 20]] },
};

let uid = 1;
const mk = (k: string): Comp[] => TPL[k].comps.map(([n, m, w]) => ({ id: uid++, name: n, max: String(m), got: "", weight: String(r2(w)) }));
type Subj = { id: number; name: string; reg: string; comps: Comp[] };
const subj = (reg = "r21-theory"): Subj => ({ id: uid++, name: "", reg, comps: mk(reg) });

export default function AnnaInternalCalculator() {
  const [subs, setSubs] = useState<Subj[]>([subj()]);
  const [copied, setCopied] = useState(false);

  const upd = (sid: number, f: (s: Subj) => Subj) => setSubs((x) => x.map((s) => (s.id === sid ? f(s) : s)));
  const updC = (sid: number, cid: number, p: Partial<Comp>) => upd(sid, (s) => ({ ...s, comps: s.comps.map((c) => (c.id === cid ? { ...c, ...p } : c)) }));

  const res = useMemo(() => subs.map((s, si) => {
    const errors: string[] = [];
    let rawGot = 0, rawMax = 0, conv = 0, wSum = 0, filled = 0;
    const rows = s.comps.map((c, ci) => {
      const m = Number(c.max), g = Number(c.got), w = Number(c.weight);
      if (!Number.isFinite(m) || m <= 0) { errors.push(`Subject ${si + 1}, component ${ci + 1}: maximum must be above 0.`); return null; }
      if (!Number.isFinite(w) || w < 0) { errors.push(`Subject ${si + 1}, component ${ci + 1}: weight must be 0 or more.`); return null; }
      wSum += w;
      if (!c.got.trim()) return null;
      if (!Number.isFinite(g) || g < 0 || g > m) { errors.push(`Subject ${si + 1}, component ${ci + 1}: marks must be 0–${m}.`); return null; }
      filled++; rawGot += g; rawMax += m;
      const v = (g / m) * w; conv += v;
      return v;
    });
    return { errors, rows, rawGot, rawMax, conv, wSum, filled, complete: filled === s.comps.length };
  }), [subs]);

  const summary = subs.map((s, i) => `${s.name || `Subject ${i + 1}`}: ${r2(res[i].conv)} / ${r2(res[i].wSum)} internal (${TPL[s.reg].label})`).join("; ") + " – Skillsha";
  const copy = async () => { try { await navigator.clipboard.writeText(summary); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} };

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      {subs.map((s, si) => {
        const t = TPL[s.reg], r = res[si];
        return (
          <div key={s.id} className={`${card} p-5`}>
            <div className="grid gap-3 sm:grid-cols-[1fr_1.4fr_auto] items-end">
              <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Subject<input className={`${cell} mt-1.5`} placeholder={`Subject ${si + 1}`} value={s.name} onChange={(e) => upd(s.id, (x) => ({ ...x, name: e.target.value }))} /></label>
              <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Regulation / course type
                <select className={`${cell} mt-1.5`} value={s.reg} onChange={(e) => upd(s.id, (x) => ({ ...x, reg: e.target.value, comps: mk(e.target.value) }))}>
                  {Object.entries(TPL).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                </select></label>
              {subs.length > 1 && <button type="button" onClick={() => setSubs((x) => x.filter((y) => y.id !== s.id))} className="text-red-600 text-[13px] font-bold hover:underline pb-2">Remove</button>}
            </div>
            <p role="note" className={`mt-3 text-[12.5px] rounded-xl p-3 ${t.status === "reported" ? "bg-amber-500/10 text-amber-800 dark:text-amber-300" : t.status === "unsupported" ? "bg-red-500/10 text-red-700 dark:text-red-300" : "bg-zinc-100 dark:bg-white/5"}`}>
              <b>{t.status === "reported" ? "As reported – confirm with your college." : t.status === "unsupported" ? "Unsupported regulation – manual components." : "Custom pattern."}</b> {t.note} Attendance marks are not added because Skillsha could not verify any.
            </p>
            <div className="mt-3 space-y-2">
              <div className="hidden sm:grid grid-cols-[1.6fr_80px_90px_90px_90px_32px] gap-2 text-[11px] font-bold uppercase tracking-wider text-zinc-500"><span>Component</span><span>Max</span><span>Obtained</span><span>Weight</span><span>Converted</span><span /></div>
              {s.comps.map((c, ci) => (
                <div key={c.id} className="grid grid-cols-3 sm:grid-cols-[1.6fr_80px_90px_90px_90px_32px] gap-2 items-center">
                  <input aria-label="Component name" className={`${cell} col-span-3 sm:col-span-1`} value={c.name} onChange={(e) => updC(s.id, c.id, { name: e.target.value })} />
                  <input aria-label="Maximum marks" className={cell} inputMode="decimal" value={c.max} onChange={(e) => updC(s.id, c.id, { max: e.target.value })} />
                  <input aria-label="Marks obtained" className={cell} inputMode="decimal" placeholder="—" value={c.got} onChange={(e) => updC(s.id, c.id, { got: e.target.value })} />
                  <input aria-label="Weight in internal marks" className={cell} inputMode="decimal" value={c.weight} onChange={(e) => updC(s.id, c.id, { weight: e.target.value })} />
                  <span className="text-[14px] font-bold text-brand-orange">{r.rows[ci] != null ? r2(r.rows[ci]!) : "–"}</span>
                  <button type="button" aria-label="Remove component" onClick={() => upd(s.id, (x) => ({ ...x, comps: x.comps.length > 1 ? x.comps.filter((y) => y.id !== c.id) : x.comps }))} className="rounded-lg border border-zinc-300 dark:border-white/15 text-zinc-500 hover:text-red-600 h-9">×</button>
                </div>
              ))}
            </div>
            <button type="button" onClick={() => upd(s.id, (x) => ({ ...x, comps: [...x.comps, { id: uid++, name: `Component ${x.comps.length + 1}`, max: "100", got: "", weight: "0" }] }))} className={`${btn} mt-3 border border-dashed border-zinc-300 dark:border-white/20`}>+ Add component</button>
            {r.errors.length > 0 && <ul role="alert" className="mt-3 text-[12px] font-semibold text-red-600 space-y-1">{r.errors.map((e) => <li key={e}>{e}</li>)}</ul>}
            {t.status === "reported" && Math.abs(r.wSum - t.internal) > 0.01 && <p className="mt-2 text-[12px] text-amber-700 dark:text-amber-300">Weights add up to {r2(r.wSum)}, not the reported {t.internal}. That is fine if your college uses a different split.</p>}
            <div className="mt-4 grid gap-3 sm:grid-cols-3" aria-live="polite">
              <div className="rounded-2xl p-4 bg-zinc-100 dark:bg-white/5"><div className="text-[12px] font-bold text-zinc-500">Raw marks</div><div className="text-2xl font-black">{r2(r.rawGot)} / {r2(r.rawMax)}</div></div>
              <div className="rounded-2xl p-4 bg-brand-orange/10"><div className="text-[12px] font-bold text-brand-orange">Converted internal</div><div className="text-2xl font-black">{r2(r.conv)} / {r2(r.wSum)}</div><div className="text-[11px] text-zinc-500">Rounded: {Math.round(r.conv)}{!r.complete && " · some components empty"}</div></div>
              <div className="rounded-2xl p-4 bg-zinc-100 dark:bg-white/5"><div className="text-[12px] font-bold text-zinc-500">Internal %</div><div className="text-2xl font-black">{r.wSum ? `${r2((r.conv / r.wSum) * 100)}%` : "–"}</div></div>
            </div>
            <details className="mt-3 text-[12px] text-zinc-600 dark:text-zinc-400"><summary className="cursor-pointer font-bold text-zinc-800 dark:text-zinc-200">Breakdown</summary>
              <p className="mt-2 font-mono">Converted = Σ (obtained ÷ max × weight)</p>
              {s.comps.map((c, ci) => r.rows[ci] != null && <p key={c.id} className="font-mono">{c.name}: {c.got} ÷ {c.max} × {c.weight} = {r2(r.rows[ci]!)}</p>)}
            </details>
          </div>
        );
      })}
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setSubs((x) => [...x, subj()])} className={`${btn} border-2 border-dashed border-brand-orange/40 text-brand-orange`}>+ Add subject</button>
        <button type="button" onClick={copy} className={`${btn} bg-brand-orange text-white`}>{copied ? "Copied!" : "Copy summary"}</button>
        <button type="button" onClick={() => setSubs([subj()])} className={`${btn} border border-zinc-300 dark:border-white/15`}>Reset</button>
      </div>
    </div>
  );
}
