"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { TOOL_SECTIONS } from "@/data/skillsha-tools";

export type DirTool = { slug: string; title: string; short: string; description: string; icon: string; accent: string; group: string; section: string; url: string; href: string };

export const SECTIONS = TOOL_SECTIONS;
const slugId = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function Card({ t, compact = false }: { t: DirTool; compact?: boolean }) {
  return (
    <Link href={t.href}
      className={`group relative flex flex-col ${compact ? "p-4" : "p-6"} rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-zinc-900/40 hover:border-brand-orange/40 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(37,99,235,0.08)] transition-all duration-300`}>
      <div className={`${compact ? "w-10 h-10 mb-3" : "w-12 h-12 mb-4"} rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 flex items-center justify-center`}>
        <span className={`material-symbols-outlined ${t.accent} ${compact ? "text-[22px]" : "text-[26px]"}`} aria-hidden="true">{t.icon}</span>
      </div>
      <h4 className={`${compact ? "text-[14.5px]" : "text-[16px]"} font-bold text-zinc-900 dark:text-white group-hover:text-brand-orange transition-colors`}>{compact ? t.short : t.title}</h4>
      <p className={`mt-2 ${compact ? "text-[12.5px] line-clamp-2" : "text-[13.5px]"} text-zinc-600 dark:text-zinc-400 leading-relaxed flex-1`}>{t.description}</p>
      {!compact && <span className="mt-3 text-[11.5px] font-mono text-zinc-400 break-all">{t.url}</span>}
      <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-bold text-brand-orange">
        Open tool <span className="transition-transform group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}

export default function ToolDirectory({ tools, popular = [], recent = [] }: { tools: DirTool[]; popular?: string[]; recent?: string[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return tools.filter((t) => (cat === "All" || t.section === cat) && (!s || `${t.title} ${t.short} ${t.description} ${t.group} ${t.section}`.toLowerCase().includes(s)));
  }, [q, cat, tools]);
  const bySlug = useMemo(() => new Map(tools.map((t) => [t.slug, t])), [tools]);
  const pick = (slugs: string[]) => slugs.map((s) => bySlug.get(s)).filter((x): x is DirTool => !!x);
  const browsing = !q.trim() && cat === "All";
  const choose = (n: string) => { setCat(n); setQ(""); document.getElementById("tool-search")?.scrollIntoView({ behavior: "smooth", block: "center" }); };

  return (
    <div>
      <div className="max-w-3xl mx-auto mb-10">
        <label htmlFor="tool-search" className="sr-only">Search tools</label>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" aria-hidden="true">search</span>
          <input id="tool-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${tools.length} tools – e.g. attendance, VTU, resume, SQL`}
            className="w-full rounded-2xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 pl-12 pr-4 py-3.5 text-[15px] text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/40" />
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by category">
          {["All", ...SECTIONS.map((x) => x.name).filter((n) => tools.some((t) => t.section === n))].map((n) => {
            const count = n === "All" ? tools.length : tools.filter((t) => t.section === n).length;
            return (
              <button key={n} type="button" aria-pressed={cat === n} onClick={() => setCat(n)}
                className={`px-3 py-1.5 rounded-full text-[12.5px] font-semibold border transition-colors ${cat === n ? "bg-brand-orange text-white border-brand-orange" : "border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-400 hover:border-brand-orange/50"}`}>{n} <span className="opacity-70">({count})</span></button>
            );
          })}
        </div>
        {!browsing && <p className="mt-2 text-[13px] text-zinc-500 text-center" aria-live="polite">{filtered.length} tool{filtered.length === 1 ? "" : "s"} found</p>}
      </div>

      {browsing && pick(popular).length > 0 && (
        <section className="mb-14" aria-labelledby="sec-popular">
          <h2 id="sec-popular" className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-6">Popular tools</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">{pick(popular).map((t) => <Card key={t.slug} t={t} compact />)}</div>
        </section>
      )}
      {browsing && pick(recent).length > 0 && (
        <section className="mb-14 p-5 sm:p-7 rounded-3xl bg-brand-orange/[0.04] border border-brand-orange/15" aria-labelledby="sec-recent">
          <h2 id="sec-recent" className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-6">Recently added</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">{pick(recent).map((t) => <Card key={t.slug} t={t} compact />)}</div>
        </section>
      )}

      {filtered.length === 0 && (
        <div className="text-center text-zinc-500">
          <p>No tools match “{q}”{cat !== "All" ? ` in ${cat}` : ""}.</p>
          <button type="button" onClick={() => { setQ(""); setCat("All"); }} className="mt-3 px-4 py-2 rounded-xl text-[14px] font-bold border border-zinc-300 dark:border-white/15">Clear search</button>
        </div>
      )}

      {SECTIONS.map((sec) => {
        const secTools = filtered.filter((t) => t.section === sec.name);
        if (!secTools.length) return null;
        const related = sec.related.filter((r) => tools.some((t) => t.section === r));
        return (
          <section key={sec.name} className="mb-14" aria-labelledby={`sec-${slugId(sec.name)}`}>
            <h2 id={`sec-${slugId(sec.name)}`} className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-6">{sec.name}</h2>
            {sec.groups.map((g) => {
              const items = secTools.filter((t) => t.group === g);
              if (!items.length) return null;
              return (
                <div key={g} className="mb-8">
                  {sec.groups.length > 1 && <h3 className="text-[15px] font-bold uppercase tracking-wider text-zinc-500 mb-3">{g}</h3>}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">{items.map((t) => <Card key={t.slug} t={t} />)}</div>
                </div>
              );
            })}
            {related.length > 0 && (
              <p className="text-[13px] text-zinc-500 flex flex-wrap items-center gap-2">
                <span className="font-semibold">Related:</span>
                {related.map((r) => <button key={r} type="button" onClick={() => choose(r)} className="px-3 py-1 rounded-full border border-zinc-300 dark:border-white/15 hover:border-brand-orange/50 hover:text-brand-orange font-semibold">{r}</button>)}
              </p>
            )}
          </section>
        );
      })}
    </div>
  );
}
