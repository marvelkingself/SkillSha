"use client";

import { useMemo, useState } from "react";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const cell = "w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-2.5 py-2 text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const btn = "px-3.5 py-2 rounded-xl text-[13px] font-bold transition-colors";
const r2 = (n: number) => Math.round(n * 100) / 100;
const EPS = 1e-9;

type S = { id: number; name: string; iMax: string; iGot: string; eMax: string; wI: string; target: string; passAgg: string; passEnd: string; scen: number };
let uid = 1;
const mk = (): S => ({ id: uid++, name: "", iMax: "40", iGot: "28", eMax: "100", wI: "40", target: "60", passAgg: "50", passEnd: "45", scen: 50 });

type Out = { error: string } | { intPart: number; wE: number; eMax: number; maxTotal: number; needT: number; needAgg: number; needEnd: number; needPass: number; T: number; Pa: number; Pe: number; iGot: number; iMax: number; wI: number };

function solve(s: S): Out {
  const iMax = Number(s.iMax), iGot = Number(s.iGot), eMax = Number(s.eMax), wI = Number(s.wI), T = Number(s.target), Pa = Number(s.passAgg), Pe = Number(s.passEnd);
  if (!(iMax > 0) || !(eMax > 0)) return { error: "Maximum marks must be above 0." };
  if (!Number.isFinite(iGot) || iGot < 0 || iGot > iMax) return { error: `Internal marks must be 0–${iMax}.` };
  if (!Number.isFinite(wI) || wI < 0 || wI >= 100) return { error: "Internal contribution must be 0–99%." };
  for (const [v, n] of [[T, "Target"], [Pa, "Aggregate pass"], [Pe, "End-sem minimum"]] as const) if (!Number.isFinite(v) || v < 0 || v > 100) return { error: `${n} must be 0–100%.` };
  const wE = 100 - wI;
  const intPart = (iGot / iMax) * wI;
  const need = (pct: number) => Math.max(0, Math.ceil(((pct - intPart) / wE) * eMax - EPS));
  const needT = need(T), needAgg = need(Pa), needEnd = Math.max(0, Math.ceil((Pe / 100) * eMax - EPS));
  return { intPart, wE, eMax, maxTotal: intPart + wE, needT: Math.max(needT, needEnd), needAgg, needEnd, needPass: Math.max(needAgg, needEnd), T, Pa, Pe, iGot, iMax, wI };
}

