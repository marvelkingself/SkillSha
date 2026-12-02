"use client";

import { useState } from "react";
import { attendanceStats } from "@/lib/tools/academicMath";

const input = "w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-4 py-3 text-[18px] font-semibold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const STATUS = {
  safe: { label: "Safe Attendance", color: "#10b981", cls: "text-emerald-600" },
  near: { label: "Near Attendance Target", color: "#f59e0b", cls: "text-amber-600" },
  below: { label: "Below Attendance Target", color: "#ef4444", cls: "text-red-600" },
};
const isInt = (s: string) => /^\d+$/.test(s.trim());

function Gauge({ pct, target, color }: { pct: number; target: number; color: string }) {
  const r = 70, c = Math.PI * r; // half circle
  const v = Math.max(0, Math.min(100, pct));
  const ang = Math.PI * (1 - target / 100);
  return (
    <svg viewBox="0 0 180 105" className="w-full max-w-[260px]" role="img" aria-label={`Attendance ${v.toFixed(1)} percent, target ${target} percent`}>
      <path d="M20 95 A70 70 0 0 1 160 95" fill="none" strokeWidth="16" className="stroke-zinc-200 dark:stroke-white/10" strokeLinecap="round" />
      <path d="M20 95 A70 70 0 0 1 160 95" fill="none" strokeWidth="16" stroke={color} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v / 100)} style={{ transition: "stroke-dashoffset .5s ease" }} />
      <line x1={90 + 58 * Math.cos(ang)} y1={95 - 58 * Math.sin(ang)} x2={90 + 82 * Math.cos(ang)} y2={95 - 82 * Math.sin(ang)} stroke="currentColor" strokeWidth="2.5" className="text-zinc-800 dark:text-white" />
      <text x="90" y="85" textAnchor="middle" fontSize="26" fontWeight="800" className="fill-zinc-900 dark:fill-white">{v.toFixed(1)}%</text>
    </svg>
  );
}

