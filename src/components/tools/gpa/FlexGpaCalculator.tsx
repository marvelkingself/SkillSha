"use client";

import { useMemo, useState } from "react";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const cell = "w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-2.5 py-2 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";

type Grade = { g: string; p: number };
type ScaleId = "4" | "10" | "custom";
type Level = "regular" | "honors" | "ap";
type Row = { id: number; name: string; grade: string; points: string; credits: string; level: Level };

/** Common US 4.0 letter scale (plus/minus variant). Many schools differ slightly – edit via “Custom”. */
const US4: Grade[] = [
  { g: "A+", p: 4.0 }, { g: "A", p: 4.0 }, { g: "A-", p: 3.7 }, { g: "B+", p: 3.3 }, { g: "B", p: 3.0 }, { g: "B-", p: 2.7 },
  { g: "C+", p: 2.3 }, { g: "C", p: 2.0 }, { g: "C-", p: 1.7 }, { g: "D+", p: 1.3 }, { g: "D", p: 1.0 }, { g: "F", p: 0 },
];
/** UGC CBCS 10-point letter grades used by many Indian universities. */
const UGC10: Grade[] = [
  { g: "O", p: 10 }, { g: "A+", p: 9 }, { g: "A", p: 8 }, { g: "B+", p: 7 }, { g: "B", p: 6 }, { g: "C", p: 5 }, { g: "P", p: 4 }, { g: "F", p: 0 },
];
const BOOST: Record<Level, number> = { regular: 0, honors: 0.5, ap: 1 };
const f = (n: number, d = 2) => (Number.isFinite(n) ? n.toFixed(d) : "—");
let nextId = 4;
const blank = (id: number, grade: string): Row => ({ id, name: "", grade, points: "", credits: "", level: "regular" });

