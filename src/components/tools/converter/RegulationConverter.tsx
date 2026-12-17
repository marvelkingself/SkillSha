"use client";

import { useMemo, useState } from "react";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const cell = "w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-2.5 py-2 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const btn = "px-3.5 py-2 rounded-xl text-[13px] font-bold transition-colors";
const r2 = (n: number) => Math.round(n * 100) / 100;

export type Regulation = { id: string; label: string; status: "verified" | "reported" | "custom"; subtract: number; multiply: number; note: string; source?: string };
type Props = { uniName: string; regulations: Regulation[]; accent: string; variant: "split" | "stack" | "dial"; example: number; maxCgpa?: number };

const badge = { verified: ["Verified", "bg-green-500/10 text-green-700 dark:text-green-400"], reported: ["As reported – confirm with your university", "bg-amber-500/10 text-amber-800 dark:text-amber-300"], custom: ["Custom formula (your values)", "bg-zinc-100 dark:bg-white/10 text-zinc-700 dark:text-zinc-300"] } as const;

/** CGPA → percentage converter driven by a regulation list: % = (CGPA − subtract) × multiply. */
export default function RegulationConverter({ uniName, regulations, accent, variant, example, maxCgpa = 10 }: Props) {
  const [regId, setRegId] = useState(regulations[0]?.id ?? "custom");
  const [cgpa, setCgpa] = useState(String(example));
  const [cSub, setCSub] = useState("0");
  const [cMul, setCMul] = useState("10");
  const [copied, setCopied] = useState(false);

  const reg: Regulation = regId === "custom" ? { id: "custom", label: "Custom formula", status: "custom", subtract: Number(cSub), multiply: Number(cMul), note: "Use the formula printed on your grade card or a university notification." } : regulations.find((r) => r.id === regId)!;
  const res = useMemo(() => {
    const g = Number(cgpa);
    if (!cgpa.trim() || !Number.isFinite(g) || g < 0 || g > maxCgpa) return { error: `Enter a CGPA between 0 and ${maxCgpa}.` };
    if (!Number.isFinite(reg.subtract) || !Number.isFinite(reg.multiply) || reg.multiply <= 0) return { error: "Custom formula needs a numeric subtract value and a multiplier above 0." };
    const raw = (g - reg.subtract) * reg.multiply;
    return { g, raw, pct: Math.min(100, Math.max(0, raw)), clamped: raw < 0 || raw > 100 };
  }, [cgpa, reg.subtract, reg.multiply, maxCgpa]);

  const ok = !("error" in res);
  const formula = `(CGPA${reg.subtract ? ` − ${reg.subtract}` : ""}) × ${reg.multiply}`;
  const summary = ok ? `${uniName} CGPA ${res.g} → ${r2(res.pct)}% using ${formula} (${reg.label}; ${badge[reg.status][0]}). – Skillsha` : "";
  const copy = async () => { try { await navigator.clipboard.writeText(summary); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} };
  const reset = () => { setRegId(regulations[0]?.id ?? "custom"); setCgpa(String(example)); setCSub("0"); setCMul("10"); };
  const ex = (example - reg.subtract) * reg.multiply;

  const inputs = (
    <div className="space-y-4">
      <fieldset>
        <legend className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-2">Regulation / scheme</legend>
        <div className="grid gap-2">
          {[...regulations, { id: "custom", label: "Custom formula", status: "custom" as const }].map((r) => (
            <label key={r.id} className={`flex items-start gap-2 rounded-xl border p-3 cursor-pointer text-[13.5px] ${regId === r.id ? "border-2" : "border-zinc-200 dark:border-white/10"}`} style={regId === r.id ? { borderColor: accent } : undefined}>
              <input type="radio" name={`reg-${uniName}`} checked={regId === r.id} onChange={() => setRegId(r.id)} className="mt-1" style={{ accentColor: accent }} />
              <span><b>{r.label}</b><span className={`ml-2 inline-block text-[10.5px] font-bold px-1.5 py-0.5 rounded ${badge[r.status][1]}`}>{badge[r.status][0]}</span></span>
            </label>
          ))}
        </div>
      </fieldset>
      {regId === "custom" && (
        <div className="grid grid-cols-2 gap-3">
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Subtract<input className={`${cell} mt-1.5`} inputMode="decimal" value={cSub} onChange={(e) => setCSub(e.target.value)} /></label>
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Multiply by<input className={`${cell} mt-1.5`} inputMode="decimal" value={cMul} onChange={(e) => setCMul(e.target.value)} /></label>
        </div>
      )}
      <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Your CGPA (out of {maxCgpa})
        <input className={`${cell} mt-1.5 text-2xl font-black`} inputMode="decimal" value={cgpa} onChange={(e) => setCgpa(e.target.value)} />
        <input type="range" min={0} max={maxCgpa} step={0.01} value={ok ? res.g : 0} onChange={(e) => setCgpa(e.target.value)} className="w-full mt-2" style={{ accentColor: accent }} aria-label="CGPA slider" />
      </label>
    </div>
  );

  const result = (
    <div aria-live="polite">
      {!ok ? <p role="alert" className="text-red-600 font-semibold text-[13px]">{res.error}</p> : (
        <>
          <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">Equivalent percentage</div>
          {variant === "dial" ? (
            <div className="mx-auto my-3 w-40 h-40 rounded-full grid place-items-center" style={{ background: `conic-gradient(${accent} ${res.pct * 3.6}deg, rgba(161,161,170,.2) 0)` }}>
              <div className="w-32 h-32 rounded-full bg-white dark:bg-zinc-900 grid place-items-center text-3xl font-black">{r2(res.pct)}%</div>
            </div>
          ) : <div className="text-6xl font-black mt-1" style={{ color: accent }}>{r2(res.pct)}%</div>}
          <p className={`mt-2 text-[12px] rounded-lg px-2 py-1 inline-block font-bold ${badge[reg.status][1]}`}>{badge[reg.status][0]}</p>
          {res.clamped && <p className="mt-2 text-[12px] text-amber-700 dark:text-amber-300">The formula gives {r2(res.raw)}%, so the result is limited to the 0–100% range.</p>}
          <div className="mt-4 rounded-2xl bg-zinc-900 text-white font-mono text-[13px] p-3 space-y-1">
            <div>% = {formula}</div>
            <div>= ({res.g}{reg.subtract ? ` − ${reg.subtract}` : ""}) × {reg.multiply}</div>
            <div>= {r2(res.g - reg.subtract)} × {reg.multiply} = {r2(res.raw)}</div>
          </div>
          <p className="mt-3 text-[12.5px] text-zinc-600 dark:text-zinc-400">{reg.note}</p>
          <p className="mt-2 text-[12.5px] text-zinc-600 dark:text-zinc-400"><b>Worked example:</b> CGPA {example} → ({example}{reg.subtract ? ` − ${reg.subtract}` : ""}) × {reg.multiply} = {r2(ex)}%</p>
        </>
      )}
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={copy} disabled={!ok} className={`${btn} text-white disabled:opacity-50`} style={{ background: accent }}>{copied ? "Copied!" : "Copy"}</button>
        <button type="button" onClick={reset} className={`${btn} border border-zinc-300 dark:border-white/15`}>Reset</button>
      </div>
    </div>
  );

  if (variant === "stack") return <div className="max-w-2xl mx-auto space-y-4"><div className={`${card} p-5`} style={{ borderTop: `4px solid ${accent}` }}>{inputs}</div><div className={`${card} p-5`}>{result}</div></div>;
  return (
    <div className={`max-w-5xl mx-auto grid gap-5 ${variant === "dial" ? "lg:grid-cols-[320px_1fr]" : "lg:grid-cols-[1fr_360px]"}`}>
      <div className={`${card} p-5 ${variant === "dial" ? "lg:order-2" : ""}`} style={{ borderLeft: `4px solid ${accent}` }}>{inputs}</div>
      <aside className={`${card} p-5 h-fit text-center lg:text-left ${variant === "dial" ? "lg:order-1" : ""}`}>{result}</aside>
    </div>
  );
}