export default function LpuAttendanceCalculator() {
  const [total, setTotal] = useState("");
  const [att, setAtt] = useState("");
  const [target, setTarget] = useState("75");

  let error = "";
  if (total || att) {
    if (!isInt(total) || !isInt(att)) error = "Use whole numbers only (no decimals, letters or negatives).";
    else if (Number(total) === 0) error = "Total classes must be at least 1.";
    else if (Number(att) > Number(total)) error = "Attended classes cannot exceed total classes.";
  }
  const t = Number(target);
  if (!error && (target.trim() === "" || !Number.isFinite(t) || t <= 0 || t > 100)) error = "Target must be more than 0 and at most 100%.";
  const s = !error && isInt(total) && isInt(att) ? attendanceStats(Number(att), Number(total), t) : null;
  const st = s ? STATUS[s.status] : null;
  const T = Number(total), A = Number(att);

  return (
    <div className="max-w-5xl mx-auto grid lg:grid-cols-[340px_1fr] gap-5">
      <div className="rounded-3xl p-6 bg-gradient-to-br from-orange-500 to-red-600 text-white shadow-lg">
        <h2 className="text-[17px] font-bold mb-4 flex items-center gap-2"><span className="material-symbols-outlined" aria-hidden="true">tune</span> Your attendance</h2>
        <div className="space-y-4">
          <label className="block text-[13px] font-semibold text-white/90">Total classes delivered
            <input inputMode="numeric" value={total} onChange={(e) => setTotal(e.target.value)} placeholder="e.g. 90" className={`${input} mt-1.5`} />
          </label>
          <label className="block text-[13px] font-semibold text-white/90">Classes attended
            <input inputMode="numeric" value={att} onChange={(e) => setAtt(e.target.value)} placeholder="e.g. 64" className={`${input} mt-1.5`} />
          </label>
          <label className="block text-[13px] font-semibold text-white/90">Required attendance %
            <input inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} className={`${input} mt-1.5`} />
          </label>
        </div>
        {error && <p role="alert" className="mt-3 text-[13px] font-semibold bg-white/15 rounded-lg p-2">{error}</p>}
        <div className="mt-5 flex gap-2">
          <button type="button" onClick={() => { setTotal("90"); setAtt("64"); setTarget("75"); }} className="flex-1 py-2.5 rounded-xl text-[14px] font-bold bg-white/15 hover:bg-white/25">Example</button>
          <button type="button" onClick={() => { setTotal(""); setAtt(""); setTarget("75"); }} className="flex-1 py-2.5 rounded-xl text-[14px] font-bold bg-white text-red-600">Reset</button>
        </div>
      </div>

      <div className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 p-6" aria-live="polite">
        {s && st ? (
          <>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Gauge pct={s.pct} target={t} color={st.color} />
              <div className="text-center sm:text-left">
                <div className={`text-2xl font-bold ${st.cls}`}>{st.label}</div>
                <p className="mt-1 text-[14px] text-zinc-600 dark:text-zinc-400">Target {t}% · marker shows the target on the gauge</p>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                ["Attended", A, "check_circle", "text-emerald-600"],
                ["Missed", s.missed, "cancel", "text-red-600"],
                ["Can still miss", Number.isFinite(s.canMiss) ? s.canMiss : "∞", "event_busy", "text-amber-600"],
                ["Must attend (in a row)", Number.isFinite(s.need) ? s.need : "Not reachable", "trending_up", "text-blue-600"],
              ].map(([k, val, ic, c]) => (
                <div key={String(k)} className="rounded-2xl border border-zinc-200 dark:border-white/10 p-4 hover:-translate-y-0.5 transition">
                  <span className={`material-symbols-outlined ${c}`} aria-hidden="true">{ic}</span>
                  <div className="mt-1 text-2xl font-bold text-zinc-900 dark:text-white">{val}</div>
                  <div className="text-[12px] font-semibold text-zinc-500">{k}</div>
                </div>
              ))}
            </div>
            <div className="mt-5">
              <div className="flex justify-between text-[12px] font-semibold text-zinc-500 mb-1"><span>0%</span><span>Target {t}%</span><span>100%</span></div>
              <div className="relative h-3 rounded-full bg-zinc-200 dark:bg-white/10 overflow-hidden" role="progressbar" aria-valuenow={Math.round(s.pct)} aria-valuemin={0} aria-valuemax={100} aria-label="Attendance progress">
                <div className="h-full transition-all" style={{ width: `${Math.min(100, s.pct)}%`, background: st.color }} />
                <div className="absolute top-0 h-full w-0.5 bg-zinc-900 dark:bg-white" style={{ left: `${t}%` }} />
              </div>
            </div>
            <div className="mt-5 p-4 rounded-2xl bg-zinc-50 dark:bg-white/5 text-[14px] text-zinc-700 dark:text-zinc-300 space-y-1">
              <div className="font-bold text-zinc-900 dark:text-white">Calculation</div>
              <div>Attendance = {A} ÷ {T} × 100 = <b>{s.pct.toFixed(2)}%</b></div>
              {s.status === "below"
                ? Number.isFinite(s.need)
                  ? <div>Need ⌈({t / 100} × {T} − {A}) ÷ {(1 - t / 100).toFixed(2)}⌉ = <b>{s.need}</b> classes in a row → ({A + s.need}) ÷ ({T + s.need}) = {(((A + s.need) / (T + s.need)) * 100).toFixed(2)}%</div>
                  : <div>A 100% target can’t be reached once a class is missed.</div>
                : <div>Can miss ⌊{A} ÷ {t / 100} − {T}⌋ = <b>{s.canMiss}</b> → {A} ÷ {T + s.canMiss} = {((A / (T + s.canMiss)) * 100).toFixed(2)}%</div>}
            </div>
          </>
        ) : (
          <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center text-zinc-500">
            <span className="material-symbols-outlined text-[48px] text-zinc-300" aria-hidden="true">monitoring</span>
            <p className="mt-2 text-[14px]">Enter your classes to see your attendance dashboard.</p>
          </div>
        )}
      </div>
    </div>
  );
}
