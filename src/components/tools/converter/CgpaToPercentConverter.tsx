"use client";

import { useMemo, useState } from "react";
import { CONVERSIONS, convertCgpa, validateCgpa, type ConverterKey, type ConversionScheme } from "@/lib/tools/cgpaConversions";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const input = "w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-4 py-3 text-[16px] text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/40";

export default function CgpaToPercentConverter({ university, name, example, unit = "CGPA" }: { university: ConverterKey; name: string; example: string; unit?: string }) {
  const schemes = CONVERSIONS[university];
  const [schemeId, setSchemeId] = useState(schemes[0].id);
  const [raw, setRaw] = useState("");
  const [customM, setCustomM] = useState("0");
  const [customK, setCustomK] = useState("10");

  const scheme: ConversionScheme | null = useMemo(() => {
    if (schemeId !== "custom") return schemes.find((s) => s.id === schemeId)!;
    const m = Number(customM);
    const k = Number(customK);
    if (!Number.isFinite(m) || !Number.isFinite(k) || k <= 0) return null;
    return {
      id: "custom", label: "Custom formula", formula: `(CGPA âˆ’ ${m}) Ã— ${k}`, source: "Entered by you", verified: false,
      convert: (c: number) => ({ percent: (c - m) * k, working: `(${c} âˆ’ ${m}) Ã— ${k} = ${Math.round((c - m) * k * 100) / 100}` }),
    };
  }, [schemeId, customM, customK, schemes]);

  const v = raw ? validateCgpa(raw) : null;
  const result = v && v.ok && scheme ? convertCgpa(scheme, v.value) : null;

  return (
    <div className={`${card} p-5 sm:p-8 max-w-3xl mx-auto`}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${university}-cgpa`} className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Your {name} {unit} (out of 10)</label>
          <input id={`${university}-cgpa`} inputMode="decimal" autoComplete="off" placeholder={`e.g. ${example}`} value={raw}
            onChange={(e) => setRaw(e.target.value.replace(",", "."))} className={input} aria-invalid={v ? !v.ok : undefined} aria-describedby={`${university}-err`} />
          {v && !v.ok && <p id={`${university}-err`} role="alert" className="mt-1.5 text-[13px] text-red-600 font-semibold">{v.error}</p>}
        </div>
        <div>
          <label htmlFor={`${university}-scheme`} className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Scheme / regulation</label>
          <select id={`${university}-scheme`} value={schemeId} onChange={(e) => setSchemeId(e.target.value)} className={input}>
            {schemes.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            <option value="custom">Custom formula (from my grade card)</option>
          </select>
        </div>
      </div>

      {schemeId === "custom" && (
        <div className="mt-4 grid grid-cols-2 gap-4">
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Subtract from {unit}
            <input inputMode="decimal" value={customM} onChange={(e) => setCustomM(e.target.value)} className={`${input} mt-1.5`} />
          </label>
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Multiply by
            <input inputMode="decimal" value={customK} onChange={(e) => setCustomK(e.target.value)} className={`${input} mt-1.5`} />
          </label>
          {!scheme && <p role="alert" className="col-span-2 text-[13px] text-red-600 font-semibold">Enter valid numbers (multiplier must be greater than 0).</p>}
        </div>
      )}

      {scheme && (
        <div className="mt-4 text-[13px] text-zinc-600 dark:text-zinc-400">
          <span className="font-bold text-zinc-800 dark:text-zinc-200">Formula:</span> <code className="font-mono">{scheme.formula}</code>
          <span className={`ml-2 inline-block px-2 py-0.5 rounded-full text-[11px] font-bold ${scheme.verified ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : "bg-amber-500/15 text-amber-700 dark:text-amber-400"}`}>
            {scheme.verified ? "Official source" : "Unverified â€“ check your grade card"}
          </span>
          <div className="mt-1 text-[12px]">Source: {scheme.source}</div>
        </div>
      )}

      <div className="mt-6 rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-5" aria-live="polite">
        {result && result.ok ? (
          <>
            <div className="text-[13px] font-bold uppercase tracking-wider text-zinc-500">Equivalent percentage</div>
            <div className="mt-1 text-4xl sm:text-5xl font-bold text-brand-orange">{result.percent.toFixed(2)}%</div>
            {result.band && <div className="mt-1 text-[13px] font-semibold text-zinc-700 dark:text-zinc-300">Grade band applied: {result.band}</div>}
            <div className="mt-4 text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Breakdown</div>
            <p className="mt-1 font-mono text-[14px] text-zinc-800 dark:text-zinc-200 break-words">{result.working}</p>
            {result.clamped && <p className="mt-2 text-[12px] text-amber-700 dark:text-amber-400">The raw formula result was outside 0â€“100%, so it has been capped.</p>}
          </>
        ) : result && !result.ok ? (
          <p role="alert" className="text-[14px] font-semibold text-red-600">{result.error}</p>
        ) : (
          <p className="text-[14px] text-zinc-500">Enter your {unit} to see the percentage and the full working.</p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={() => setRaw(example)} className="px-4 py-2.5 rounded-xl text-[14px] font-bold border border-zinc-300 dark:border-white/15 hover:border-brand-orange/50">Try example ({example})</button>
        <button type="button" onClick={() => { setRaw(""); setSchemeId(schemes[0].id); setCustomM("0"); setCustomK("10"); }} className="px-4 py-2.5 rounded-xl text-[14px] font-bold bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">Reset</button>
      </div>
      <p className="mt-5 text-[12px] text-zinc-500 leading-relaxed">This is an estimate based on the selected scheme. The percentage printed on, or certified with, your official {name} grade card or transcript always takes precedence.</p>
    </div>
  );
}
