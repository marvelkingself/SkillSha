"use client";
import { useEffect, useMemo, useState, type DragEvent } from "react";
import { DATASETS, getDataset, type FieldDef } from "./datasets";
import { AGGS, AGG_LABEL, SEP, computePivot, distinctValues, emptyConfig, fieldLabel, formatNum, type Agg, type Grouping, type PivotConfig } from "./pivot";
import { CHALLENGES, checkAnswer, type CheckResult, type Difficulty } from "./challenges";

type Zone = "rows" | "columns" | "values" | "filters";
const ZONES: { id: Zone; label: string; help: string }[] = [
  { id: "filters", label: "Filters", help: "Limit which source rows count" },
  { id: "columns", label: "Columns", help: "Categories across the top" },
  { id: "rows", label: "Rows", help: "Categories down the side" },
  { id: "values", label: "Values", help: "Numbers to calculate" },
];
const LS = "skillsha-pivot-practice-v1";
interface Progress { solved: string[]; attempts: number }
const btn = "px-3 py-1.5 rounded-lg text-[13px] font-semibold transition";
const diffColor: Record<Difficulty, string> = { easy: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300", medium: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300", hard: "bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300" };

export default function PivotPractice() {
  const [dsId, setDsId] = useState(DATASETS[0].id);
  const [cfg, setCfg] = useState<PivotConfig>(emptyConfig);
  const [sel, setSel] = useState<string | null>(null);
  const [diff, setDiff] = useState<Difficulty | "all">("all");
  const [chId, setChId] = useState<string | null>(CHALLENGES[0].id);
  const [result, setResult] = useState<CheckResult | null>(null);
  const [showSol, setShowSol] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [progress, setProgress] = useState<Progress>({ solved: [], attempts: 0 });
  const [loaded, setLoaded] = useState(false);
  const [openFilter, setOpenFilter] = useState<string | null>(null);

  useEffect(() => {
    try { const p = JSON.parse(localStorage.getItem(LS) || "null"); if (p && Array.isArray(p.solved)) setProgress({ solved: p.solved, attempts: Number(p.attempts) || 0 }); } catch { /* ignore */ }
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) try { localStorage.setItem(LS, JSON.stringify(progress)); } catch { /* ignore */ } }, [progress, loaded]);

  const ds = getDataset(dsId);
  const challenge = CHALLENGES.find((c) => c.id === chId) ?? null;
  const pivot = useMemo(() => computePivot(ds.rows, cfg), [ds, cfg]);
  const visible = CHALLENGES.filter((c) => diff === "all" || c.difficulty === diff);
  const fieldDef = (n: string) => ds.fields.find((f) => f.name === n) as FieldDef | undefined;

  const touch = (next: PivotConfig) => { setCfg(next); setResult(null); };
  const loadChallenge = (id: string) => {
    const ch = CHALLENGES.find((c) => c.id === id)!;
    setChId(id); setDsId(ch.dataset); setCfg(emptyConfig()); setResult(null); setShowSol(false); setShowHint(false); setSel(null);
  };
  const switchDataset = (id: string) => { setDsId(id); setCfg(emptyConfig()); setResult(null); setSel(null); if (challenge && challenge.dataset !== id) setChId(null); };

  function addTo(zone: Zone, field: string, from?: { zone: Zone; index: number }) {
    const next: PivotConfig = { ...cfg, rows: [...cfg.rows], columns: [...cfg.columns], values: [...cfg.values], filters: [...cfg.filters], groups: { ...cfg.groups } };
    if (from) {
      if (from.zone === zone) return;
      if (from.zone === "values") next.values.splice(from.index, 1);
      else if (from.zone === "filters") next.filters.splice(from.index, 1);
      else next[from.zone].splice(from.index, 1);
    }
    const t = fieldDef(field)?.type;
    if (zone === "values") next.values.push({ field, agg: t === "number" ? "sum" : "count" });
    else if (zone === "filters") { if (!next.filters.some((f) => f.field === field)) next.filters.push({ field, include: null }); }
    else {
      next.rows = next.rows.filter((f) => f !== field); next.columns = next.columns.filter((f) => f !== field);
      next[zone].push(field);
    }
    touch(next); setSel(null);
  }
  function removeFrom(zone: Zone, index: number) {
    const next = { ...cfg };
    if (zone === "values") next.values = cfg.values.filter((_, i) => i !== index);
    else if (zone === "filters") next.filters = cfg.filters.filter((_, i) => i !== index);
    else next[zone] = cfg[zone].filter((_, i) => i !== index);
    touch(next);
  }
  const setAgg = (i: number, agg: Agg) => touch({ ...cfg, values: cfg.values.map((v, j) => (j === i ? { ...v, agg } : v)) });
  const setGroup = (field: string, g: string) => {
    const groups = { ...cfg.groups };
    if (!g) delete groups[field]; else groups[field] = (g.startsWith("band") ? { band: Number(g.slice(4)) } : g) as Grouping;
    touch({ ...cfg, groups });
  };
  const toggleFilter = (i: number, val: string) => {
    const all = distinctValues(ds, cfg.filters[i].field);
    const cur = cfg.filters[i].include ?? all;
    const inc = cur.includes(val) ? cur.filter((v) => v !== val) : [...cur, val];
    const include = inc.length === all.length ? null : inc;
    touch({ ...cfg, filters: cfg.filters.map((f, j) => (j === i ? { ...f, include } : f)) });
  };
  const setFilterAll = (i: number, on: boolean) => touch({ ...cfg, filters: cfg.filters.map((f, j) => (j === i ? { ...f, include: on ? null : [] } : f)) });

  const onDrop = (zone: Zone) => (e: DragEvent) => {
    e.preventDefault();
    try { const d = JSON.parse(e.dataTransfer.getData("text/plain")); if (d.field) addTo(zone, d.field, d.from); } catch { /* ignore */ }
  };
  const drag = (field: string, from?: { zone: Zone; index: number }) => (e: DragEvent) => { e.dataTransfer.setData("text/plain", JSON.stringify({ field, from })); e.dataTransfer.effectAllowed = "move"; };

  function check() {
    if (!challenge) return;
    const r = checkAnswer(challenge, cfg);
    setResult(r);
    setProgress((p) => ({ attempts: p.attempts + 1, solved: r.correct && !p.solved.includes(challenge.id) ? [...p.solved, challenge.id] : p.solved }));
  }
  const showSolution = () => { if (challenge) { setCfg(JSON.parse(JSON.stringify(challenge.expected))); setShowSol(true); setResult(null); } };
  const resetProgress = () => { if (confirm("Reset your pivot practice score and progress?")) setProgress({ solved: [], attempts: 0 }); };
  const nextChallenge = () => { const i = visible.findIndex((c) => c.id === chId); const n = visible[(i + 1) % visible.length]; if (n) loadChallenge(n.id); };

  const groupOptions = (f: string) => {
    const t = fieldDef(f)?.type;
    if (t === "date") return [["", "Day (none)"], ["month", "Month"], ["quarter", "Quarter"], ["year", "Year"]];
    if (t === "number") return [["", "No grouping"], ["band5", "Band of 5"], ["band10", "Band of 10"], ["band20", "Band of 20"], ["band50", "Band of 50"]];
    return null;
  };
  const groupVal = (f: string) => { const g = cfg.groups?.[f]; return !g ? "" : typeof g === "object" ? `band${g.band}` : g; };

  const score = progress.solved.filter((id) => CHALLENGES.some((c) => c.id === id)).length;
  const colHeaderRows = Math.max(cfg.columns.length, 0);
  const nVals = Math.max(cfg.values.length, 1);

  return (
    <div className="space-y-5 text-[14px]">
      {/* Challenge panel */}
      <div className="rounded-2xl border border-zinc-200 dark:border-white/10 p-4 bg-white dark:bg-white/[0.03]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Difficulty filter">
            {(["all", "easy", "medium", "hard"] as const).map((d) => (
              <button key={d} onClick={() => setDiff(d)} className={`${btn} capitalize ${diff === d ? "bg-brand-orange text-white" : "bg-zinc-100 dark:bg-white/10"}`}>{d}</button>
            ))}
          </div>
          <div className="flex items-center gap-3 text-[13px]">
            <span><b>{score}</b>/{CHALLENGES.length} solved · {progress.attempts} checks</span>
            <button onClick={resetProgress} className="text-zinc-500 hover:underline">Reset score</button>
          </div>
        </div>
        <div className="h-1.5 rounded-full bg-zinc-100 dark:bg-white/10 mb-3 overflow-hidden"><div className="h-full bg-brand-orange transition-all" style={{ width: `${(score / CHALLENGES.length) * 100}%` }} /></div>
        <div className="flex gap-1.5 overflow-x-auto pb-2 mb-2">
          {visible.map((c, i) => (
            <button key={c.id} onClick={() => loadChallenge(c.id)} title={c.title}
              className={`shrink-0 w-9 h-9 rounded-lg text-[13px] font-bold border ${c.id === chId ? "border-brand-orange ring-2 ring-brand-orange/30" : "border-zinc-200 dark:border-white/10"} ${progress.solved.includes(c.id) ? "bg-emerald-500 text-white" : ""}`}>{i + 1}</button>
          ))}
        </div>
        {challenge ? (
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-[11px] font-bold uppercase px-2 py-0.5 rounded ${diffColor[challenge.difficulty]}`}>{challenge.difficulty}</span>
              <span className="text-[12px] text-zinc-500">{getDataset(challenge.dataset).name} data</span>
            </div>
            <h3 className="font-bold text-[16px]">{challenge.title}</h3>
            <p className="mb-3">{challenge.question}</p>
            <div className="flex flex-wrap gap-2">
              <button onClick={check} className={`${btn} bg-brand-orange text-white hover:opacity-90`}>Check answer</button>
              <button onClick={() => setShowHint((s) => !s)} className={`${btn} bg-zinc-100 dark:bg-white/10`}>{showHint ? "Hide hint" : "Hint"}</button>
              <button onClick={showSolution} className={`${btn} bg-zinc-100 dark:bg-white/10`}>Show solution</button>
              <button onClick={nextChallenge} className={`${btn} bg-zinc-100 dark:bg-white/10`}>Next →</button>
            </div>
            {showHint && <p className="mt-3 text-[13px] text-zinc-600 dark:text-zinc-300">💡 {challenge.hint}</p>}
            {showSol && <ol className="mt-3 list-decimal pl-5 text-[13px] space-y-0.5">{challenge.solution.map((s) => <li key={s}>{s}</li>)}</ol>}
            {result && (
              <div role="status" aria-live="polite" className={`mt-3 rounded-xl p-3 text-[13px] ${result.correct ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-500/10 dark:text-emerald-200" : "bg-rose-50 text-rose-900 dark:bg-rose-500/10 dark:text-rose-200"}`}>
                <p className="font-bold mb-1">{result.correct ? "✓ Correct" : `✗ Not quite – ${result.matched}/${result.total} expected cells match`}</p>
                <ul className="list-disc pl-5 space-y-0.5">{result.messages.map((m) => <li key={m}>{m}</li>)}</ul>
              </div>
            )}
          </div>
        ) : <p className="text-zinc-500">Free practice mode – pick a challenge above to get checked.</p>}
      </div>

      {/* Builder */}
      <div className="grid lg:grid-cols-[260px_1fr] gap-4">
        <div className="space-y-3">
          <label className="block text-[12px] font-semibold text-zinc-500">Dataset
            <select value={dsId} onChange={(e) => switchDataset(e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 px-2 py-1.5 text-[14px] text-zinc-900 dark:text-white">
              {DATASETS.map((d) => <option key={d.id} value={d.id}>{d.name} ({d.rows.length} rows)</option>)}
            </select>
          </label>
          <div className="rounded-xl border border-zinc-200 dark:border-white/10 p-3">
            <p className="text-[12px] font-semibold text-zinc-500 mb-2">PivotTable Fields <span className="font-normal">– drag, or tap then tap a zone</span></p>
            <div className="flex flex-wrap gap-1.5">
              {ds.fields.map((f) => (
                <button key={f.name} draggable onDragStart={drag(f.name)} onClick={() => setSel(sel === f.name ? null : f.name)} aria-pressed={sel === f.name}
                  className={`px-2.5 py-1 rounded-md border text-[13px] cursor-grab ${sel === f.name ? "border-brand-orange bg-brand-orange/10 font-semibold" : "border-zinc-200 dark:border-white/15 bg-zinc-50 dark:bg-white/5"}`}>
                  <span className="text-zinc-400 mr-1 text-[11px]">{f.type === "number" ? "#" : f.type === "date" ? "📅" : "Aa"}</span>{f.name}
                </button>
              ))}
            </div>
            {sel && <p className="mt-2 text-[12px] text-brand-orange">Now tap a zone below to add “{sel}”.</p>}
          </div>
          {ZONES.map((z) => (
            <div key={z.id} onDragOver={(e) => e.preventDefault()} onDrop={onDrop(z.id)} onClick={() => sel && addTo(z.id, sel)}
              className={`rounded-xl border-2 border-dashed p-2.5 min-h-[64px] transition ${sel ? "border-brand-orange/60 bg-brand-orange/5 cursor-pointer" : "border-zinc-200 dark:border-white/10"}`} aria-label={`${z.label} drop zone`}>
              <p className="text-[12px] font-bold">{z.label} <span className="font-normal text-zinc-500">· {z.help}</span></p>
              <div className="mt-1.5 space-y-1.5">
                {z.id === "values" && cfg.values.map((v, i) => (
                  <div key={i} draggable onDragStart={drag(v.field, { zone: "values", index: i })} className="flex items-center gap-1 rounded-md bg-zinc-100 dark:bg-white/10 px-2 py-1" onClick={(e) => e.stopPropagation()}>
                    <select value={v.agg} onChange={(e) => setAgg(i, e.target.value as Agg)} aria-label={`Aggregation for ${v.field}`} className="bg-transparent text-[12px] font-semibold text-brand-orange">
                      {AGGS.map((a) => <option key={a} value={a}>{AGG_LABEL[a]}</option>)}
                    </select>
                    <span className="flex-1 truncate text-[13px]">of {v.field}</span>
                    <button onClick={() => removeFrom("values", i)} aria-label={`Remove ${v.field}`} className="text-zinc-400 hover:text-rose-500">✕</button>
                  </div>
                ))}
                {(z.id === "rows" || z.id === "columns") && cfg[z.id].map((f, i) => {
                  const opts = groupOptions(f);
                  return (
                    <div key={f} draggable onDragStart={drag(f, { zone: z.id, index: i })} className="flex items-center gap-1 rounded-md bg-zinc-100 dark:bg-white/10 px-2 py-1" onClick={(e) => e.stopPropagation()}>
                      <span className="flex-1 truncate text-[13px]">{f}</span>
                      {opts && <select value={groupVal(f)} onChange={(e) => setGroup(f, e.target.value)} aria-label={`Group ${f}`} className="bg-transparent text-[12px] text-brand-orange max-w-[96px]">{opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>}
                      <button onClick={() => removeFrom(z.id, i)} aria-label={`Remove ${f}`} className="text-zinc-400 hover:text-rose-500">✕</button>
                    </div>
                  );
                })}
                {z.id === "filters" && cfg.filters.map((f, i) => {
                  const all = distinctValues(ds, f.field);
                  const inc = f.include ?? all;
                  return (
                    <div key={f.field} draggable onDragStart={drag(f.field, { zone: "filters", index: i })} className="rounded-md bg-zinc-100 dark:bg-white/10 px-2 py-1" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center gap-1">
                        <button onClick={() => setOpenFilter(openFilter === f.field ? null : f.field)} className="flex-1 text-left truncate text-[13px]">{f.field} <span className="text-[11px] text-zinc-500">({f.include === null ? "All" : `${inc.length}/${all.length}`}) ▾</span></button>
                        <button onClick={() => removeFrom("filters", i)} aria-label={`Remove filter ${f.field}`} className="text-zinc-400 hover:text-rose-500">✕</button>
                      </div>
                      {openFilter === f.field && (
                        <div className="mt-1 max-h-40 overflow-y-auto space-y-0.5 text-[12px]">
                          <div className="flex gap-2 mb-1"><button className="text-brand-orange" onClick={() => setFilterAll(i, true)}>All</button><button className="text-brand-orange" onClick={() => setFilterAll(i, false)}>None</button></div>
                          {all.map((val) => <label key={val} className="flex items-center gap-1.5"><input type="checkbox" checked={inc.includes(val)} onChange={() => toggleFilter(i, val)} />{val}</label>)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
          <button onClick={() => touch(emptyConfig())} className={`${btn} w-full bg-zinc-100 dark:bg-white/10`}>Clear pivot</button>
        </div>

        <div className="space-y-4 min-w-0">
          {/* Pivot output */}
          <div className="rounded-xl border border-zinc-200 dark:border-white/10 overflow-hidden">
            <div className="px-3 py-2 bg-zinc-50 dark:bg-white/5 text-[12px] font-semibold flex justify-between"><span>PivotTable</span><span className="text-zinc-500 font-normal">{pivot.sourceCount} of {ds.rows.length} source rows</span></div>
            {!cfg.values.length && !cfg.rows.length && !cfg.columns.length ? (
              <p className="p-6 text-center text-zinc-500">Add fields to Rows, Columns and Values to build a pivot table.</p>
            ) : (
              <div className="overflow-auto max-h-[440px]">
                <table className="text-[13px] border-collapse min-w-full">
                  <thead className="bg-blue-50 dark:bg-brand-orange/10 sticky top-0">
                    {Array.from({ length: colHeaderRows }).map((_, lvl) => (
                      <tr key={lvl}>
                        <th className="px-2 py-1 text-left border-b border-zinc-200 dark:border-white/10" colSpan={Math.max(cfg.rows.length, 1)}>{lvl === 0 ? `Columns: ${cfg.columns.map((f) => fieldLabel(f, cfg.groups?.[f])).join(" › ")}` : ""}</th>
                        {pivot.colKeys.map((ck) => <th key={ck.join(SEP)} colSpan={nVals} className="px-2 py-1 text-right border-b border-zinc-200 dark:border-white/10 whitespace-nowrap">{ck[lvl]}</th>)}
                        <th colSpan={nVals} className="px-2 py-1 text-right border-b border-zinc-200 dark:border-white/10">{lvl === 0 ? "Grand Total" : ""}</th>
                      </tr>
                    ))}
                    <tr>
                      {(cfg.rows.length ? cfg.rows : [""]).map((f, i) => <th key={i} className="px-2 py-1 text-left border-b border-zinc-300 dark:border-white/15 whitespace-nowrap">{f ? fieldLabel(f, cfg.groups?.[f]) : ""}</th>)}
                      {(cfg.columns.length ? [...pivot.colKeys, null] : [null]).map((ck, j) => (cfg.values.length ? pivot.valueLabels : [""]).map((vl, i) => <th key={`${j}-${i}`} className="px-2 py-1 text-right border-b border-zinc-300 dark:border-white/15 whitespace-nowrap">{vl}</th>))}
                    </tr>
                  </thead>
                  <tbody>
                    {pivot.rowKeys.map((rk) => {
                      const rs = rk.join(SEP);
                      return (
                        <tr key={rs} className="odd:bg-white even:bg-zinc-50/60 dark:odd:bg-transparent dark:even:bg-white/[0.02]">
                          {(cfg.rows.length ? rk : ["Total"]).map((k, i) => <td key={i} className="px-2 py-1 whitespace-nowrap font-medium">{k}</td>)}
                          {cfg.columns.length > 0 && pivot.colKeys.map((ck) => cfg.values.map((v, i) => <td key={ck.join(SEP) + i} className="px-2 py-1 text-right tabular-nums">{formatNum(pivot.cells.get(rs)?.get(ck.join(SEP))?.[i], v.agg)}</td>))}
                          {cfg.values.map((v, i) => <td key={"t" + i} className="px-2 py-1 text-right tabular-nums font-semibold">{formatNum(pivot.rowTotals.get(rs)?.[i], v.agg)}</td>)}
                        </tr>
                      );
                    })}
                    {cfg.rows.length > 0 && (
                      <tr className="border-t-2 border-zinc-300 dark:border-white/20 font-bold bg-blue-50/60 dark:bg-brand-orange/5">
                        <td className="px-2 py-1" colSpan={cfg.rows.length}>Grand Total</td>
                        {cfg.columns.length > 0 && pivot.colKeys.map((ck) => cfg.values.map((v, i) => <td key={ck.join(SEP) + i} className="px-2 py-1 text-right tabular-nums">{formatNum(pivot.colTotals.get(ck.join(SEP))?.[i], v.agg)}</td>))}
                        {cfg.values.map((v, i) => <td key={"g" + i} className="px-2 py-1 text-right tabular-nums">{formatNum(pivot.grand[i], v.agg)}</td>)}
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Source grid */}
          <div className="rounded-xl border border-zinc-200 dark:border-white/10 overflow-hidden">
            <div className="px-3 py-2 bg-zinc-50 dark:bg-white/5 text-[12px] font-semibold">Source data – {ds.name} <span className="font-normal text-zinc-500">({ds.description})</span></div>
            <div className="overflow-auto max-h-[300px]">
              <table className="text-[12px] border-collapse min-w-full font-mono">
                <thead className="sticky top-0 bg-zinc-100 dark:bg-zinc-800">
                  <tr><th className="px-2 py-1 border border-zinc-200 dark:border-white/10 text-zinc-400 w-8"></th>{ds.fields.map((f, i) => <th key={f.name} className="px-2 py-1 border border-zinc-200 dark:border-white/10 text-zinc-500 font-normal">{String.fromCharCode(65 + i)}</th>)}</tr>
                  <tr><th className="px-2 py-1 border border-zinc-200 dark:border-white/10 text-zinc-400">1</th>{ds.fields.map((f) => <th key={f.name} className="px-2 py-1 border border-zinc-200 dark:border-white/10 text-left whitespace-nowrap">{f.name}</th>)}</tr>
                </thead>
                <tbody>
                  {ds.rows.map((r, i) => (
                    <tr key={i}>
                      <td className="px-2 py-0.5 border border-zinc-200 dark:border-white/10 text-zinc-400 bg-zinc-50 dark:bg-white/5 text-center">{i + 2}</td>
                      {ds.fields.map((f) => <td key={f.name} className={`px-2 py-0.5 border border-zinc-200 dark:border-white/10 whitespace-nowrap ${f.type === "number" ? "text-right" : ""}`}>{String(r[f.name])}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
