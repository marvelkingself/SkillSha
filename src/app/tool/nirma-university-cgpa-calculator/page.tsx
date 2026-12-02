import type { Metadata } from "next";
import Link from "next/link";
import ToolPageShell, { Section, GradeTable, Steps, Note, Formula, type Faq } from "@/components/tools/shared/ToolPageShell";
import GpaCalculator from "@/components/tools/gpa/GpaCalculator";
import { SCHEMES } from "@/lib/grading/schemes";
import { toolUrl } from "@/data/skillsha-tools";

const SLUG = "nirma-university-cgpa-calculator";
const TITLE = "Nirma University CGPA Calculator With Nirma University Grade Points";
const DESC =
  "Calculate Nirma University SGPA and CGPA with Nirma grade points (O = 10, A+ = 9 … P = 4). Add semesters and courses, see completed credits and a full calculation.";
const URL = toolUrl(SLUG);

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: { type: "website", siteName: "SkillSha", title: TITLE, description: DESC, url: URL, locale: "en_IN", images: [{ url: "https://skillsha.com/files/logo-icon.png", alt: "Nirma University CGPA Calculator by Skillsha" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["https://skillsha.com/files/logo-icon.png"] },
};

const FAQS: Faq[] = [
  { q: "What are Nirma University grade points?", a: "Under the Institute of Technology CBCS regulations: O = 10 (91% and above), A+ = 9 (81–90), A = 8 (71–80), B+ = 7 (61–70), B = 6 (51–60), C = 5 (46–50), P = 4 (40–45), and F or Ab = 0." },
  { q: "How is Nirma SGPA calculated?", a: "SGPA = Σ(course credits × grade points) ÷ Σ course credits for the semester. Nirma reports SGPA and CGPA rounded to two decimal places." },
  { q: "How do I convert Nirma CGPA to percentage?", a: "Nirma’s B.Tech academic regulations give the equivalent percentage as CGPA × 10. For example, CGPA 8.25 = 82.5%." },
  { q: "Is the grading the same for all Nirma institutes?", a: "Nirma University has several institutes (Technology, Management, Law, Pharmacy, Science, Architecture, Commerce). This calculator defaults to the Institute of Technology scale. Other institutes or older batches may differ — edit the grade points in the calculator if needed." },
  { q: "What is the minimum passing grade at Nirma?", a: "P (4 grade points, 40–45% marks) is the minimum passing grade in this scheme; below 40% is F." },
];

export default function Page() {
  const grades = SCHEMES.nirma[0].grades;
  return (
    <ToolPageShell
      slug={SLUG}
      title={TITLE}
      badge="Nirma University · CBCS"
      description={DESC}
      faqs={FAQS}
      intro={<p>Track your semester-wise SGPA and cumulative CGPA using Nirma University’s O-to-P grading scale. Each semester gets its own tab, and the calculator shows completed credits and the exact working behind every number.</p>}
      tool={<GpaCalculator university="nirma" mode="cgpa" storageKey="skillsha-nirma-cgpa" subjectPlaceholder="Course" semesterLabel="Semester" resultLabel="SGPA" />}
    >
      <Section title="Using the Nirma University CGPA calculator">
        <Steps items={[
          "Start with Semester 1 and add every course you registered for, including labs and seminars.",
          "Enter credits exactly as listed in your scheme of teaching and examination.",
          "Select the grade from your result: O, A+, A, B+, B, C, P, F or Ab.",
          "Add Semester 2, 3 and so on. Each tab displays that semester’s SGPA.",
          "Your overall CGPA, total credits and credits cleared appear in the result cards.",
        ]} />
      </Section>

      <Section title="Nirma University grade points and marks bands">
        <GradeTable grades={grades} />
        <p>Nirma follows <b>absolute grading</b> in this scheme: your letter depends on the percentage of marks you score in the course rather than on how your classmates perform.</p>
        <Note>Grade bands shown are for the Institute of Technology CBCS scheme. If your programme handbook lists different bands or points, use “View / edit grade points” to adjust the calculator.</Note>
      </Section>

      <Section title="Formulas">
        <Formula>SGPA = Σ (Cᵢ × Gᵢ) ÷ Σ Cᵢ  (one semester)</Formula>
        <Formula>CGPA = Σ (Cᵢ × Gᵢ) ÷ Σ Cᵢ  (all completed semesters)</Formula>
      </Section>

      <Section title="Example: Nirma B.Tech Semester 2">
        <p>Courses: Calculus (4 cr, A+ → 9), Programming for Problem Solving (4 cr, O → 10), Physics (4 cr, B+ → 7), Engineering Graphics (3 cr, A → 8), Environmental Studies (2 cr, B → 6).</p>
        <Formula>(4×9) + (4×10) + (4×7) + (3×8) + (2×6) = 36 + 40 + 28 + 24 + 12 = 140</Formula>
        <p>Credits = 17 → <b>SGPA = 140 ÷ 17 = 8.24</b>, equivalent to about 82.4%.</p>
      </Section>

      <Section title="Benefits">
        <ul className="list-disc pl-5 space-y-2">
          <li>Matches Nirma’s 7-step passing scale (O to P) instead of a generic 10/9/8 table.</li>
          <li>Separates credits registered from credits cleared, useful for backlog tracking.</li>
          <li>Quick percentage estimate for job and higher-study applications.</li>
        </ul>
        <p>Explore more <Link href="/tool" className="text-brand-orange font-semibold hover:underline">free student tools</Link> on Skillsha.</p>
      </Section>
    </ToolPageShell>
  );
}
