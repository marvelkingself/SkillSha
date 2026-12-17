"use client";

import { useMemo, useState } from "react";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const inp = "mt-1.5 w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const btn = "px-4 py-2 rounded-xl text-[14px] font-bold transition-colors";
const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const lbl = "block text-[13px] font-bold text-zinc-700 dark:text-zinc-300";

/** Annual professional tax by state for a monthly gross above the state's top threshold (simplified, see page). */
const STATES: Record<string, { name: string; pt: (monthlyGross: number) => number; note: string }> = {
  MH: { name: "Maharashtra (Mumbai, Pune)", pt: (m) => (m > 10000 ? 2500 : m > 7500 ? 2100 : 0), note: "₹200/month, ₹300 in February (men, gross above ₹10,000)" },
  KA: { name: "Karnataka (Bengaluru)", pt: (m) => (m >= 25000 ? 2400 : 0), note: "₹200/month for gross ₹25,000 and above" },
  TS: { name: "Telangana (Hyderabad)", pt: (m) => (m > 20000 ? 2400 : m > 15000 ? 1800 : 0), note: "₹200/month above ₹20,000" },
  TN: { name: "Tamil Nadu (Chennai)", pt: (m) => (m * 6 > 75000 ? 2500 : 0), note: "Half-yearly slab; about ₹1,250 per half-year at this salary level (varies by local body)" },
  WB: { name: "West Bengal (Kolkata)", pt: (m) => (m > 40000 ? 2400 : m > 25000 ? 1800 : 0), note: "₹200/month above ₹40,000" },
  GJ: { name: "Gujarat (Ahmedabad, Gandhinagar)", pt: (m) => (m >= 12000 ? 2400 : 0), note: "₹200/month from ₹12,000" },
  NONE: { name: "Delhi NCR / Haryana / Uttar Pradesh (no PT)", pt: () => 0, note: "No professional tax on salaries" },
};

type Regime = "new" | "old";
const NEW_SLABS: [number, number][] = [[400000, 0], [800000, 0.05], [1200000, 0.1], [1600000, 0.15], [2000000, 0.2], [2400000, 0.25], [Infinity, 0.3]];
const OLD_SLABS: [number, number][] = [[250000, 0], [500000, 0.05], [1000000, 0.2], [Infinity, 0.3]];
function slabTax(income: number, slabs: [number, number][]) {
  let tax = 0, prev = 0;
  for (const [upto, rate] of slabs) { if (income > prev) tax += (Math.min(income, upto) - prev) * rate; prev = upto; }
  return tax;
}
/** Income tax incl. 87A rebate (with new-regime marginal relief) and 4% cess. Surcharge (income > ₹50 lakh) is not modelled. */
function incomeTax(taxable: number, regime: Regime) {
  let t = slabTax(taxable, regime === "new" ? NEW_SLABS : OLD_SLABS);
  if (regime === "new") { if (taxable <= 1200000) t = 0; else t = Math.min(t, taxable - 1200000); }
  else if (taxable <= 500000) t = 0;
  return Math.max(0, t) * 1.04;
}

/** Serializable company preset (safe to pass from a server component). */
export type SalaryPackagePreset = { id: string; label: string; ctc: number; note: string };
export type SalaryCompanyPreset = {
  /** Used in the copied summary, e.g. "TCS Digital". */
  summaryName: string;
  packages: SalaryPackagePreset[];
  basicPct?: number;
  hraPct?: number;
  /** Show the old vs new regime comparison above the breakup table. */
  compareFirst?: boolean;
};

const TCS_PRESET: SalaryCompanyPreset = {
  summaryName: "TCS Digital",
  packages: [{ id: "digital", label: "TCS Digital default", ctc: 700000, note: "the figure commonly reported for TCS Digital fresher offers. It is not an official TCS figure; your offer letter may differ." }],
  basicPct: 40,
  hraPct: 50,
};

