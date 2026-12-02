"use client";

import { useMemo, useState } from "react";

type G = { grade: string; points: number };
const SCALES: Record<string, { label: string; max: number; grades: G[] }> = {
  "10-o": { label: "10-point (O, A+, A, B+, B, C, P, F)", max: 10, grades: [{ grade: "O", points: 10 }, { grade: "A+", points: 9 }, { grade: "A", points: 8 }, { grade: "B+", points: 7 }, { grade: "B", points: 6 }, { grade: "C", points: 5 }, { grade: "P", points: 4 }, { grade: "F", points: 0 }] },
  "10-s": { label: "10-point (S, A, B, C, D, E, F)", max: 10, grades: [{ grade: "S", points: 10 }, { grade: "A", points: 9 }, { grade: "B", points: 8 }, { grade: "C", points: 7 }, { grade: "D", points: 6 }, { grade: "E", points: 5 }, { grade: "F", points: 0 }] },
  "4-us": { label: "4-point (A to F)", max: 4, grades: [{ grade: "A", points: 4 }, { grade: "A-", points: 3.7 }, { grade: "B+", points: 3.3 }, { grade: "B", points: 3 }, { grade: "B-", points: 2.7 }, { grade: "C+", points: 2.3 }, { grade: "C", points: 2 }, { grade: "D", points: 1 }, { grade: "F", points: 0 }] },
};
type Row = { name: string; credits: string; grade: string; gp: string };
const empty = (): Row => ({ name: "", credits: "", grade: "", gp: "" });
const SAMPLE: Row[] = [
  { name: "Mathematics", credits: "4", grade: "A+", gp: "9" },
  { name: "Physics", credits: "3", grade: "A", gp: "8" },
  { name: "Programming", credits: "4", grade: "O", gp: "10" },
  { name: "English", credits: "2", grade: "B+", gp: "7" },
  { name: "Physics Lab", credits: "1", grade: "O", gp: "10" },
];
const r2 = (n: number) => Math.round(n * 100) / 100;
const cell = "w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-2.5 py-2 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";

