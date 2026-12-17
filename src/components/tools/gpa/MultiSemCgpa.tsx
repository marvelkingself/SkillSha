"use client";

import { useMemo, useState } from "react";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const cell = "w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-2.5 py-2 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const btn = "px-3.5 py-2 rounded-xl text-[13px] font-bold transition-colors";
const r2 = (n: number) => Math.round(n * 100) / 100;

type G = { g: string; p: number };
const SCALES: Record<string, { label: string; max: number; grades: G[] }> = {
  "10-o": { label: "10-point (O, A+, A, B+, B, C, P, F)", max: 10, grades: [{ g: "O", p: 10 }, { g: "A+", p: 9 }, { g: "A", p: 8 }, { g: "B+", p: 7 }, { g: "B", p: 6 }, { g: "C", p: 5 }, { g: "P", p: 4 }, { g: "F", p: 0 }] },
  "10-s": { label: "10-point (S, A, B, C, D, E, F)", max: 10, grades: [{ g: "S", p: 10 }, { g: "A", p: 9 }, { g: "B", p: 8 }, { g: "C", p: 7 }, { g: "D", p: 6 }, { g: "E", p: 5 }, { g: "F", p: 0 }] },
  "4": { label: "4-point (A to F)", max: 4, grades: [{ g: "A", p: 4 }, { g: "A-", p: 3.7 }, { g: "B+", p: 3.3 }, { g: "B", p: 3 }, { g: "B-", p: 2.7 }, { g: "C+", p: 2.3 }, { g: "C", p: 2 }, { g: "D", p: 1 }, { g: "F", p: 0 }] },
  "vignan-r22": { label: "Vignan (VFSTR) R22 – as reported", max: 10, grades: [{ g: "O", p: 10 }, { g: "S", p: 9 }, { g: "A", p: 8 }, { g: "B", p: 7 }, { g: "C", p: 6 }, { g: "D", p: 5 }, { g: "P", p: 4 }, { g: "F", p: 0 }] },
  "mitwpu": { label: "MIT-WPU 10-point scale – as reported", max: 10, grades: [{ g: "O", p: 10 }, { g: "A+", p: 9 }, { g: "A", p: 8 }, { g: "B+", p: 7 }, { g: "B", p: 6 }, { g: "C", p: 5 }, { g: "P", p: 4 }, { g: "F", p: 0 }, { g: "AB", p: 0 }] },
  "rtu": { label: "RTU CBCS (A++ to F) – as reported", max: 10, grades: [{ g: "A++", p: 10 }, { g: "A+", p: 9 }, { g: "A", p: 8.5 }, { g: "B+", p: 8 }, { g: "B", p: 7.5 }, { g: "C+", p: 7 }, { g: "C", p: 6.5 }, { g: "D+", p: 6 }, { g: "D", p: 5.5 }, { g: "E+", p: 5 }, { g: "E", p: 4 }, { g: "F", p: 0 }] },
  "sppu-2019": { label: "SPPU 2019 pattern (O to F) – as reported", max: 10, grades: [{ g: "O", p: 10 }, { g: "A+", p: 9 }, { g: "A", p: 8 }, { g: "B+", p: 7 }, { g: "B", p: 6 }, { g: "C", p: 5 }, { g: "P", p: 4 }, { g: "F", p: 0 }] },
  "jntuh-r22": { label: "JNTUH R22", max: 10, grades: [{ g: "O", p: 10 }, { g: "A+", p: 9 }, { g: "A", p: 8 }, { g: "B+", p: 7 }, { g: "B", p: 6 }, { g: "C", p: 5 }, { g: "F", p: 0 }, { g: "Ab", p: 0 }] },
  "tiet": { label: "Thapar (TIET) A to F – as reported", max: 10, grades: [{ g: "A+", p: 10 }, { g: "A", p: 10 }, { g: "A-", p: 9 }, { g: "B", p: 8 }, { g: "B-", p: 7 }, { g: "C", p: 6 }, { g: "C-", p: 5 }, { g: "E", p: 2 }, { g: "F", p: 0 }] },
  "dsu": { label: "Dayananda Sagar University (O to F) – as reported", max: 10, grades: [{ g: "O", p: 10 }, { g: "A+", p: 9 }, { g: "A", p: 8 }, { g: "B+", p: 7 }, { g: "B", p: 6 }, { g: "C", p: 5 }, { g: "P", p: 4 }, { g: "F", p: 0 }] },
};

