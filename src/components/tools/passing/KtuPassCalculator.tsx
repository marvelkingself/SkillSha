"use client";

import { useState } from "react";
import { passRequired } from "@/lib/tools/academicMath";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const input = "w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3 py-2.5 text-[16px] text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/40";

type Vals = { internal: string; internalMax: string; externalMax: string; expected: string; minInternalPct: string; minExternalPct: string; minTotalPct: string };
type Preset = { id: string; label: string; v: Omit<Vals, "internal" | "expected">; note: string };

const PRESETS: Record<string, Preset[]> = {
  "2019": [
    { id: "theory", label: "Theory course (CIE 50 + ESE 100)", v: { internalMax: "50", externalMax: "100", minInternalPct: "0", minExternalPct: "40", minTotalPct: "50" }, note: "KTU 2019 B.Tech scheme: at least 40% in the End Semester Exam and 50% of CIE + ESE combined." },
    { id: "lab", label: "Lab / practical (CIE 75 + ESE 75)", v: { internalMax: "75", externalMax: "75", minInternalPct: "0", minExternalPct: "40", minTotalPct: "50" }, note: "Commonly cited 2019-scheme lab split. Confirm with your curriculum and edit if needed." },
  ],
  "2024": [
    { id: "theory", label: "Theory course (edit to your curriculum)", v: { internalMax: "40", externalMax: "60", minInternalPct: "0", minExternalPct: "40", minTotalPct: "50" }, note: "The 2024 scheme’s mark split and pass rules vary by course and were not verified from an official document – enter the values from your curriculum." },
  ],
  Custom: [
    { id: "custom", label: "Custom values", v: { internalMax: "50", externalMax: "100", minInternalPct: "0", minExternalPct: "40", minTotalPct: "50" }, note: "Set every value yourself." },
  ],
};

