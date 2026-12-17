import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SKILLSHA_TOOLS, TOOL_BASE, TOOL_SECTIONS as SECTIONS, TOOL_SUBGROUPS, toolUrl } from "@/data/skillsha-tools";
import ToolDirectory, { type DirTool } from "@/components/tools/shared/ToolDirectory";

const H1 = "Free tools for college, coding, career and money";
const TITLE = "Free Tools for College, Coding, Career and Money | Skillsha";
const DESC =
  "Free Skillsha tools: CGPA, SGPA and CGPA-to-percentage calculators for Indian universities, attendance calculators, GATE, IBPS SO and placement mock tests, salary and number converters, SQL compiler, resume and career tools – no sign-up.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: TOOL_BASE },
  robots: { index: true, follow: true },
  openGraph: { type: "website", siteName: "SkillSha", title: TITLE, description: DESC, url: TOOL_BASE, locale: "en_IN", images: [{ url: "https://skillsha.com/files/logo-icon.png", alt: "Skillsha free tools" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["https://skillsha.com/files/logo-icon.png"] },
};

const sectionOf = (group: string) => SECTIONS.find((s) => s.groups.includes(group))?.name ?? "Coding & Developer Tools";

/** Career and utility tools that live under /tools/* (existing pages). */
const CAREER: { slug: string; short: string; description: string; icon: string; accent: string; group: string }[] = [
  { slug: "ats-resume-checker", short: "ATS Resume Checker", description: "Check how well your resume parses and scores for applicant tracking systems.", icon: "fact_check", accent: "text-emerald-600", group: "AI Career Tools" },
  { slug: "ai-resume-builder", short: "AI Resume Builder", description: "Build a clean, ATS-friendly resume with AI-assisted bullet points.", icon: "description", accent: "text-blue-600", group: "AI Career Tools" },
  { slug: "ai-cover-letter-generator", short: "AI Cover Letter Generator", description: "Draft a tailored cover letter for a specific job description.", icon: "edit_note", accent: "text-violet-600", group: "AI Career Tools" },
  { slug: "resume-vs-jd-matcher", short: "Resume vs JD Matcher", description: "Compare your resume with a job description and find missing keywords.", icon: "compare_arrows", accent: "text-orange-600", group: "AI Career Tools" },
  { slug: "job-description-analyzer", short: "Job Description Analyzer", description: "Break a job description into skills, responsibilities and requirements.", icon: "manage_search", accent: "text-cyan-600", group: "AI Career Tools" },
  { slug: "skill-gap-analyzer", short: "Skill Gap Analyzer", description: "See which skills you need to build for your target role.", icon: "insights", accent: "text-rose-600", group: "AI Career Tools" },
  { slug: "career-path-finder", short: "Career Path Finder", description: "Explore career paths that match your interests and skills.", icon: "explore", accent: "text-teal-600", group: "AI Career Tools" },
  { slug: "career-roadmap-generator", short: "Career Roadmap Generator", description: "Generate a step-by-step learning roadmap for a career goal.", icon: "route", accent: "text-indigo-600", group: "AI Career Tools" },
  { slug: "ai-interview-preparation", short: "AI Interview Preparation", description: "Practise interview questions and get feedback on your answers.", icon: "record_voice_over", accent: "text-amber-600", group: "AI Career Tools" },
  { slug: "linkedin-profile-optimizer", short: "LinkedIn Profile Optimizer", description: "Improve your LinkedIn headline, about section and keywords.", icon: "badge", accent: "text-sky-600", group: "AI Career Tools" },
  { slug: "job-application-email-generator", short: "Job Application Email Generator", description: "Write a short, professional email to send with your application.", icon: "mail", accent: "text-fuchsia-600", group: "AI Career Tools" },
  { slug: "salary-estimator", short: "Salary Estimator", description: "Estimate a salary range for a role, experience level and city.", icon: "payments", accent: "text-green-600", group: "Salary Tools" },
  { slug: "json-formatter", short: "JSON Formatter", description: "Format, validate and minify JSON in your browser.", icon: "data_object", accent: "text-zinc-700", group: "Developer Utilities" },
  { slug: "seo-meta-generator", short: "SEO Meta Tag Generator", description: "Generate title, description and Open Graph meta tags.", icon: "travel_explore", accent: "text-blue-600", group: "Developer Utilities" },
  { slug: "utm-builder", short: "UTM Campaign Builder", description: "Build campaign URLs with UTM parameters for analytics.", icon: "link", accent: "text-orange-600", group: "Developer Utilities" },
  { slug: "image-compressor", short: "Image Compressor", description: "Compress JPG, PNG and WebP images without uploading them.", icon: "compress", accent: "text-emerald-600", group: "Productivity Utilities" },
  { slug: "image-resizer", short: "Image Resizer", description: "Resize images to exact pixel or percentage dimensions.", icon: "aspect_ratio", accent: "text-violet-600", group: "Productivity Utilities" },
  { slug: "pdf-compressor", short: "PDF Compressor", description: "Reduce PDF file size for uploads and email.", icon: "picture_as_pdf", accent: "text-red-600", group: "Productivity Utilities" },
  { slug: "qr-generator", short: "QR Code Generator", description: "Create QR codes for links, text and contact details.", icon: "qr_code_2", accent: "text-zinc-700", group: "Productivity Utilities" },
  { slug: "ai-image-metadata-remover", short: "Image Metadata Remover", description: "Strip EXIF and AI metadata from images before sharing.", icon: "hide_image", accent: "text-cyan-600", group: "Productivity Utilities" },
];

const dirTools: DirTool[] = [
  ...SKILLSHA_TOOLS.map((t) => {
    const group = TOOL_SUBGROUPS[t.slug] ?? "Engineering and Technical Tools";
    return { slug: t.slug, title: t.title, short: t.short, description: t.description, icon: t.icon, accent: t.accent, group, section: sectionOf(group), url: toolUrl(t.slug), href: `/tool/${t.slug}` };
  }),
  ...CAREER.map((c) => ({ slug: `tools-${c.slug}`, title: c.short, short: c.short, description: c.description, icon: c.icon, accent: c.accent, group: c.group, section: sectionOf(c.group), url: `https://skillsha.com/tools/${c.slug}`, href: `/tools/${c.slug}` })),
];

const POPULAR = ["cgpa-calculator", "attendance-calculator", "cgpa-to-percentage-calculator", "sql-online-compiler", "gate-cse-mock-test", "salary-hike-calculator", "tools-ats-resume-checker", "number-to-words"];
const RECENT = ["timestamp-converter", "heap-visualizer", "excel-pivot-table-practice", "javascript-online-compiler", "avl-tree-visualizer", "recursion-tree-visualizer", "nmims-attendance-calculator", "gitam-attendance-calculator", "anna-university-internal-marks-calculator", "end-sem-marks-needed-calculator", "kurukshetra-university-cgpa-to-percentage-calculator", "sgbau-cgpa-to-percentage-calculator", "thapar-cgpa-calculator", "dayananda-sagar-university-cgpa-calculator", "jntua-cgpa-to-percentage-calculator", "infosys-dse-in-hand-salary", "infosys-specialist-programmer-in-hand-salary", "stock-average-calculator", "image-to-text", "sppu-passing-marks-calculator", "mit-wpu-cgpa-calculator", "rtu-sgpa-calculator", "makaut-dgpa-to-percentage-calculator", "sppu-sgpa-calculator", "tcs-digital-in-hand-salary", "vignan-university-cgpa-calculator", "sppu-grace-marks-calculator", "diploma-to-btech-lateral-percentage", "srm-attendance-calculator", "ibps-so-it-officer-mock-test", "attendance-calculator", "cgpa-to-percentage-calculator", "cgpa-calculator", "srm-cgpa-to-percentage", "aktu-cgpa-to-percentage-calculator", "jntuh-sgpa-calculator"];

export default function ToolHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: H1,
        url: TOOL_BASE,
        description: DESC,
        isPartOf: { "@type": "WebSite", name: "Skillsha", url: "https://skillsha.com/" },
        publisher: { "@type": "Organization", name: "Skillsha", url: "https://skillsha.com/", logo: "https://skillsha.com/files/logo-icon.png" },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: dirTools.length,
          itemListElement: dirTools.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.title, url: t.url })),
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

          <header className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-block bg-brand-orange text-white text-[11px] font-bold uppercase tracking-wider py-1 px-3 rounded mb-4">{dirTools.length} free tools · no sign-up</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-900 dark:text-white leading-[1.1] mb-4">{H1}</h1>
            <p className="text-[15px] md:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Calculate your CGPA and attendance, convert CGPA to percentage with your university&apos;s own rule, practise for GATE, IBPS SO and placements, run SQL in the browser and build a resume. Every tool is free and most run entirely in your browser.
            </p>
          </header>

          <ToolDirectory tools={dirTools} popular={POPULAR} recent={RECENT} />
        </div>
      </main>
      <Footer />
    </>
  );
}
