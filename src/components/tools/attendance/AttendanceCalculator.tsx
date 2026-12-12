"use client";

import { useMemo, useState } from "react";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const inp = "mt-1.5 w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-[16px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const btn = "px-4 py-2 rounded-xl text-[14px] font-bold transition-colors";
const intOk = (s: string) => /^\d+$/.test(s.trim());
const p2 = (n: number) => (Math.round(n * 100) / 100).toFixed(2);

/** Generic attendance calculator: bunk budget, classes needed, shortage and what-if projections. */
export default function AttendanceCalculator() {
  const [total, setTotal] = useState("");
  const [attended, setAttended] = useState("");
  const [target, setTarget] = useState("75");
  const [attendNext, setAttendNext] = useState(0);
  const [missNext, setMissNext] = useState(0);
  const [copied, setCopied] = useState(false);

  const res = useMemo(() => {
    if (!total && !attended) return null;
    if (!intOk(total) || !intOk(attended)) return { error: "Enter whole numbers of classes – no decimals, letters or negative numbers." };
    const T = Number(total), A = Number(attended), tp = Number(target);
    if (T === 0) return { error: "Total classes must be at least 1." };
    if (A > T) return { error: "Classes attended cannot be more than total classes held." };
    if (!Number.isFinite(tp) || tp <= 0 || tp >= 100) return { error: "Target must be a percentage between 1 and 99." };
    const t = tp / 100;
    const pct = (A / T) * 100;
    const canMiss = Math.max(0, Math.floor(A / t - T + 1e-9));
    const need = Math.max(0, Math.ceil((t * T - A) / (1 - t) - 1e-9));
    const shortage = Math.max(0, Math.ceil(t * T - A - 1e-9));
    const projT = T + attendNext + missNext, projA = A + attendNext;
    const proj = (projA / projT) * 100;
    return { T, A, tp, pct, canMiss, need, shortage, projT, projA, proj };
  }, [total, attended, target, attendNext, missNext]);

  const ok = res && !("error" in res) ? res : null;
  const summary = ok
    ? `Attendance: ${ok.A}/${ok.T} = ${p2(ok.pct)}% (target ${ok.tp}%). ` +
      (ok.need > 0 ? `Attend the next ${ok.need} classes in a row to reach ${ok.tp}%. Shortage today: ${ok.shortage} classes.` : `You can miss ${ok.canMiss} more classes and stay at or above ${ok.tp}%.`) +
      ` – Skillsha Attendance Calculator`
    : "";
  const copy = async () => { try { await navigator.clipboard.writeText(summary); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} };
  const reset = () => { setTotal(""); setAttended(""); setTarget("75"); setAttendNext(0); setMissNext(0); };
  const above = ok ? ok.pct >= ok.tp : false;

  const Stepper = ({ label, v, set }: { label: string; v: number; set: (n: number) => void }) => (
    <div>
      <div className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">{label}</div>
      <div className="mt-1.5 flex items-center gap-2">
        <button type="button" aria-label={`Decrease ${label}`} onClick={() => set(Math.max(0, v - 1))} className={`${btn} border border-zinc-300 dark:border-white/15`}>−</button>
        <input type="number" min={0} inputMode="numeric" aria-label={label} value={v} onChange={(e) => set(Math.max(0, Math.floor(Number(e.target.value) || 0)))} className={`${inp} mt-0 text-center w-24`} />
        <button type="button" aria-label={`Increase ${label}`} onClick={() => set(v + 1)} className={`${btn} border border-zinc-300 dark:border-white/15`}>+</button>
      </div>
    </div>
  );

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.15fr] max-w-5xl mx-auto">
      <div className={`${card} p-5 sm:p-7`}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Total classes held so far
            <input className={inp} inputMode="numeric" placeholder="e.g. 80" value={total} onChange={(e) => setTotal(e.target.value)} />
          </label>
          <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Classes you attended
            <input className={inp} inputMode="numeric" placeholder="e.g. 56" value={attended} onChange={(e) => setAttended(e.target.value)} />
          </label>
        </div>
        <div className="mt-4">
          <div className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Target attendance (%)</div>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {["65", "75", "80", "85"].map((x) => (
              <button key={x} type="button" aria-pressed={target === x} onClick={() => setTarget(x)} className={`${btn} border ${target === x ? "bg-brand-orange text-white border-brand-orange" : "border-zinc-300 dark:border-white/15"}`}>{x}%</button>
            ))}
            <input aria-label="Custom target percentage" className={`${inp} mt-0 w-24`} inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} />
          </div>
        </div>
        {res && "error" in res && <p role="alert" className="mt-4 text-[13px] font-semibold text-red-600">{res.error}</p>}
        <div className="mt-6 pt-5 border-t border-zinc-200 dark:border-white/10">
          <div className="text-[13px] font-bold uppercase tracking-wider text-zinc-500 mb-3">What if…?</div>
          <div className="grid gap-4 sm:grid-cols-2">
            {Stepper({ label: "Classes I will attend", v: attendNext, set: setAttendNext })}
            {Stepper({ label: "Classes I will miss", v: missNext, set: setMissNext })}
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <button type="button" onClick={copy} disabled={!ok} className={`${btn} bg-brand-orange text-white disabled:opacity-50`}>{copied ? "Copied!" : "Copy result"}</button>
          <button type="button" onClick={reset} className={`${btn} border border-zinc-300 dark:border-white/15`}>Reset</button>
        </div>
      </div>

      <div className={`${card} p-5 sm:p-7`} aria-live="polite">
        {!ok ? (
          <div className="h-full flex flex-col items-center justify-center text-center text-zinc-500 py-10">
            <div className="text-5xl font-black text-zinc-200 dark:text-white/10">--%</div>
            <p className="mt-3 text-[14px]">Enter classes held and attended to see how many you can miss.</p>
          </div>
        ) : (
          <>
            <div className="flex items-end justify-between gap-3">
              <div>
                <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">Current attendance</div>
                <div className={`text-5xl font-black ${above ? "text-emerald-600" : "text-red-600"}`}>{p2(ok.pct)}%</div>
              </div>
              <span className={`px-3 py-1 rounded-full text-[12px] font-bold ${above ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : "bg-red-500/10 text-red-600"}`}>{above ? "Safe" : "Below target"}</span>
            </div>
            <div className="relative mt-4 h-3 rounded-full bg-zinc-100 dark:bg-white/10" aria-hidden="true">
              <div className={`h-3 rounded-full ${above ? "bg-emerald-500" : "bg-red-500"}`} style={{ width: `${Math.min(100, ok.pct)}%` }} />
              <div className="absolute -top-1 h-5 w-0.5 bg-zinc-900 dark:bg-white" style={{ left: `${ok.tp}%` }} />
            </div>
            <div className="mt-1 text-[11px] text-zinc-500" style={{ paddingLeft: `calc(${ok.tp}% - 18px)` }}>target {ok.tp}%</div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {[["Can miss", ok.canMiss, "text-emerald-600"], ["Must attend", ok.need, "text-brand-orange"], ["Shortage", ok.shortage, "text-red-600"]].map(([k, v, cl]) => (
                <div key={k as string} className="rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-3 text-center">
                  <div className={`text-3xl font-black ${cl}`}>{v}</div>
                  <div className="text-[12px] font-bold text-zinc-500 mt-0.5">{k} classes</div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[15px] text-zinc-800 dark:text-zinc-200">
              {ok.need > 0
                ? <>You need to attend the next <b>{ok.need}</b> classes in a row to reach {ok.tp}% ({ok.A + ok.need}/{ok.T + ok.need}).</>
                : ok.canMiss > 0
                  ? <>You can miss the next <b>{ok.canMiss}</b> classes and still be at {p2((ok.A / (ok.T + ok.canMiss)) * 100)}% ({ok.A}/{ok.T + ok.canMiss}).</>
                  : <>You are exactly at the edge – missing even one more class takes you below {ok.tp}%.</>}
            </p>

            <div className="mt-5 rounded-2xl border border-zinc-200 dark:border-white/10 p-4">
              <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">Projection after +{attendNext} attended, +{missNext} missed</div>
              <div className={`text-2xl font-black mt-1 ${ok.proj >= ok.tp ? "text-emerald-600" : "text-red-600"}`}>{p2(ok.proj)}%</div>
              <div className="text-[13px] text-zinc-600 dark:text-zinc-400">{ok.projA} attended of {ok.projT} classes</div>
            </div>

            <details className="mt-4 text-[13px] text-zinc-600 dark:text-zinc-400">
              <summary className="cursor-pointer font-bold text-zinc-800 dark:text-zinc-200">Show the working</summary>
              <ul className="mt-2 space-y-1 font-mono text-[12px]">
                <li>Attendance = {ok.A} ÷ {ok.T} × 100 = {p2(ok.pct)}%</li>
                <li>Can miss = ⌊{ok.A} ÷ {ok.tp / 100} − {ok.T}⌋ = ⌊{p2(ok.A / (ok.tp / 100) - ok.T)}⌋ → {ok.canMiss}</li>
                <li>Must attend = ⌈({ok.tp / 100} × {ok.T} − {ok.A}) ÷ (1 − {ok.tp / 100})⌉ = ⌈{p2(((ok.tp / 100) * ok.T - ok.A) / (1 - ok.tp / 100))}⌉ → {ok.need}</li>
                <li>Shortage = ⌈{ok.tp / 100} × {ok.T} − {ok.A}⌉ → {ok.shortage}</li>
              </ul>
            </details>
          </>
        )}
      </div>
    </div>
  );
}
