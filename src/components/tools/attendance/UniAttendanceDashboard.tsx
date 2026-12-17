"use client";

import { useMemo, useState } from "react";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const cell = "w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-2.5 py-2 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const btn = "px-3.5 py-2 rounded-xl text-[13px] font-bold transition-colors";
const r2 = (n: number) => Math.round(n * 100) / 100;

/** Classes that must be attended consecutively to reach target P% (whole classes). */
export function mustAttend(att: number, tot: number, P: number): number {
  if (tot > 0 && (att / tot) * 100 >= P) return 0;
  if (P >= 100) return Infinity;
  return Math.max(0, Math.ceil((P * tot - 100 * att) / (100 - P) - 1e-9));
}
/** Classes that can be missed consecutively while staying at or above P% (whole classes). */
export function canMiss(att: number, tot: number, P: number): number {
  if (P <= 0) return Infinity;
  return Math.max(0, Math.floor((100 * att - P * tot) / P + 1e-9));
}

type Props = { uni: string; campuses: string[]; programs: string[]; defaultTarget: number; variant: "gauge" | "bar" };

export default function UniAttendanceDashboard({ uni, campuses, programs, defaultTarget, variant }: Props) {
  const [campus, setCampus] = useState(campuses[0] ?? "");
  const [program, setProgram] = useState(programs[0] ?? "");
  const [inputMode, setInputMode] = useState<"attended" | "missed">("attended");
  const [total, setTotal] = useState("60");
  const [second, setSecond] = useState("45");
  const [target, setTarget] = useState(String(defaultTarget));
  const [future, setFuture] = useState("10");
  const [copied, setCopied] = useState(false);

  const c = useMemo(() => {
    const errors: string[] = [];
    const t = Number(total), s = Number(second), P = Number(target), f = Number(future);
    if (!total.trim() || !Number.isInteger(t) || t < 0) errors.push("Total classes must be a whole number of 0 or more.");
    if (!second.trim() || !Number.isInteger(s) || s < 0) errors.push(`Classes ${inputMode} must be a whole number of 0 or more.`);
    if (Number.isInteger(t) && Number.isInteger(s) && s > t) errors.push(`Classes ${inputMode} cannot exceed total classes.`);
    if (!Number.isFinite(P) || P <= 0 || P > 100) errors.push("Target must be between 1 and 100%.");
    if (!Number.isInteger(f) || f < 0 || f > 1000) errors.push("Future classes must be a whole number from 0 to 1000.");
    if (errors.length) return { errors } as { errors: string[]; att?: number; miss?: number; t?: number; P?: number; f?: number; pct?: number; need?: number; skip?: number; required?: number; shortage?: number; ifAttend?: number; ifMiss?: number; ok?: boolean };
    const att = inputMode === "attended" ? s : t - s;
    const miss = t - att;
    const pct = t ? (att / t) * 100 : 0;
    const need = mustAttend(att, t, P);
    const skip = canMiss(att, t, P);
    const required = Math.ceil((P * t) / 100 - 1e-9);
    const shortage = Math.max(0, required - att);
    const ifAttend = ((att + f) / (t + f || 1)) * 100;
    const ifMiss = t + f ? (att / (t + f)) * 100 : 0;
    return { errors, att, miss, t, P, f, pct, need, skip, required, shortage, ifAttend, ifMiss, ok: t > 0 && pct >= P };
  }, [total, second, target, future, inputMode]);

  const ok = c.errors.length === 0 && "pct" in c;
  const summary = ok
    ? `${uni}${campus ? ` (${campus}` + (program ? `, ${program})` : ")") : ""}: attended ${c.att}/${c.t} = ${r2(c.pct!)}%. Target ${c.P}%. ${c.ok ? `Can miss ${c.skip} more class(es).` : `Must attend ${Number.isFinite(c.need!) ? c.need : "–"} more class(es) in a row.`} – Skillsha`
    : "";
  const copy = async () => { try { await navigator.clipboard.writeText(summary); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} };
  const reset = () => { setTotal("60"); setSecond("45"); setTarget(String(defaultTarget)); setFuture("10"); setInputMode("attended"); setCampus(campuses[0] ?? ""); setProgram(programs[0] ?? ""); };

  const pctVal = ok ? Math.min(100, c.pct!) : 0;
  const color = !ok ? "#a1a1aa" : c.ok ? "#16a34a" : c.pct! >= c.P! - 5 ? "#d97706" : "#dc2626";

  const meter = variant === "gauge" ? (
    <svg viewBox="0 0 200 120" className="w-full max-w-[260px] mx-auto" role="img" aria-label={`Attendance ${r2(pctVal)} percent`}>
      <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="currentColor" className="text-zinc-200 dark:text-white/10" strokeWidth="16" strokeLinecap="round" />
      <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke={color} strokeWidth="16" strokeLinecap="round" pathLength={100} strokeDasharray={`${pctVal} 100`} />
      {ok && (() => { const a = Math.PI * (1 - c.P! / 100); return <line x1={100 + 66 * Math.cos(a)} y1={100 - 66 * Math.sin(a)} x2={100 + 94 * Math.cos(a)} y2={100 - 94 * Math.sin(a)} stroke="#2563EB" strokeWidth="3" />; })()}
      <text x="100" y="92" textAnchor="middle" className="fill-zinc-900 dark:fill-white" fontSize="28" fontWeight="900">{ok ? `${r2(pctVal)}%` : "–"}</text>
      <text x="100" y="114" textAnchor="middle" className="fill-zinc-500" fontSize="10">blue tick = target</text>
    </svg>
  ) : (
    <div>
      <div className="text-5xl font-black text-zinc-900 dark:text-white">{ok ? `${r2(pctVal)}%` : "–"}</div>
      <div className="relative mt-3 h-4 rounded-full bg-zinc-200 dark:bg-white/10 overflow-hidden" role="img" aria-label={`Attendance ${r2(pctVal)} percent`}>
        <div className="h-full rounded-full transition-all" style={{ width: `${pctVal}%`, background: color }} />
        {ok && <div className="absolute top-0 h-full w-0.5 bg-brand-orange" style={{ left: `${c.P}%` }} />}
      </div>
      <div className="mt-1 flex justify-between text-[11px] text-zinc-500"><span>0%</span><span>target {ok ? c.P : "–"}%</span><span>100%</span></div>
    </div>
  );

  return (
    <div className={`max-w-5xl mx-auto grid gap-5 ${variant === "gauge" ? "lg:grid-cols-[1fr_340px]" : "lg:grid-cols-[340px_1fr]"}`}>
      <div className={`${card} p-5 space-y-4 ${variant === "bar" ? "lg:order-2" : ""}`}>
        <div className="grid gap-3 sm:grid-cols-2">
          {campuses.length > 0 && <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Campus
            <select className={`${cell} mt-1.5`} value={campus} onChange={(e) => setCampus(e.target.value)}>{campuses.map((x) => <option key={x}>{x}</option>)}</select></label>}
          {programs.length > 0 && <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Programme
            <select className={`${cell} mt-1.5`} value={program} onChange={(e) => setProgram(e.target.value)}>{programs.map((x) => <option key={x}>{x}</option>)}</select></label>}
        </div>
        <p className="text-[12px] text-zinc-500">Campus and programme are labels for your summary only; they do not change the maths. Check your own programme rules for the minimum.</p>
        <div className="flex gap-1.5" role="group" aria-label="Input type">
          {(["attended", "missed"] as const).map((k) => <button key={k} type="button" aria-pressed={inputMode === k} onClick={() => setInputMode(k)} className={`${btn} border ${inputMode === k ? "bg-brand-orange text-white border-brand-orange" : "border-zinc-300 dark:border-white/15"}`}>I know classes {k}</button>)}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Total classes held<input className={`${cell} mt-1.5`} inputMode="numeric" value={total} onChange={(e) => setTotal(e.target.value)} /></label>
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Classes {inputMode}<input className={`${cell} mt-1.5`} inputMode="numeric" value={second} onChange={(e) => setSecond(e.target.value)} /></label>
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Target % (default {defaultTarget}%)<input className={`${cell} mt-1.5`} inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} /></label>
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Future classes to project<input className={`${cell} mt-1.5`} inputMode="numeric" value={future} onChange={(e) => setFuture(e.target.value)} /></label>
        </div>
        {c.errors.length > 0 && <ul role="alert" className="space-y-1 text-[12.5px] font-semibold text-red-600">{c.errors.map((e) => <li key={e}>{e}</li>)}</ul>}
        {ok && (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl p-4 bg-green-500/10"><div className="text-[12px] font-bold text-green-700 dark:text-green-400">If you attend the next {c.f}</div><div className="text-2xl font-black">{r2(c.ifAttend!)}%</div></div>
            <div className="rounded-2xl p-4 bg-red-500/10"><div className="text-[12px] font-bold text-red-700 dark:text-red-400">If you miss the next {c.f}</div><div className="text-2xl font-black">{r2(c.ifMiss!)}%</div></div>
          </div>
        )}
      </div>

      <aside className={`${card} p-5 h-fit ${variant === "bar" ? "lg:order-1" : ""}`} aria-live="polite">
        <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500 mb-2">Current attendance · {uni}</div>
        {meter}
        {ok && (
          <>
            <div className={`mt-4 rounded-2xl p-3 text-[14px] font-bold ${c.ok ? "bg-green-500/10 text-green-700 dark:text-green-400" : "bg-red-500/10 text-red-700 dark:text-red-400"}`}>
              {c.t === 0 ? "Enter classes held to see your status." : c.ok ? `On track for your ${c.P}% target – you can miss ${Number.isFinite(c.skip!) ? c.skip : "any number of"} more class(es).` : `Below your ${c.P}% target – attend ${Number.isFinite(c.need!) ? c.need : "–"} class(es) in a row to recover.`}
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-2 text-[13px]">
              {[["Total", c.t], ["Attended", c.att], ["Missed", c.miss], ["Needed for target", c.required], ["Shortage now", c.shortage], [c.ok ? "Can miss" : "Must attend", c.ok ? c.skip : Number.isFinite(c.need!) ? c.need : "Not possible"]].map(([k, v]) => (
                <div key={String(k)} className="rounded-xl bg-zinc-100 dark:bg-white/5 p-2.5"><dt className="text-[11px] font-bold text-zinc-500">{k}</dt><dd className="text-lg font-black">{String(v)}</dd></div>
              ))}
            </dl>
            <details className="mt-4 text-[12px] text-zinc-600 dark:text-zinc-400">
              <summary className="cursor-pointer font-bold text-zinc-800 dark:text-zinc-200">Breakdown</summary>
              <p className="mt-2 font-mono">Current = {c.att} ÷ {c.t} × 100 = {r2(c.pct!)}%</p>
              <p className="font-mono">Must attend x = ceil(({c.P} × {c.t} − 100 × {c.att}) ÷ (100 − {c.P}))</p>
              <p className="font-mono">Can miss y = floor((100 × {c.att} − {c.P} × {c.t}) ÷ {c.P})</p>
            </details>
          </>
        )}
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={copy} disabled={!ok} className={`${btn} bg-brand-orange text-white disabled:opacity-50`}>{copied ? "Copied!" : "Copy"}</button>
          <button type="button" onClick={reset} className={`${btn} border border-zinc-300 dark:border-white/15`}>Reset</button>
        </div>
      </aside>
    </div>
  );
}
