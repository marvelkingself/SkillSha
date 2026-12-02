"use client";

import { useState } from "react";
import { attendanceStats } from "@/lib/tools/academicMath";

const input = "w-full rounded-xl border border-white/30 bg-white/15 px-4 py-3 text-[16px] text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/60";
const intOk = (s: string) => /^\d+$/.test(s.trim());
const STATUS = {
  safe: { label: "Safe", ring: "#10b981", chip: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" },
  near: { label: "Near target", ring: "#f59e0b", chip: "bg-amber-500/10 text-amber-700 dark:text-amber-400" },
  below: { label: "Below target", ring: "#ef4444", chip: "bg-red-500/10 text-red-700 dark:text-red-400" },
};

/** Ring-gauge attendance dashboard with a what-if simulator (Sathyabama, 80% default). */
export default function RingAttendanceCalculator({ defaultTarget = 80, college = "Sathyabama" }: { defaultTarget?: number; college?: string }) {
  const [total, setTotal] = useState("");
  const [attended, setAttended] = useState("");
  const [target, setTarget] = useState(String(defaultTarget));
  const [plan, setPlan] = useState(0); // + attend next N, − miss next N

  let error = "";
  if (total || attended) {
    if (!intOk(total) || !intOk(attended)) error = "Enter whole numbers of classes (no decimals or negatives).";
    else if (Number(total) === 0) error = "Total classes conducted must be at least 1.";
    else if (Number(attended) > Number(total)) error = "Classes attended cannot be more than classes conducted.";
  }
  const t = Number(target);
  if (!error && (!Number.isFinite(t) || t <= 0 || t > 100)) error = "Target must be between 1 and 100%.";
  const ready = !error && intOk(total) && intOk(attended);
  const T = Number(total), A = Number(attended);
  const s = ready ? attendanceStats(A, T, t) : null;
  const st = s ? STATUS[s.status] : null;
  const simT = T + Math.abs(plan), simA = A + (plan > 0 ? plan : 0);
  const simPct = ready ? (simA / simT) * 100 : 0;
  const R = 54, C = 2 * Math.PI * R;

  return (
    <div className="max-w-4xl mx-auto grid gap-5 md:grid-cols-[1fr_1.15fr]">
      <div className="rounded-3xl p-6 sm:p-7 text-white bg-gradient-to-br from-rose-500 via-fuchsia-600 to-indigo-600 shadow-xl">
        <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider opacity-90">
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">fact_check</span>{college} attendance
        </div>
        <div className="mt-5 space-y-4">
          <label className="block text-[13px] font-bold">Total classes conducted
            <input inputMode="numeric" value={total} onChange={(e) => { setTotal(e.target.value); setPlan(0); }} placeholder="e.g. 90" className={`${input} mt-1.5`} />
          </label>
          <label className="block text-[13px] font-bold">Classes attended
            <input inputMode="numeric" value={attended} onChange={(e) => { setAttended(e.target.value); setPlan(0); }} placeholder="e.g. 70" className={`${input} mt-1.5`} />
          </label>
          <label className="block text-[13px] font-bold">Required attendance %
            <input inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} className={`${input} mt-1.5`} />
          </label>
        </div>
        {error && <p role="alert" className="mt-3 text-[13px] font-semibold bg-white/20 rounded-lg px-3 py-2">{error}</p>}
        <div className="mt-5 flex gap-2">
          <button type="button" onClick={() => { setTotal("90"); setAttended("70"); setTarget(String(defaultTarget)); setPlan(0); }} className="px-4 py-2.5 rounded-xl text-[14px] font-bold bg-white/20 hover:bg-white/30">Try example</button>
          <button type="button" onClick={() => { setTotal(""); setAttended(""); setTarget(String(defaultTarget)); setPlan(0); }} className="px-4 py-2.5 rounded-xl text-[14px] font-bold bg-white text-fuchsia-700">Reset</button>
        </div>
      </div>

      <div className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 p-6 sm:p-7" aria-live="polite">
        {s && st ? (
          <>
            <div className="flex items-center gap-5">
              <svg viewBox="0 0 128 128" className="w-32 h-32 shrink-0" role="img" aria-label={`Attendance ${s.pct.toFixed(1)} percent`}>
                <circle cx="64" cy="64" r={R} fill="none" stroke="currentColor" strokeWidth="12" className="text-zinc-100 dark:text-white/10" />
                <circle cx="64" cy="64" r={R} fill="none" stroke={st.ring} strokeWidth="12" strokeLinecap="round" strokeDasharray={`${(Math.min(100, s.pct) / 100) * C} ${C}`} transform="rotate(-90 64 64)" style={{ transition: "stroke-dasharray .5s" }} />
                <line x1="64" y1="4" x2="64" y2="18" stroke="currentColor" strokeWidth="2.5" className="text-zinc-900 dark:text-white" transform={`rotate(${(t / 100) * 360} 64 64)`} />
                <text x="64" y="62" textAnchor="middle" className="fill-zinc-900 dark:fill-white" fontSize="22" fontWeight="700">{s.pct.toFixed(1)}%</text>
                <text x="64" y="80" textAnchor="middle" className="fill-zinc-500" fontSize="10">target {t}%</text>
              </svg>
              <div>
                <span className={`inline-block px-3 py-1 rounded-full text-[13px] font-bold ${st.chip}`}>{st.label}</span>
                <p className="mt-2 text-[15px] text-zinc-700 dark:text-zinc-300">
                  {s.status === "below"
                    ? Number.isFinite(s.need) ? <>Attend the next <b>{s.need}</b> classes in a row to reach {t}%.</> : <>A {t}% target is no longer reachable because classes have been missed.</>
                    : <>You can miss <b>{s.canMiss}</b> more class{s.canMiss === 1 ? "" : "es"} and still stay at or above {t}%.</>}
                </p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
              {[["Conducted", T], ["Attended", A], ["Missed", s.missed]].map(([k, v]) => (
                <div key={k as string} className="rounded-2xl bg-zinc-50 dark:bg-white/5 p-3"><div className="text-[12px] text-zinc-500 font-semibold">{k}</div><div className="text-xl font-bold">{v}</div></div>
              ))}
            </div>
            <div className="mt-6">
              <label htmlFor="sim" className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">What if I {plan >= 0 ? `attend the next ${plan}` : `miss the next ${-plan}`} classes?</label>
              <input id="sim" type="range" min={-30} max={30} value={plan} onChange={(e) => setPlan(Number(e.target.value))} className="w-full mt-2 accent-fuchsia-600" />
              <div className="flex justify-between text-[11px] text-zinc-500"><span>miss 30</span><span>now</span><span>attend 30</span></div>
              <div className="mt-2 text-[14px]">Projected: <b className={simPct >= t ? "text-emerald-600" : "text-red-600"}>{simPct.toFixed(2)}%</b> ({simA}/{simT})</div>
            </div>
            <div className="mt-5 rounded-2xl border border-zinc-200 dark:border-white/10 p-4 text-[13px] text-zinc-700 dark:text-zinc-300 space-y-1">
              <div className="font-bold text-zinc-900 dark:text-white">Calculation</div>
              <div>Attendance = {A} ÷ {T} × 100 = {s.pct.toFixed(2)}%</div>
              {s.status === "below" && Number.isFinite(s.need) && <div>Classes needed x: ({A} + x) ÷ ({T} + x) ≥ {t}% → x = ⌈({t / 100} × {T} − {A}) ÷ (1 − {t / 100})⌉ = {s.need}</div>}
              {s.status !== "below" && <div>Classes you can miss y: {A} ÷ ({T} + y) ≥ {t}% → y = ⌊{A} ÷ {t / 100} − {T}⌋ = {s.canMiss}</div>}
            </div>
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center text-zinc-500 py-10">
            <span className="material-symbols-outlined text-[48px] text-fuchsia-500" aria-hidden="true">donut_large</span>
            <p className="mt-2 text-[14px]">Enter your classes to see the attendance ring, safe bunks and a what-if planner.</p>
          </div>
        )}
      </div>
    </div>
  );
}
