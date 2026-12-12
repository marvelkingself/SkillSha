"use client";

import { useMemo, useState } from "react";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const cell = "w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-2.5 py-2 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const btn = "px-4 py-2 rounded-xl text-[14px] font-bold transition-colors";
const num = (s: string) => (/^\d+(\.\d+)?$/.test(s.trim()) ? Number(s) : NaN);
const need = (pct: number, max: number) => Math.ceil((pct / 100) * max - 1e-9);

type Rule = { inMin: number; endMin: number; aggMin: number };
const PRESETS: Record<string, { label: string; rule: Rule; inMax: string; endMax: string; source: string }> = {
  "2019-engg": { label: "2019 pattern – Engineering theory (In-Sem 30 + End-Sem 70) – as reported", rule: { inMin: 0, endMin: 40, aggMin: 40 }, inMax: "30", endMax: "70", source: "Widely reported for SPPU 2019 pattern engineering theory heads: at least 40% in End-Sem and 40% combined, no separate In-Sem minimum. Not confirmed from the official SPPU examination rules by Skillsha." },
  custom: { label: "Custom rules (enter your programme's criteria)", rule: { inMin: 40, endMin: 40, aggMin: 40 }, inMax: "30", endMax: "70", source: "Entered by you from your programme's official passing rules." },
};

type Sub = { id: number; name: string; inMax: string; inGot: string; endMax: string; endGot: string };
let uid = 1;
const sub = (name = "", inGot = "", endGot = "", inMax = "30", endMax = "70"): Sub => ({ id: uid++, name, inMax, inGot, endMax, endGot });