type Sub = { id: number; name: string; credits: string; grade: string; gp: string };
type Sem = { id: number; subs: Sub[] };
let uid = 100;
const sub = (grade = ""): Sub => ({ id: uid++, name: "", credits: "", grade, gp: "" });
const sem = (n = 4, grade = ""): Sem => ({ id: uid++, subs: Array.from({ length: n }, () => sub(grade)) });

/**
 * Multi-semester SGPA / CGPA calculator (credit-weighted).
 * preset="jntuh-r22" locks the R22 grade map and shows the (disclosed) R22 percentage rule.
 */
export default function MultiSemCgpa({ preset, uniName = "university" }: { preset?: "jntuh-r22" | "vignan-r22" | "mitwpu" | "rtu" | "sppu-2019" | "tiet" | "dsu"; uniName?: string }) {
  const locked = preset === "jntuh-r22";
  const uni = !!preset && !locked;
  const [scaleId, setScaleId] = useState(preset ?? "10-o");
  const [mode, setMode] = useState<"grade" | "points">(locked ? "grade" : "grade");
  const [customGrades, setCustomGrades] = useState("A=5, B=4, C=3, D=2, E=1, F=0");
  const [customMax, setCustomMax] = useState("5");
  const [sems, setSems] = useState<Sem[]>([sem()]);
  const [copied, setCopied] = useState(false);

  const custom = useMemo(() => {
    const out: G[] = [];
    for (const part of customGrades.split(",")) {
      const m = part.trim().match(/^([^=]+)=\s*(\d+(\.\d+)?)$/);
      if (m) out.push({ g: m[1].trim(), p: Number(m[2]) });
    }
    return out;
  }, [customGrades]);
  const grades = scaleId === "custom" ? custom : SCALES[scaleId].grades;
  const max = scaleId === "custom" ? Number(customMax) || 10 : SCALES[scaleId].max;

  const updSub = (si: number, id: number, patch: Partial<Sub>) => setSems((s) => s.map((x, i) => (i === si ? { ...x, subs: x.subs.map((y) => (y.id === id ? { ...y, ...patch } : y)) } : x)));
  const addSub = (si: number) => setSems((s) => s.map((x, i) => (i === si ? { ...x, subs: [...x.subs, sub()] } : x)));
  const delSub = (si: number, id: number) => setSems((s) => s.map((x, i) => (i === si ? { ...x, subs: x.subs.length > 1 ? x.subs.filter((y) => y.id !== id) : x.subs } : x)));

  const calc = useMemo(() => {
    const errors: string[] = [];
    let tc = 0, tw = 0;
    const per = sems.map((s, si) => {
      let c = 0, w = 0;
      s.subs.forEach((r, ri) => {
        const has = r.credits.trim() || (mode === "grade" ? r.grade : r.gp.trim());
        if (!has) return;
        const cr = Number(r.credits);
        if (!r.credits.trim() || !Number.isFinite(cr) || cr <= 0 || cr > 30) { errors.push(`Semester ${si + 1}, row ${ri + 1}: enter credits greater than 0.`); return; }
        let p: number;
        if (mode === "grade") {
          const g = grades.find((x) => x.g === r.grade);
          if (!g) { errors.push(`Semester ${si + 1}, row ${ri + 1}: choose a grade.`); return; }
          p = g.p;
        } else {
          p = Number(r.gp);
          if (!r.gp.trim() || !Number.isFinite(p) || p < 0 || p > max) { errors.push(`Semester ${si + 1}, row ${ri + 1}: grade point must be 0–${max}.`); return; }
        }
        c += cr; w += cr * p;
      });
      tc += c; tw += w;
      return { c, w, sgpa: c ? w / c : NaN };
    });
    return { per, tc, tw, cgpa: tc ? tw / tc : NaN, errors };
  }, [sems, grades, mode, max]);

  const gradeCounts = useMemo(() => { const m = new Map<string, number>(); sems.forEach((s) => s.subs.forEach((r) => { if (r.grade && r.credits.trim()) m.set(r.grade, (m.get(r.grade) ?? 0) + 1); })); return grades.filter((g) => m.has(g.g)).map((g) => [g.g, m.get(g.g)!] as [string, number]); }, [sems, grades]);
  const pct = locked && Number.isFinite(calc.cgpa) ? Math.max(0, r2((calc.cgpa - 0.5) * 10)) : null;
  const summary = calc.per.map((p, i) => `Sem ${i + 1}: SGPA ${Number.isFinite(p.sgpa) ? r2(p.sgpa).toFixed(2) : "–"} (${p.c} credits)`).join("; ") + `. CGPA ${Number.isFinite(calc.cgpa) ? r2(calc.cgpa).toFixed(2) : "–"} over ${calc.tc} credits.` + (pct !== null ? ` Percentage (reported R22 rule, unverified): ${pct}%.` : "") + " – Skillsha";
  const copy = async () => { try { await navigator.clipboard.writeText(summary); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} };
  const reset = () => { setSems([sem()]); setScaleId(preset ?? "10-o"); setMode("grade"); };

  return (
    <div className="max-w-5xl mx-auto grid gap-5 lg:grid-cols-[1fr_300px]">
      <div className="space-y-4 min-w-0">
        {!locked && (
          <div className={`${card} p-4 sm:p-5 flex flex-wrap gap-3 items-end`}>
            <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Grading scale
              <select className={`${cell} mt-1.5`} value={scaleId} onChange={(e) => setScaleId(e.target.value)}>
                {(uni ? [preset as string] : ["10-o", "10-s", "4"]).map((k) => <option key={k} value={k}>{SCALES[k].label}</option>)}
                <option value="custom">Custom scale…</option>
              </select>
            </label>
            <div className="flex gap-1.5" role="group" aria-label="Input mode">
              {([["grade", "Letter grades"], ["points", "Grade points"]] as const).map(([k, l]) => (
                <button key={k} type="button" aria-pressed={mode === k} onClick={() => setMode(k)} className={`${btn} border ${mode === k ? "bg-brand-orange text-white border-brand-orange" : "border-zinc-300 dark:border-white/15"}`}>{l}</button>
              ))}
            </div>
            {(scaleId === "custom" || (uni && mode === "points")) && <p role="note" className="w-full text-[12.5px] rounded-xl p-3 bg-amber-500/10 text-amber-800 dark:text-amber-300">You are using {scaleId === "custom" ? "a custom grading scale" : "manual grade points"}. Results follow the values you enter and are not based on an official {uniName} grade table.</p>}
            {scaleId === "custom" && (
              <div className="w-full grid gap-3 sm:grid-cols-[1fr_120px]">
                <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Grades (letter=points, comma separated)
                  <input className={`${cell} mt-1.5`} value={customGrades} onChange={(e) => setCustomGrades(e.target.value)} />
                </label>
                <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Maximum
                  <input className={`${cell} mt-1.5`} inputMode="decimal" value={customMax} onChange={(e) => setCustomMax(e.target.value)} />
                </label>
              </div>
            )}
          </div>
        )}

        {sems.map((s, si) => (
          <div key={s.id} className={`${card} p-4 sm:p-5`}>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="font-bold text-zinc-900 dark:text-white">Semester {si + 1}</h3>
              <div className="flex items-center gap-2 text-[13px]">
                <span className="font-bold text-brand-orange">SGPA {Number.isFinite(calc.per[si]?.sgpa) ? r2(calc.per[si].sgpa).toFixed(2) : "–"}</span>
                {sems.length > 1 && <button type="button" onClick={() => setSems((x) => x.filter((_, i) => i !== si))} className="text-red-600 font-bold hover:underline" aria-label={`Remove semester ${si + 1}`}>Remove</button>}
              </div>
            </div>
            <div className="space-y-2">
              <div className="hidden sm:grid grid-cols-[1fr_90px_120px_36px] gap-2 text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                <span>Subject (optional)</span><span>Credits</span><span>{mode === "grade" ? "Grade" : "Grade point"}</span><span />
              </div>
              {s.subs.map((r, ri) => (
                <div key={r.id} className="grid grid-cols-[1fr_80px] sm:grid-cols-[1fr_90px_120px_36px] gap-2">
                  <input aria-label={`Semester ${si + 1} subject ${ri + 1} name`} className={`${cell} col-span-2 sm:col-span-1`} placeholder={`Subject ${ri + 1}`} value={r.name} onChange={(e) => updSub(si, r.id, { name: e.target.value })} />
                  <input aria-label={`Semester ${si + 1} subject ${ri + 1} credits`} className={cell} inputMode="decimal" placeholder="Cr" value={r.credits} onChange={(e) => updSub(si, r.id, { credits: e.target.value })} />
                  {mode === "grade" ? (
                    <select aria-label={`Semester ${si + 1} subject ${ri + 1} grade`} className={cell} value={r.grade} onChange={(e) => updSub(si, r.id, { grade: e.target.value })}>
                      <option value="">Grade</option>
                      {grades.map((g) => <option key={g.g} value={g.g}>{g.g} ({g.p})</option>)}
                    </select>
                  ) : (
                    <input aria-label={`Semester ${si + 1} subject ${ri + 1} grade point`} className={cell} inputMode="decimal" placeholder={`0–${max}`} value={r.gp} onChange={(e) => updSub(si, r.id, { gp: e.target.value })} />
                  )}
                  <button type="button" onClick={() => delSub(si, r.id)} aria-label={`Remove subject ${ri + 1}`} className="rounded-lg border border-zinc-300 dark:border-white/15 text-zinc-500 hover:text-red-600">×</button>
                </div>
              ))}
            </div>
            <button type="button" onClick={() => addSub(si)} className={`${btn} mt-3 border border-dashed border-zinc-300 dark:border-white/20`}>+ Add subject</button>
          </div>
        ))}
        <button type="button" onClick={() => setSems((x) => [...x, sem()])} className={`${btn} w-full border-2 border-dashed border-brand-orange/40 text-brand-orange py-3`}>+ Add semester</button>
      </div>

      <aside className={`${card} p-5 h-fit lg:sticky lg:top-24`} aria-live="polite">
        <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">Cumulative CGPA</div>
        <div className="text-5xl font-black text-zinc-900 dark:text-white mt-1">{Number.isFinite(calc.cgpa) ? r2(calc.cgpa).toFixed(2) : "–"}<span className="text-lg text-zinc-400 font-bold"> / {max}</span></div>
        <div className="text-[12px] font-semibold text-brand-orange mt-1">{scaleId === "custom" ? "Custom scale (your values)" : mode === "points" ? "Manual grade points" : SCALES[scaleId].label}</div>
        <div className="text-[13px] text-zinc-600 dark:text-zinc-400 mt-1">{calc.tc} total credits · {r2(calc.tw)} credit points</div>
        {pct !== null && (
          <div className="mt-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 p-3">
            <div className="text-[12px] font-bold text-amber-800 dark:text-amber-300">Percentage (reported R22 rule)</div>
            <div className="text-2xl font-black text-zinc-900 dark:text-white">{pct}%</div>
            <div className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-1">(CGPA − 0.5) × 10. Not verified by Skillsha from the official R22 regulation – confirm with your college.</div>
          </div>
        )}
        <ul className="mt-4 space-y-1.5 text-[13px]">
          {calc.per.map((p, i) => (
            <li key={i} className="flex justify-between gap-2"><span>Semester {i + 1}</span><span className="font-semibold">{Number.isFinite(p.sgpa) ? r2(p.sgpa).toFixed(2) : "–"} · {p.c} cr</span></li>
          ))}
        </ul>
        {calc.errors.length > 0 && <ul role="alert" className="mt-3 space-y-1 text-[12px] font-semibold text-red-600">{calc.errors.slice(0, 4).map((e) => <li key={e}>{e}</li>)}</ul>}
        {mode === "grade" && gradeCounts.length > 0 && (
          <div className="mt-4"><div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500 mb-1.5">Grade-wise summary</div>
            <div className="flex flex-wrap gap-1.5">{gradeCounts.map(([g, c]) => <span key={g} className="px-2 py-1 rounded-lg bg-zinc-100 dark:bg-white/10 text-[12px] font-bold">{g} × {c}</span>)}</div></div>
        )}
        <details className="mt-4 text-[12px] text-zinc-600 dark:text-zinc-400">
          <summary className="cursor-pointer font-bold text-zinc-800 dark:text-zinc-200">Breakdown</summary>
          <p className="mt-2 font-mono">SGPA = Σ(credits × grade point) ÷ Σ credits</p>
          <p className="font-mono">CGPA = Σ all credit points ÷ Σ all credits = {r2(calc.tw)} ÷ {calc.tc}{Number.isFinite(calc.cgpa) ? ` = ${r2(calc.cgpa).toFixed(2)}` : ""}</p>
        </details>
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={copy} disabled={!Number.isFinite(calc.cgpa)} className={`${btn} bg-brand-orange text-white disabled:opacity-50`}>{copied ? "Copied!" : "Copy"}</button>
          <button type="button" onClick={reset} className={`${btn} border border-zinc-300 dark:border-white/15`}>Reset</button>
        </div>
      </aside>
    </div>
  );
}
