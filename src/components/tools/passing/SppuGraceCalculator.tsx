"use client";

import { useMemo, useState } from "react";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const cell = "w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-2.5 py-2 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const btn = "px-4 py-2 rounded-xl text-[14px] font-bold transition-colors";

/** Reported SPPU Ordinance 1 sliding scale: maximum grace per head of passing by that head's maximum marks. */
export const SPPU_GRACE_TABLE: [number, number][] = [[50, 2], [100, 3], [150, 4], [200, 5], [250, 6], [300, 7], [350, 8], [400, 9], [Infinity, 10]];
const tableGrace = (max: number) => SPPU_GRACE_TABLE.find(([upto]) => max <= upto)![1];

type Row = { id: number; name: string; max: string; pass: string; got: string; credits: string; manual: string };
let uid = 1;
const row = (name = "", max = "100", pass = "40", got = ""): Row => ({ id: uid++, name, max, pass, got, credits: "", manual: "" });
const num = (s: string) => (/^\d+(\.\d+)?$/.test(s.trim()) ? Number(s) : NaN);

export default function SppuGraceCalculator() {
  const [mode, setMode] = useState<"ordinance" | "manual">("ordinance");
  const [pattern, setPattern] = useState("2019");
  const [rows, setRows] = useState<Row[]>([row("Subject 1", "100", "40", "38"), row("Subject 2", "100", "40", "55"), row("Subject 3", "50", "20", "19"), row("Subject 4", "100", "40", "61")]);
  const [manualCap, setManualCap] = useState("");
  const [copied, setCopied] = useState(false);
  const upd = (id: number, p: Partial<Row>) => setRows((r) => r.map((x) => (x.id === id ? { ...x, ...p } : x)));

  const res = useMemo(() => {
    const errors: string[] = [];
    const items = rows.map((r, i) => {
      const max = num(r.max), pass = num(r.pass), got = num(r.got);
      if (!r.got.trim()) return null;
      if (![max, pass, got].every(Number.isFinite) || max <= 0) { errors.push(`Row ${i + 1}: enter numbers for maximum, passing and obtained marks.`); return null; }
      if (pass > max) { errors.push(`Row ${i + 1}: passing marks cannot exceed maximum marks.`); return null; }
      if (got > max) { errors.push(`Row ${i + 1}: obtained marks cannot exceed maximum marks.`); return null; }
      const shortage = Math.max(0, Math.ceil(pass - got - 1e-9));
      const allowed = mode === "ordinance" ? tableGrace(max) : Math.max(0, num(r.manual) || 0);
      return { r, i, max, pass, got, shortage, allowed };
    });
    const valid = items.filter((x): x is NonNullable<typeof x> => !!x);
    const aggMax = valid.reduce((s, x) => s + x.max, 0);
    const cap = mode === "ordinance" ? Math.floor(aggMax * 0.01) : Math.max(0, num(manualCap) || 0);
    // Apply grace to the smallest eligible shortages first, within the overall cap.
    let left = cap;
    const given = new Map<number, number>();
    [...valid].filter((x) => x.shortage > 0 && x.shortage <= x.allowed).sort((a, b) => a.shortage - b.shortage).forEach((x) => {
      if (x.shortage <= left) { given.set(x.r.id, x.shortage); left -= x.shortage; }
    });
    const out = valid.map((x) => {
      const g = given.get(x.r.id) ?? 0;
      const after = x.got + g;
      const status = x.shortage === 0 ? "pass" : g > 0 ? "grace" : x.shortage > x.allowed ? "beyond" : "cap";
      return { ...x, g, after, status };
    });
    const used = cap - left;
    const failing = out.filter((x) => x.after < x.pass).length;
    return { out, aggMax, cap, used, failing, errors };
  }, [rows, mode, manualCap]);

  const summary = `SPPU grace estimate (${mode === "ordinance" ? "reported Ordinance 1 table" : "manual mode"}): cap ${res.cap} marks, used ${res.used}. ` + res.out.map((x) => `${x.r.name || "Row " + (x.i + 1)}: ${x.got}${x.g ? ` + ${x.g} grace = ${x.after}` : ""}/${x.max} (${x.after >= x.pass ? "pass" : "fail"})`).join("; ") + ". Estimate only – official SPPU result prevails. – Skillsha";
  const copy = async () => { try { await navigator.clipboard.writeText(summary); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} };
  const reset = () => { setRows([row("Subject 1"), row("Subject 2"), row("Subject 3"), row("Subject 4")]); setManualCap(""); setMode("ordinance"); };

  const badge: Record<string, [string, string]> = {
    pass: ["Passed", "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"],
    grace: ["Pass with grace", "bg-sky-500/10 text-sky-700 dark:text-sky-400"],
    beyond: ["Shortage too large", "bg-red-500/10 text-red-600"],
    cap: ["Overall cap reached", "bg-amber-500/15 text-amber-700 dark:text-amber-400"],
  };

  return (
    <div className="max-w-6xl mx-auto grid gap-5 lg:grid-cols-[1fr_320px]">
      <div className={`${card} p-5 sm:p-6 min-w-0`}>
        <div className="flex flex-wrap gap-3 items-end mb-4">
          <div role="group" aria-label="Calculation mode" className="flex gap-2">
            {([["ordinance", "Reported Ordinance 1 table"], ["manual", "Manual estimation"]] as const).map(([k, l]) => (
              <button key={k} type="button" aria-pressed={mode === k} onClick={() => setMode(k)} className={`${btn} border ${mode === k ? "bg-brand-orange text-white border-brand-orange" : "border-zinc-300 dark:border-white/15"}`}>{l}</button>
            ))}
          </div>
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Exam pattern
            <select className={`${cell} mt-1.5`} value={pattern} onChange={(e) => setPattern(e.target.value)}>
              <option value="2019">2019 / 2020 pattern (CBCS)</option><option value="nep">NEP 2020 / 2024 pattern</option><option value="older">2015 or older pattern</option>
            </select>
          </label>
        </div>
        <p className={`mb-4 text-[12.5px] rounded-xl p-3 ${mode === "ordinance" ? "bg-amber-500/10 text-amber-800 dark:text-amber-300" : "bg-sky-500/10 text-sky-800 dark:text-sky-300"}`}>
          {mode === "ordinance"
            ? "Uses the grace scale widely reported for SPPU Ordinance 1 (2 to 10 marks depending on the subject's maximum marks, total capped at 1% of the exam's aggregate maximum marks). Skillsha could not confirm it from the official ordinance text, and it may not apply to every pattern or programme."
            : "Manual mode: enter the grace marks your official rule allows for each subject and the overall cap. Nothing is assumed."}
          {pattern !== "2019" && " The rules for the selected pattern may differ – check with your college."}
        </p>
        <div className="space-y-2">
          <div className={`hidden sm:grid ${mode === "manual" ? "grid-cols-[1fr_72px_72px_80px_64px_80px_28px]" : "grid-cols-[1fr_72px_72px_80px_64px_28px]"} gap-2 text-[11px] font-bold uppercase tracking-wider text-zinc-500`}>
            <span>Subject / head</span><span>Max</span><span>Passing</span><span>Obtained</span><span>Credits</span>{mode === "manual" && <span>Grace allowed</span>}<span />
          </div>
          {rows.map((r, i) => (
            <div key={r.id} className={`grid grid-cols-3 ${mode === "manual" ? "sm:grid-cols-[1fr_72px_72px_80px_64px_80px_28px]" : "sm:grid-cols-[1fr_72px_72px_80px_64px_28px]"} gap-2`}>
              <input aria-label={`Row ${i + 1} subject`} className={`${cell} col-span-3 sm:col-span-1`} value={r.name} placeholder={`Subject ${i + 1}`} onChange={(e) => upd(r.id, { name: e.target.value })} />
              <input aria-label={`Row ${i + 1} maximum marks`} className={cell} inputMode="decimal" value={r.max} onChange={(e) => upd(r.id, { max: e.target.value })} />
              <input aria-label={`Row ${i + 1} passing marks`} className={cell} inputMode="decimal" value={r.pass} onChange={(e) => upd(r.id, { pass: e.target.value })} />
              <input aria-label={`Row ${i + 1} obtained marks`} className={cell} inputMode="decimal" value={r.got} placeholder="–" onChange={(e) => upd(r.id, { got: e.target.value })} />
              <input aria-label={`Row ${i + 1} credits`} className={cell} inputMode="decimal" value={r.credits} placeholder="opt." onChange={(e) => upd(r.id, { credits: e.target.value })} />
              {mode === "manual" && <input aria-label={`Row ${i + 1} grace allowed`} className={cell} inputMode="decimal" value={r.manual} placeholder="0" onChange={(e) => upd(r.id, { manual: e.target.value })} />}
              <button type="button" aria-label={`Remove row ${i + 1}`} onClick={() => setRows((x) => (x.length > 1 ? x.filter((y) => y.id !== r.id) : x))} className="rounded-lg border border-zinc-300 dark:border-white/15 text-zinc-500 hover:text-red-600">×</button>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2 items-end">
          <button type="button" onClick={() => setRows((x) => [...x, row()])} className={`${btn} border border-dashed border-zinc-300 dark:border-white/20`}>+ Add subject</button>
          {mode === "manual" && <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Overall grace cap<input className={`${cell} mt-1.5 w-28`} inputMode="decimal" value={manualCap} onChange={(e) => setManualCap(e.target.value)} placeholder="e.g. 10" /></label>}
        </div>
        {res.errors.length > 0 && <ul role="alert" className="mt-3 text-[12.5px] font-semibold text-red-600 space-y-1">{res.errors.map((e) => <li key={e}>{e}</li>)}</ul>}

        {res.out.length > 0 && (
          <div className="mt-6 overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
            <table className="w-full text-[13.5px] text-left">
              <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-2 px-3">Subject</th><th className="py-2 px-3">Shortage</th><th className="py-2 px-3">Max grace for head</th><th className="py-2 px-3">Grace applied</th><th className="py-2 px-3">After grace</th><th className="py-2 px-3">Status</th></tr></thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
                {res.out.map((x) => (
                  <tr key={x.r.id}>
                    <td className="py-2 px-3 font-semibold">{x.r.name || `Row ${x.i + 1}`}</td>
                    <td className="py-2 px-3">{x.shortage}</td>
                    <td className="py-2 px-3">{x.allowed}</td>
                    <td className="py-2 px-3 font-bold">{x.g ? `+${x.g}` : "–"}</td>
                    <td className="py-2 px-3">{x.after}/{x.max}</td>
                    <td className="py-2 px-3"><span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${badge[x.status][1]}`}>{badge[x.status][0]}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <aside className={`${card} p-5 h-fit lg:sticky lg:top-24`} aria-live="polite">
        <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">Grace marks used</div>
        <div className="text-5xl font-black mt-1">{res.used}<span className="text-lg text-zinc-400"> / {res.cap}</span></div>
        <div className="mt-3 h-2.5 rounded-full bg-zinc-100 dark:bg-white/10 overflow-hidden" aria-hidden="true"><div className="h-full bg-brand-orange" style={{ width: `${res.cap ? (res.used / res.cap) * 100 : 0}%` }} /></div>
        <p className="mt-2 text-[12.5px] text-zinc-600 dark:text-zinc-400">{mode === "ordinance" ? <>Cap = ⌊1% × {res.aggMax}⌋ = {res.cap} marks</> : <>Cap entered by you: {res.cap}</>}</p>
        <div className={`mt-4 rounded-2xl p-4 ${res.out.length && !res.failing ? "bg-emerald-500/10" : "bg-red-500/10"}`}>
          <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">Estimated status</div>
          <div className={`text-xl font-black ${res.out.length && !res.failing ? "text-emerald-700 dark:text-emerald-400" : "text-red-600"}`}>{!res.out.length ? "Enter marks" : res.failing ? `${res.failing} subject${res.failing > 1 ? "s" : ""} still below passing` : "All subjects passed"}</div>
        </div>
        <details className="mt-4 text-[12px] text-zinc-600 dark:text-zinc-400">
          <summary className="cursor-pointer font-bold text-zinc-800 dark:text-zinc-200">How it was worked out</summary>
          <ol className="mt-2 list-decimal pl-4 space-y-1">
            <li>Shortage = passing − obtained, rounded up to whole marks.</li>
            <li>A subject is eligible only if its shortage ≤ the grace allowed for that head.</li>
            <li>Eligible subjects get grace smallest-shortage first until the overall cap is used.</li>
            <li>Grace is only used to reach the passing mark, never to raise a passing score.</li>
          </ol>
        </details>
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={copy} disabled={!res.out.length} className={`${btn} bg-brand-orange text-white disabled:opacity-50`}>{copied ? "Copied!" : "Copy"}</button>
          <button type="button" onClick={reset} className={`${btn} border border-zinc-300 dark:border-white/15`}>Reset</button>
        </div>
      </aside>
    </div>
  );
}
