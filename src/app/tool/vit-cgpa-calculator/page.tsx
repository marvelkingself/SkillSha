import type { Metadata } from "next";
import Link from "next/link";
import ToolPageShell, { Section, GradeTable, Steps, Note, Formula, type Faq } from "@/components/tools/shared/ToolPageShell";
import GpaCalculator from "@/components/tools/gpa/GpaCalculator";
import { SCHEMES } from "@/lib/grading/schemes";
import { toolUrl } from "@/data/skillsha-tools";

const SLUG = "vit-cgpa-calculator";
const TITLE = "VIT CGPA Calculator With VIT Grade Points";
const DESC =
  "VIT CGPA calculator with official VIT grade points (S = 10 … E = 5, F/N = 0). Enter courses semester-wise, get each semester's GPA, overall CGPA and total credits completed.";
const URL = toolUrl(SLUG);

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: { type: "website", siteName: "SkillSha", title: TITLE, description: DESC, url: URL, locale: "en_IN", images: [{ url: "https://skillsha.com/files/logo-icon.png", alt: "VIT CGPA Calculator by Skillsha" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["https://skillsha.com/files/logo-icon.png"] },
};

const FAQS: Faq[] = [
  { q: "What are VIT grade points?", a: "VIT uses S = 10, A = 9, B = 8, C = 7, D = 6, E = 5. F (fail) and N (insufficient attendance or failing a required component) both carry 0 grade points." },
  { q: "How do I calculate VIT CGPA?", a: "CGPA = Σ(course credits × grade points) across all semesters ÷ total credits. Enter each semester as a separate tab and the calculator combines them for you." },
  { q: "Do F and N grades count in VIT CGPA?", a: "Failed courses carry 0 points. Whether their credits stay in the CGPA denominator after you re-register and clear the course depends on VIT’s current academic regulations, so the calculator lets you include or exclude 0-point credits with one checkbox." },
  { q: "How do I convert VIT CGPA to percentage?", a: "VIT’s published equivalence is Percentage = CGPA × 10, so a CGPA of 8.4 is 84%." },
  { q: "Does this work for VIT-AP, VIT Chennai and VIT Bhopal?", a: "VIT campuses broadly follow the same FFCS letter-grade scale, so the default points should apply. If your campus or programme differs, edit the grade points directly in the calculator." },
  { q: "What minimum CGPA is needed to graduate from VIT?", a: "VIT regulations require a minimum CGPA of 5.00 for award of the degree, along with completing all required credits." },
];

export default function Page() {
  const grades = SCHEMES.vit[0].grades;
  return (
    <ToolPageShell
      slug={SLUG}
      title={TITLE}
      badge="VIT · FFCS"
      description={DESC}
      faqs={FAQS}
      intro={<p>Built for VIT’s Fully Flexible Credit System (FFCS), where every student’s course list and credit load is different. Add a tab for each semester, enter your courses and grades, and get semester GPA plus your up-to-date CGPA.</p>}
      tool={<GpaCalculator university="vit" mode="cgpa" storageKey="skillsha-vit-cgpa" subjectPlaceholder="Course code" semesterLabel="Semester" resultLabel="GPA" allowExcludeFailed />}
    >
      <Section title="How to use the VIT CGPA calculator">
        <Steps items={[
          "Open your VTOP grade history so you have each course code, credits and grade handy.",
          "In Semester 1, add one row per course (e.g. BMAT101L, BCSE102P) with its credits and grade.",
          "Click “Add semester” for Fall/Winter semesters that follow and repeat.",
          "The tab label shows each semester’s GPA; the result cards show your overall CGPA and total credits.",
          "If you have re-cleared F or N courses, decide whether 0-point credits should count using the checkbox.",
        ]} />
      </Section>

      <Section title="VIT grading system and grade points">
        <GradeTable grades={grades} />
        <p>Grades S to E are passing grades. An <b>N</b> grade usually signals insufficient attendance or failing a mandatory component of an embedded (theory + lab) course, and the course must be re-registered.</p>
        <Note>Credit rules for re-registered and audit courses can change between regulation years. Use the “exclude failed credits” toggle or edit grade points to match your VTOP grade history.</Note>
      </Section>

      <Section title="VIT GPA and CGPA formulas">
        <Formula>GPA (semester) = Σ (Cᵢ × GPᵢ) ÷ Σ Cᵢ</Formula>
        <Formula>CGPA = Σ (all Cᵢ × GPᵢ) ÷ Σ (all Cᵢ)</Formula>
        <p>Remember: CGPA is credit-weighted. Averaging semester GPAs directly gives the wrong answer when semesters have different credit loads — common under FFCS.</p>
      </Section>

      <Section title="Example: CGPA after two semesters">
        <p><b>Fall semester (20 credits):</b> weighted points 172 → GPA 8.60. <b>Winter semester (24 credits):</b> weighted points 192 → GPA 8.00.</p>
        <Formula>CGPA = (172 + 192) ÷ (20 + 24) = 364 ÷ 44 = 8.27</Formula>
        <p>A simple average of 8.60 and 8.00 would give 8.30 — slightly wrong, because the heavier Winter semester should count more.</p>
      </Section>

      <Section title="Why VIT students use this tool">
        <ul className="list-disc pl-5 space-y-2">
          <li>Handles uneven FFCS credit loads correctly.</li>
          <li>Lets you model F/N credit treatment instead of guessing.</li>
          <li>Forecast the grades you need to cross 8.0 or 9.0 CGPA before placements.</li>
        </ul>
        <p>Many VIT placement tests include SQL — practise in our <Link href="/tool/sql-online-compiler" className="text-brand-orange font-semibold hover:underline">SQL online compiler</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
