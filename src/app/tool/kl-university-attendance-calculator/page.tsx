import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import KlAttendanceCalculator from "@/components/tools/kl-attendance/KlAttendanceCalculator";
import { SKILLSHA_TOOLS } from "@/data/skillsha-tools";

const PAGE_URL = "https://skillsha.com/tool/kl-university-attendance-calculator";
const TITLE = "KL University Attendance Calculator – Free Online Attendance Tool | Skillsha";
const DESCRIPTION =
  "Calculate your KL University attendance percentage online with Skillsha. Find missed classes, check your 75% attendance target, and plan future classes easily.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords:
    "kl university attendance calculator, klu attendance calculator, kl university attendance percentage, 75 attendance calculator, kluniversity attendance, bunk calculator",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" } },
  openGraph: {
    type: "website",
    siteName: "SkillSha",
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    locale: "en_IN",
    images: [{ url: "https://skillsha.com/files/logo-icon.png", width: 512, height: 512, alt: "Skillsha KL University Attendance Calculator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://skillsha.com/files/logo-icon.png"],
  },
};

const FAQS = [
  {
    q: "How do I calculate my KL University attendance percentage?",
    a: "Divide the number of classes you attended by the total classes conducted and multiply by 100. For example, 45 attended out of 60 conducted gives (45 ÷ 60) × 100 = 75%. Enter both numbers in the calculator above to get the result instantly.",
  },
  {
    q: "How many classes do I need to attend to reach 75%?",
    a: "Use the formula: classes needed = (0.75 × total − attended) ÷ 0.25, rounded up. The calculator shows this as “Attend to reach 75%”, assuming you attend every upcoming class without a break.",
  },
  {
    q: "How many classes can I miss and still stay above 75%?",
    a: "Classes you can skip = (attended ÷ 0.75) − total, rounded down. The calculator shows this as “Can skip safely”.",
  },
  {
    q: "Can I calculate attendance for each subject separately?",
    a: "Yes. Switch to Subject-wise mode, add each course with its attended and total classes, and you will see the percentage for each subject plus your combined attendance.",
  },
  {
    q: "Is this an official KL University tool?",
    a: "No. This is a free, independent calculator built by Skillsha. Always confirm your final attendance and the current attendance rules on the official KL University ERP portal or with your department.",
  },
  {
    q: "Is my data stored anywhere?",
    a: "No. All calculations run in your browser. Nothing you enter is sent to or stored on Skillsha servers.",
  },
];

export default function KlUniversityAttendanceCalculatorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${PAGE_URL}#app`,
        name: "KL University Attendance Calculator",
        url: PAGE_URL,
        applicationCategory: "EducationalApplication",
        operatingSystem: "All (Web-based)",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        description: DESCRIPTION,
        publisher: { "@type": "Organization", name: "SkillSha", url: "https://skillsha.com/" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://skillsha.com/" },
          { "@type": "ListItem", position: 2, name: "Tools", item: "https://skillsha.com/tool" },
          { "@type": "ListItem", position: 3, name: "KL University Attendance Calculator", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="pt-28 md:pt-36 pb-20 min-h-screen px-4">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-[12px] font-semibold text-zinc-500 dark:text-zinc-400">
              <li><Link href="/" className="hover:text-brand-orange">Home</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link href="/tool" className="hover:text-brand-orange">Tools</Link></li>
              <li aria-hidden="true">›</li>
              <li aria-current="page" className="text-zinc-900 dark:text-white font-bold">KL University Attendance Calculator</li>
            </ol>
          </nav>

          {/* Hero */}
          <header className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-block bg-brand-orange text-white text-[11px] font-bold uppercase tracking-wider py-1 px-3 rounded mb-4">
              Free Student Tool
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-900 dark:text-white leading-[1.1] mb-4">
              KL University <span className="text-gradient">Attendance Calculator</span>
            </h1>
            <p className="text-[15px] md:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Check your KL University (KLU) attendance percentage, see how many classes you have missed,
              find out how many classes you need to reach 75%, and plan upcoming classes — overall or subject-wise.
            </p>
          </header>

          <KlAttendanceCalculator />

          {/* How it works */}
          <section className="mt-16 max-w-4xl mx-auto space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
              How the KL University attendance calculator works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { t: "Attendance %", f: "(Attended ÷ Total) × 100" },
                { t: "Classes needed", f: "⌈(T% × Total − Attended) ÷ (1 − T%)⌉" },
                { t: "Classes you can skip", f: "⌊Attended ÷ T% − Total⌋" },
              ].map((x) => (
                <div key={x.t} className="p-5 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/70 dark:bg-zinc-900/40">
                  <h3 className="text-[15px] font-bold text-zinc-900 dark:text-white mb-2">{x.t}</h3>
                  <code className="text-[13px] text-brand-orange font-semibold">{x.f}</code>
                </div>
              ))}
            </div>
            <p className="text-[14px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
              <strong className="text-zinc-900 dark:text-white">Example:</strong> You attended 40 of 56 classes (71.43%).
              To reach 75% you need ⌈(0.75 × 56 − 40) ÷ 0.25⌉ = 8 consecutive classes, after which you will have 48/64 = 75%.
            </p>
            <p className="text-[13px] text-zinc-500 dark:text-zinc-500 leading-relaxed">
              Note: This is an independent tool by Skillsha and is not affiliated with KL University (Koneru Lakshmaiah Education Foundation).
              Attendance rules, condonation and exam eligibility criteria can change — always verify with the official KL ERP portal or your department.
            </p>
          </section>

          {/* FAQ */}
          <section className="mt-16 max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight mb-6">
              Frequently asked questions
            </h2>
            <div className="space-y-3">
              {FAQS.map((f) => (
                <details key={f.q} className="group p-5 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/70 dark:bg-zinc-900/40">
                  <summary className="cursor-pointer list-none flex justify-between items-center gap-4 text-[15px] font-bold text-zinc-900 dark:text-white">
                    {f.q}
                    <span className="text-brand-orange transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                  </summary>
                  <p className="mt-3 text-[14px] text-zinc-600 dark:text-zinc-400 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-16 max-w-4xl mx-auto" aria-labelledby="related-heading">
            <h2 id="related-heading" className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight mb-6">Related Skillsha tools</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SKILLSHA_TOOLS.filter((t) => t.slug !== "kl-university-attendance-calculator").map((t) => (
                <Link key={t.slug} href={`/tool/${t.slug}`} className="group p-5 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/70 dark:bg-zinc-900/40 hover:border-brand-orange/40 transition-all">
                  <h3 className="text-[15px] font-bold text-zinc-900 dark:text-white group-hover:text-brand-orange">{t.short}</h3>
                  <p className="mt-1 text-[13px] text-zinc-600 dark:text-zinc-400">{t.description}</p>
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