export default function KtuPassCalculator() {
  const [reg, setReg] = useState("2019");
  const [pid, setPid] = useState("theory");
  const preset = PRESETS[reg].find((p) => p.id === pid) ?? PRESETS[reg][0];
  const [v, setV] = useState<Vals>({ internal: "", expected: "", ...PRESETS["2019"][0].v });
  const set = (k: keyof Vals) => (e: React.ChangeEvent<HTMLInputElement>) => setV({ ...v, [k]: e.target.value });
  const apply = (p: Preset) => setV((x) => ({ ...x, ...p.v }));

  const n = (s: string) => Number(s);
  let error = "";
  const required: (keyof Vals)[] = ["internal", "internalMax", "externalMax", "minInternalPct", "minExternalPct", "minTotalPct"];
  if (v.internal !== "") {
    if (required.some((k) => v[k].trim() === "" || !Number.isFinite(n(v[k])) || n(v[k]) < 0)) error = "All fields must be non-negative numbers.";
    else if (n(v.internalMax) <= 0 || n(v.externalMax) <= 0) error = "Maximum marks must be greater than 0.";
    else if (n(v.internal) > n(v.internalMax)) error = `Internal marks cannot exceed ${v.internalMax}.`;
    else if ([v.minInternalPct, v.minExternalPct, v.minTotalPct].some((p) => n(p) > 100)) error = "Percentages cannot exceed 100.";
    else if (v.expected.trim() !== "" && (!Number.isFinite(n(v.expected)) || n(v.expected) < 0 || n(v.expected) > n(v.externalMax))) error = `Expected external marks must be between 0 and ${v.externalMax}.`;
  }
  const r = v.internal !== "" && !error ? passRequired({
    internal: n(v.internal), internalMax: n(v.internalMax), externalMax: n(v.externalMax),
    minInternalPct: n(v.minInternalPct), minExternalPct: n(v.minExternalPct), minTotalPct: n(v.minTotalPct),
    expectedExternal: v.expected.trim() === "" ? undefined : n(v.expected),
  }) : null;

  const totalMax = n(v.internalMax) + n(v.externalMax);
  const intW = totalMax > 0 ? (n(v.internalMax) / totalMax) * 100 : 0;

  return (
    <div className={`${card} p-5 sm:p-8 max-w-4xl mx-auto`}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">KTU scheme / regulation
          <select value={reg} onChange={(e) => { const nr = e.target.value; setReg(nr); setPid(PRESETS[nr][0].id); apply(PRESETS[nr][0]); }} className={`${input} mt-1.5`}>
            <option value="2019">2019 Scheme (B.Tech)</option><option value="2024">2024 Scheme</option><option value="Custom">Custom / other</option>
          </select>
        </label>
        <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Course / exam type
          <select value={preset.id} onChange={(e) => { setPid(e.target.value); apply(PRESETS[reg].find((p) => p.id === e.target.value)!); }} className={`${input} mt-1.5`}>
            {PRESETS[reg].map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
          </select>
        </label>
      </div>
      <p className="mt-2 text-[12.5px] text-zinc-500">{preset.note}</p>

      <div className="mt-6 grid md:grid-cols-2 gap-5">
        <fieldset className="p-4 rounded-2xl border border-blue-500/25 bg-blue-500/[0.04]">
          <legend className="px-2 text-[13px] font-bold text-blue-700 dark:text-blue-400">Internal (CIE)</legend>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-[12.5px] font-bold text-zinc-700 dark:text-zinc-300">Marks obtained<input inputMode="decimal" value={v.internal} onChange={set("internal")} placeholder="e.g. 38" className={`${input} mt-1`} /></label>
            <label className="text-[12.5px] font-bold text-zinc-700 dark:text-zinc-300">Maximum<input inputMode="decimal" value={v.internalMax} onChange={set("internalMax")} className={`${input} mt-1`} /></label>
            <label className="col-span-2 text-[12.5px] font-bold text-zinc-700 dark:text-zinc-300">Minimum internal % (0 if none)<input inputMode="decimal" value={v.minInternalPct} onChange={set("minInternalPct")} className={`${input} mt-1`} /></label>
          </div>
        </fieldset>
        <fieldset className="p-4 rounded-2xl border border-orange-500/25 bg-orange-500/[0.04]">
          <legend className="px-2 text-[13px] font-bold text-orange-700 dark:text-orange-400">External (ESE)</legend>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-[12.5px] font-bold text-zinc-700 dark:text-zinc-300">Maximum<input inputMode="decimal" value={v.externalMax} onChange={set("externalMax")} className={`${input} mt-1`} /></label>
            <label className="text-[12.5px] font-bold text-zinc-700 dark:text-zinc-300">Minimum ESE %<input inputMode="decimal" value={v.minExternalPct} onChange={set("minExternalPct")} className={`${input} mt-1`} /></label>
            <label className="col-span-2 text-[12.5px] font-bold text-zinc-700 dark:text-zinc-300">Expected / obtained ESE marks (optional)<input inputMode="decimal" value={v.expected} onChange={set("expected")} placeholder="To check pass / fail" className={`${input} mt-1`} /></label>
          </div>
        </fieldset>
      </div>
      <label className="mt-4 block max-w-xs text-[12.5px] font-bold text-zinc-700 dark:text-zinc-300">Minimum aggregate % (CIE + ESE)<input inputMode="decimal" value={v.minTotalPct} onChange={set("minTotalPct")} className={`${input} mt-1`} /></label>
      {error && <p role="alert" className="mt-3 text-[13px] text-red-600 font-semibold">{error}</p>}

      <div className="mt-6 rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-5" aria-live="polite">
        {r ? (
          <>
            <div className="grid sm:grid-cols-3 gap-4">
              <div><div className="text-[12px] font-bold uppercase text-zinc-500">Minimum ESE needed</div><div className={`text-4xl font-bold ${r.possible ? "text-brand-orange" : "text-red-600"}`}>{r.possible ? `${r.requiredMarks}/${v.externalMax}` : "Not possible"}</div></div>
              <div><div className="text-[12px] font-bold uppercase text-zinc-500">Internal contribution</div><div className="text-4xl font-bold text-blue-600">{v.internal}/{v.internalMax}</div></div>
              <div><div className="text-[12px] font-bold uppercase text-zinc-500">Aggregate needed</div><div className="text-4xl font-bold text-zinc-900 dark:text-white">{r.totalMin.toFixed(1)}/{r.total}</div></div>
            </div>
            <div className="mt-5" aria-hidden="true">
              <div className="flex h-5 rounded-full overflow-hidden bg-zinc-200 dark:bg-white/10 text-[10px] font-bold text-white">
                <div className="bg-blue-600 flex items-center justify-center" style={{ width: `${(n(v.internal) / totalMax) * 100}%` }}>CIE</div>
                <div className="bg-orange-500 flex items-center justify-center" style={{ width: `${(Math.min(r.requiredMarks, n(v.externalMax)) / totalMax) * 100}%` }}>ESE needed</div>
              </div>
              <div className="relative h-4 text-[10.5px] text-zinc-500">
                <span className="absolute -translate-x-1/2" style={{ left: `${(r.totalMin / totalMax) * 100}%` }}>▲ pass line</span>
                <span className="absolute" style={{ left: `${intW}%` }}>| CIE max</span>
              </div>
            </div>
            {r.verdict && (
              <div className={`mt-4 p-3 rounded-xl text-[14px] font-semibold ${r.verdict === "pass" ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : "bg-red-500/10 text-red-700 dark:text-red-300"}`}>
                {r.verdict === "pass" ? `Eligible to pass with ${v.expected} in ESE (total ${n(v.internal) + n(v.expected)}/${r.total}).` : <>Would not pass: <ul className="list-disc pl-5 font-normal">{r.reasons.map((x) => <li key={x}>{x}</li>)}</ul></>}
              </div>
            )}
            <ul className="mt-4 space-y-1 text-[14px] text-zinc-700 dark:text-zinc-300">
              {n(v.minInternalPct) > 0 && <li>Internal minimum: {v.minInternalPct}% × {v.internalMax} = {r.internalMin.toFixed(2)} → {r.internalOk ? "met" : "NOT met"}</li>}
              <li>ESE minimum: {v.minExternalPct}% × {v.externalMax} = <b>{r.extMin.toFixed(2)}</b></li>
              <li>Aggregate: {v.minTotalPct}% × {r.total} = {r.totalMin.toFixed(2)} − {v.internal} CIE = <b>{Math.max(0, r.forTotal).toFixed(2)}</b></li>
              <li>Required ESE = max of the two = {r.required.toFixed(2)} → <b>{r.requiredMarks}</b> ({r.binding === "total" ? "aggregate rule decides" : "ESE minimum decides"})</li>
            </ul>
          </>
        ) : <p className="text-[14px] text-zinc-500">Enter your internal (CIE) marks to see the ESE marks you need.</p>}
      </div>
      <div className="mt-5 flex gap-3">
        <button type="button" onClick={() => setV({ ...v, internal: "38", expected: "45" })} className="px-4 py-2.5 rounded-xl text-[14px] font-bold border border-zinc-300 dark:border-white/15 hover:border-brand-orange/50">Try example</button>
        <button type="button" onClick={() => { setReg("2019"); setPid("theory"); setV({ internal: "", expected: "", ...PRESETS["2019"][0].v }); }} className="px-4 py-2.5 rounded-xl text-[14px] font-bold bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">Reset</button>
      </div>
      <p className="mt-5 text-[12px] text-zinc-500">Estimates only. KTU rules can differ by scheme, course and attempt (for example grace marks or moderation). The university’s regulations and results are final.</p>
    </div>
  );
}