export default function TcsSalaryCalculator({ company = TCS_PRESET }: { company?: SalaryCompanyPreset }) {
  const P = company.packages;
  const dBasic = String(company.basicPct ?? 40), dHra = String(company.hraPct ?? 50);
  const [preset, setPreset] = useState<string>(P[0]?.id ?? "custom");
  const [ctcRaw, setCtcRaw] = useState(String(P[0]?.ctc ?? 700000));
  const [fy, setFy] = useState("2026-27");
  const [regime, setRegime] = useState<Regime>("new");
  const [state, setState] = useState("MH");
  const [basicPct, setBasicPct] = useState(dBasic);
  const [hraPct, setHraPct] = useState(dHra);
  const [pfMode, setPfMode] = useState<"full" | "capped">("full");
  const [gratuity, setGratuity] = useState(true);
  const [rent, setRent] = useState("0");
  const [metro, setMetro] = useState(true);
  const [d80c, setD80c] = useState("0");
  const [dOther, setDOther] = useState("0");
  const [copied, setCopied] = useState(false);

  const activePkg = P.find((p) => p.id === preset);
  const ctc = activePkg ? activePkg.ctc : Number(ctcRaw);
  const r = useMemo(() => {
    const bp = Number(basicPct) / 100, hp = Number(hraPct) / 100;
    if (!Number.isFinite(ctc) || ctc < 100000 || ctc > 50000000) return { error: "Enter an annual CTC between ₹1,00,000 and ₹5,00,00,000." };
    if (!(bp >= 0.2 && bp <= 0.7)) return { error: "Basic should be between 20% and 70% of CTC." };
    if (!(hp >= 0 && hp <= 0.6)) return { error: "HRA should be between 0% and 60% of basic." };
    // Solve basic so that components fit inside CTC: CTC = gross + employer PF + gratuity.
    const basic = ctc * bp;
    const empPF = pfMode === "full" ? basic * 0.12 : Math.min(basic, 180000) * 0.12;
    const grat = gratuity ? basic * 0.0481 : 0;
    const gross = ctc - empPF - grat;
    const hra = basic * hp;
    const special = Math.max(0, gross - basic - hra);
    const eePF = empPF;
    const pt = STATES[state].pt(gross / 12);
    const calc = (reg: Regime) => {
      let taxable: number, hraEx = 0, ded = 0;
      if (reg === "new") taxable = Math.max(0, gross - 75000);
      else {
        const rentA = Math.max(0, Number(rent) || 0) * 12;
        hraEx = Math.max(0, Math.min(hra, rentA - 0.1 * basic, (metro ? 0.5 : 0.4) * basic));
        ded = Math.min(150000, eePF + Math.max(0, Number(d80c) || 0)) + Math.max(0, Number(dOther) || 0);
        taxable = Math.max(0, gross - hraEx - 50000 - pt - ded);
      }
      const tax = incomeTax(taxable, reg);
      const takeHome = gross - eePF - pt - tax;
      return { taxable, tax, takeHome, hraEx, ded };
    };
    const nw = calc("new"), od = calc("old");
    return { basic, empPF, grat, gross, hra, special, eePF, pt, nw, od, cur: regime === "new" ? nw : od };
  }, [ctc, basicPct, hraPct, pfMode, gratuity, state, rent, metro, d80c, dOther, regime]);

  const ok = "error" in r ? null : r;
  const summary = ok ? `${company.summaryName} salary estimate (FY ${fy}, ${regime} regime, ${STATES[state].name}): CTC ${inr(ctc)}, gross ${inr(ok.gross)}/yr, monthly in-hand ≈ ${inr(ok.cur.takeHome / 12)}, annual take-home ≈ ${inr(ok.cur.takeHome)}. Estimate only – Skillsha` : "";
  const copy = async () => { try { await navigator.clipboard.writeText(summary); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} };
  const reset = () => { setPreset(P[0]?.id ?? "custom"); setCtcRaw(String(P[0]?.ctc ?? 700000)); setFy("2026-27"); setRegime("new"); setState("MH"); setBasicPct(dBasic); setHraPct(dHra); setPfMode("full"); setGratuity(true); setRent("0"); setMetro(true); setD80c("0"); setDOther("0"); };

  const rows = ok ? [
    ["Basic salary", ok.basic], ["HRA", ok.hra], ["Special allowance", ok.special], ["Gross salary", ok.gross, true],
    ["Employee PF (12%)", -ok.eePF], ["Professional tax", -ok.pt], ["Income tax (incl. 4% cess)", -ok.cur.tax], ["Take-home", ok.cur.takeHome, true],
  ] as [string, number, boolean?][] : [];

  return (
    <div className="max-w-6xl mx-auto grid gap-5 lg:grid-cols-[380px_1fr]">
      <div className={`${card} p-5 sm:p-6 space-y-4 h-fit`}>
        <div role="group" aria-label="Package" className="grid grid-cols-2 gap-2">
          {[...P.map((p) => [p.id, p.label] as const), ["custom", "Custom CTC"] as const].map(([k, l]) => (
            <button key={k} type="button" aria-pressed={preset === k} onClick={() => setPreset(k)} className={`${btn} border ${preset === k ? "bg-brand-orange text-white border-brand-orange" : "border-zinc-300 dark:border-white/15"}`}>{l}</button>
          ))}
        </div>
        {activePkg ? (
          <p className="text-[13px] text-zinc-600 dark:text-zinc-400"><b>{inr(activePkg.ctc)} CTC</b> – {activePkg.note}</p>
        ) : (
          <label className={lbl}>Annual CTC (₹)<input className={inp} inputMode="numeric" value={ctcRaw} onChange={(e) => setCtcRaw(e.target.value.replace(/[^\d]/g, ""))} /></label>
        )}
        <div className="grid grid-cols-2 gap-3">
          <label className={lbl}>Financial year<select className={inp} value={fy} onChange={(e) => setFy(e.target.value)}><option value="2026-27">FY 2026-27*</option><option value="2025-26">FY 2025-26</option></select></label>
          <label className={lbl}>Work state<select className={inp} value={state} onChange={(e) => setState(e.target.value)}>{Object.entries(STATES).map(([k, s]) => <option key={k} value={k}>{s.name}</option>)}</select></label>
        </div>
        <div role="group" aria-label="Tax regime" className="grid grid-cols-2 gap-2">
          {([["new", "New regime"], ["old", "Old regime"]] as const).map(([k, l]) => (
            <button key={k} type="button" aria-pressed={regime === k} onClick={() => setRegime(k)} className={`${btn} border ${regime === k ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900" : "border-zinc-300 dark:border-white/15"}`}>{l}</button>
          ))}
        </div>
        <details className="rounded-2xl border border-zinc-200 dark:border-white/10 p-3" open>
          <summary className="cursor-pointer text-[13px] font-bold">Salary component assumptions (editable)</summary>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <label className={lbl}>Basic (% of CTC)<input className={inp} inputMode="decimal" value={basicPct} onChange={(e) => setBasicPct(e.target.value)} /></label>
            <label className={lbl}>HRA (% of basic)<input className={inp} inputMode="decimal" value={hraPct} onChange={(e) => setHraPct(e.target.value)} /></label>
            <label className={`${lbl} col-span-2`}>PF basis<select className={inp} value={pfMode} onChange={(e) => setPfMode(e.target.value as "full" | "capped")}><option value="full">12% of full basic</option><option value="capped">12% of basic capped at ₹15,000/month</option></select></label>
            <label className="col-span-2 flex items-center gap-2 text-[13px] font-semibold"><input type="checkbox" checked={gratuity} onChange={(e) => setGratuity(e.target.checked)} /> Gratuity (4.81% of basic) is part of CTC</label>
          </div>
        </details>
        {regime === "old" && (
          <details className="rounded-2xl border border-zinc-200 dark:border-white/10 p-3" open>
            <summary className="cursor-pointer text-[13px] font-bold">Old-regime deductions</summary>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <label className={lbl}>Monthly rent (₹)<input className={inp} inputMode="numeric" value={rent} onChange={(e) => setRent(e.target.value)} /></label>
              <label className={lbl}>City<select className={inp} value={metro ? "m" : "n"} onChange={(e) => setMetro(e.target.value === "m")}><option value="m">Metro (50%)</option><option value="n">Non-metro (40%)</option></select></label>
              <label className={lbl}>Other 80C (₹/yr)<input className={inp} inputMode="numeric" value={d80c} onChange={(e) => setD80c(e.target.value)} /></label>
              <label className={lbl}>80D, NPS etc. (₹/yr)<input className={inp} inputMode="numeric" value={dOther} onChange={(e) => setDOther(e.target.value)} /></label>
            </div>
          </details>
        )}
        {"error" in r && <p role="alert" className="text-[13px] font-semibold text-red-600">{r.error}</p>}
        <div className="flex gap-2">
          <button type="button" onClick={copy} disabled={!ok} className={`${btn} bg-brand-orange text-white disabled:opacity-50`}>{copied ? "Copied!" : "Copy result"}</button>
          <button type="button" onClick={reset} className={`${btn} border border-zinc-300 dark:border-white/15`}>Reset</button>
        </div>
      </div>

      {ok && (
        <div className={company.compareFirst ? "flex flex-col gap-5 min-w-0" : "space-y-5 min-w-0"} aria-live="polite">
          <div className={`${card} p-6 bg-gradient-to-br from-brand-orange/10 to-transparent`}>
            <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">Estimated monthly in-hand · {regime} regime · FY {fy}</div>
            <div className="text-5xl sm:text-6xl font-black text-zinc-900 dark:text-white mt-1">{inr(ok.cur.takeHome / 12)}</div>
            <div className="mt-2 text-[14px] text-zinc-600 dark:text-zinc-400">Annual take-home {inr(ok.cur.takeHome)} · from CTC {inr(ctc)}</div>
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[["CTC", ctc], ["Gross salary", ok.gross], ["Taxable income", ok.cur.taxable], ["Take-home", ok.cur.takeHome]].map(([k, v]) => (
                <div key={k as string} className="rounded-2xl bg-white/70 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-3">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">{k}</div>
                  <div className="text-[17px] font-black">{inr(v as number)}</div>
                </div>
              ))}
            </div>
          </div>

          <div className={`${card} p-5 sm:p-6${company.compareFirst ? " order-2" : ""}`}>
            <h2 className="text-[17px] font-bold mb-3">Monthly salary breakup</h2>
            <div className="overflow-x-auto"><table className="w-full text-[14px]">
              <thead><tr className="text-left text-zinc-500 text-[12px] uppercase"><th className="py-2">Component</th><th className="py-2 text-right">Monthly</th><th className="py-2 text-right">Annual</th></tr></thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
                {rows.map(([k, v, b]) => (
                  <tr key={k} className={b ? "font-bold" : ""}><td className="py-2">{k}</td><td className={`py-2 text-right ${v < 0 ? "text-red-600" : ""}`}>{v < 0 ? "−" : ""}{inr(Math.abs(v) / 12)}</td><td className={`py-2 text-right ${v < 0 ? "text-red-600" : ""}`}>{v < 0 ? "−" : ""}{inr(Math.abs(v))}</td></tr>
                ))}
                <tr className="text-zinc-500"><td className="py-2">Employer PF (part of CTC, not paid out)</td><td className="py-2 text-right">{inr(ok.empPF / 12)}</td><td className="py-2 text-right">{inr(ok.empPF)}</td></tr>
                {gratuity && <tr className="text-zinc-500"><td className="py-2">Gratuity (part of CTC, paid only after 5 years)</td><td className="py-2 text-right">{inr(ok.grat / 12)}</td><td className="py-2 text-right">{inr(ok.grat)}</td></tr>}
              </tbody>
            </table></div>
            <p className="mt-2 text-[12px] text-zinc-500">Professional tax: {STATES[state].note}.</p>
          </div>

          <div className={`${card} p-5 sm:p-6${company.compareFirst ? " order-1 ring-2 ring-brand-orange/30" : ""}`}>
            <h2 className="text-[17px] font-bold mb-3">Old vs new tax regime</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {([["new", ok.nw], ["old", ok.od]] as const).map(([k, x]) => {
                const better = (k === "new" ? ok.nw.takeHome >= ok.od.takeHome : ok.od.takeHome > ok.nw.takeHome);
                return (
                  <div key={k} className={`rounded-2xl border p-4 ${better ? "border-emerald-500/50 bg-emerald-500/5" : "border-zinc-200 dark:border-white/10"}`}>
                    <div className="flex justify-between"><b className="capitalize">{k} regime</b>{better && <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">Higher take-home</span>}</div>
                    <ul className="mt-2 text-[13px] space-y-1">
                      <li className="flex justify-between"><span>Taxable income</span><span>{inr(x.taxable)}</span></li>
                      {k === "old" && <li className="flex justify-between"><span>HRA exemption + deductions</span><span>{inr(x.hraEx + x.ded)}</span></li>}
                      <li className="flex justify-between"><span>Income tax / year</span><span>{inr(x.tax)}</span></li>
                      <li className="flex justify-between font-bold"><span>Monthly in-hand</span><span>{inr(x.takeHome / 12)}</span></li>
                    </ul>
                  </div>
                );
              })}
            </div>
            {fy === "2026-27" && <p className="mt-3 text-[12px] text-amber-700 dark:text-amber-400">*FY 2026-27 uses the FY 2025-26 slabs (Finance Act 2025) on the assumption that they are unchanged. Check the latest Finance Act before relying on it.</p>}
          </div>
        </div>
      )}
    </div>
  );
}
