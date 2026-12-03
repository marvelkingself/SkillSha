"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import { COMPANIES, MIT_BRANCHES, type Branch, type CompanyRule } from "@/data/manipalCompanies";
import { evaluate, type Verdict } from "@/lib/tools/placement";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const inp = "mt-1.5 w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const lbl = "block text-[13px] font-bold text-zinc-700 dark:text-zinc-300";
const STORE = "skillsha-mit-placement-custom";
const V: Record<Verdict, { label: string; chip: string; icon: string }> = {
  eligible: { label: "Eligible", chip: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400", icon: "check_circle" },
  potential: { label: "Potentially eligible", chip: "bg-amber-500/10 text-amber-700 dark:text-amber-400", icon: "help" },
  not: { label: "Not eligible", chip: "bg-red-500/10 text-red-700 dark:text-red-400", icon: "cancel" },
};
const thisYear = new Date().getFullYear();

export default function PlacementEligibility() {
  const [cgpa, setCgpa] = useState("");
  const [year, setYear] = useState("4");
  const [branch, setBranch] = useState<Branch>(MIT_BRANCHES[0]);
  const [active, setActive] = useState("0");
  const [had, setHad] = useState(false);
  const [grad, setGrad] = useState(String(thisYear + 1));
  const [filter, setFilter] = useState<"all" | Verdict>("all");
  const [custom, setCustom] = useState<CompanyRule[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", minCgpa: "7", backlogs: "0", history: "allowed" as CompanyRule["backlogHistory"], branches: "all" as "all" | "mine" });

  useEffect(() => { try { const s = JSON.parse(localStorage.getItem(STORE) || "[]"); if (Array.isArray(s)) setCustom(s); } catch { /* ignore */ } }, []);
  const saveCustom = (c: CompanyRule[]) => { setCustom(c); try { localStorage.setItem(STORE, JSON.stringify(c)); } catch { /* ignore */ } };

  const g = Number(cgpa), a = Number(active);
  let error = "";
  if (cgpa.trim() !== "" && (!Number.isFinite(g) || g < 0 || g > 10)) error = "CGPA must be between 0 and 10.";
  else if (!/^\d+$/.test(active.trim())) error = "Active backlogs must be a whole number (0 if none).";
  const ready = cgpa.trim() !== "" && !error;

  const all = useMemo(() => [...custom, ...COMPANIES], [custom]);
  const results = useMemo(() => ready ? all.map((c) => ({ c, ...evaluate({ cgpa: g, branch, activeBacklogs: a, hadBacklogs: had || a > 0, gradYear: Number(grad) }, c) })) : [], [ready, all, g, branch, a, had, grad]);
  const counts = { eligible: 0, potential: 0, not: 0 } as Record<Verdict, number>;
  results.forEach((r) => counts[r.verdict]++);
  const shown = results.filter((r) => filter === "all" || r.verdict === filter).sort((x, y) => ["eligible", "potential", "not"].indexOf(x.verdict) - ["eligible", "potential", "not"].indexOf(y.verdict));

  const addCompany = () => {
    const mc = Number(form.minCgpa), bl = Number(form.backlogs);
    if (!form.name.trim() || !(mc >= 0 && mc <= 10) || !(bl >= 0)) return;
    saveCustom([{ id: `custom-${Date.now()}`, name: form.name.trim(), type: "Added by you", minCgpa: mc, maxActiveBacklogs: Math.floor(bl), backlogHistory: form.history, branches: form.branches === "all" ? "all" : [branch], verified: false, custom: true, note: "Criteria entered by you from a company notification." }, ...custom]);
    setForm({ ...form, name: "" });
  };

  return (
    <div className="max-w-6xl mx-auto grid gap-5 lg:grid-cols-[340px_1fr]">
      <div className="space-y-5">
        <div className={`${card} p-5 sm:p-6 space-y-4`}>
          <h2 className="text-[16px] font-bold text-zinc-900 dark:text-white">Your profile</h2>
          <label className={lbl}>CGPA (10-point)
            <input inputMode="decimal" value={cgpa} onChange={(e) => setCgpa(e.target.value)} placeholder="e.g. 7.8" className={inp} />
          </label>
          <label className={lbl}>Branch
            <select value={branch} onChange={(e) => setBranch(e.target.value as Branch)} className={inp}>{MIT_BRANCHES.map((b) => <option key={b}>{b}</option>)}</select>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className={lbl}>Current year
              <select value={year} onChange={(e) => setYear(e.target.value)} className={inp}>{["1", "2", "3", "4"].map((y) => <option key={y} value={y}>Year {y}</option>)}</select>
            </label>
            <label className={lbl}>Graduation year
              <select value={grad} onChange={(e) => setGrad(e.target.value)} className={inp}>{[0, 1, 2, 3, 4].map((d) => <option key={d}>{thisYear + d}</option>)}</select>
            </label>
          </div>
          <label className={lbl}>Active backlogs
            <input inputMode="numeric" value={active} onChange={(e) => setActive(e.target.value)} className={inp} />
          </label>
          <label className="flex items-center gap-2 text-[13px] font-bold text-zinc-700 dark:text-zinc-300">
            <input type="checkbox" checked={had} onChange={(e) => setHad(e.target.checked)} className="w-4 h-4 accent-[#2563EB]" />I have had backlogs in the past (now cleared)
          </label>
          {Number(year) < 3 && <p className="text-[12.5px] text-zinc-500">Campus placements are normally for final-year students, and internships for pre-final year. You can still use this to see where you stand.</p>}
          {error && <p role="alert" className="text-[13px] font-semibold text-red-600">{error}</p>}
        </div>

        <details className={`${card} p-5 sm:p-6`}>
          <summary className="cursor-pointer text-[15px] font-bold text-zinc-900 dark:text-white">Add a company from its notification</summary>
          <div className="mt-4 space-y-3">
            <label className={lbl}>Company name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inp} /></label>
            <div className="grid grid-cols-2 gap-3">
              <label className={lbl}>Min CGPA<input inputMode="decimal" value={form.minCgpa} onChange={(e) => setForm({ ...form, minCgpa: e.target.value })} className={inp} /></label>
              <label className={lbl}>Active backlogs allowed<input inputMode="numeric" value={form.backlogs} onChange={(e) => setForm({ ...form, backlogs: e.target.value })} className={inp} /></label>
            </div>
            <label className={lbl}>Backlog history
              <select value={form.history} onChange={(e) => setForm({ ...form, history: e.target.value as CompanyRule["backlogHistory"] })} className={inp}><option value="allowed">Allowed</option><option value="case-by-case">Case by case</option><option value="not-allowed">Not allowed</option></select>
            </label>
            <label className={lbl}>Branches
              <select value={form.branches} onChange={(e) => setForm({ ...form, branches: e.target.value as "all" | "mine" })} className={inp}><option value="all">All branches</option><option value="mine">Only my branch</option></select>
            </label>
            <button type="button" onClick={addCompany} disabled={!form.name.trim()} className="w-full px-4 py-2.5 rounded-xl text-[14px] font-bold bg-brand-orange text-white disabled:opacity-50">Add company</button>
            <p className="text-[12px] text-zinc-500">Saved only in this browser.</p>
          </div>
        </details>
      </div>

      <div className={`${card} p-4 sm:p-6`} aria-live="polite">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {(["all", "eligible", "potential", "not"] as const).map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`px-3.5 py-2 rounded-full text-[13px] font-bold border ${filter === f ? "bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-zinc-900" : "border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-400"}`}>
              {f === "all" ? `All (${results.length || all.length})` : `${V[f].label} (${counts[f]})`}
            </button>
          ))}
        </div>
        {!ready ? (
          <div className="py-12 text-center text-zinc-500 text-[14px]">
            <span className="material-symbols-outlined text-[44px] text-zinc-300" aria-hidden="true">work</span>
            <p className="mt-2">Enter your CGPA to check {all.length} recruiter profiles.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-[14px] min-w-[560px]">
              <thead><tr className="text-left text-[12px] uppercase tracking-wider text-zinc-500"><th className="py-2 pr-3">Recruiter profile</th><th className="py-2 pr-3">Min CGPA</th><th className="py-2 pr-3">Backlogs</th><th className="py-2 pr-3">Status</th></tr></thead>
              <tbody>
                {shown.map(({ c, verdict, checks }) => (
                  <Fragment key={c.id}>
                    <tr key={c.id} className="border-t border-zinc-100 dark:border-white/5 cursor-pointer hover:bg-zinc-50 dark:hover:bg-white/5" onClick={() => setOpen(open === c.id ? null : c.id)}>
                      <td className="py-3 pr-3">
                        <div className="font-semibold text-zinc-900 dark:text-white">{c.name}</div>
                        <div className="text-[12px] text-zinc-500">{c.type} · {c.verified ? <span className="text-emerald-600">verified</span> : <span className="text-amber-600">indicative, not verified</span>}</div>
                      </td>
                      <td className="py-3 pr-3">{c.minCgpa}</td>
                      <td className="py-3 pr-3">{c.maxActiveBacklogs === 0 ? "None active" : `≤ ${c.maxActiveBacklogs} active`}</td>
                      <td className="py-3 pr-3">
                        <button type="button" aria-expanded={open === c.id} className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[12.5px] font-bold ${V[verdict].chip}`}>
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">{V[verdict].icon}</span>{V[verdict].label}
                        </button>
                      </td>
                    </tr>
                    {open === c.id && (
                      <tr key={`${c.id}-d`}><td colSpan={4} className="pb-4">
                        <ul className="rounded-2xl bg-zinc-50 dark:bg-white/5 p-3 space-y-1.5 text-[13px]">
                          {checks.map((k) => <li key={k.label} className="flex gap-2"><span className={k.ok === true ? "text-emerald-600" : k.ok === "maybe" ? "text-amber-600" : "text-red-600"}>{k.ok === true ? "✓" : k.ok === "maybe" ? "?" : "✗"}</span><b>{k.label}:</b> {k.detail}</li>)}
                          {c.note && <li className="text-zinc-500">{c.note}</li>}
                          {c.custom && <li><button type="button" onClick={() => saveCustom(custom.filter((x) => x.id !== c.id))} className="text-red-600 font-bold">Remove this company</button></li>}
                        </ul>
                      </td></tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
            {shown.length === 0 && <p className="py-6 text-center text-[14px] text-zinc-500">No recruiter profiles in this group.</p>}
            <p className="mt-4 text-[12.5px] text-zinc-500">Tap a row to see which criteria decided the result. “Potentially eligible” means you are within {0.2} CGPA of the cut-off or the company decides backlog history case by case.</p>
          </div>
        )}
      </div>
    </div>
  );
}
