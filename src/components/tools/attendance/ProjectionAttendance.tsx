"use client";

import { useState } from "react";
import { attendanceStats } from "@/lib/tools/academicMath";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const inp = "mt-1.5 w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-[16px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const intOk = (s: string) => /^\d+$/.test(s.trim());

/** Attendance calculator with a progress bar, shortage figure and a projection chart for the rest of the term. */
export default function ProjectionAttendance({ college = "Amity", defaultTarget = 75 }: { college?: string; defaultTarget?: number }) {
  const [total, setTotal] = useState("");
  const [attended, setAttended] = useState("");
  const [target, setTarget] = useState(String(defaultTarget));
  const [remaining, setRemaining] = useState("");
  const [willAttend, setWillAttend] = useState(0);

  let error = "";
  if (total || attended) {
    if (!intOk(total) || !intOk(attended)) error = "Enter whole numbers of classes (no decimals or negative numbers).";
    else if (Number(total) === 0) error = "Total classes conducted must be at least 1.";
    else if (Number(attended) > Number(total)) error = "Classes attended cannot be more than classes conducted.";
  }
  const t = Number(target);
  if (!error && (!Number.isFinite(t) || t <= 0 || t >= 100)) error = "Target must be more than 0% and less than 100%.";
  if (!error && remaining.trim() !== "" && !intOk(remaining)) error = "Remaining classes must be a whole number.";
  const ready = !error && intOk(total) && intOk(attended);
  const T = Number(total), A = Number(attended), R = intOk(remaining) ? Number(remaining) : 0;
  const s = ready ? attendanceStats(A, T, t) : null;
  const shortage = s ? Math.max(0, Math.ceil((t * T) / 100 - A - 1e-9)) : 0; // classes short at the current count
  const w = Math.min(willAttend, R);
  const projPct = ready && R > 0 ? ((A + w) / (T + R)) * 100 : 0;
  const bestPct = ready && R > 0 ? ((A + R) / (T + R)) * 100 : 0;
  const worstPct = ready && R > 0 ? (A / (T + R)) * 100 : 0;
  const minToAttend = ready && R > 0 ? Math.max(0, Math.ceil((t * (T + R)) / 100 - A - 1e-9)) : 0;
  const reachable = minToAttend <= R;
  const tone = !s ? "" : s.status === "safe" ? "bg-emerald-500" : s.status === "near" ? "bg-amber-500" : "bg-red-500";

  // Projection chart: attendance % after k more classes, attending all vs missing all.
  const N = R > 0 ? R : 20;
  const W = 320, H = 150, P = 24;
  const x = (k: number) => P + (k / N) * (W - 2 * P);
  const y = (p: number) => H - P - (p / 100) * (H - 2 * P);
  const line = (fn: (k: number) => number) => Array.from({ length: N + 1 }, (_, k) => `${k ? "L" : "M"}${x(k).toFixed(1)},${y(fn(k)).toFixed(1)}`).join(" ");

  return (
    <div className="max-w-5xl mx-auto grid gap-5 lg:grid-cols-[1fr_1.2fr]">
      <div className={`${card} p-5 sm:p-7 space-y-4`}>
        <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-brand-orange">
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">school</span>{college} attendance
        </div>
        <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Total classes conducted
          <input inputMode="numeric" value={total} onChange={(e) => setTotal(e.target.value)} placeholder="e.g. 60" className={inp} />
        </label>
        <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Classes attended
          <input inputMode="numeric" value={attended} onChange={(e) => setAttended(e.target.value)} placeholder="e.g. 42" className={inp} />
        </label>
        <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Target attendance %
          <input inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} className={inp} />
          <span className="mt-1 block text-[12px] font-normal text-zinc-500">75% is the default. Use the figure in your own programme&apos;s rules if it is different.</span>
        </label>
        <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Classes left this term (optional)
          <input inputMode="numeric" value={remaining} onChange={(e) => { setRemaining(e.target.value); setWillAttend(intOk(e.target.value) ? Number(e.target.value) : 0); }} placeholder="e.g. 30" className={inp} />
        </label>
        <button type="button" onClick={() => { setTotal(""); setAttended(""); setTarget(String(defaultTarget)); setRemaining(""); setWillAttend(0); }} className="text-[13px] font-bold text-zinc-500 hover:text-brand-orange">Reset</button>
        {error && <p role="alert" className="text-[13px] font-semibold text-red-600">{error}</p>}
      </div>

      <div className="space-y-5" aria-live="polite">
        <div className={`${card} p-5 sm:p-7`}>
          {s ? (
            <>
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">Current attendance</div>
                  <div className="text-5xl font-bold text-zinc-900 dark:text-white">{s.pct.toFixed(2)}%</div>
                </div>
                <div className="text-right text-[13px] text-zinc-500">{A} of {T} classes</div>
              </div>
              <div className="relative mt-4 h-4 rounded-full bg-zinc-100 dark:bg-white/10 overflow-hidden" role="progressbar" aria-valuenow={Math.round(s.pct)} aria-valuemin={0} aria-valuemax={100} aria-label="Attendance">
                <div className={`h-full ${tone}`} style={{ width: `${Math.min(100, s.pct)}%` }} />
                <div className="absolute top-0 bottom-0 w-0.5 bg-zinc-900 dark:bg-white" style={{ left: `${t}%` }} title={`Target ${t}%`} />
              </div>
              <div className="mt-1 text-[12px] text-zinc-500" style={{ paddingLeft: `calc(${Math.min(t, 88)}% - 20px)` }}>target {t}%</div>
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
                <Stat k="Classes needed" v={s.need} d={s.need ? `attend the next ${s.need} in a row` : "already at target"} />
                <Stat k="Can miss" v={s.canMiss} d={s.canMiss ? `and stay at ${t}% or more` : "none right now"} />
                <Stat k="Shortage" v={shortage} d={shortage ? `classes short of ${t}% today` : "no shortage"} />
              </div>
              <p className="mt-4 text-[14px] text-zinc-700 dark:text-zinc-300">
                {s.need > 0
                  ? `You are below ${t}%. Attending the next ${s.need} classes without a break brings you to ${(((A + s.need) / (T + s.need)) * 100).toFixed(2)}%.`
                  : s.canMiss > 0
                    ? `You are above ${t}%. You can miss ${s.canMiss} class${s.canMiss > 1 ? "es" : ""} and still be at ${(((A) / (T + s.canMiss)) * 100).toFixed(2)}%.`
                    : `You are exactly at the edge – missing the next class would take you below ${t}%.`}
              </p>
            </>
          ) : (
            <div className="text-center py-8 text-zinc-500 text-[14px]">
              <span className="material-symbols-outlined text-[40px] text-zinc-300" aria-hidden="true">event_available</span>
              <p className="mt-2">Enter classes conducted and attended to see your attendance.</p>
            </div>
          )}
        </div>

        {s && R > 0 && (
          <div className={`${card} p-5 sm:p-7`}>
            <h3 className="text-[15px] font-bold text-zinc-900 dark:text-white">Projection for the {R} classes left</h3>
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full mt-3" role="img" aria-label={`Attendance ends between ${worstPct.toFixed(1)}% and ${bestPct.toFixed(1)}%`}>
              <line x1={P} x2={W - P} y1={y(t)} y2={y(t)} stroke="#f59e0b" strokeDasharray="4 4" />
              <text x={W - P} y={y(t) - 4} textAnchor="end" fontSize="10" fill="#b45309">{t}%</text>
              <path d={line((k) => ((A + k) / (T + k)) * 100)} fill="none" stroke="#10b981" strokeWidth="2.5" />
              <path d={line((k) => (A / (T + k)) * 100)} fill="none" stroke="#ef4444" strokeWidth="2.5" />
              <path d={line((k) => ((A + Math.round((k * w) / R)) / (T + k)) * 100)} fill="none" stroke="#2563EB" strokeWidth="2.5" strokeDasharray="5 3" />
              <text x={P} y={H - 6} fontSize="10" fill="currentColor" className="text-zinc-500">now</text>
              <text x={W - P} y={H - 6} fontSize="10" textAnchor="end" fill="currentColor" className="text-zinc-500">end of term</text>
            </svg>
            <div className="flex flex-wrap gap-4 text-[12px] font-semibold mt-1">
              <span className="text-emerald-600">● attend all: {bestPct.toFixed(1)}%</span>
              <span className="text-red-600">● miss all: {worstPct.toFixed(1)}%</span>
              <span className="text-brand-orange">● your plan: {projPct.toFixed(1)}%</span>
            </div>
            <label className="block mt-4 text-[13px] font-bold text-zinc-700 dark:text-zinc-300">I plan to attend {w} of the {R} remaining classes
              <input type="range" min={0} max={R} value={w} onChange={(e) => setWillAttend(Number(e.target.value))} className="w-full mt-2 accent-[#2563EB]" />
            </label>
            <p className={`mt-2 text-[14px] font-semibold ${projPct >= t ? "text-emerald-600" : "text-red-600"}`}>
              {reachable ? `You need to attend at least ${minToAttend} of the ${R} remaining classes to finish at ${t}% or more.` : `Even attending all ${R} remaining classes ends at ${bestPct.toFixed(1)}%, below ${t}%. Talk to your faculty or programme office about the shortage.`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ k, v, d }: { k: string; v: number; d: string }) {
  return (
    <div className="rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-3">
      <div className="text-[11.5px] font-bold uppercase tracking-wider text-zinc-500">{k}</div>
      <div className="text-2xl font-bold text-zinc-900 dark:text-white">{v}</div>
      <div className="text-[12px] text-zinc-500">{d}</div>
    </div>
  );
}