export default function SppuPassingCalculator() {
  const [program, setProgram] = useState("be");
  const [presetId, setPresetId] = useState("2019-engg");
  const [rule, setRule] = useState<Rule>(PRESETS["2019-engg"].rule);
  const [subs, setSubs] = useState<Sub[]>([sub("Engineering Mathematics", "18", "34"), sub("Data Structures", "25", "15"), sub("Physics", "5", "35"), sub("Programming", "22", "")]);
  const [copied, setCopied] = useState(false);
  const preset = PRESETS[presetId];
  const pick = (id: string) => { setPresetId(id); setRule(PRESETS[id].rule); };
  const upd = (id: number, p: Partial<Sub>) => setSubs((s) => s.map((x) => (x.id === id ? { ...x, ...p } : x)));

  const res = useMemo(() => subs.map((s, i) => {
    const inMax = num(s.inMax), endMax = num(s.endMax);
    if (!Number.isFinite(inMax) || !Number.isFinite(endMax) || inMax < 0 || endMax <= 0) return { s, i, error: "Enter maximum marks for both components." };
    const inGot = s.inGot.trim() ? num(s.inGot) : null, endGot = s.endGot.trim() ? num(s.endGot) : null;
    if ((inGot !== null && (!Number.isFinite(inGot) || inGot > inMax)) || (endGot !== null && (!Number.isFinite(endGot) || endGot > endMax))) return { s, i, error: "Obtained marks must be numbers no larger than the maximum." };
    const total = inMax + endMax;
    const inMinM = need(rule.inMin, inMax), endMinM = need(rule.endMin, endMax), aggMinM = need(rule.aggMin, total);
    const endReq = inGot !== null ? Math.max(endMinM, aggMinM - inGot) : null;
    const inReq = endGot !== null ? Math.max(inMinM, aggMinM - endGot) : null;
    let status: "pass" | "fail" | "pending" = "pending";
    const checks: { label: string; ok: boolean | null }[] = [
      { label: `In-Sem ≥ ${inMinM}/${inMax}`, ok: inGot === null ? null : inGot >= inMinM },
      { label: `End-Sem ≥ ${endMinM}/${endMax}`, ok: endGot === null ? null : endGot >= endMinM },
      { label: `Combined ≥ ${aggMinM}/${total}`, ok: inGot === null || endGot === null ? null : inGot + endGot >= aggMinM },
    ];
    if (inGot !== null && endGot !== null) status = checks.every((c) => c.ok) ? "pass" : "fail";
    return { s, i, inMax, endMax, inGot, endGot, total, inMinM, endMinM, aggMinM, endReq, inReq, checks, status };
  }), [subs, rule]);

  const decided = res.filter((r) => !("error" in r) && r.status !== "pending") as Extract<(typeof res)[number], { status: string }>[];
  const fails = decided.filter((r) => r.status === "fail").length;
  const pending = res.filter((r) => !("error" in r) && r.status === "pending").length;
  const summary = `SPPU passing check (${preset.label}): ` + res.map((r) => ("error" in r ? `${r.s.name || "Row"}: input error` : `${r.s.name || "Subject " + (r.i + 1)}: ${r.status === "pending" ? (r.endReq !== null ? `needs ${r.endReq}/${r.endMax} in End-Sem` : "pending") : `${r.inGot}+${r.endGot}=${(r.inGot ?? 0) + (r.endGot ?? 0)}/${r.total} ${r.status}`}`)).join("; ") + ". Estimate only – Skillsha";
  const copy = async () => { try { await navigator.clipboard.writeText(summary); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} };
  const reset = () => { pick("2019-engg"); setSubs([sub(), sub(), sub()]); };

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div className={`${card} p-5 sm:p-6 grid gap-4 md:grid-cols-[1fr_1.4fr]`}>
        <div className="space-y-3">
          <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Programme
            <select className={`${cell} mt-1.5`} value={program} onChange={(e) => setProgram(e.target.value)}>
              <option value="be">B.E. / B.Tech (Engineering)</option><option value="other">Other SPPU programme</option>
            </select>
          </label>
          <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Exam pattern / rule set
            <select className={`${cell} mt-1.5`} value={presetId} onChange={(e) => pick(e.target.value)}>
              {Object.entries(PRESETS).map(([k, p]) => <option key={k} value={k}>{p.label}</option>)}
            </select>
          </label>
          {program === "other" && presetId !== "custom" && <p className="text-[12.5px] text-amber-700 dark:text-amber-400">The 2019 Engineering preset may not apply to your programme. Switch to Custom rules and enter your programme&apos;s criteria.</p>}
        </div>
        <div className="rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-4">
          <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500 mb-2">Passing rules applied</div>
          <div className="grid grid-cols-3 gap-2">
            {([["inMin", "In-Sem min %"], ["endMin", "End-Sem min %"], ["aggMin", "Combined min %"]] as const).map(([k, l]) => (
              <label key={k} className="text-[12px] font-bold text-zinc-600 dark:text-zinc-400">{l}
                <input className={`${cell} mt-1`} inputMode="decimal" disabled={presetId !== "custom"} value={rule[k]} onChange={(e) => setRule({ ...rule, [k]: Number(e.target.value) || 0 })} />
              </label>
            ))}
          </div>
          <p className="mt-2 text-[12px] text-zinc-500"><b>Source:</b> {preset.source}</p>
        </div>
      </div>

      <div className="grid gap-4">
        {res.map((r) => (
          <div key={r.s.id} className={`${card} p-4 sm:p-5 grid gap-4 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr] items-start`}>
            <div className="flex gap-2 items-center">
              <input aria-label={`Subject ${r.i + 1} name`} className={cell} placeholder={`Subject ${r.i + 1}`} value={r.s.name} onChange={(e) => upd(r.s.id, { name: e.target.value })} />
              <button type="button" aria-label={`Remove subject ${r.i + 1}`} onClick={() => setSubs((x) => (x.length > 1 ? x.filter((y) => y.id !== r.s.id) : x))} className="shrink-0 w-9 h-9 rounded-lg border border-zinc-300 dark:border-white/15 text-zinc-500 hover:text-red-600">×</button>
            </div>
            <fieldset className="rounded-xl border border-sky-500/30 bg-sky-500/5 p-2.5">
              <legend className="px-1 text-[11px] font-bold uppercase text-sky-700 dark:text-sky-400">In-Sem</legend>
              <div className="grid grid-cols-2 gap-2">
                <input aria-label={`Subject ${r.i + 1} In-Sem obtained`} className={cell} inputMode="decimal" placeholder="Got" value={r.s.inGot} onChange={(e) => upd(r.s.id, { inGot: e.target.value })} />
                <input aria-label={`Subject ${r.i + 1} In-Sem maximum`} className={cell} inputMode="decimal" placeholder="Max" value={r.s.inMax} onChange={(e) => upd(r.s.id, { inMax: e.target.value })} />
              </div>
            </fieldset>
            <fieldset className="rounded-xl border border-violet-500/30 bg-violet-500/5 p-2.5">
              <legend className="px-1 text-[11px] font-bold uppercase text-violet-700 dark:text-violet-400">End-Sem</legend>
              <div className="grid grid-cols-2 gap-2">
                <input aria-label={`Subject ${r.i + 1} End-Sem obtained`} className={cell} inputMode="decimal" placeholder="Got" value={r.s.endGot} onChange={(e) => upd(r.s.id, { endGot: e.target.value })} />
                <input aria-label={`Subject ${r.i + 1} End-Sem maximum`} className={cell} inputMode="decimal" placeholder="Max" value={r.s.endMax} onChange={(e) => upd(r.s.id, { endMax: e.target.value })} />
              </div>
            </fieldset>
            <div aria-live="polite">
              {"error" in r ? <p role="alert" className="text-[12.5px] font-semibold text-red-600">{r.error}</p> : (
                <>
                  <span className={`inline-block px-3 py-1 rounded-full text-[12px] font-bold ${r.status === "pass" ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : r.status === "fail" ? "bg-red-500/10 text-red-600" : "bg-zinc-100 dark:bg-white/10 text-zinc-600"}`}>{r.status === "pass" ? "Pass" : r.status === "fail" ? "Fail" : "Awaiting marks"}</span>
                  <ul className="mt-2 space-y-0.5 text-[12px]">
                    {r.checks.map((c) => <li key={c.label} className={c.ok === null ? "text-zinc-500" : c.ok ? "text-emerald-700 dark:text-emerald-400" : "text-red-600"}>{c.ok === null ? "○" : c.ok ? "✓" : "✗"} {c.label}</li>)}
                  </ul>
                  {r.endReq !== null && r.endGot === null && <p className="mt-1 text-[12.5px] font-semibold">{r.endReq > r.endMax ? "Cannot pass this attempt with this In-Sem score." : <>Need at least <b>{r.endReq}/{r.endMax}</b> in End-Sem</>}</p>}
                  {r.inReq !== null && r.inGot === null && <p className="mt-1 text-[12.5px] font-semibold">{r.inReq > r.inMax ? "End-Sem score alone cannot meet the combined rule." : <>Need at least <b>{r.inReq}/{r.inMax}</b> in In-Sem</>}</p>}
                  {r.status === "fail" && r.inGot !== null && r.endReq !== null && <p className="mt-1 text-[12px] text-zinc-600 dark:text-zinc-400">Short by {Math.max(0, r.endReq - (r.endGot ?? 0))} End-Sem mark{r.endReq - (r.endGot ?? 0) === 1 ? "" : "s"}.</p>}
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className={`${card} p-5 flex flex-wrap items-center gap-4`}>
        <button type="button" onClick={() => setSubs((x) => [...x, sub()])} className={`${btn} border border-dashed border-zinc-300 dark:border-white/20`}>+ Add subject</button>
        <div className="flex-1 min-w-[200px] text-[15px] font-bold" aria-live="polite">
          {decided.length === 0 ? "Enter marks to see your overall status." : fails ? <span className="text-red-600">{fails} subject{fails > 1 ? "s" : ""} failing{pending ? ` · ${pending} awaiting marks` : ""}</span> : <span className="text-emerald-700 dark:text-emerald-400">All entered subjects pass{pending ? ` · ${pending} awaiting marks` : ""}</span>}
        </div>
        <button type="button" onClick={copy} className={`${btn} bg-brand-orange text-white`}>{copied ? "Copied!" : "Copy result"}</button>
        <button type="button" onClick={reset} className={`${btn} border border-zinc-300 dark:border-white/15`}>Reset</button>
      </div>
    </div>
  );
}
