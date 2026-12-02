import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SKILLSHA_TOOLS, TOOL_BASE, toolUrl } from "@/data/skillsha-tools";

const TITLE = "Free Student & Developer Tools – CGPA Calculators, SQL Compiler | Skillsha";
const DESC =
  "Free Skillsha tools for students: university SGPA/CGPA calculators for KTU, VIT, Manipal, Nirma, GITAM and KIIT, an online SQL compiler and a KL University attendance calculator.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: TOOL_BASE },
  robots: { index: true, follow: true },
  openGraph: { type: "website", siteName: "SkillSha", title: TITLE, description: DESC, url: TOOL_BASE, locale: "en_IN", images: [{ url: "https://skillsha.com/files/logo-icon.png", alt: "Skillsha free tools" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["https://skillsha.com/files/logo-icon.png"] },
};

const CATEGORIES = ["University Calculators", "Developer Tools", "Student Tools"] as const;

const MORE_TOOLS = [
  { href: "/tools/ats-resume-checker", label: "ATS Resume Checker" },
  { href: "/tools/ai-resume-builder", label: "AI Resume Builder" },
  { href: "/tools/json-formatter", label: "JSON Formatter" },
  { href: "/tools/utm-builder", label: "UTM Campaign Builder" },
  { href: "/tools/salary-estimator", label: "Salary Estimator" },
  { href: "/tools", label: "All career & utility tools →" },
];

export default function ToolHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Skillsha Free Tools",
        url: TOOL_BASE,
        description: DESC,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: SKILLSHA_TOOLS.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.title, url: toolUrl(t.slug) })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://skillsha.com/" },
          { "@type": "ListItem", position: 2, name: "Tools", item: TOOL_BASE },
        ],
      },
    ],
  };

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="pt-28 md:pt-36 pb-20 min-h-screen px-4">
        <div className="max-w-6xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-[12px] font-semibold text-zinc-500 dark:text-zinc-400">
              <li><Link href="/" className="hover:text-brand-orange">Home</Link></li>
              <li aria-hidden="true">›</li>
              <li aria-current="page" className="text-zinc-900 dark:text-white font-bold">Tools</li>
            </ol>
          </nav>

          <header className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block bg-brand-orange text-white text-[11px] font-bold uppercase tracking-wider py-1 px-3 rounded mb-4">100% Free</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-900 dark:text-white leading-[1.1] mb-4">
              Skillsha <span className="text-gradient">Free Tools</span>
            </h1>
            <p className="text-[15px] md:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Accurate university SGPA and CGPA calculators, an in-browser SQL compiler and handy student utilities — no sign-up, nothing stored on our servers.
            </p>
          </header>

          {CATEGORIES.map((cat) => {
            const items = SKILLSHA_TOOLS.filter((t) => t.category === cat);
            if (!items.length) return null;
            return (
              <section key={cat} className="mb-12" aria-labelledby={`cat-${cat}`}>
                <h2 id={`cat-${cat}`} className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-white mb-5">{cat}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((t) => (
                    <Link key={t.slug} href={`/tool/${t.slug}`} prefetch
                      className="group relative p-6 rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-zinc-900/40 hover:border-brand-orange/40 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(37,99,235,0.08)] transition-all duration-300">
                      <div className="w-12 h-12 rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 flex items-center justify-center mb-4">
                        <span className={`material-symbols-outlined ${t.accent} text-[26px]`} aria-hidden="true">{t.icon}</span>
                      </div>
                      <h3 className="text-[16px] font-bold text-zinc-900 dark:text-white group-hover:text-brand-orange transition-colors">{t.short}</h3>
                      <p className="mt-2 text-[13.5px] text-zinc-600 dark:text-zinc-400 leading-relaxed">{t.description}</p>
                      <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-bold text-brand-orange">
                        Open tool <span className="transition-transform group-hover:translate-x-1">→</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}

          <section className="mt-6 p-6 rounded-3xl border border-zinc-200 dark:border-white/10 bg-zinc-50/70 dark:bg-white/[0.02]" aria-labelledby="more-tools">
            <h2 id="more-tools" className="text-lg font-bold text-zinc-900 dark:text-white mb-3">More career &amp; utility tools</h2>
            <div className="flex flex-wrap gap-2">
              {MORE_TOOLS.map((m) => (
                <Link key={m.href} href={m.href} className="px-3.5 py-2 rounded-full text-[13px] font-semibold border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-brand-orange/50 hover:text-brand-orange">
                  {m.label}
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
