"use client";

import { useEffect, useMemo, useState } from "react";
import { SYLLABUS, buildPlan, type Level, type PaperCode, type Plan, type PlannerInput, type TaskKind } from "@/lib/tools/gatePlanner";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const inp = "mt-1.5 w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const lbl = "block text-[13px] font-bold text-zinc-700 dark:text-zinc-300";
const STORE = "skillsha-gate-planner-v1";
const KIND: Record<TaskKind, { label: string; chip: string; icon: string }> = {
  learn: { label: "Learn", chip: "bg-sky-500/10 text-sky-700 dark:text-sky-400", icon: "menu_book" },
  practice: { label: "Practice", chip: "bg-violet-500/10 text-violet-700 dark:text-violet-400", icon: "edit_note" },
  revise: { label: "Revise", chip: "bg-amber-500/10 text-amber-700 dark:text-amber-400", icon: "autorenew" },
  mock: { label: "Mock", chip: "bg-rose-500/10 text-rose-700 dark:text-rose-400", icon: "timer" },
};
const DAY_NAMES = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"];
const today = () => new Date().toISOString().slice(0, 10);
const fmt = (s: string) => new Date(s + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });

type Saved = { input: PlannerInput; year: string; target: string; done: Record<string, boolean> };

function defaultInput(): PlannerInput {
  const y = new Date().getFullYear();
  const exam = new Date(Date.UTC(new Date().getMonth() >= 1 ? y + 1 : y, 1, 7)).toISOString().slice(0, 10); // early February
  return { paper: "CS", examDate: exam, startDate: today(), hoursPerDay: 4, daysPerWeek: 6, level: "beginner", completed: [], weak: [], mocksPerWeek: 2, revisionShare: 0.2 };
}