export default function EndSemNeeded() {
  const [subs, setSubs] = useState<S[]>([mk()]);
  const [copied, setCopied] = useState(false);
  const upd = (id: number, p: Partial<S>) => setSubs((x) => x.map((s) => (s.id === id ? { ...s, ...p } : s)));
  const outs = useMemo(() => subs.map(solve), [subs]);

  const summary = subs.map((s, i) => { const o = outs[i]; return "error" in o ? "" : `${s.name || `Subject ${i + 1}`}: need ${o.needPass}/${o.eMax} to pass, ${o.needT > o.eMax ? "target not reachable" : `${o.needT}/${o.eMax} for ${o.T}%`}`; }).filter(Boolean).join("; ") + " – Skillsha";
  const copy = async () => { try { await navigator.clipboard.writeText(summary); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} };

  const F = ({ s, k, label }: { s: S; k: keyof S; label: string }) => (
    <label className="text-[12px] font-bold text-zinc-700 dark:text-zinc-300">{label}<input className={`${cell} mt-1`} inputMode="decimal" value={String(s[k])} onChange={(e) => upd(s.id, { [k]: e.target.value } as Partial<S>)} /></label>
  );

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      {subs.map((s, i) => {
        const o = outs[i];
        const scenE = "error" in o ? 0 : Math.round((s.scen / 100) * o.eMax);
        const scenTotal = "error" in o ? 0 : o.intPart + (scenE / o.eMax) * o.wE;
        const scenPass = "error" in o ? false : scenTotal + EPS >= o.Pa && scenE >= o.needEnd;
        return (
          <div key={s.id} className={`${card} overflow-hidden`}>
            <div className="p-5 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
              <div className="space-y-3">
                <div className="flex gap-2 items-end">
                  <label className="flex-1 text-[12px] font-bold text-zinc-700 dark:text-zinc-300">Subject<input className={`${cell} mt-1`} placeholder={`Subject ${i + 1}`} value={s.name} onChange={(e) => upd(s.id, { name: e.target.value })} /></label>
                  {subs.length > 1 && <button type="button" onClick={() => setSubs((x) => x.filter((y) => y.id !== s.id))} className="text-red-600 text-[13px] font-bold pb-2">Remove</button>}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {F({ s, k: "iGot", label: "Internal obtained" })}{F({ s, k: "iMax", label: "Internal max" })}{F({ s, k: "eMax", label: "End-sem max" })}
                  {F({ s, k: "wI", label: "Internal weight %" })}
                  <div className="text-[12px] font-bold text-zinc-700 dark:text-zinc-300">External weight %<div className={`${cell} mt-1 bg-zinc-50 dark:bg-white/5`}>{Number.isFinite(Number(s.wI)) ? r2(100 - Number(s.wI)) : "–"}</div></div>
                  {F({ s, k: "target", label: "Target total %" })}
                  {F({ s, k: "passAgg", label: "Aggregate pass %" })}{F({ s, k: "passEnd", label: "End-sem minimum %" })}
                </div>
                <p className="text-[11.5px] text-zinc-500">Pass rules differ by university and regulation. Enter the aggregate pass % and the separate end-sem minimum from your own regulation (set the minimum to 0 if there is none).</p>
              </div>
              <div aria-live="polite">
                {"error" in o ? <p role="alert" className="text-red-600 font-semibold text-[13px]">{o.error}</p> : (
                  <div className="space-y-3">
                    <div className={`rounded-2xl p-4 ${o.needPass > o.eMax ? "bg-red-500/10" : "bg-green-500/10"}`}>
                      <div className="text-[12px] font-bold text-zinc-600 dark:text-zinc-400">Minimum to pass</div>
                      <div className="text-3xl font-black">{o.needPass > o.eMax ? "Not possible" : `${o.needPass} / ${o.eMax}`}</div>
                      <div className="text-[11.5px] text-zinc-500">aggregate rule needs {o.needAgg}, end-sem minimum needs {o.needEnd}</div>
                    </div>
                    <div className="rounded-2xl p-4 bg-brand-orange/10">
                      <div className="text-[12px] font-bold text-brand-orange">For your {o.T}% target</div>
                      <div className="text-3xl font-black">{o.needT > o.eMax ? "Not reachable" : o.intPart + EPS >= o.T && o.needEnd === 0 ? "Already achieved" : `${o.needT} / ${o.eMax}`}</div>
                      <div className="text-[11.5px] text-zinc-500">Max achievable total: {r2(o.maxTotal)}% · internal already gives {r2(o.intPart)}%</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            {!("error" in o) && (
              <div className="border-t border-zinc-200 dark:border-white/10 p-5 bg-zinc-50/60 dark:bg-white/[0.02]">
                <label className="text-[12px] font-bold text-zinc-700 dark:text-zinc-300 flex justify-between"><span>Scenario: if I score {scenE} / {o.eMax} in end-sem</span><span className={scenPass ? "text-green-600" : "text-red-600"}>{r2(scenTotal)}% · {scenPass ? "Pass" : "Fail"}</span></label>
                <input type="range" min={0} max={100} value={s.scen} onChange={(e) => upd(s.id, { scen: Number(e.target.value) })} className="w-full mt-2 accent-[#2563EB]" aria-label="End-sem score scenario" />
                <details className="mt-2 text-[12px] text-zinc-600 dark:text-zinc-400"><summary className="cursor-pointer font-bold text-zinc-800 dark:text-zinc-200">Breakdown</summary>
                  <p className="mt-2 font-mono">Internal part = {o.iGot} ÷ {o.iMax} × {o.wI} = {r2(o.intPart)}%</p>
                  <p className="font-mono">E needed for X% = ceil((X − {r2(o.intPart)}) ÷ {o.wE} × {o.eMax})</p>
                  <p className="font-mono">End-sem minimum = ceil({o.Pe}% × {o.eMax}) = {o.needEnd}</p>
                </details>
              </div>
            )}
          </div>
        );
      })}
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setSubs((x) => [...x, mk()])} className={`${btn} border-2 border-dashed border-brand-orange/40 text-brand-orange`}>+ Add subject</button>
        <button type="button" onClick={copy} className={`${btn} bg-brand-orange text-white`}>{copied ? "Copied!" : "Copy summary"}</button>
        <button type="button" onClick={() => setSubs([mk()])} className={`${btn} border border-zinc-300 dark:border-white/15`}>Reset</button>
      </div>
    </div>
  );
}
