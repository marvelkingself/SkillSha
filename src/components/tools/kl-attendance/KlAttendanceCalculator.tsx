"use client";

import { useMemo, useState } from "react";

type Subject = { id: number; name: string; attended: string; total: string };

const toNum = (v: string) => {
  const n = parseInt(v, 10);
  return Number.isFinite(n) && n >= 0 ? n : 0;
};

/** Classes you must attend consecutively to reach target %. */
function classesNeeded(attended: number, total: number, target: number) {
  if (target >= 100) return attended === total ? 0 : Infinity;
  const t = target / 100;
  const need = Math.ceil((t * total - attended) / (1 - t));
  return Math.max(0, need);
}

/** Classes you can miss and still stay at or above target %. */
function classesSkippable(attended: number, total: number, target: number) {
  if (target <= 0) return Infinity;
  const t = target / 100;
  const skip = Math.floor(attended / t - total);
  return Math.max(0, skip);
}

function analyse(attended: number, total: number, target: number) {
  const pct = total > 0 ? (attended / total) * 100 : 0;
  return {
    pct,
    missed: Math.max(0, total - attended),
    need: classesNeeded(attended, total, target),
    skip: classesSkippable(attended, total, target),
    safe: total > 0 && pct >= target,
  };
}

const inputCls =
  "w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white text-[15px] font-semibold focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange transition";