export default function FlexGpaCalculator() {
  const [scale, setScale] = useState<ScaleId>("4");
  const [custom, setCustom] = useState<Grade[]>([{ g: "A", p: 5 }, { g: "B", p: 4 }, { g: "C", p: 3 }, { g: "D", p: 2 }, { g: "E", p: 1 }, { g: "F", p: 0 }]);
  const [customMax, setCustomMax] = useState("5");
  const [mode, setMode] = useState<"grade" | "points">("grade");
  const [rows, setRows] = useState<Row[]>([blank(1, "A"), blank(2, "B+"), blank(3, "A-")]);
  const [copied, setCopied] = useState(false);

  const grades = scale === "4" ? US4 : scale === "10" ? UGC10 : custom;
  const max = scale === "4" ? 4 : scale === "10" ? 10 : Number(customMax);
  const upd = (id: number, patch: Partial<Row>) => setRows((r) => r.map((x) => (x.id === id ? { ...x, ...patch } : x)));
  const switchScale = (s: ScaleId) => {
    setScale(s);
    const first = (s === "4" ? US4 : s === "10" ? UGC10 : custom)[0]?.g ?? "";
    setRows((r) => r.map((x) => ({ ...x, grade: first, level: "regular" })));
  };

  const res = useMemo(() => {
    const errs: string[] = [];
    const lines: { name: string; p: number; wp: number; c: number }[] = [];
    rows.forEach((r, i) => {
      const label = r.name.trim() || `Course ${i + 1}`;
      if (r.credits.trim() === "" && (mode === "grade" || r.points.trim() === "")) return; // empty row ignored
      const c = Number(r.credits);
      if (!(c > 0)) { errs.push(`${label}: credits must be a number above 0.`); return; }
      let p: number;
      if (mode === "points") {
        p = Number(r.points);
        if (r.points.trim() === "" || !Number.isFinite(p) || p < 0 || p > max) { errs.push(`${label}: grade points must be between 0 and ${max}.`); return; }
      } else {
        const g = grades.find((x) => x.g === r.grade);
        if (!g) { errs.push(`${label}: choose a grade.`); return; }
        p = g.p;
      }
      const wp = scale === "4" && p > 0 ? p + BOOST[r.level] : p; // no boost for an F
      lines.push({ name: label, p, wp, c });
    });
    const tc = lines.reduce((s, l) => s + l.c, 0);
    const qp = lines.reduce((s, l) => s + l.p * l.c, 0);
    const wqp = lines.reduce((s, l) => s + l.wp * l.c, 0);
    const simple = lines.length ? lines.reduce((s, l) => s + l.p, 0) / lines.length : NaN;
    return { errs, lines, tc, qp, wqp, gpa: tc ? qp / tc : NaN, wgpa: tc ? wqp / tc : NaN, simple };
  }, [rows, mode, grades, max, scale]);

  const anyBoost = scale === "4" && rows.some((r) => r.level !== "regular");
  const copy = async () => {
    const txt = [`GPA (${scale === "custom" ? `custom ${max}-point` : `${max}-point`} scale): ${f(res.gpa)}`, anyBoost ? `Weighted GPA: ${f(res.wgpa)}` : "", `Total credits: ${res.tc}`, ...res.lines.map((l) => `${l.name}: ${l.p} × ${l.c} credits`)].filter(Boolean).join("\n");
    try { await navigator.clipboard.writeText(txt); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* clipboard blocked */ }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className={`${card} p-5 sm:p-7`}>
        <div className="flex flex-wrap gap-4 items-end justify-between">
          <fieldset>
            <legend className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Grading scale</legend>
            <div className="inline-flex rounded-xl border border-zinc-300 dark:border-white/15 p-1">
              {([["4", "4.0 scale"], ["10", "10-point"], ["custom", "Custom"]] as const).map(([id, l]) => (
                <button key={id} type="button" aria-pressed={scale === id} onClick={() => switchScale(id)} className={`px-4 py-2 rounded-lg text-[14px] font-bold ${scale === id ? "bg-brand-orange text-white" : "text-zinc-600 dark:text-zinc-400"}`}>{l}</button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Enter results as</legend>
            <div className="inline-flex rounded-xl border border-zinc-300 dark:border-white/15 p-1">
              {([["grade", "Letter grades"], ["points", "Grade points"]] as const).map(([id, l]) => (
                <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)} className={`px-4 py-2 rounded-lg text-[14px] font-bold ${mode === id ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900" : "text-zinc-600 dark:text-zinc-400"}`}>{l}</button>
              ))}
            </div>
          </fieldset>
        </div>

        {scale === "custom" && (
          <div className="mt-5 rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[13px] font-bold">Your scale</span>
              <label className="text-[13px]">Maximum points <input inputMode="decimal" value={customMax} onChange={(e) => setCustomMax(e.target.value)} className={`${cell} inline-block w-20 ml-1`} /></label>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {custom.map((g, i) => (
                <div key={i} className="flex items-center gap-1 rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 p-1">
                  <input aria-label="Grade letter" value={g.g} onChange={(e) => setCustom((c) => c.map((x, j) => (j === i ? { ...x, g: e.target.value } : x)))} className="w-12 px-1.5 py-1 text-[14px] font-bold bg-transparent" />
                  <input aria-label="Grade points" inputMode="decimal" value={String(g.p)} onChange={(e) => setCustom((c) => c.map((x, j) => (j === i ? { ...x, p: Number(e.target.value) || 0 } : x)))} className="w-14 px-1.5 py-1 text-[14px] bg-transparent" />
                  <button type="button" aria-label={`Remove grade ${g.g}`} onClick={() => setCustom((c) => c.filter((_, j) => j !== i))} className="px-1 text-zinc-400 hover:text-red-600">×</button>
                </div>
              ))}
              <button type="button" onClick={() => setCustom((c) => [...c, { g: "New", p: 0 }])} className="px-3 py-1.5 rounded-xl text-[13px] font-bold border border-dashed border-zinc-400">+ Grade</button>
            </div>
          </div>
        )}

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-[14px] min-w-[560px]">
            <thead>
              <tr className="text-left text-[12px] uppercase tracking-wider text-zinc-500">
                <th className="py-2 pr-2">Course</th>
                <th className="py-2 pr-2 w-32">{mode === "grade" ? "Grade" : `Points (0–${max})`}</th>
                <th className="py-2 pr-2 w-24">Credits</th>
                {scale === "4" && <th className="py-2 pr-2 w-32">Level</th>}
                <th className="py-2 w-10"><span className="sr-only">Remove</span></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.id}>
                  <td className="py-1.5 pr-2"><input aria-label={`Course ${i + 1} name`} value={r.name} onChange={(e) => upd(r.id, { name: e.target.value })} placeholder={`Course ${i + 1}`} className={cell} /></td>
                  <td className="py-1.5 pr-2">
                    {mode === "grade"
                      ? <select aria-label={`Course ${i + 1} grade`} value={r.grade} onChange={(e) => upd(r.id, { grade: e.target.value })} className={cell}>{grades.map((g) => <option key={g.g} value={g.g}>{g.g} ({g.p})</option>)}</select>
                      : <input aria-label={`Course ${i + 1} points`} inputMode="decimal" value={r.points} onChange={(e) => upd(r.id, { points: e.target.value })} className={cell} />}
                  </td>
                  <td className="py-1.5 pr-2"><input aria-label={`Course ${i + 1} credits`} inputMode="decimal" value={r.credits} onChange={(e) => upd(r.id, { credits: e.target.value })} placeholder="3" className={cell} /></td>
                  {scale === "4" && (
                    <td className="py-1.5 pr-2">
                      <select aria-label={`Course ${i + 1} level`} value={r.level} onChange={(e) => upd(r.id, { level: e.target.value as Level })} className={cell}>
                        <option value="regular">Regular</option><option value="honors">Honors (+0.5)</option><option value="ap">AP / IB (+1.0)</option>
                      </select>
                    </td>
                  )}
                  <td className="py-1.5 text-center"><button type="button" onClick={() => setRows((x) => x.filter((y) => y.id !== r.id))} disabled={rows.length === 1} aria-label={`Remove course ${i + 1}`} className="text-zinc-400 hover:text-red-600 disabled:opacity-30"><span className="material-symbols-outlined text-[20px]" aria-hidden="true">delete</span></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => setRows((x) => [...x, blank(nextId++, grades[0]?.g ?? "")])} className="px-4 py-2 rounded-xl text-[14px] font-bold border border-brand-orange text-brand-orange">+ Add course</button>
          <button type="button" onClick={() => setRows([blank(nextId++, grades[0]?.g ?? "")])} className="px-4 py-2 rounded-xl text-[14px] font-bold text-zinc-500 hover:text-red-600">Reset</button>
        </div>
        {res.errs.length > 0 && <ul role="alert" className="mt-3 text-[13px] text-red-600 list-disc pl-5">{res.errs.map((e) => <li key={e}>{e}</li>)}</ul>}
      </div>

      <div className="grid gap-5 md:grid-cols-[1fr_1.3fr]" aria-live="polite">
        <div className="rounded-3xl p-6 sm:p-7 text-white bg-gradient-to-br from-brand-orange to-indigo-600 shadow-xl">
          <div className="text-[12px] font-bold uppercase tracking-wider opacity-90">{anyBoost ? "Unweighted GPA" : "GPA"}</div>
          <div className="text-6xl font-bold mt-1">{f(res.gpa)}</div>
          <div className="text-[14px] opacity-90">out of {Number.isFinite(max) ? max : "—"} · {res.tc} credits</div>
          {anyBoost && <div className="mt-4 rounded-2xl bg-white/15 p-3"><div className="text-[12px] font-bold uppercase opacity-90">Weighted GPA</div><div className="text-3xl font-bold">{f(res.wgpa)}</div><div className="text-[12px] opacity-90">Honors +0.5, AP/IB +1.0 (a common convention – check your school)</div></div>}
          <button type="button" onClick={copy} disabled={!res.lines.length} className="mt-5 px-4 py-2 rounded-xl text-[14px] font-bold bg-white text-zinc-900 disabled:opacity-50">{copied ? "Copied!" : "Copy result"}</button>
        </div>
        <div className={`${card} p-5 sm:p-6`}>
          <h3 className="text-[15px] font-bold text-zinc-900 dark:text-white">Calculation breakdown</h3>
          {res.lines.length ? (
            <>
              <table className="mt-3 w-full text-[13.5px]">
                <thead><tr className="text-left text-[11.5px] uppercase text-zinc-500"><th className="py-1">Course</th><th className="py-1">Points</th><th className="py-1">Credits</th><th className="py-1 text-right">Points × credits</th></tr></thead>
                <tbody>{res.lines.map((l, i) => <tr key={i} className="border-t border-zinc-100 dark:border-white/5"><td className="py-1.5">{l.name}</td><td>{l.p}</td><td>{l.c}</td><td className="text-right">{f(l.p * l.c)}</td></tr>)}</tbody>
              </table>
              <p className="mt-3 text-[13.5px] text-zinc-700 dark:text-zinc-300">GPA = Σ(points × credits) ÷ Σ credits = {f(res.qp)} ÷ {res.tc} = <b>{f(res.gpa)}</b></p>
              <p className="mt-1 text-[12.5px] text-zinc-500">Simple average ignoring credits: {f(res.simple)}. Credit-weighted GPA is what universities normally report.</p>
            </>
          ) : <p className="mt-3 text-[14px] text-zinc-500">Add credits for at least one course to see your GPA.</p>}
        </div>
      </div>
    </div>
  );
}
