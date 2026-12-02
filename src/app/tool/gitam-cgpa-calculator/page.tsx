import type { Metadata } from "next";
import Link from "next/link";
import ToolPageShell, { Section, GradeTable, Steps, Note, Formula, type Faq } from "@/components/tools/shared/ToolPageShell";
import GpaCalculator from "@/components/tools/gpa/GpaCalculator";
import { SCHEMES } from "@/lib/grading/schemes";
import { toolUrl } from "@/data/skillsha-tools";

const SLUG = "gitam-cgpa-calculator";
const TITLE = "GITAM CGPA Calculator With GITAM Grade Points";
const DESC =
  "Free GITAM CGPA calculator with GITAM grade points (O = 10, A+ = 9 … P = 4). Calculate SGPA per semester, cumulative CGPA, total credits and see the full working.";
const URL = toolUrl(SLUG);

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: { type: "website", siteName: "SkillSha", title: TITLE, description: DESC, url: URL, locale: "en_IN", images: [{ url: "https://skillsha.com/files/logo-icon.png", alt: "GITAM CGPA Calculator by Skillsha" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["https://skillsha.com/files/logo-icon.png"] },
};

const FAQS: Faq[] = [
  { q: "What are GITAM grade points?", a: "GITAM’s 10-point scale is O = 10, A+ = 9, A = 8, B+ = 7, B = 6, C = 5, P = 4 and F = 0." },
  { q: "Does GITAM use relative grading?", a: "GITAM uses a mix: absolute grading for labs, projects, internships and smaller classes, and relative grading (based on class mean and standard deviation) for larger theory courses. Relative grading decides your letter; the letter’s grade point stays fixed." },
  { q: "How do I calculate GITAM CGPA?", a: "Multiply each course’s credits by its grade points for every semester, add them up and divide by the total credits. The calculator does this automatically across semester tabs." },
  { q: "What CGPA is needed for First Class or Distinction at GITAM?", a: "GITAM regulations commonly specify Distinction for CGPA ≥ 8.0 (with conditions such as clearing courses in the first attempt), First Class for 6.5–7.99 and Second Class for 5.5–6.49. Check your programme regulations for exact rules." },
  { q: "Can I use it for GITAM Hyderabad and Bengaluru campuses?", a: "Yes, the same letter-grade scale is used across GITAM campuses for most programmes. If your programme differs, edit the grade points in the calculator." },
];

export default function Page() {
  const grades = SCHEMES.gitam[0].grades;
  return (
    <ToolPageShell
      slug={SLUG}
      title={TITLE}
      badge="GITAM · Deemed University"
      description={DESC}
      faqs={FAQS}
      intro={<p>Whether you study at GITAM Visakhapatnam, Hyderabad or Bengaluru, this calculator turns your O, A+, A, B+, B, C and P grades into an accurate SGPA and CGPA — semester by semester, with total credits and the full calculation visible.</p>}
      tool={<GpaCalculator university="gitam" mode="cgpa" storageKey="skillsha-gitam-cgpa" subjectPlaceholder="Course" semesterLabel="Semester" resultLabel="SGPA" />}
    >
      <Section title="Steps to calculate GITAM SGPA and CGPA">
        <Steps items={[
          "For Semester 1, add each course with its credit value from your GITAM curriculum.",
          "Choose the grade awarded — O, A+, A, B+, B, C, P or F.",
          "Add tabs for later semesters with “Add semester”.",
          "Check SGPA on each tab and your CGPA, total credits and weighted points below.",
          "Use Reset to start over, or keep your data — it is saved in this browser.",
        ]} />
      </Section>

      <Section title="GITAM grading system">
        <GradeTable grades={grades} />
        <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Absolute and relative evaluation</h3>
        <p>Practical, project and small-class courses are usually graded on fixed mark ranges (shown above as indicative bands). Larger theory courses may be graded relatively, so cut-offs for each letter move with the class distribution.</p>
        <Note>Marks ranges are indicative. The grade points used for SGPA/CGPA are the fixed values in the table. Edit them in the calculator if your programme regulations specify otherwise.</Note>
      </Section>

      <Section title="GITAM SGPA and CGPA formulas">
        <Formula>SGPA = Σ (Cᵢ × Gᵢ) ÷ Σ Cᵢ</Formula>
        <Formula>CGPA = Σ over all semesters (Cᵢ × Gᵢ) ÷ total credits</Formula>
      </Section>

      <Section title="Example">
        <p>Semester 3: Probability &amp; Statistics (3 cr, A → 8), Data Structures (4 cr, O → 10), Computer Organisation (3 cr, B+ → 7), Database Management (4 cr, A+ → 9), Soft Skills (1 cr, A → 8).</p>
        <Formula>(3×8) + (4×10) + (3×7) + (4×9) + (1×8) = 24 + 40 + 21 + 36 + 8 = 129</Formula>
        <p>Credits = 15 → <b>SGPA = 129 ÷ 15 = 8.60</b>.</p>
      </Section>

      <Section title="Why it helps">
        <ul className="list-disc pl-5 space-y-2">
          <li>Know where you stand against Distinction and First Class thresholds.</li>
          <li>Avoid the common mistake of averaging SGPAs without credit weighting.</li>
          <li>Plan grade targets for internships and placement cut-offs.</li>
        </ul>
        <p>Studying Database Management? Run real queries in the <Link href="/tool/sql-online-compiler" className="text-brand-orange font-semibold hover:underline">Skillsha SQL compiler</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
