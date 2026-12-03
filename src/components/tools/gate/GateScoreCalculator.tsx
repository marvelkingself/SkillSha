"use client";

import { useMemo, useState } from "react";
import { CATEGORY_LABEL, PAPERS, QUALIFYING, SQ, ST, categoryFromGeneral, clipScore, gateScore, normalise, type Category } from "@/lib/tools/gateScore";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const inp = "mt-1.5 w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-[16px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const lbl = "block text-[13px] font-bold text-zinc-700 dark:text-zinc-300";
const YEARS = ["2025", "2026", "2027"];
const num = (s: string) => (s.trim() === "" ? NaN : Number(s));
const f2 = (n: number) => (Math.round(n * 100) / 100).toString();

export default function GateScoreCalculator() {
  const [year, setYear] = useState("2025");
  const [paper, setPaper] = useState("CS");
  const [cat, setCat] = useState<Category>("gen");
  const [marks, setMarks] = useState("");
  const [maxMarks, setMaxMarks] = useState("100");
  const [mt, setMt] = useState("");
  const [mqOverride, setMqOverride] = useState("");
  const [useNorm, setUseNorm] = useState(false);
  const [nMti, setNMti] = useState("");
  const [nMiq, setNMiq] = useState("");
  const [nMtg, setNMtg] = useState("");
  const [nMgq, setNMgq] = useState("");

  const official = QUALIFYING[year]?.[paper];
  const overridden = mqOverride.trim() !== "";
  const mqGen = overridden ? num(mqOverride) : official?.gen ?? NaN;
  const quals = Number.isFinite(mqGen) ? (official && !overridden ? official : categoryFromGeneral(mqGen)) : null;
  const paperInfo = PAPERS.find((p) => p.code === paper)!;

  const calc = useMemo(() => {
    const raw = num(marks), max = num(maxMarks), Mt = num(mt);
    const errs: string[] = [];
    if (!Number.isFinite(raw)) return { errs, ready: false as const };
    if (!(max > 0)) errs.push("Maximum marks must be more than 0.");
    else if (raw < -max / 3 || raw > max) errs.push(`Marks must be between −${f2(max / 3)} (negative marking) and ${max}.`);
    if (!quals) errs.push("Enter the general category qualifying marks (Mq) for your paper.");
    let M = max > 0 ? (raw / max) * 100 : NaN;
    let normNote = "";
    if (useNorm) {
      const a = [nMti, nMiq, nMtg, nMgq].map(num);
      if (a.some((x) => !Number.isFinite(x))) errs.push("Fill in all four normalisation parameters, or switch normalisation off.");
      else {
        try {
          const before = M;
          M = normalise(M, a[0], a[1], a[2], a[3]);
          normNote = `Normalised marks: (${a[2]} − ${a[3]}) ÷ (${a[0]} − ${a[1]}) × (${f2(before)} − ${a[1]}) + ${a[3]} = ${f2(M)}`;
        } catch (e) { errs.push((e as Error).message); }
      }
    }
    if (!Number.isFinite(Mt)) errs.push("Enter Mt – the mean marks of the top 0.1% of candidates in your paper.");
    if (errs.length || !quals) return { errs, ready: false as const };
    const Mq = quals.gen;
    let s: number;
    try { s = gateScore(M, Mq, Mt); } catch (e) { return { errs: [(e as Error).message], ready: false as const }; }
    const catCut = quals[cat];
    const qualified = M >= catCut;
    const sens = [-5, -2.5, 0, 2.5, 5].map((d) => ({ mt: Mt + d, s: Mt + d > Mq ? clipScore(gateScore(M, Mq, Mt + d)) : NaN }));
    return { errs, ready: true as const, M, Mq, Mt, s, shown: clipScore(s), catCut, qualified, normNote, sens };
  }, [marks, maxMarks, mt, quals, cat, useNorm, nMti, nMiq, nMtg, nMgq]);

  const pct = calc.ready ? calc.shown / 1000 : 0;

  return (
    <div className="max-w-5xl mx-auto grid gap-5 lg:grid-cols-[1.05fr_1fr]">
      <div className={`${card} p-5 sm:p-7 space-y-5`}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={lbl}>GATE year
            <select value={year} onChange={(e) => setYear(e.target.value)} className={inp}>{YEARS.map((y) => <option key={y}>{y}</option>)}</select>
          </label>
          <label className={lbl}>Paper
            <select value={paper} onChange={(e) => setPaper(e.target.value)} className={inp}>{PAPERS.map((p) => <option key={p.code} value={p.code}>{p.code === "OTHER" ? p.name : `${p.code} – ${p.name}`}</option>)}</select>
          </label>
        </div>
        <fieldset>
          <legend className={`${lbl} mb-1.5`}>Category</legend>
          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(CATEGORY_LABEL) as Category[]).map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`px-2 py-2.5 rounded-xl text-[13px] font-bold border ${cat === c ? "bg-brand-orange text-white border-brand-orange" : "border-zinc-300 dark:border-white/15 text-zinc-700 dark:text-zinc-300"}`}>{CATEGORY_LABEL[c]}</button>
            ))}
          </div>
        </fieldset>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={lbl}>Marks obtained
            <input inputMode="decimal" value={marks} onChange={(e) => setMarks(e.target.value)} placeholder="e.g. 52.33" className={inp} />
          </label>
          <label className={lbl}>Maximum marks
            <input inputMode="decimal" value={maxMarks} onChange={(e) => setMaxMarks(e.target.value)} className={inp} />
          </label>
        </div>
        <div className="rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-4 space-y-3">
          <div className="text-[13px] font-bold text-zinc-800 dark:text-zinc-200">Qualifying marks (out of 100)</div>
          {official ? (
            <p className="text-[12.5px] text-zinc-600 dark:text-zinc-400">Published GATE {year} {paper} cut-offs: General {official.gen}, OBC-NCL/EWS {official.obc}, SC/ST/PwD {official.sc}. Override only if you have a newer official figure.</p>
          ) : (
            <p className="text-[12.5px] text-amber-700 dark:text-amber-400">No published cut-off for {paper === "OTHER" ? "this paper" : `GATE ${year} ${paper}`} is stored here yet. Enter the general category qualifying mark from the official result notice; category cut-offs are then derived as 90% (OBC-NCL/EWS) and 2/3 (SC/ST/PwD) of it.</p>
          )}
          <label className={lbl}>General qualifying marks (Mq){official ? " – optional override" : ""}
            <input inputMode="decimal" value={mqOverride} onChange={(e) => setMqOverride(e.target.value)} placeholder={official ? String(official.gen) : "e.g. 28.5"} className={inp} />
          </label>
          {quals && <p className="text-[12.5px] text-zinc-600 dark:text-zinc-400">Qualifying mark for {CATEGORY_LABEL[cat]}: <b>{quals[cat]}</b></p>}
        </div>
        <label className={lbl}>Mt – mean marks of the top 0.1% of candidates
          <input inputMode="decimal" value={mt} onChange={(e) => setMt(e.target.value)} placeholder="e.g. 80" className={inp} />
          <span className="mt-1 block text-[12px] font-normal text-zinc-500">Top 10 candidates if fewer than 10,000 appeared. Mt is not always published, so treat the result as an estimate unless you have the official value. The sensitivity table shows how much it matters.</span>
        </label>
        <div>
          <label className="flex items-start gap-2 text-[13px] font-bold text-zinc-700 dark:text-zinc-300">
            <input type="checkbox" checked={useNorm} onChange={(e) => setUseNorm(e.target.checked)} className="mt-0.5 w-4 h-4 accent-[#2563EB]" />
            <span>My paper was held in more than one session – normalise my marks{paperInfo.multiSession ? " (this paper has been held in multiple sessions in recent years)" : ""}</span>
          </label>
          {useNorm && (
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {([["M̄ti – top 0.1% mean, your session", nMti, setNMti], ["Miq – mean + SD, your session", nMiq, setNMiq], ["M̄tg – top 0.1% mean, all sessions", nMtg, setNMtg], ["Mgq – mean + SD, all sessions", nMgq, setNMgq]] as const).map(([l, v, set]) => (
                <label key={l} className="block text-[12px] font-bold text-zinc-600 dark:text-zinc-400">{l}
                  <input inputMode="decimal" value={v} onChange={(e) => set(e.target.value)} className={inp} />
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-5" aria-live="polite">
        <div className={`${card} p-6 sm:p-7 text-center`}>
          <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">Estimated GATE score</div>
          <div className="relative mx-auto mt-3 w-56 h-28 overflow-hidden">
            <svg viewBox="0 0 200 100" className="w-full h-full" aria-hidden="true">
              <path d="M10 100 A90 90 0 0 1 190 100" fill="none" stroke="currentColor" strokeWidth="14" className="text-zinc-200 dark:text-white/10" />
              <path d="M10 100 A90 90 0 0 1 190 100" fill="none" stroke="#2563EB" strokeWidth="14" strokeDasharray={`${pct * 282.7} 282.7`} strokeLinecap="round" />
            </svg>
            <div className="absolute inset-x-0 bottom-0 text-4xl font-bold text-zinc-900 dark:text-white">{calc.ready ? Math.round(calc.shown) : "—"}</div>
          </div>
          <div className="text-[13px] text-zinc-500 mt-1">out of 1000</div>
          {calc.ready && (
            <div className={`mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-bold ${calc.qualified ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : "bg-red-500/10 text-red-700 dark:text-red-400"}`}>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">{calc.qualified ? "verified" : "cancel"}</span>
              {calc.qualified ? `Qualified (${CATEGORY_LABEL[cat]} cut-off ${calc.catCut})` : `Not qualified – below the ${CATEGORY_LABEL[cat]} cut-off of ${calc.catCut}`}
            </div>
          )}
          {calc.ready && !calc.qualified && <p className="mt-3 text-[12.5px] text-zinc-500">GATE issues a score card only to qualified candidates. The number above is the formula value, shown for reference.</p>}
          {calc.ready && <p className="mt-3 text-[12px] font-semibold text-amber-700 dark:text-amber-400">Estimate – it depends on the Mt value you entered.</p>}
          {!calc.ready && calc.errs.length === 0 && <p className="mt-4 text-[14px] text-zinc-500">Enter your marks and Mt to see your estimated score.</p>}
          {calc.errs.length > 0 && <ul role="alert" className="mt-4 text-left text-[13px] text-red-600 space-y-1 list-disc pl-5">{calc.errs.map((e) => <li key={e}>{e}</li>)}</ul>}
        </div>

        {calc.ready && (
          <>
            <div className={`${card} p-5 sm:p-6`}>
              <h3 className="text-[15px] font-bold text-zinc-900 dark:text-white">How your score was calculated</h3>
              <ol className="mt-3 space-y-2 text-[13.5px] text-zinc-700 dark:text-zinc-300 list-decimal pl-5">
                <li>Marks out of 100: {marks} ÷ {maxMarks} × 100 = <b>{f2((num(marks) / num(maxMarks)) * 100)}</b></li>
                {calc.normNote && <li>{calc.normNote}</li>}
                <li>Score = Sq + (St − Sq) × (M − Mq) ÷ (Mt − Mq), with Sq = {SQ} and St = {ST}</li>
                <li>= {SQ} + {ST - SQ} × ({f2(calc.M)} − {calc.Mq}) ÷ ({calc.Mt} − {calc.Mq})</li>
                <li>= {SQ} + {ST - SQ} × {f2((calc.M - calc.Mq) / (calc.Mt - calc.Mq))} = <b>{f2(calc.s)}</b>{calc.s !== calc.shown ? ` → shown as ${f2(calc.shown)} (scores are reported between 0 and 1000)` : ""}</li>
                <li>Qualifying check (separate from the score): {f2(calc.M)} {calc.qualified ? "≥" : "<"} {calc.catCut} ({CATEGORY_LABEL[cat]})</li>
              </ol>
            </div>
            <div className={`${card} p-5 sm:p-6`}>
              <h3 className="text-[15px] font-bold text-zinc-900 dark:text-white">Sensitivity to Mt</h3>
              <p className="text-[12.5px] text-zinc-500 mt-1">How your score changes if the real Mt is slightly different from the value you entered.</p>
              <table className="mt-3 w-full text-[14px]">
                <thead><tr className="text-left text-zinc-500 text-[12px] uppercase"><th className="py-1.5">Mt</th><th className="py-1.5">Score</th></tr></thead>
                <tbody>{calc.sens.map((r) => <tr key={r.mt} className={`border-t border-zinc-100 dark:border-white/5 ${r.mt === calc.Mt ? "font-bold text-brand-orange" : ""}`}><td className="py-1.5">{f2(r.mt)}</td><td className="py-1.5">{Number.isFinite(r.s) ? Math.round(r.s) : "—"}</td></tr>)}</tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
