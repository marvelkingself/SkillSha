"use client";

import { useMemo, useState } from "react";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const inp = "mt-1.5 w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-[16px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const btn = "px-4 py-2 rounded-xl text-[14px] font-bold transition-colors";
const lbl = "block text-[13px] font-bold text-zinc-700 dark:text-zinc-300";
const intOk = (s: string) => /^\d+$/.test(s.trim());
const p2 = (n: number) => (Math.round(n * 100) / 100).toFixed(2);

const CAMPUSES = ["SRMIST Kattankulathur", "SRMIST Ramapuram", "SRMIST Vadapalani", "SRMIST Delhi-NCR (Ghaziabad)", "SRMIST Tiruchirappalli", "SRM University AP (separate university)", "SRM University Sikkim (separate university)", "Other / not sure"];

/** SRM attendance dashboard: ring indicator, enter attended or missed classes, safe-bunk and recovery counts, projections. */
export default function SrmAttendance() {
  const [campus, setCampus] = useState(CAMPUSES[0]);
  const [by, setBy] = useState<"attended" | "missed">("attended");
  const [total, setTotal] = useState("");
  const [count, setCount] = useState("");
  const [target, setTarget] = useState("75");
  const [future, setFuture] = useState("10");
  const [copied, setCopied] = useState(false);

  const r = useMemo(() => {
    if (!total && !count) return null;
    if (!intOk(total) || !intOk(count)) return { error: "Enter whole numbers of classes – no decimals or negative values." };
    const T = Number(total), c = Number(count), tp = Number(target);
    if (T === 0) return { error: "Total classes conducted must be at least 1." };
    if (c > T) return { error: `Classes ${by} cannot be more than classes conducted.` };
    if (!Number.isFinite(tp) || tp <= 0 || tp >= 100) return { error: "Target must be between 1% and 99%." };
    const A = by === "attended" ? c : T - c, M = T - A, t = tp / 100;
    const pct = (A / T) * 100;
    const canMiss = Math.max(0, Math.floor(A / t - T + 1e-9));
    const need = Math.max(0, Math.ceil((t * T - A) / (1 - t) - 1e-9));
    const shortage = Math.max(0, Math.ceil(t * T - A - 1e-9));
    const f = intOk(future) ? Number(future) : 0;
    return { T, A, M, tp, pct, canMiss, need, shortage, f, ifAttend: ((A + f) / (T + f)) * 100, ifMiss: (A / (T + f)) * 100 };
  }, [total, count, target, by, future]);

  const ok = r && !("error" in r) ? r : null;
  const safe = ok ? ok.pct >= ok.tp : false;
  const C = 2 * Math.PI * 52;
  const summary = ok ? `SRM attendance (${campus}): ${ok.A}/${ok.T} = ${p2(ok.pct)}% vs ${ok.tp}% target. ${ok.need ? `Attend next ${ok.need} classes in a row to reach target.` : `Can miss ${ok.canMiss} more classes.`} Calculator default, not official SRM eligibility. – Skillsha` : "";
  const copy = async () => { try { await navigator.clipboard.writeText(summary); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} };
  const reset = () => { setTotal(""); setCount(""); setTarget("75"); setFuture("10"); setBy("attended"); };

  return (
    <div className="max-w-5xl mx-auto grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className={`${card} p-5 sm:p-6 space-y-4`}>
        <label className={lbl}>Campus<select className={inp} value={campus} onChange={(e) => setCampus(e.target.value)}>{CAMPUSES.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label className={lbl}>Total classes conducted<input className={inp} inputMode="numeric" placeholder="e.g. 90" value={total} onChange={(e) => setTotal(e.target.value)} /></label>
        <div>
          <div role="group" aria-label="Enter" className="flex gap-2">
            {(["attended", "missed"] as const).map((k) => <button key={k} type="button" aria-pressed={by === k} onClick={() => setBy(k)} className={`${btn} border capitalize ${by === k ? "bg-brand-orange text-white border-brand-orange" : "border-zinc-300 dark:border-white/15"}`}>Classes {k}</button>)}
          </div>
          <input aria-label={`Classes ${by}`} className={inp} inputMode="numeric" placeholder={by === "attended" ? "e.g. 70" : "e.g. 20"} value={count} onChange={(e) => setCount(e.target.value)} />
        </div>
        <label className={lbl}>Attendance target (%)<input className={inp} inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} />
          <span className="mt-1 block text-[12px] font-normal text-zinc-500">75% is this calculator&apos;s default, not an official rule for every SRM campus or programme. Enter the figure in your regulations.</span>
        </label>
        <label className={lbl}>Upcoming classes to project<input className={inp} inputMode="numeric" value={future} onChange={(e) => setFuture(e.target.value)} /></label>
        {r && "error" in r && <p role="alert" className="text-[13px] font-semibold text-red-600">{r.error}</p>}
        <div className="flex gap-2">
          <button type="button" onClick={copy} disabled={!ok} className={`${btn} bg-brand-orange text-white disabled:opacity-50`}>{copied ? "Copied!" : "Copy result"}</button>
          <button type="button" onClick={reset} className={`${btn} border border-zinc-300 dark:border-white/15`}>Reset</button>
        </div>
      </div>

      <div className={`${card} p-5 sm:p-6`} aria-live="polite">
        <div className="flex items-center gap-5">
          <div className="relative w-36 h-36 shrink-0">
            <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90" role="img" aria-label={ok ? `Attendance ${p2(ok.pct)} percent` : "No attendance entered"}>
              <circle cx="60" cy="60" r="52" fill="none" strokeWidth="10" className="stroke-zinc-200 dark:stroke-white/10" />
              {ok && <circle cx="60" cy="60" r="52" fill="none" strokeWidth="10" strokeLinecap="round" strokeDasharray={`${(Math.min(100, ok.pct) / 100) * C} ${C}`} className={safe ? "stroke-emerald-500" : "stroke-red-500"} />}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-2xl font-black">{ok ? `${p2(ok.pct)}%` : "--"}</div>
              <div className="text-[11px] text-zinc-500">target {ok ? ok.tp : target}%</div>
            </div>
          </div>
          <div>
            <div className={`text-[13px] font-bold px-3 py-1 rounded-full inline-block ${!ok ? "bg-zinc-100 dark:bg-white/10 text-zinc-500" : safe ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : "bg-red-500/10 text-red-600"}`}>{!ok ? "Waiting for input" : safe ? "Above target" : "Below target"}</div>
            {ok && <p className="mt-2 text-[14px]">{ok.A} attended · {ok.M} missed · {ok.T} conducted</p>}
          </div>
        </div>
        {ok && (
          <>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              {[["Can miss", ok.canMiss, "text-emerald-600"], ["Must attend", ok.need, "text-brand-orange"], ["Shortage", ok.shortage, "text-red-600"]].map(([k, v, c]) => (
                <div key={k as string} className="rounded-2xl border border-zinc-200 dark:border-white/10 p-3"><div className={`text-3xl font-black ${c}`}>{v}</div><div className="text-[12px] font-bold text-zinc-500">{k}</div></div>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-emerald-500/5 border border-emerald-500/20 p-3"><div className="text-[12px] font-bold text-zinc-500">Attend next {ok.f}</div><div className="text-xl font-black">{p2(ok.ifAttend)}%</div></div>
              <div className="rounded-2xl bg-red-500/5 border border-red-500/20 p-3"><div className="text-[12px] font-bold text-zinc-500">Miss next {ok.f}</div><div className="text-xl font-black">{p2(ok.ifMiss)}%</div></div>
            </div>
            <details className="mt-4 text-[12.5px] text-zinc-600 dark:text-zinc-400">
              <summary className="cursor-pointer font-bold text-zinc-800 dark:text-zinc-200">Calculation breakdown</summary>
              <ul className="mt-2 space-y-1 font-mono text-[12px]">
                <li>Attendance = {ok.A} ÷ {ok.T} × 100 = {p2(ok.pct)}%</li>
                <li>Can miss = ⌊{ok.A} ÷ {ok.tp / 100} − {ok.T}⌋ = {ok.canMiss}</li>
                <li>Must attend = ⌈({ok.tp / 100} × {ok.T} − {ok.A}) ÷ {p2(1 - ok.tp / 100)}⌉ = {ok.need}</li>
                <li>Shortage = ⌈{ok.tp / 100} × {ok.T} − {ok.A}⌉ = {ok.shortage}</li>
              </ul>
            </details>
            {campus.includes("separate") && <p className="mt-3 text-[12px] text-amber-700 dark:text-amber-400">{campus.split(" (")[0]} is a separate university from SRMIST with its own regulations – check its attendance rule.</p>}
          </>
        )}
      </div>
    </div>
  );
}
