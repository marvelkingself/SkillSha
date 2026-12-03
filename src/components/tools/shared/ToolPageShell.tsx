import Link from "next/link";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SKILLSHA_TOOLS, TOOL_BASE, TOOL_SUBGROUPS, toolUrl } from "@/data/skillsha-tools";

export type Faq = { q: string; a: string };

type Props = {
  slug: string;
  title: string;
  badge: string;
  intro: ReactNode;
  description: string;
  tool: ReactNode;
  faqs: Faq[];
  children: ReactNode;
  appCategory?: string;
};

export default function ToolPageShell({ slug, title, badge, intro, description, tool, faqs, children, appCategory = "EducationalApplication" }: Props) {
  const url = toolUrl(slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#app`,
        name: title,
        url,
        applicationCategory: appCategory,
        operatingSystem: "All (Web-based)",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        description,
        publisher: { "@type": "Organization", name: "SkillSha", url: "https://skillsha.com/" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://skillsha.com/" },
          { "@type": "ListItem", position: 2, name: "Tools", item: TOOL_BASE },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  const self = SKILLSHA_TOOLS.find((t) => t.slug === slug);
  const score = (t: (typeof SKILLSHA_TOOLS)[number]) =>
    (TOOL_SUBGROUPS[t.slug] === TOOL_SUBGROUPS[slug] ? 2 : 0) + (t.category === self?.category ? 1 : 0);
  const related = SKILLSHA_TOOLS.filter((t) => t.slug !== slug)
    .map((t, i) => ({ t, s: score(t), i }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, 6)
    .map((x) => x.t);

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="pt-28 md:pt-36 pb-20 min-h-screen px-4">
        <div className="max-w-5xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-[12px] font-semibold text-zinc-500 dark:text-zinc-400">
              <li><Link href="/" className="hover:text-brand-orange">Home</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link href="/tool" className="hover:text-brand-orange">Tools</Link></li>
              <li aria-hidden="true">›</li>
              <li aria-current="page" className="text-zinc-900 dark:text-white font-bold">{title}</li>
            </ol>
          </nav>

          <header className="text-center max-w-3xl mx-auto mb-8">
            <span className="inline-block bg-brand-orange text-white text-[11px] font-bold uppercase tracking-wider py-1 px-3 rounded mb-4">{badge}</span>
            <h1 className="text-3xl sm:text-4xl md:text-[44px] font-semibold tracking-tight text-zinc-900 dark:text-white leading-[1.12] mb-4">{title}</h1>
            <div className="text-[15px] md:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">{intro}</div>
          </header>

          {tool}

          <article className="mt-16 max-w-4xl mx-auto space-y-14">{children}</article>

          <section className="mt-16 max-w-4xl mx-auto" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight mb-6">Frequently asked questions</h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group p-5 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/70 dark:bg-zinc-900/40">
                  <summary className="cursor-pointer list-none flex justify-between items-center gap-4 text-zinc-900 dark:text-white">
                    <h3 className="text-[15px] font-bold">{f.q}</h3>
                    <span className="text-brand-orange transition-transform group-open:rotate-45 text-xl leading-none" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 text-[14px] text-zinc-600 dark:text-zinc-400 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-16" aria-labelledby="related-heading">
            <h2 id="related-heading" className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight mb-6">Related Skillsha tools</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {related.map((t) => (
                <Link key={t.slug} href={`/tool/${t.slug}`}
                  className="group p-5 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/70 dark:bg-zinc-900/40 hover:border-brand-orange/40 hover:-translate-y-0.5 transition-all">
                  <span className={`material-symbols-outlined ${t.accent} text-[24px]`} aria-hidden="true">{t.icon}</span>
                  <h3 className="mt-2 text-[15px] font-bold text-zinc-900 dark:text-white group-hover:text-brand-orange">{t.short}</h3>
                  <p className="mt-1 text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed">{t.description}</p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight mb-4">{title}</h2>
      <div className="space-y-4 text-[15px] text-zinc-700 dark:text-zinc-300 leading-relaxed">{children}</div>
    </section>
  );
}

export function GradeTable({ grades }: { grades: { grade: string; points: number; range?: string; label?: string }[] }) {
  const hasRange = grades.some((g) => g.range);
  return (
    <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
      <table className="w-full text-left text-[14px]">
        <thead className="bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white">
          <tr>
            <th scope="col" className="py-3 px-4 font-bold">Grade</th>
            <th scope="col" className="py-3 px-4 font-bold">Grade points</th>
            {hasRange && <th scope="col" className="py-3 px-4 font-bold">Marks</th>}
            <th scope="col" className="py-3 px-4 font-bold">Meaning</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
          {grades.map((g) => (
            <tr key={g.grade}>
              <td className="py-2.5 px-4 font-bold text-brand-orange">{g.grade}</td>
              <td className="py-2.5 px-4 font-semibold">{g.points}</td>
              {hasRange && <td className="py-2.5 px-4">{g.range ?? "—"}</td>}
              <td className="py-2.5 px-4 text-zinc-600 dark:text-zinc-400">{g.label}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Steps({ items }: { items: string[] }) {
  return (
    <ol className="space-y-3">
      {items.map((s, i) => (
        <li key={i} className="flex gap-3">
          <span className="shrink-0 w-7 h-7 rounded-full bg-brand-orange/10 text-brand-orange text-[13px] font-bold flex items-center justify-center">{i + 1}</span>
          <span>{s}</span>
        </li>
      ))}
    </ol>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <div className="p-4 rounded-2xl border border-amber-500/30 bg-amber-500/[0.06] text-[14px] text-zinc-700 dark:text-zinc-300">{children}</div>;
}

export function Formula({ children }: { children: ReactNode }) {
  return <div className="p-4 rounded-2xl bg-zinc-900 text-white font-mono text-[14px] overflow-x-auto">{children}</div>;
}

/** Sources and review information (E-E-A-T). Lists only real, linkable references. */
export function Sources({ items, reviewed }: { items: { label: string; href: string }[]; reviewed: string }) {
  return (
    <section aria-labelledby="sources-h">
      <h2 id="sources-h" className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight mb-4">Sources and review</h2>
      <ul className="space-y-2 text-[15px] list-disc pl-5 text-zinc-700 dark:text-zinc-300">
        {items.map((s) => (
          <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="text-brand-orange font-semibold hover:underline">{s.label}</a></li>
        ))}
      </ul>
      <p className="mt-4 text-[13px] text-zinc-500">Prepared and reviewed by the Skillsha Editorial Team · Last reviewed {reviewed}. Found an error or a newer official rule? Tell us through the contact page and we will update this tool.</p>
    </section>
  );
}