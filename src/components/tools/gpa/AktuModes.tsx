"use client";

import { useState } from "react";
import GpaCalculator from "@/components/tools/gpa/GpaCalculator";
import CgpaToPercentConverter from "@/components/tools/converter/CgpaToPercentConverter";

const TABS = [
  ["sgpa", "SGPA Calculator", "calculate"],
  ["cgpa", "CGPA Calculator", "stacked_line_chart"],
  ["pct", "CGPA to Percentage", "percent"],
] as const;

/** AKTU page: three calculation modes in tabs. */
export default function AktuModes() {
  const [tab, setTab] = useState<(typeof TABS)[number][0]>("sgpa");
  return (
    <div>
      <div role="tablist" aria-label="AKTU calculator mode" className="max-w-2xl mx-auto mb-6 grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-zinc-100 dark:bg-white/5">
        {TABS.map(([k, l, ic]) => (
          <button key={k} role="tab" type="button" aria-selected={tab === k} onClick={() => setTab(k)}
            className={`flex flex-col sm:flex-row items-center justify-center gap-1 py-2.5 rounded-xl text-[12.5px] sm:text-[14px] font-bold transition ${tab === k ? "bg-white dark:bg-zinc-900 shadow text-brand-orange" : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900"}`}>
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">{ic}</span>{l}
          </button>
        ))}
      </div>
      <div role="tabpanel">
        {tab === "sgpa" && <GpaCalculator university="aktu" mode="sgpa" storageKey="skillsha-aktu-sgpa" subjectPlaceholder="Subject code e.g. KCS501" resultLabel="SGPA" />}
        {tab === "cgpa" && <GpaCalculator university="aktu" mode="cgpa" storageKey="skillsha-aktu-cgpa" subjectPlaceholder="Subject code" resultLabel="SGPA" />}
        {tab === "pct" && <CgpaToPercentConverter university="aktu" name="AKTU" example="7.8" />}
      </div>
    </div>
  );
}
