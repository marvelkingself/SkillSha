"use client";

import { useMemo, useState } from "react";
import { CONVERSIONS, INSTITUTION_NAMES, convertCgpa, validateCgpa, type ConverterKey } from "@/lib/tools/cgpaConversions";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const inp = "mt-1.5 w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-[16px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const btn = "px-4 py-2 rounded-xl text-[14px] font-bold transition-colors";
const r2 = (n: number) => Math.round(n * 100) / 100;

type Method = { key: string; inst: string; label: string; formula: string; source: string; verified: boolean; convert: (c: number) => { percent: number; working: string } };

const KEYS = Object.keys(CONVERSIONS) as ConverterKey[];
const PRESETS: Method[] = KEYS.flatMap((k) => CONVERSIONS[k].map((s) => ({ key: `${k}:${s.id}`, inst: INSTITUTION_NAMES[k], label: s.label, formula: s.formula, source: s.source, verified: s.verified, convert: s.convert })));

/** CGPA → percentage with institution presets, custom multiplier, custom (CGPA − a) × b and a side-by-side comparison. */
export default function CgpaToPercentMulti() {
  const [raw, setRaw] = useState("");
  const [mode, setMode] = useState<"inst" | "mult" | "formula">("inst");
  const [inst, setInst] = useState<ConverterKey>("aktu");
  const [schemeId, setSchemeId] = useState(CONVERSIONS.aktu[0].id);
  const [mult, setMult] = useState("9.5");
  const [a, setA] = useState("0.5");
  const [b, setB] = useState("10");
  const [maxScale, setMaxScale] = useState("10");
  const [copied, setCopied] = useState(false);

  const max = Number(maxScale) > 0 ? Number(maxScale) : 10;
  const v = raw ? validateCgpa(raw, max) : null;

  const method: Method | { error: string } = useMemo(() => {
    if (mode === "inst") {
      const s = CONVERSIONS[inst].find((x) => x.id === schemeId) ?? CONVERSIONS[inst][0];
      return { key: `${inst}:${s.id}`, inst: INSTITUTION_NAMES[inst], label: s.label, formula: s.formula, source: s.source, verified: s.verified, convert: s.convert };
    }
    if (mode === "mult") {
      const k = Number(mult);
      if (!Number.isFinite(k) || k <= 0 || k > 20) return { error: "Enter a multiplier between 0 and 20, e.g. 9.5." };
      return { key: "mult", inst: "Custom", label: `CGPA × ${k}`, formula: `CGPA × ${k}`, source: "Entered by you", verified: false, convert: (c: number) => ({ percent: c * k, working: `${c} × ${k} = ${r2(c * k)}` }) };
    }
    const A = Number(a), B = Number(b);
    if (!Number.isFinite(A) || !Number.isFinite(B) || B <= 0) return { error: "Enter numbers for a and b (b must be greater than 0)." };
    return { key: "formula", inst: "Custom", label: `(CGPA − ${A}) × ${B}`, formula: `(CGPA − ${A}) × ${B}`, source: "Entered by you", verified: false, convert: (c: number) => ({ percent: (c - A) * B, working: `(${c} − ${A}) × ${B} = ${r2(c - A)} × ${B} = ${r2((c - A) * B)}` }) };
  }, [mode, inst, schemeId, mult, a, b]);

  const result = v && v.ok && !("error" in method) ? convertCgpa({ id: method.key, label: method.label, formula: method.formula, source: method.source, verified: method.verified, convert: method.convert }, v.value) : null;
  const compare = v && v.ok && max === 10 ? PRESETS.map((p) => ({ p, r: convertCgpa({ id: p.key, label: p.label, formula: p.formula, source: p.source, verified: p.verified, convert: p.convert }, v.value) })) : [];

  const copy = async () => {
    if (!result || !result.ok || "error" in method) return;
    try { await navigator.clipboard.writeText(`CGPA ${raw} → ${result.percent}% using ${method.formula} (${method.inst}). Working: ${result.working}. – Skillsha CGPA to Percentage`); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  };
  const reset = () => { setRaw(""); setMode("inst"); setInst("aktu"); setSchemeId(CONVERSIONS.aktu[0].id); setMult("9.5"); setA("0.5"); setB("10"); setMaxScale("10"); };

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className={`${card} p-5 sm:p-7`}>
        <div className="grid gap-5 md:grid-cols-[220px_1fr]">
          <div>
            <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Your CGPA
              <input className={`${inp} text-3xl font-black py-3`} inputMode="decimal" placeholder="8.20" value={raw} onChange={(e) => setRaw(e.target.value)} />
            </label>
            <label className="block mt-3 text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Scale (out of)
              <select className={inp} value={maxScale} onChange={(e) => setMaxScale(e.target.value)}>
                <option value="10">10-point</option><option value="4">4-point</option><option value="5">5-point</option>
              </select>
            </label>
            {max !== 10 && <p className="mt-2 text-[12px] text-zinc-500">Institution presets are for 10-point scales. Use a custom method for other scales.</p>}
          </div>
          <div>
            <div role="tablist" aria-label="Conversion method" className="flex flex-wrap gap-2">
              {([["inst", "Institution rule"], ["mult", "Custom multiplier"], ["formula", "Custom formula"]] as const).map(([k, l]) => (
                <button key={k} role="tab" type="button" aria-selected={mode === k} onClick={() => setMode(k)} className={`${btn} border ${mode === k ? "bg-brand-orange text-white border-brand-orange" : "border-zinc-300 dark:border-white/15"}`}>{l}</button>
              ))}
            </div>
            {mode === "inst" && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Institution
                  <select className={inp} value={inst} disabled={max !== 10} onChange={(e) => { const k = e.target.value as ConverterKey; setInst(k); setSchemeId(CONVERSIONS[k][0].id); }}>
                    {KEYS.map((k) => <option key={k} value={k}>{INSTITUTION_NAMES[k]}</option>)}
                  </select>
                </label>
                <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Scheme / regulation
                  <select className={inp} value={schemeId} disabled={max !== 10} onChange={(e) => setSchemeId(e.target.value)}>
                    {CONVERSIONS[inst].map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                  </select>
                </label>
              </div>
            )}
            {mode === "mult" && (
              <label className="mt-4 block text-[13px] font-bold text-zinc-700 dark:text-zinc-300 max-w-xs">Percentage = CGPA ×
                <input className={inp} inputMode="decimal" value={mult} onChange={(e) => setMult(e.target.value)} />
              </label>
            )}
            {mode === "formula" && (
              <div className="mt-4 flex flex-wrap items-end gap-2 text-[15px] font-semibold">
                <span className="pb-3">Percentage = (CGPA −</span>
                <input aria-label="Subtract a" className={`${inp} w-24`} inputMode="decimal" value={a} onChange={(e) => setA(e.target.value)} />
                <span className="pb-3">) ×</span>
                <input aria-label="Multiply by b" className={`${inp} w-24`} inputMode="decimal" value={b} onChange={(e) => setB(e.target.value)} />
              </div>
            )}
            {"error" in method && <p role="alert" className="mt-3 text-[13px] font-semibold text-red-600">{method.error}</p>}
          </div>
        </div>
        {v && !v.ok && <p role="alert" className="mt-4 text-[13px] font-semibold text-red-600">{v.error}</p>}

        <div className="mt-6 rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-5" aria-live="polite">
          {result && result.ok && !("error" in method) ? (
            <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center">
              <div className="text-5xl font-black text-brand-orange">{result.percent}%</div>
              <div className="text-[14px] text-zinc-700 dark:text-zinc-300">
                <div><b>Formula:</b> {method.formula} <span className={`ml-1 px-2 py-0.5 rounded-full text-[11px] font-bold ${method.verified ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : "bg-amber-500/15 text-amber-700 dark:text-amber-400"}`}>{method.verified ? "Verified from official document" : method.inst === "Custom" ? "Your formula" : "Not officially verified"}</span></div>
                <div className="font-mono text-[13px] mt-1">{result.working}{result.clamped ? " (limited to 0–100%)" : ""}</div>
                <div className="text-[12px] text-zinc-500 mt-1">Source: {method.source}</div>
              </div>
            </div>
          ) : <p className="text-[14px] text-zinc-500">Enter your CGPA and choose the rule your institution uses.</p>}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={copy} disabled={!result || !result.ok} className={`${btn} bg-brand-orange text-white disabled:opacity-50`}>{copied ? "Copied!" : "Copy result"}</button>
          <button type="button" onClick={reset} className={`${btn} border border-zinc-300 dark:border-white/15`}>Reset</button>
        </div>
      </div>

      {compare.length > 0 && (
        <div className={`${card} p-5 sm:p-7`}>
          <h2 className="text-[17px] font-bold text-zinc-900 dark:text-white">Compare methods for CGPA {v && v.ok ? v.value : ""}</h2>
          <p className="text-[13px] text-zinc-500 mt-1">The same CGPA gives different percentages under different rules – that is why there is no universal formula.</p>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
            <table className="w-full text-[14px] text-left">
              <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-2.5 px-3">Institution</th><th className="py-2.5 px-3">Rule</th><th className="py-2.5 px-3">Formula</th><th className="py-2.5 px-3 text-right">%</th><th className="py-2.5 px-3">Status</th></tr></thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
                {compare.map(({ p, r }) => (
                  <tr key={p.key}>
                    <td className="py-2 px-3 font-semibold whitespace-nowrap">{p.inst}</td>
                    <td className="py-2 px-3 text-zinc-600 dark:text-zinc-400 min-w-[200px]">{p.label}</td>
                    <td className="py-2 px-3 font-mono text-[12px] whitespace-nowrap">{p.formula}</td>
                    <td className="py-2 px-3 text-right font-bold">{r.ok ? `${r.percent}` : "–"}</td>
                    <td className="py-2 px-3 text-[12px]">{p.verified ? <span className="text-emerald-600 font-semibold">Verified</span> : <span className="text-amber-600">Unverified</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