export default function KlAttendanceCalculator() {
  const [mode, setMode] = useState<"overall" | "subject">("overall");
  const [attended, setAttended] = useState("");
  const [total, setTotal] = useState("");
  const [target, setTarget] = useState("75");
  const [future, setFuture] = useState("");
  const [futureAttend, setFutureAttend] = useState("");
  const [subjects, setSubjects] = useState<Subject[]>([
    { id: 1, name: "Subject 1", attended: "", total: "" },
    { id: 2, name: "Subject 2", attended: "", total: "" },
  ]);

  const tgt = Math.min(100, Math.max(1, toNum(target) || 75));
  const a = toNum(attended);
  const t = toNum(total);
  const invalid = a > t;
  const r = useMemo(() => analyse(a, t, tgt), [a, t, tgt]);

  const fTotal = toNum(future);
  const fAtt = Math.min(toNum(futureAttend), fTotal);
  const projected = t + fTotal > 0 ? ((a + fAtt) / (t + fTotal)) * 100 : 0;

  const subjectRows = subjects.map((s) => {
    const sa = toNum(s.attended);
    const st = toNum(s.total);
    return { ...s, sa, st, bad: sa > st, ...analyse(sa, st, tgt) };
  });
  const sumA = subjectRows.reduce((x, s) => x + (s.bad ? 0 : s.sa), 0);
  const sumT = subjectRows.reduce((x, s) => x + (s.bad ? 0 : s.st), 0);
  const overallFromSubjects = analyse(sumA, sumT, tgt);

  const updateSubject = (id: number, key: keyof Subject, val: string) =>
    setSubjects((prev) => prev.map((s) => (s.id === id ? { ...s, [key]: val } : s)));

  return (
    <div className="max-w-4xl mx-auto">
      {/* Mode switch */}
      <div className="flex p-1 rounded-2xl bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 w-full sm:w-fit mx-auto mb-6">
        {(["overall", "subject"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-[13px] font-bold transition-all ${
              mode === m
                ? "bg-white dark:bg-zinc-900 text-brand-orange shadow-sm"
                : "text-zinc-500 dark:text-zinc-400"
            }`}
          >
            {m === "overall" ? "Overall Attendance" : "Subject-wise"}
          </button>
        ))}
      </div>

      <div className="p-5 sm:p-8 rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-zinc-900/40 shadow-sm">
        {/* Target */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <label htmlFor="kl-target" className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">
            Target attendance
          </label>
          <div className="flex gap-2">
            {["65", "75", "80", "85"].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setTarget(v)}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-bold border transition ${
                  target === v
                    ? "bg-brand-orange text-white border-brand-orange"
                    : "border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                {v}%
              </button>
            ))}
          </div>
          <input
            id="kl-target"
            type="number"
            inputMode="numeric"
            min={1}
            max={100}
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="w-20 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-[13px] font-bold"
            aria-label="Custom target percentage"
          />
        </div>

        {mode === "overall" ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="kl-attended" className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Classes attended
                </label>
                <input id="kl-attended" type="number" inputMode="numeric" min={0} placeholder="e.g. 42"
                  value={attended} onChange={(e) => setAttended(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label htmlFor="kl-total" className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Total classes conducted
                </label>
                <input id="kl-total" type="number" inputMode="numeric" min={0} placeholder="e.g. 60"
                  value={total} onChange={(e) => setTotal(e.target.value)} className={inputCls} />
              </div>
            </div>

            {invalid && (
              <p className="mt-3 text-[13px] font-semibold text-rose-600">
                Attended classes cannot be more than total classes.
              </p>
            )}

            {t > 0 && !invalid && (
              <div className="mt-6 space-y-4" aria-live="polite">
                <div className={`p-5 rounded-2xl border ${r.safe ? "border-emerald-500/30 bg-emerald-500/[0.06]" : "border-rose-500/30 bg-rose-500/[0.06]"}`}>
                  <div className="flex items-end justify-between flex-wrap gap-2">
                    <div>
                      <p className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">Your attendance</p>
                      <p className={`text-4xl sm:text-5xl font-black ${r.safe ? "text-emerald-600" : "text-rose-600"}`}>
                        {r.pct.toFixed(2)}%
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[12px] font-bold text-white ${r.safe ? "bg-emerald-600" : "bg-rose-600"}`}>
                      {r.safe ? `Above ${tgt}% target` : `Below ${tgt}% target`}
                    </span>
                  </div>
                  <div className="mt-4 h-2.5 rounded-full bg-zinc-200 dark:bg-white/10 overflow-hidden relative">
                    <div className={`h-full rounded-full ${r.safe ? "bg-emerald-500" : "bg-rose-500"}`} style={{ width: `${Math.min(100, r.pct)}%` }} />
                    <div className="absolute top-0 bottom-0 w-0.5 bg-zinc-900 dark:bg-white" style={{ left: `${tgt}%` }} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Stat label="Classes missed" value={r.missed} />
                  <Stat label={`Attend to reach ${tgt}%`} value={r.safe ? 0 : r.need} hint={r.safe ? "You're on track" : "consecutive classes"} />
                  <Stat label="Can skip safely" value={r.skip} hint={`and stay ≥ ${tgt}%`} />
                </div>

                <p className="text-[14px] text-zinc-700 dark:text-zinc-300 font-medium">
                  {r.safe
                    ? `You can miss up to ${r.skip} more class${r.skip === 1 ? "" : "es"} and still remain at or above ${tgt}%.`
                    : r.need === Infinity
                    ? `A ${tgt}% target is not reachable once a class has been missed.`
                    : `Attend the next ${r.need} class${r.need === 1 ? "" : "es"} without a break to reach ${tgt}%.`}
                </p>
              </div>
            )}

            {/* Future planner */}
            <div className="mt-8 pt-6 border-t border-dashed border-zinc-200 dark:border-white/10">
              <h3 className="text-[15px] font-bold text-zinc-900 dark:text-white mb-3">Plan upcoming classes</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="kl-future" className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Upcoming classes
                  </label>
                  <input id="kl-future" type="number" inputMode="numeric" min={0} placeholder="e.g. 20"
                    value={future} onChange={(e) => setFuture(e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label htmlFor="kl-future-att" className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Classes you plan to attend
                  </label>
                  <input id="kl-future-att" type="number" inputMode="numeric" min={0} placeholder="e.g. 18"
                    value={futureAttend} onChange={(e) => setFutureAttend(e.target.value)} className={inputCls} />
                </div>
              </div>
              {fTotal > 0 && !invalid && (
                <p className="mt-3 text-[14px] font-semibold text-zinc-800 dark:text-zinc-200">
                  Projected attendance:{" "}
                  <span className={projected >= tgt ? "text-emerald-600" : "text-rose-600"}>{projected.toFixed(2)}%</span>{" "}
                  ({a + fAtt}/{t + fTotal} classes)
                </p>
              )}
            </div>
          </>
        ) : (
          <>
            <div className="space-y-3">
              {subjectRows.map((s) => (
                <div key={s.id} className="p-3 sm:p-4 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50/60 dark:bg-white/[0.02]">
                  <div className="grid grid-cols-2 sm:grid-cols-[1.4fr_1fr_1fr_auto] gap-2 items-center">
                    <input aria-label="Subject name" value={s.name} onChange={(e) => updateSubject(s.id, "name", e.target.value)}
                      className={`${inputCls} col-span-2 sm:col-span-1 py-2.5`} />
                    <input aria-label={`${s.name} attended`} type="number" inputMode="numeric" min={0} placeholder="Attended"
                      value={s.attended} onChange={(e) => updateSubject(s.id, "attended", e.target.value)} className={`${inputCls} py-2.5`} />
                    <input aria-label={`${s.name} total`} type="number" inputMode="numeric" min={0} placeholder="Total"
                      value={s.total} onChange={(e) => updateSubject(s.id, "total", e.target.value)} className={`${inputCls} py-2.5`} />
                    <button type="button" aria-label={`Remove ${s.name}`}
                      onClick={() => setSubjects((p) => p.filter((x) => x.id !== s.id))}
                      className="col-span-2 sm:col-span-1 px-3 py-2 rounded-xl text-[12px] font-bold text-rose-600 border border-rose-500/20 hover:bg-rose-500/10">
                      Remove
                    </button>
                  </div>
                  {s.bad ? (
                    <p className="mt-2 text-[12px] font-semibold text-rose-600">Attended cannot exceed total.</p>
                  ) : s.st > 0 ? (
                    <p className="mt-2 text-[12.5px] font-semibold text-zinc-600 dark:text-zinc-300">
                      <span className={s.safe ? "text-emerald-600" : "text-rose-600"}>{s.pct.toFixed(2)}%</span>
                      {" · "}
                      {s.safe ? `Can skip ${s.skip}` : s.need === Infinity ? "Target unreachable" : `Attend ${s.need} more to reach ${tgt}%`}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
            <button type="button"
              onClick={() => setSubjects((p) => [...p, { id: Date.now(), name: `Subject ${p.length + 1}`, attended: "", total: "" }])}
              className="mt-4 w-full sm:w-auto px-5 py-2.5 rounded-xl text-[13px] font-bold border border-brand-orange/40 text-brand-orange hover:bg-brand-orange/10">
              + Add subject
            </button>

            {sumT > 0 && (
              <div className={`mt-6 p-5 rounded-2xl border ${overallFromSubjects.safe ? "border-emerald-500/30 bg-emerald-500/[0.06]" : "border-rose-500/30 bg-rose-500/[0.06]"}`} aria-live="polite">
                <p className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">Combined attendance</p>
                <p className={`text-4xl font-black ${overallFromSubjects.safe ? "text-emerald-600" : "text-rose-600"}`}>
                  {overallFromSubjects.pct.toFixed(2)}%
                </p>
                <p className="text-[13px] text-zinc-600 dark:text-zinc-300 mt-1">
                  {sumA}/{sumT} classes across {subjectRows.filter((s) => s.st > 0 && !s.bad).length} subjects
                </p>
              </div>
            )}
          </>
        )}

        <button type="button"
          onClick={() => { setAttended(""); setTotal(""); setFuture(""); setFutureAttend(""); setTarget("75");
            setSubjects([{ id: 1, name: "Subject 1", attended: "", total: "" }, { id: 2, name: "Subject 2", attended: "", total: "" }]); }}
          className="mt-6 text-[12px] font-bold text-zinc-500 hover:text-brand-orange underline underline-offset-4">
          Reset calculator
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value, hint }: { label: string; value: number; hint?: string }) {
  return (
    <div className="p-4 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900/60">
      <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">{label}</p>
      <p className="text-2xl font-black text-zinc-900 dark:text-white mt-1">{value === Infinity ? "—" : value}</p>
      {hint && <p className="text-[11px] text-zinc-500 mt-0.5">{hint}</p>}
    </div>
  );
}
