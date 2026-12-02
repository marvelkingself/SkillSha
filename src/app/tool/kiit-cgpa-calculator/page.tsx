import type { Metadata } from "next";
import Link from "next/link";
import ToolPageShell, { Section, GradeTable, Steps, Note, Formula, type Faq } from "@/components/tools/shared/ToolPageShell";
import GpaCalculator from "@/components/tools/gpa/GpaCalculator";
import { SCHEMES } from "@/lib/grading/schemes";
import { toolUrl } from "@/data/skillsha-tools";

const SLUG = "kiit-cgpa-calculator";
const TITLE = "KIIT SGPA and CGPA Calculator With KIIT Grade Points";
const DESC =
  "KIIT SGPA and CGPA calculator using KIIT grade points (O = 10, E = 9, A = 8 … D = 5). Add semesters and subjects, see credit index, total credits and full breakdown.";
const URL = toolUrl(SLUG);

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: { type: "website", siteName: "SkillSha", title: TITLE, description: DESC, url: URL, locale: "en_IN", images: [{ url: "https://skillsha.com/files/logo-icon.png", alt: "KIIT SGPA and CGPA Calculator by Skillsha" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["https://skillsha.com/files/logo-icon.png"] },
};

const FAQS: Faq[] = [
  { q: "What are KIIT grade points?", a: "KIIT uses O = 10 (90–100), E = 9 (80–89), A = 8 (70–79), B = 7 (60–69), C = 6 (50–59), D = 5 (40–49) and F = 0 (below 40)." },
  { q: "What is the Credit Index at KIIT?", a: "Credit Index (CI) is the sum of credit points for a semester, where credit point = course credit × grade point. SGPA = CI ÷ total credits for the semester." },
  { q: "How is KIIT CGPA calculated?", a: "CGPA = sum of Credit Indices of all semesters so far ÷ sum of credits of all those semesters. Enter each semester in its own tab and the calculator gives the CGPA." },
  { q: "How do I convert KIIT CGPA to percentage?", a: "KIIT’s published conversion is Percentage = CGPA × 10, e.g. CGPA 8.7 = 87%." },
  { q: "What does an I grade mean on a KIIT result?", a: "I (Incomplete) is a temporary grade given when an exam is missed for a genuine reason. It is later replaced by the actual grade, so leave that course out or enter the expected grade for an estimate." },
];

export default function Page() {
  const grades = SCHEMES.kiit[0].grades;
  return (
    <ToolPageShell
      slug={SLUG}
      title={TITLE}
      badge="KIIT · Deemed University"
      description={DESC}
      faqs={FAQS}
      intro={<p>Calculate your KIIT SGPA for the current semester and your overall CGPA in one place. Enter subjects with credits and KIIT letter grades (O, E, A, B, C, D, F) — the tool computes credit points, Credit Index and results instantly.</p>}
      tool={<GpaCalculator university="kiit" mode="cgpa" storageKey="skillsha-kiit-cgpa" subjectPlaceholder="Subject" semesterLabel="Semester" resultLabel="SGPA" />}
    >
      <Section title="How to use the KIIT SGPA & CGPA calculator">
        <Steps items={[
          "Open your SAP/KIIT portal result for the semester.",
          "Add each subject with its credits — theory, lab and sessional courses all count.",
          "Select the grade: O, E, A, B, C, D or F. Grade points are applied automatically.",
          "The C × GP column shows each credit point; their sum is your semester Credit Index.",
          "Add semesters to get cumulative CGPA and total credits.",
        ]} />
      </Section>

      <Section title="KIIT grading system">
        <GradeTable grades={grades} />
        <p>KIIT follows a seven-step absolute grading scale, so your grade depends on the marks you score out of 100 in each course. D (40–49) is the minimum pass grade.</p>
        <Note>This scale applies to most KIIT undergraduate programmes such as B.Tech. Some schools or older regulations may differ. You can edit grade points inside the calculator.</Note>
      </Section>

      <Section title="KIIT SGPA and CGPA formulas">
        <Formula>Credit Point = Credit × Grade Point</Formula>
        <Formula>SGPA = Credit Index (Σ Credit Points) ÷ Σ Credits</Formula>
        <Formula>CGPA = Σ Credit Index (all semesters) ÷ Σ Credits (all semesters)</Formula>
      </Section>

      <Section title="Example: SGPA and CGPA">
        <p><b>Semester 1:</b> credits 22, Credit Index 180 → SGPA = 8.18. <b>Semester 2:</b> credits 24, Credit Index 204 → SGPA = 8.50.</p>
        <Formula>CGPA = (180 + 204) ÷ (22 + 24) = 384 ÷ 46 = 8.35</Formula>
        <p>That is roughly 83.5% using KIIT’s CGPA × 10 conversion.</p>
      </Section>

      <Section title="Benefits for KIIT students">
        <ul className="list-disc pl-5 space-y-2">
          <li>Uses KIIT’s O/E letter scheme, which generic calculators often get wrong.</li>
          <li>Shows Credit Index the same way KIIT grade sheets do.</li>
          <li>Helps you track placement eligibility cut-offs semester by semester.</li>
        </ul>
        <p>Want to sharpen tech skills for placements? Check Skillsha <Link href="/courses" className="text-brand-orange font-semibold hover:underline">courses</Link> and the <Link href="/tool/sql-online-compiler" className="text-brand-orange font-semibold hover:underline">SQL compiler</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
