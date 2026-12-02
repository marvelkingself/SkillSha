"use client";

import { useMemo, useState } from "react";
import { INTERNAL_PRESETS, compScore, round2, type Comp } from "@/lib/tools/internalPresets";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const cell = "w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-2.5 py-2 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const COLORS = ["bg-sky-500", "bg-violet-500", "bg-emerald-500", "bg-amber-500", "bg-rose-500", "bg-cyan-500", "bg-lime-500"];
const clone = (c: Comp[]) => c.map((x) => (x.kind === "tests" ? { ...x, scores: [...x.scores] } : { ...x }));

export default function InternalMarksPlanner({ university }: { university: "ktu" | "vtu" }) {
  const presets = INTERNAL_PRESETS[university];
  const [pid, setPid] = useState(presets[0].id);
  const preset = presets.find((p) => p.id === pid);
  const [comps, setComps] = useState<Comp[]>(clone(presets[0].comps));
  const [subject, setSubject] = useState("");
  const [target, setTarget] = useState("");
  const [customMax, setCustomMax] = useState("50");
  const [customMin, setCustomMin] = useState("");

  const choose = (id: string) => {
    setPid(id);
    const p = presets.find((x) => x.id === id);
    setComps(p ? clone(p.comps) : [{ kind: "simple", name: "Test 1", weight: 25, max: 25, obtained: "" }, { kind: "simple", name: "Assignment", weight: 25, max: 25, obtained: "" }]);
  };
  const upd = (i: number, patch: Partial<Comp>) => setComps(comps.map((c, j) => (j === i ? ({ ...c, ...patch } as Comp) : c)));

  const cieMax = preset ? preset.cieMax : Number(customMax) || 0;
  const minCie = preset ? preset.minCie : customMin.trim() ? Number(customMin) : undefined;
  const weightSum = comps.reduce((s, c) => s + (Number(c.weight) || 0), 0);
  const scores = comps.map(compScore);
  const total = scores.reduce((s, x) => s + x.value, 0);
  const remainingWeight = comps.reduce((s, c, i) => s + (scores[i].filled ? 0 : c.weight), 0);
  const filledWeight = weightSum - remainingWeight;
  const tgt = target.trim() ? Number(target) : NaN;
  const tgtErr = target.trim() && (!Number.isFinite(tgt) || tgt < 0 || tgt > cieMax) ? `Target must be between 0 and ${cieMax}.` : "";
  const filledTotal = scores.reduce((s, x) => s + (x.filled ? x.value : 0), 0);

  const plan = useMemo(() => {
    if (!Number.isFinite(tgt) || tgtErr) return null;
    const need = tgt - filledTotal;
    if (need <= 0) return { kind: "met" as const, need: 0 };
    if (remainingWeight <= 0) return { kind: "missed" as const, need };
    const pct = (need / remainingWeight) * 100;
    return pct > 100 ? { kind: "impossible" as const, need, pct } : { kind: "need" as const, need, pct };
  }, [tgt, tgtErr, filledTotal, remainingWeight]);

  return (
    <div className={`${card} p-5 sm:p-8 max-w-4xl mx-auto`}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">{university.toUpperCase()} scheme / course type
          <select value={pid} onChange={(e) => choose(e.target.value)} className={`${cell} mt-1.5`}>
            {presets.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
            <option value="custom">Custom structure (my course differs)</option>
          </select>
        </label>
        <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Subject name or code (optional)
          <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder={university === "ktu" ? "e.g. CST201 Data Structures" : "e.g. BCS301 Mathematics"} className={`${cell} mt-1.5`} />
        </label>
      </div>
      {preset ? (
        <div className="mt-3 text-[12px] text-zinc-600 dark:text-zinc-400">
          <span className={`inline-block mr-2 px-2 py-0.5 rounded-full font-bold ${preset.verified ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : "bg-amber-500/15 text-amber-700 dark:text-amber-400"}`}>{preset.verified ? "Regulation-based" : "Unverified – check syllabus"}</span>
          {preset.source}
        </div>
      ) : (
        <div className="mt-3 grid grid-cols-2 gap-3">
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Maximum CIE marks<input inputMode="decimal" value={customMax} onChange={(e) => setCustomMax(e.target.value)} className={`${cell} mt-1`} /></label>
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Minimum CIE to pass (optional)<input inputMode="decimal" value={customMin} onChange={(e) => setCustomMin(e.target.value)} className={`${cell} mt-1`} /></label>
        </div>
      )}

      <div className="mt-6 space-y-3">
        {comps.map((c, i) => {
          const sc = scores[i];
          return (
            <div key={i} className="rounded-2xl border border-zinc-200 dark:border-white/10 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${COLORS[i % COLORS.length]}`} aria-hidden="true" />
                <input aria-label="Component name" value={c.name} onChange={(e) => upd(i, { name: e.target.value })} className={`${cell} flex-1 min-w-[10rem] font-semibold`} />
                <label className="text-[12px] font-bold text-zinc-500 flex items-center gap-1">Weight
                  <input aria-label={`${c.name} weight`} inputMode="decimal" value={c.weight} onChange={(e) => upd(i, { weight: Number(e.target.value) || 0 })} className={`${cell} w-20`} />
                </label>
                <button type="button" onClick={() => setComps(comps.filter((_, j) => j !== i))} aria-label={`Remove ${c.name}`} className="text-zinc-400 hover:text-red-600"><span className="material-symbols-outlined text-[20px]" aria-hidden="true">delete</span></button>
              </div>
              <div className="mt-3 flex flex-wrap items-end gap-3">
                {c.kind === "simple" ? (
                  <>
                    <label className="text-[12px] font-bold text-zinc-500">Obtained<input inputMode="decimal" value={c.obtained} onChange={(e) => upd(i, { obtained: e.target.value })} className={`${cell} w-24 mt-1 block`} placeholder="—" /></label>
                    <label className="text-[12px] font-bold text-zinc-500">Out of<input inputMode="decimal" value={c.max} onChange={(e) => upd(i, { max: Math.max(1, Number(e.target.value) || 1) })} className={`${cell} w-24 mt-1 block`} /></label>
                    {c.name.toLowerCase().includes("attendance") && <span className="text-[12px] text-zinc-500 pb-2">Enter attendance % (out of 100)</span>}
                  </>
                ) : (
                  <>
                    {c.scores.map((s, k) => (
                      <label key={k} className="text-[12px] font-bold text-zinc-500">Test {k + 1}<input inputMode="decimal" value={s} onChange={(e) => upd(i, { scores: c.scores.map((x, j) => (j === k ? e.target.value : x)) } as Partial<Comp>)} className={`${cell} w-20 mt-1 block`} placeholder="—" /></label>
                    ))}
                    <label className="text-[12px] font-bold text-zinc-500">Each out of<input inputMode="decimal" value={c.max} onChange={(e) => upd(i, { max: Math.max(1, Number(e.target.value) || 1) })} className={`${cell} w-20 mt-1 block`} /></label>
                    <label className="text-[12px] font-bold text-zinc-500">Rule
                      <select value={c.rule} onChange={(e) => upd(i, { rule: e.target.value as "average" | "best2" } as Partial<Comp>)} className={`${cell} mt-1 block`}>
                        <option value="average">Average of all</option><option value="best2">Average of best 2</option>
                      </select>
                    </label>
                    <div className="flex gap-1 pb-1">
                      <button type="button" onClick={() => upd(i, { scores: [...c.scores, ""] } as Partial<Comp>)} className="text-[12px] font-bold text-brand-orange">+ test</button>
                      {c.scores.length > 1 && <button type="button" onClick={() => upd(i, { scores: c.scores.slice(0, -1) } as Partial<Comp>)} className="text-[12px] font-bold text-zinc-500">− test</button>}
                    </div>
                  </>
                )}
                <div className="ml-auto text-right">
                  {sc.error ? <span role="alert" className="text-[12px] font-semibold text-red-600">{sc.error}</span> : <>
                    <div className="text-[18px] font-bold text-zinc-900 dark:text-white">{round2(sc.value)} <span className="text-[13px] text-zinc-500">/ {c.weight}</span></div>
                    <div className="text-[11px] font-mono text-zinc-500">{sc.working}</div>
                  </>}
                </div>
              </div>
            </div>
          );
        })}
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => setComps([...comps, { kind: "simple", name: "Quiz / seminar", weight: 5, max: 10, obtained: "" }])} className="text-[14px] font-bold text-brand-orange">+ Add component</button>
          <button type="button" onClick={() => setComps([...comps, { kind: "tests", name: "Tests", weight: 10, max: 20, rule: "average", scores: ["", ""] }])} className="text-[14px] font-bold text-brand-orange">+ Add test group</button>
        </div>
        {Math.abs(weightSum - cieMax) > 1e-9 && <p role="alert" className="text-[13px] font-semibold text-amber-700 dark:text-amber-400">Component weights add up to {round2(weightSum)}, but maximum CIE is {cieMax}. Adjust the weights so they match.</p>}
      </div>

      <div className="mt-6 rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-5" aria-live="polite">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">{subject ? `${subject} – ` : ""}Total internal marks</div>
            <div className="text-4xl font-bold text-zinc-900 dark:text-white">{round2(total)} <span className="text-xl text-zinc-500">/ {cieMax}</span></div>
            <div className="text-[13px] text-zinc-500">{cieMax ? round2((total / cieMax) * 100) : 0}% · weights entered so far: {round2(filledWeight)} of {round2(weightSum)}</div>
          </div>
          {minCie !== undefined && Number.isFinite(minCie) && (
            <span className={`px-3 py-1.5 rounded-full text-[13px] font-bold ${total >= minCie ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : remainingWeight > 0 ? "bg-amber-500/10 text-amber-700 dark:text-amber-400" : "bg-red-500/10 text-red-700 dark:text-red-400"}`}>
              {total >= minCie ? `Eligible (≥ ${minCie} CIE)` : remainingWeight > 0 ? `Need ${round2(minCie - total)} more for minimum ${minCie}` : `Below minimum CIE (${minCie})`}
            </span>
          )}
        </div>
        <div className="mt-3 h-4 rounded-full bg-zinc-200 dark:bg-white/10 overflow-hidden flex" aria-hidden="true">
          {scores.map((s, i) => <div key={i} className={COLORS[i % COLORS.length]} style={{ width: `${cieMax ? (s.value / cieMax) * 100 : 0}%` }} title={comps[i].name} />)}
        </div>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-zinc-600 dark:text-zinc-400">
          {comps.map((c, i) => <span key={i} className="flex items-center gap-1"><span className={`w-2 h-2 rounded-full ${COLORS[i % COLORS.length]}`} />{c.name}: {round2(scores[i].value)}</span>)}
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-[200px_1fr] items-end">
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">My target CIE marks<input inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} placeholder={`e.g. ${Math.round(cieMax * 0.8)}`} className={`${cell} mt-1.5`} /></label>
          <div className="text-[14px] text-zinc-700 dark:text-zinc-300">
            {tgtErr ? <span role="alert" className="text-red-600 font-semibold">{tgtErr}</span>
              : !plan ? <span className="text-zinc-500">Enter a target to see what you need in the components you have not completed yet.</span>
              : plan.kind === "met" ? <span className="text-emerald-600 font-semibold">Target already reached with the completed components.</span>
              : plan.kind === "missed" ? <span className="text-red-600 font-semibold">All components are filled; you are {round2(plan.need)} marks short of the target.</span>
              : plan.kind === "impossible" ? <span className="text-red-600 font-semibold">You would need {round2(plan.need)} of the remaining {round2(remainingWeight)} marks – not reachable.</span>
              : <span>You need <b>{round2(plan.need)}</b> of the remaining <b>{round2(remainingWeight)}</b> marks – about <b>{round2(plan.pct)}%</b> in each unfinished component.</span>}
          </div>
        </div>
        {preset && <p className="mt-4 text-[12px] text-zinc-500">{preset.notes}</p>}
      </div>
      <div className="mt-5 flex gap-3">
        <button type="button" onClick={() => { choose(pid); setTarget(""); setSubject(""); }} className="px-4 py-2.5 rounded-xl text-[14px] font-bold bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">Reset</button>
      </div>
    </div>
  );
}
