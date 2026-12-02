"use client";

import { useState } from "react";
import { attendanceStats } from "@/lib/tools/academicMath";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const input = "w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-4 py-3 text-[16px] text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/40";

const STATUS = {
  safe: { label: "Safe Attendance", cls: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30", bar: "bg-emerald-500" },
  near: { label: "Attendance Near Target", cls: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30", bar: "bg-amber-500" },
  below: { label: "Attendance Below Target", cls: "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/30", bar: "bg-red-500" },
};

function intOk(s: string) { return /^\d+$/.test(s.trim()); }

export default function JntuaAttendanceCalculator() {
  const [total, setTotal] = useState("");
  const [attended, setAttended] = useState("");
  const [target, setTarget] = useState("75");

  let error = "";
  if (total || attended) {
    if (!intOk(total) || !intOk(attended)) error = "Enter whole numbers of classes (no decimals or negatives).";
    else if (Number(total) === 0) error = "Total classes conducted must be at least 1.";
    else if (Number(attended) > Number(total)) error = "Classes attended cannot be more than classes conducted.";
  }
  const t = Number(target);
  if (!error && (!Number.isFinite(t) || t <= 0 || t > 100)) error = "Target must be between 1 and 100%.";
  const ready = !error && intOk(total) && intOk(attended);
  const s = ready ? attendanceStats(Number(attended), Number(total), t) : null;
  const st = s ? STATUS[s.status] : null;

  return (
    <div className={`${card} p-5 sm:p-8 max-w-3xl mx-auto`}>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Classes conducted
          <input inputMode="numeric" value={total} onChange={(e) => setTotal(e.target.value)} placeholder="e.g. 120" className={`${input} mt-1.5`} />
        </label>
        <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Classes attended
          <input inputMode="numeric" value={attended} onChange={(e) => setAttended(e.target.value)} placeholder="e.g. 84" className={`${input} mt-1.5`} />
        </label>
        <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Target %
          <input inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} className={`${input} mt-1.5`} />
        </label>
      </div>
      {error && <p role="alert" className="mt-3 text-[13px] text-red-600 font-semibold">{error}</p>}

      <div className="mt-6" aria-live="polite">
        {s && st ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="text-[13px] font-bold uppercase tracking-wider text-zinc-500">Current attendance</div>
                <div className="text-5xl font-bold text-zinc-900 dark:text-white">{s.pct.toFixed(2)}%</div>
              </div>
              <span className={`px-3 py-1.5 rounded-full border text-[13px] font-bold ${st.cls}`}>{st.label}</span>
            </div>
            <div className="relative h-3 rounded-full bg-zinc-200 dark:bg-white/10 overflow-hidden" role="progressbar" aria-valuenow={Math.round(s.pct)} aria-valuemin={0} aria-valuemax={100} aria-label="Attendance progress">
              <div className={`h-full ${st.bar} transition-all`} style={{ width: `${Math.min(100, s.pct)}%` }} />
              <div className="absolute top-0 h-full w-0.5 bg-zinc-900 dark:bg-white" style={{ left: `${t}%` }} title={`Target ${t}%`} />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              {[
                ["Classes missed", s.missed],
                ["Target", `${t}%`],
                [s.status === "below" ? "Attend next (in a row)" : "Can still miss", s.status === "below" ? (Number.isFinite(s.need) ? s.need : "Not reachable") : (Number.isFinite(s.canMiss) ? s.canMiss : "∞")],
                ["Total after plan", s.status === "below" && Number.isFinite(s.need) ? Number(total) + s.need : Number(total) + (Number.isFinite(s.canMiss) ? s.canMiss : 0)],
              ].map(([k, val]) => (
                <div key={String(k)} className="rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-3">
                  <div className="text-[12px] font-semibold text-zinc-500">{k}</div>
                  <div className="text-xl font-bold text-zinc-900 dark:text-white">{val}</div>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-zinc-200 dark:border-white/10 p-4 text-[14px] text-zinc-700 dark:text-zinc-300 space-y-1.5">
              <div className="font-bold text-zinc-900 dark:text-white">Breakdown</div>
              <div>Attendance = {attended} ÷ {total} × 100 = <b>{s.pct.toFixed(2)}%</b></div>
              {s.status === "below" ? (
                Number.isFinite(s.need)
                  ? <div>To reach {t}%: attend the next <b>{s.need}</b> classes without missing → ({attended} + {s.need}) ÷ ({total} + {s.need}) = {(((Number(attended) + s.need) / (Number(total) + s.need)) * 100).toFixed(2)}%</div>
                  : <div>A 100% target can only be met if no class has been missed.</div>
              ) : (
                <div>You can miss up to <b>{s.canMiss}</b> more classes in a row and stay at or above {t}% → {attended} ÷ ({total} + {s.canMiss}) = {((Number(attended) / (Number(total) + s.canMiss)) * 100).toFixed(2)}%</div>
              )}
            </div>
          </div>
        ) : !error ? <p className="text-[14px] text-zinc-500">Enter classes conducted and attended to see your status.</p> : null}
      </div>

      <div className="mt-5 flex gap-3">
        <button type="button" onClick={() => { setTotal("120"); setAttended("84"); setTarget("75"); }} className="px-4 py-2.5 rounded-xl text-[14px] font-bold border border-zinc-300 dark:border-white/15 hover:border-brand-orange/50">Try example</button>
        <button type="button" onClick={() => { setTotal(""); setAttended(""); setTarget("75"); }} className="px-4 py-2.5 rounded-xl text-[14px] font-bold bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">Reset</button>
      </div>
      <p className="mt-5 text-[12px] text-zinc-500">“Near target” means within 5 percentage points above your target. Your college’s attendance register is the official record.</p>
    </div>
  );
}