export default function SgpaCalculator() {
  const [mode, setMode] = useState<"grade" | "manual">("grade");
  const [scaleId, setScaleId] = useState("10-o");
  const [grades, setGrades] = useState<G[]>(SCALES["10-o"].grades);
  const [max, setMax] = useState(10);
  const [editScale, setEditScale] = useState(false);
  const [rows, setRows] = useState<Row[]>([empty(), empty(), empty(), empty()]);

  const pickScale = (id: string) => { setScaleId(id); setGrades(SCALES[id].grades); setMax(SCALES[id].max); };
  const set = (i: number, k: keyof Row, v: string) => setRows(rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)));

  const calc = useMemo(() => {
    let credits = 0, weighted = 0;
    const lines: { name: string; c: number; gp: number; cp: number }[] = [];
    const errors: string[] = [];
    rows.forEach((r, i) => {
      if (!r.credits.trim() && !(mode === "grade" ? r.grade : r.gp.trim())) return;
      const c = Number(r.credits);
      if (!r.credits.trim() || !Number.isFinite(c) || c < 0 || c > 30) { errors.push(`Row ${i + 1}: credits must be 0–30.`); return; }
      let gp: number;
      if (mode === "grade") {
        const g = grades.find((x) => x.grade === r.grade);
        if (!g) { errors.push(`Row ${i + 1}: choose a grade.`); return; }
        gp = g.points;
      } else {
        gp = Number(r.gp);
        if (!r.gp.trim() || !Number.isFinite(gp) || gp < 0 || gp > max) { errors.push(`Row ${i + 1}: grade point must be 0–${max}.`); return; }
      }
      credits += c; weighted += c * gp;
      lines.push({ name: r.name || `Subject ${i + 1}`, c, gp, cp: c * gp });
    });
    return { credits, weighted, sgpa: credits > 0 ? weighted / credits : 0, lines, errors };
  }, [rows, mode, grades, max]);

  return (
    <div className="max-w-5xl mx-auto grid gap-5 lg:grid-cols-[1.5fr_1fr]">
      <div className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 p-5 sm:p-7">
        <div className="flex flex-wrap gap-2 items-center">
          <div className="inline-flex rounded-xl bg-zinc-100 dark:bg-white/10 p-1" role="tablist" aria-label="Entry mode">
            {([["grade", "Select grades"], ["manual", "Enter grade points"]] as const).map(([id, l]) => (
              <button key={id} role="tab" type="button" aria-selected={mode === id} onClick={() => setMode(id)} className={`px-3.5 py-2 rounded-lg text-[13px] font-bold ${mode === id ? "bg-white dark:bg-zinc-900 shadow text-brand-orange" : "text-zinc-600 dark:text-zinc-400"}`}>{l}</button>
            ))}
          </div>
          {mode === "grade" ? (
            <select aria-label="Grade scale" value={scaleId} onChange={(e) => pickScale(e.target.value)} className="rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3 py-2 text-[13px] font-semibold">
              {Object.entries(SCALES).map(([id, s]) => <option key={id} value={id}>{s.label}</option>)}
            </select>
          ) : (
            <label className="text-[13px] font-semibold text-zinc-600 dark:text-zinc-400 flex items-center gap-2">Max grade point
              <select value={max} onChange={(e) => setMax(Number(e.target.value))} className="rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3 py-2">{[4, 5, 10].map((m) => <option key={m} value={m}>{m}</option>)}</select>
            </label>
          )}
          {mode === "grade" && <button type="button" onClick={() => setEditScale((x) => !x)} className="text-[13px] font-bold text-brand-orange" aria-expanded={editScale}>{editScale ? "Hide" : "Customise"} scale</button>}
        </div>

        {mode === "grade" && editScale && (
          <div className="mt-4 rounded-2xl bg-zinc-50 dark:bg-white/5 p-4">
            <div className="text-[12px] font-bold text-zinc-500 mb-2">Edit letters and points to match your university</div>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {grades.map((g, i) => (
                <div key={i} className="flex gap-1">
                  <input aria-label={`Grade ${i + 1} letter`} value={g.grade} onChange={(e) => setGrades(grades.map((x, j) => (j === i ? { ...x, grade: e.target.value } : x)))} className={`${cell} w-14 px-2`} />
                  <input aria-label={`Grade ${i + 1} points`} inputMode="decimal" value={g.points} onChange={(e) => setGrades(grades.map((x, j) => (j === i ? { ...x, points: Math.max(0, Number(e.target.value) || 0) } : x)))} className={`${cell} w-16 px-2`} />
                </div>
              ))}
            </div>
            <div className="mt-2 flex gap-3 text-[12px] font-bold">
              <button type="button" onClick={() => setGrades([...grades, { grade: "?", points: 0 }])} className="text-brand-orange">+ grade</button>
              {grades.length > 2 && <button type="button" onClick={() => setGrades(grades.slice(0, -1))} className="text-zinc-500">− grade</button>}
            </div>
          </div>
        )}

        <div className="mt-5 space-y-2">
          <div className="grid grid-cols-[1.6fr_0.7fr_1fr_auto] gap-2 text-[11px] font-bold uppercase tracking-wider text-zinc-500 px-1">
            <span>Subject</span><span>Credits</span><span>{mode === "grade" ? "Grade" : "Grade point"}</span><span className="w-6" />
          </div>
          {rows.map((r, i) => (
            <div key={i} className="grid grid-cols-[1.6fr_0.7fr_1fr_auto] gap-2 items-center">
              <input aria-label={`Subject ${i + 1} name`} value={r.name} onChange={(e) => set(i, "name", e.target.value)} placeholder={`Subject ${i + 1}`} className={cell} />
              <input aria-label={`Subject ${i + 1} credits`} inputMode="decimal" value={r.credits} onChange={(e) => set(i, "credits", e.target.value)} placeholder="3" className={cell} />
              {mode === "grade" ? (
                <select aria-label={`Subject ${i + 1} grade`} value={r.grade} onChange={(e) => set(i, "grade", e.target.value)} className={cell}>
                  <option value="">—</option>
                  {grades.map((g) => <option key={g.grade} value={g.grade}>{g.grade} ({g.points})</option>)}
                </select>
              ) : (
                <input aria-label={`Subject ${i + 1} grade point`} inputMode="decimal" value={r.gp} onChange={(e) => set(i, "gp", e.target.value)} placeholder={`0–${max}`} className={cell} />
              )}
              <button type="button" onClick={() => setRows(rows.length > 1 ? rows.filter((_, j) => j !== i) : [empty()])} aria-label={`Remove subject ${i + 1}`} className="w-6 text-zinc-400 hover:text-red-600"><span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span></button>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => setRows([...rows, empty()])} className="px-4 py-2.5 rounded-xl text-[13px] font-bold border border-brand-orange/40 text-brand-orange">+ Add subject</button>
          <button type="button" onClick={() => { pickScale("10-o"); setMode("grade"); setRows(SAMPLE.map((x) => ({ ...x }))); }} className="px-4 py-2.5 rounded-xl text-[13px] font-bold border border-zinc-300 dark:border-white/15">Load sample</button>
          <button type="button" onClick={() => setRows([empty(), empty(), empty(), empty()])} className="px-4 py-2.5 rounded-xl text-[13px] font-bold bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">Reset</button>
        </div>
        {calc.errors.length > 0 && <ul role="alert" className="mt-3 text-[13px] font-semibold text-red-600 list-disc pl-5">{calc.errors.map((e) => <li key={e}>{e}</li>)}</ul>}
      </div>

      <div className="rounded-3xl bg-gradient-to-b from-brand-orange to-indigo-700 text-white p-6 sm:p-7 h-fit lg:sticky lg:top-24" aria-live="polite">
        <div className="text-[13px] font-bold uppercase tracking-wider opacity-80">Your SGPA</div>
        <div className="text-6xl font-bold mt-1">{calc.credits > 0 ? calc.sgpa.toFixed(2) : "—"}</div>
        <div className="text-[13px] opacity-80">out of {mode === "grade" ? Math.max(...grades.map((g) => g.points), 0) : max}</div>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <div className="rounded-2xl bg-white/10 p-3"><div className="text-[12px] opacity-80">Total credits</div><div className="text-xl font-bold">{r2(calc.credits)}</div></div>
          <div className="rounded-2xl bg-white/10 p-3"><div className="text-[12px] opacity-80">Credit points</div><div className="text-xl font-bold">{r2(calc.weighted)}</div></div>
        </div>
        {calc.lines.length > 0 && (
          <div className="mt-5">
            <div className="text-[12px] font-bold uppercase tracking-wider opacity-80">Breakdown</div>
            <ul className="mt-2 space-y-1 text-[13px]">
              {calc.lines.map((l, i) => <li key={i} className="flex justify-between gap-2"><span className="truncate">{l.name}</span><span className="font-mono">{l.c} × {l.gp} = {r2(l.cp)}</span></li>)}
            </ul>
            <p className="mt-3 text-[13px] font-mono bg-white/10 rounded-xl p-2.5 break-words">SGPA = {r2(calc.weighted)} ÷ {r2(calc.credits)} = {calc.sgpa.toFixed(2)}</p>
          </div>
        )}
        <p className="mt-4 text-[12px] opacity-80">Formula: SGPA = Σ(credits × grade points) ÷ Σ credits. Some universities exclude failed or audit courses – remove them if yours does.</p>
      </div>
    </div>
  );
}
