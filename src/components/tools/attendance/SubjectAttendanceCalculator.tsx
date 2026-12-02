"use client";

import { useState } from "react";
import { attendanceStats } from "@/lib/tools/academicMath";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const cell = "w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-2.5 py-2 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const intOk = (s: string) => /^\d+$/.test(s.trim());
const TONE = {
  safe: { label: "Safe", chip: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400", bar: "bg-emerald-500" },
  near: { label: "Near target", chip: "bg-amber-500/10 text-amber-700 dark:text-amber-400", bar: "bg-amber-500" },
  below: { label: "Below target", chip: "bg-red-500/10 text-red-700 dark:text-red-400", bar: "bg-red-500" },
};
type Row = { name: string; total: string; attended: string };
const blank = (n: number): Row[] => Array.from({ length: n }, (_, i) => ({ name: `Subject ${i + 1}`, total: "", attended: "" }));

/** Overall + subject-wise attendance tracker (AKTU, 75% default). */
export default function SubjectAttendanceCalculator({ defaultTarget = 75 }: { defaultTarget?: number }) {
  const [rows, setRows] = useState<Row[]>(blank(1));
  const [target, setTarget] = useState(String(defaultTarget));
  const t = Number(target);
  const tErr = !Number.isFinite(t) || t <= 0 || t > 100 ? "Target must be between 1 and 100%." : "";

  const parsed = rows.map((r) => {
    if (!r.total && !r.attended) return { r, err: "", s: null as ReturnType<typeof attendanceStats> | null };
    if (!intOk(r.total) || !intOk(r.attended)) return { r, err: "Whole numbers only", s: null };
    if (Number(r.total) === 0) return { r, err: "Conducted must be ≥ 1", s: null };
    if (Number(r.attended) > Number(r.total)) return { r, err: "Attended > conducted", s: null };
    return { r, err: "", s: tErr ? null : attendanceStats(Number(r.attended), Number(r.total), t) };
  });
  const valid = parsed.filter((p) => p.s);
  const T = valid.reduce((x, p) => x + Number(p.r.total), 0);
  const A = valid.reduce((x, p) => x + Number(p.r.attended), 0);
  const overall = T > 0 && !tErr ? attendanceStats(A, T, t) : null;
  const set = (i: number, k: keyof Row, v: string) => setRows(rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)));

  return (
    <div className={`${card} p-5 sm:p-8 max-w-4xl mx-auto`}>
      <div className="flex flex-wrap items-end gap-4 justify-between">
        <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Attendance target %
          <input inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} className={`${cell} mt-1.5 w-28 block`} />
        </label>
        <div className="flex gap-2">
          <button type="button" onClick={() => { setRows([{ name: "Engineering Maths", total: "48", attended: "40" }, { name: "Data Structures", total: "42", attended: "29" }, { name: "Digital Electronics", total: "40", attended: "31" }]); setTarget(String(defaultTarget)); }} className="px-4 py-2.5 rounded-xl text-[14px] font-bold border border-zinc-300 dark:border-white/15 hover:border-brand-orange/50">Try example</button>
          <button type="button" onClick={() => { setRows(blank(1)); setTarget(String(defaultTarget)); }} className="px-4 py-2.5 rounded-xl text-[14px] font-bold bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">Reset</button>
        </div>
      </div>
      {tErr && <p role="alert" className="mt-2 text-[13px] font-semibold text-red-600">{tErr}</p>}

      <div className="mt-5 space-y-3">
        <div className="hidden sm:grid grid-cols-[1.4fr_0.8fr_0.8fr_1.4fr_auto] gap-2 text-[12px] font-bold uppercase tracking-wider text-zinc-500 px-1">
          <span>Subject</span><span>Conducted</span><span>Attended</span><span>Status</span><span className="sr-only">Remove</span>
        </div>
        {parsed.map(({ r, err, s }, i) => {
          const tone = s ? TONE[s.status] : null;
          return (
            <div key={i} className="grid grid-cols-2 sm:grid-cols-[1.4fr_0.8fr_0.8fr_1.4fr_auto] gap-2 items-center rounded-2xl sm:rounded-none border sm:border-0 border-zinc-200 dark:border-white/10 p-3 sm:p-0">
              <input aria-label={`Subject ${i + 1} name`} value={r.name} onChange={(e) => set(i, "name", e.target.value)} className={`${cell} col-span-2 sm:col-span-1`} />
              <input aria-label={`${r.name} classes conducted`} inputMode="numeric" placeholder="Conducted" value={r.total} onChange={(e) => set(i, "total", e.target.value)} className={cell} />
              <input aria-label={`${r.name} classes attended`} inputMode="numeric" placeholder="Attended" value={r.attended} onChange={(e) => set(i, "attended", e.target.value)} className={cell} />
              <div className="col-span-2 sm:col-span-1 text-[13px]">
                {err ? <span className="text-red-600 font-semibold" role="alert">{err}</span> : s && tone ? (
                  <div>
                    <div className="flex items-center gap-2"><b>{s.pct.toFixed(1)}%</b><span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${tone.chip}`}>{tone.label}</span></div>
                    <div className="text-[12px] text-zinc-500">{s.status === "below" ? (Number.isFinite(s.need) ? `Attend next ${s.need}` : "Target unreachable") : `Can miss ${s.canMiss}`}</div>
                  </div>
                ) : <span className="text-zinc-400">—</span>}
              </div>
              <button type="button" onClick={() => setRows(rows.length > 1 ? rows.filter((_, j) => j !== i) : blank(1))} aria-label={`Remove ${r.name}`} className="justify-self-end text-zinc-400 hover:text-red-600">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">delete</span>
              </button>
            </div>
          );
        })}
        <button type="button" onClick={() => setRows([...rows, { name: `Subject ${rows.length + 1}`, total: "", attended: "" }])} className="text-[14px] font-bold text-brand-orange flex items-center gap-1">
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">add_circle</span>Add subject
        </button>
      </div>

      <div className="mt-6 rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-5" aria-live="polite">
        {overall ? (
          <>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">Overall attendance{valid.length > 1 ? ` (${valid.length} subjects)` : ""}</div>
                <div className="text-4xl font-bold text-zinc-900 dark:text-white">{overall.pct.toFixed(2)}%</div>
              </div>
              <span className={`px-3 py-1.5 rounded-full text-[13px] font-bold ${TONE[overall.status].chip}`}>{TONE[overall.status].label}</span>
            </div>
            <div className="relative mt-3 h-3 rounded-full bg-zinc-200 dark:bg-white/10 overflow-hidden" role="progressbar" aria-valuenow={Math.round(overall.pct)} aria-valuemin={0} aria-valuemax={100} aria-label="Overall attendance">
              <div className={`h-full ${TONE[overall.status].bar} transition-all`} style={{ width: `${Math.min(100, overall.pct)}%` }} />
              <div className="absolute top-0 h-full w-0.5 bg-zinc-900 dark:bg-white" style={{ left: `${t}%` }} />
            </div>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              {[["Conducted", T], ["Attended", A], ["Missed", overall.missed], [overall.status === "below" ? "Attend next" : "Can miss", overall.status === "below" ? (Number.isFinite(overall.need) ? overall.need : "—") : overall.canMiss]].map(([k, v]) => (
                <div key={k as string} className="rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 p-2.5"><div className="text-[11px] font-semibold text-zinc-500">{k}</div><div className="text-lg font-bold">{v}</div></div>
              ))}
            </div>
            <p className="mt-3 text-[13px] text-zinc-600 dark:text-zinc-400">Overall = {A} ÷ {T} × 100 = {overall.pct.toFixed(2)}%. Safe = at least 5 points above target; near target = within 5 points above; below = under {t}%.</p>
          </>
        ) : <p className="text-[14px] text-zinc-500">Enter conducted and attended classes for at least one subject.</p>}
      </div>
    </div>
  );
}