export default function GateStudyPlanner() {
  const [input, setInput] = useState<PlannerInput>(defaultInput);
  const [year, setYear] = useState(String(new Date().getFullYear() + 1));
  const [target, setTarget] = useState("");
  const [plan, setPlan] = useState<Plan | null>(null);
  const [error, setError] = useState("");
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [week, setWeek] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const generate = (i: PlannerInput, keepDone = false) => {
    try {
      const p = buildPlan(i);
      setPlan(p); setError("");
      if (!keepDone) setDone({});
      const cur = p.weeks.findIndex((w) => w.start > today()) - 1;
      setWeek(cur >= 0 ? cur : 0);
      return p;
    } catch (e) { setError((e as Error).message); setPlan(null); return null; }
  };

  useEffect(() => {
    try {
      const s: Saved | null = JSON.parse(localStorage.getItem(STORE) || "null");
      if (s?.input) { setInput(s.input); setYear(s.year); setTarget(s.target); setDone(s.done || {}); generate(s.input, true); }
    } catch { /* ignore */ }
    setLoaded(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!loaded || !plan) return;
    try { localStorage.setItem(STORE, JSON.stringify({ input, year, target, done } satisfies Saved)); } catch { /* storage full or blocked */ }
  }, [loaded, plan, input, year, target, done]);

  const subjects = SYLLABUS[input.paper].subjects.map((s) => s.name);
  const set = (p: Partial<PlannerInput>) => setInput((x) => ({ ...x, ...p }));
  const toggleIn = (key: "completed" | "weak", n: string) => {
    const other = key === "completed" ? "weak" : "completed";
    setInput((x) => ({ ...x, [key]: x[key].includes(n) ? x[key].filter((y) => y !== n) : [...x[key], n], [other]: x[other].filter((y) => y !== n) }));
  };

  const stats = useMemo(() => {
    if (!plan) return null;
    const all = plan.weeks.flatMap((w) => w.tasks);
    const doneH = all.filter((t) => done[t.id]).reduce((a, b) => a + b.hours, 0);
    const pending = plan.weeks.filter((w) => w.start <= today()).flatMap((w) => w.tasks).filter((t) => !done[t.id] && new Date(plan.weeks[t.week].start).getTime() + 7 * 86400000 <= Date.now());
    const alloc = Object.entries(plan.perSubject).sort((a, b) => b[1] - a[1]);
    return { pct: plan.totalHours ? (doneH / plan.totalHours) * 100 : 0, doneH, pending, alloc, maxAlloc: alloc[0]?.[1] ?? 1 };
  }, [plan, done]);

  const w = plan?.weeks[week];

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div className={`${card} p-5 sm:p-7`}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className={lbl}>GATE year
            <select value={year} onChange={(e) => setYear(e.target.value)} className={inp}>{[0, 1, 2].map((d) => { const y = String(new Date().getFullYear() + d); return <option key={y}>{y}</option>; })}</select>
          </label>
          <label className={lbl}>Paper
            <select value={input.paper} onChange={(e) => set({ paper: e.target.value as PaperCode, completed: [], weak: [] })} className={inp}>{(Object.keys(SYLLABUS) as PaperCode[]).map((p) => <option key={p} value={p}>{p} – {SYLLABUS[p].name}</option>)}</select>
          </label>
          <label className={lbl}>Start date
            <input type="date" value={input.startDate} onChange={(e) => set({ startDate: e.target.value })} className={inp} />
          </label>
          <label className={lbl}>Exam date
            <input type="date" value={input.examDate} onChange={(e) => set({ examDate: e.target.value })} className={inp} />
          </label>
          <label className={lbl}>Hours per study day: {input.hoursPerDay}
            <input type="range" min={0.5} max={12} step={0.5} value={input.hoursPerDay} onChange={(e) => set({ hoursPerDay: Number(e.target.value) })} className="w-full mt-3 accent-[#2563EB]" />
          </label>
          <label className={lbl}>Study days per week: {input.daysPerWeek}
            <input type="range" min={1} max={7} step={1} value={input.daysPerWeek} onChange={(e) => set({ daysPerWeek: Number(e.target.value) })} className="w-full mt-3 accent-[#2563EB]" />
          </label>
          <label className={lbl}>Current preparation
            <select value={input.level} onChange={(e) => set({ level: e.target.value as Level })} className={inp}><option value="beginner">Starting from scratch</option><option value="intermediate">Covered some subjects</option><option value="advanced">Mostly revision needed</option></select>
          </label>
          <label className={lbl}>Target score (optional)
            <input inputMode="numeric" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="e.g. 650" className={inp} />
          </label>
          <label className={lbl}>Mock tests per week in revision
            <select value={input.mocksPerWeek} onChange={(e) => set({ mocksPerWeek: Number(e.target.value) })} className={inp}>{[1, 2, 3].map((n) => <option key={n} value={n}>{n}</option>)}</select>
          </label>
          <label className={lbl}>Final revision phase
            <select value={input.revisionShare} onChange={(e) => set({ revisionShare: Number(e.target.value) })} className={inp}><option value={0.15}>Short (15% of weeks)</option><option value={0.2}>Standard (20%)</option><option value={0.3}>Long (30%)</option></select>
          </label>
        </div>
        <div className="mt-5">
          <div className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-2">Subjects – tap once for <span className="text-emerald-600">completed</span>, use the second button for <span className="text-red-600">weak</span></div>
          <div className="flex flex-wrap gap-2">
            {subjects.map((s) => {
              const c = input.completed.includes(s), wk = input.weak.includes(s);
              return (
                <span key={s} className={`inline-flex items-center rounded-xl border text-[12.5px] font-semibold overflow-hidden ${c ? "border-emerald-500" : wk ? "border-red-500" : "border-zinc-300 dark:border-white/15"}`}>
                  <button type="button" aria-pressed={c} onClick={() => toggleIn("completed", s)} className={`px-2.5 py-1.5 ${c ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : ""}`}>{c ? "✓ " : ""}{s}</button>
                  <button type="button" aria-pressed={wk} aria-label={`Mark ${s} as weak`} onClick={() => toggleIn("weak", s)} className={`px-2 py-1.5 border-l border-inherit ${wk ? "bg-red-500/10 text-red-600" : "text-zinc-400"}`}>weak</button>
                </span>
              );
            })}
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => generate(input)} className="px-6 py-3 rounded-xl text-[15px] font-bold bg-brand-orange text-white">{plan ? "Regenerate plan" : "Generate my plan"}</button>
          {plan && <span className="text-[12.5px] text-zinc-500">Regenerating clears your ticks. Your plan and progress are saved in this browser.</span>}
          {plan && <button type="button" onClick={() => { localStorage.removeItem(STORE); setPlan(null); setDone({}); setInput(defaultInput()); }} className="ml-auto text-[13px] font-bold text-zinc-500 hover:text-red-600">Delete saved plan</button>}
        </div>
        {error && <p role="alert" className="mt-3 text-[13.5px] font-semibold text-red-600">{error}</p>}
      </div>

      {plan && stats && w && (
        <>
          {plan.warnings.length > 0 && (
            <ul className="rounded-2xl border border-amber-400/50 bg-amber-500/10 p-4 text-[13.5px] text-amber-800 dark:text-amber-300 list-disc pl-8 space-y-1">{plan.warnings.map((x) => <li key={x}>{x}</li>)}</ul>
          )}
          <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
            {[["Weeks", String(plan.weeks.length)], ["Planned hours", String(Math.round(plan.totalHours))], ["Completed", `${stats.pct.toFixed(0)}%`], ["Overdue tasks", String(stats.pending.length)]].map(([k, v]) => (
              <div key={k} className={`${card} p-4`}><div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">{k}</div><div className="text-2xl font-bold text-zinc-900 dark:text-white">{v}</div></div>
            ))}
          </div>
          {target.trim() && <p className="text-[13px] text-zinc-500">Target score {target}: the plan does not change with your target and cannot guarantee any score – it makes sure every syllabus subject, revision and mock testing fit into the time you have.</p>}

          <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
            <div className={`${card} p-4 sm:p-6`}>
              <div className="flex items-center justify-between gap-2">
                <button type="button" onClick={() => setWeek(Math.max(0, week - 1))} disabled={week === 0} aria-label="Previous week" className="w-10 h-10 rounded-xl border border-zinc-300 dark:border-white/15 disabled:opacity-30"><span className="material-symbols-outlined" aria-hidden="true">chevron_left</span></button>
                <div className="text-center">
                  <div className="text-[17px] font-bold text-zinc-900 dark:text-white">Week {week + 1} of {plan.weeks.length}</div>
                  <div className="text-[12.5px] text-zinc-500">from {fmt(w.start)} · {w.phase === "learning" ? "Learning phase" : "Revision & mocks"} · {w.hours} h</div>
                </div>
                <button type="button" onClick={() => setWeek(Math.min(plan.weeks.length - 1, week + 1))} disabled={week === plan.weeks.length - 1} aria-label="Next week" className="w-10 h-10 rounded-xl border border-zinc-300 dark:border-white/15 disabled:opacity-30"><span className="material-symbols-outlined" aria-hidden="true">chevron_right</span></button>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: input.daysPerWeek }, (_, d) => {
                  const ts = w.tasks.filter((t) => t.day === d);
                  return (
                    <div key={d} className="rounded-2xl border border-zinc-200 dark:border-white/10 p-3">
                      <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500 mb-2">{DAY_NAMES[d]} · {ts.reduce((a, b) => a + b.hours, 0)} h</div>
                      {ts.length === 0 ? <p className="text-[12.5px] text-zinc-400">Buffer / catch-up</p> : (
                        <ul className="space-y-2">
                          {ts.map((t) => (
                            <li key={t.id}>
                              <label className={`flex gap-2 items-start text-[13px] ${done[t.id] ? "opacity-60 line-through" : ""}`}>
                                <input type="checkbox" checked={!!done[t.id]} onChange={() => setDone((x) => ({ ...x, [t.id]: !x[t.id] }))} className="mt-0.5 w-4 h-4 accent-[#2563EB] shrink-0" />
                                <span><span className={`inline-block px-1.5 py-0.5 rounded-md text-[11px] font-bold mr-1 ${KIND[t.kind].chip}`}>{KIND[t.kind].label} · {t.hours}h</span>{t.title}</span>
                              </label>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-5">
              <div className={`${card} p-5`}>
                <h3 className="text-[15px] font-bold text-zinc-900 dark:text-white">Weekly progress</h3>
                <div className="mt-3 flex items-end gap-1 h-24" role="img" aria-label="Completion by week">
                  {plan.weeks.map((x) => {
                    const p = x.hours ? x.tasks.filter((t) => done[t.id]).reduce((a, b) => a + b.hours, 0) / x.hours : 0;
                    return <button key={x.index} type="button" onClick={() => setWeek(x.index)} title={`Week ${x.index + 1}: ${Math.round(p * 100)}%`} className={`flex-1 min-w-[3px] rounded-t ${x.index === week ? "ring-2 ring-brand-orange" : ""} ${x.phase === "revision" ? "bg-rose-200 dark:bg-rose-500/20" : "bg-zinc-200 dark:bg-white/10"} relative`} style={{ height: "100%" }}>
                      <span className="absolute bottom-0 left-0 right-0 rounded-t bg-brand-orange" style={{ height: `${p * 100}%` }} />
                    </button>;
                  })}
                </div>
                <div className="mt-2 text-[12px] text-zinc-500">Grey = learning, pink = revision. Blue fill = completed.</div>
              </div>
              <div className={`${card} p-5`}>
                <h3 className="text-[15px] font-bold text-zinc-900 dark:text-white">Time per subject</h3>
                <ul className="mt-3 space-y-2">
                  {stats.alloc.map(([s, h]) => (
                    <li key={s} className="text-[12.5px]">
                      <div className="flex justify-between gap-2"><span className="truncate" title={s}>{s}</span><span className="text-zinc-500 shrink-0">{Math.round(h)} h</span></div>
                      <div className="h-1.5 rounded-full bg-zinc-100 dark:bg-white/10"><div className="h-full rounded-full bg-brand-orange" style={{ width: `${(h / stats.maxAlloc) * 100}%` }} /></div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`${card} p-5`}>
                <h3 className="text-[15px] font-bold text-zinc-900 dark:text-white">Pending from past weeks</h3>
                {stats.pending.length === 0 ? <p className="mt-2 text-[13px] text-zinc-500">Nothing overdue. 🎯</p> : (
                  <ul className="mt-2 space-y-1.5 max-h-60 overflow-auto">
                    {stats.pending.slice(0, 30).map((t) => (
                      <li key={t.id} className="text-[12.5px]"><button type="button" onClick={() => setWeek(t.week)} className="text-left hover:text-brand-orange">W{t.week + 1} · {t.title} ({t.hours}h)</button></li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
