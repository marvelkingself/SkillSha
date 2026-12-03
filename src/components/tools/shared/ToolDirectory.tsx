"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export type DirTool = { slug: string; title: string; short: string; description: string; icon: string; accent: string; group: string; section: string; url: string };

export const SECTIONS: { name: string; groups: string[] }[] = [
  "University CGPA Calculators",
  "GPA and SGPA Calculators",
  "CGPA to Percentage Calculators",
  "Attendance Calculators",
  "Internal Marks Calculators",
  "Marks & Passing Calculators",
  "Exam Practice Tests",
  "GATE Preparation Tools",
  "Placement Preparation",
  "Computer, AI and Accounting Quizzes",
  "Salary and Number Converters",
  "Engineering and Technical Tools",
  "Career & Verification Tools",
].map((name) => ({ name, groups: [name] }));

export default function ToolDirectory({ tools }: { tools: DirTool[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return tools.filter((t) => (cat === "All" || t.section === cat) && (!s || `${t.title} ${t.short} ${t.description} ${t.group} ${t.section}`.toLowerCase().includes(s)));
  }, [q, cat, tools]);

  return (
    <div>
      <div className="max-w-3xl mx-auto mb-10">
        <label htmlFor="tool-search" className="sr-only">Search tools</label>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" aria-hidden="true">search</span>
          <input id="tool-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search tools – e.g. VTU, attendance, percentile"
            className="w-full rounded-2xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 pl-12 pr-4 py-3.5 text-[15px] text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/40" />
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by category">
          {["All", ...SECTIONS.map((x) => x.name).filter((n) => tools.some((t) => t.section === n))].map((n) => (
            <button key={n} type="button" aria-pressed={cat === n} onClick={() => setCat(n)}
              className={`px-3 py-1.5 rounded-full text-[12.5px] font-semibold border transition-colors ${cat === n ? "bg-brand-orange text-white border-brand-orange" : "border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-400 hover:border-brand-orange/50"}`}>{n}</button>
          ))}
        </div>
        {(q || cat !== "All") && <p className="mt-2 text-[13px] text-zinc-500 text-center" aria-live="polite">{filtered.length} tool{filtered.length === 1 ? "" : "s"} found</p>}
      </div>

      {filtered.length === 0 && <p className="text-center text-zinc-500">No tools match “{q}”.</p>}

      {SECTIONS.map((sec) => {
        const secTools = filtered.filter((t) => t.section === sec.name);
        if (!secTools.length) return null;
        return (
          <section key={sec.name} className="mb-14" aria-labelledby={`sec-${sec.name}`}>
            <h2 id={`sec-${sec.name}`} className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-6">{sec.name}</h2>
            {sec.groups.map((g) => {
              const items = secTools.filter((t) => t.group === g);
              if (!items.length) return null;
              return (
                <div key={g} className="mb-8">
                  {sec.groups.length > 1 && <h3 className="text-[15px] font-bold uppercase tracking-wider text-zinc-500 mb-3">{g}</h3>}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {items.map((t) => (
                      <Link key={t.slug} href={`/tool/${t.slug}`}
                        className="group relative flex flex-col p-6 rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-zinc-900/40 hover:border-brand-orange/40 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(37,99,235,0.08)] transition-all duration-300">
                        <div className="w-12 h-12 rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 flex items-center justify-center mb-4">
                          <span className={`material-symbols-outlined ${t.accent} text-[26px]`} aria-hidden="true">{t.icon}</span>
                        </div>
                        <h4 className="text-[16px] font-bold text-zinc-900 dark:text-white group-hover:text-brand-orange transition-colors">{t.title}</h4>
                        <p className="mt-2 text-[13.5px] text-zinc-600 dark:text-zinc-400 leading-relaxed flex-1">{t.description}</p>
                        <span className="mt-3 text-[11.5px] font-mono text-zinc-400 break-all">{t.url}</span>
                        <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-bold text-brand-orange">
                          Open Tool <span className="transition-transform group-hover:translate-x-1">→</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </section>
        );
      })}
    </div>
  );
}
