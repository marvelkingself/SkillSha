import type { Metadata } from "next";
import Link from "next/link";
import ToolPageShell, { Section, GradeTable, Steps, Note, Formula, type Faq } from "@/components/tools/shared/ToolPageShell";
import GpaCalculator from "@/components/tools/gpa/GpaCalculator";
import { SCHEMES } from "@/lib/grading/schemes";
import { toolUrl } from "@/data/skillsha-tools";

const SLUG = "ktu-sgpa-calculator";
const TITLE = "KTU SGPA Calculator With KTU Grade Points";
const DESC =
  "Free KTU SGPA calculator using official KTU grade points (S = 10, A+ = 9, A = 8.5 …). Add subjects and credits, see total credits, weighted points and a step-by-step SGPA breakdown.";
const URL = toolUrl(SLUG);

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: { type: "website", siteName: "SkillSha", title: TITLE, description: DESC, url: URL, locale: "en_IN", images: [{ url: "https://skillsha.com/files/logo-icon.png", alt: "KTU SGPA Calculator by Skillsha" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["https://skillsha.com/files/logo-icon.png"] },
};

const FAQS: Faq[] = [
  { q: "How is KTU SGPA calculated?", a: "KTU SGPA is the credit-weighted average of grade points for all courses registered in the semester: SGPA = Σ(credits × grade points) ÷ Σ credits. Failed courses (F, FE, Ab, I) carry 0 points but their credits still count in the denominator." },
  { q: "What are the KTU grade points for each grade?", a: "Under the KTU 2019 B.Tech scheme: S = 10, A+ = 9, A = 8.5, B+ = 8, B = 7.5, C+ = 7, C = 6.5, D = 6, P = 5.5, and F, FE, I or Ab = 0." },
  { q: "Why does KTU use half grade points like 8.5 and 7.5?", a: "KTU splits the 10-point scale into finer bands (every 5% of marks above 50%) so that students with similar scores are separated more accurately. That is why A is 8.5 and B is 7.5 rather than whole numbers." },
  { q: "Does a failed subject reduce my KTU SGPA?", a: "Yes. A failed course contributes 0 grade points while its credits remain in the total credits, which pulls the SGPA down until the course is cleared in a supplementary exam." },
  { q: "How do I convert KTU CGPA to percentage?", a: "KTU circulars for the 2019 scheme give the equivalent percentage as CGPA × 10. For example, a CGPA of 7.85 corresponds to 78.5%. Check the latest university order for your batch before quoting it officially." },
  { q: "Can I calculate SGPA for several semesters?", a: "Yes. Use “Add semester” to create a tab for each semester. Each tab shows its own SGPA and the calculator also shows a combined CGPA across all semesters you enter." },
];

export default function Page() {
  const grades = SCHEMES.ktu[0].grades;
  return (
    <ToolPageShell
      slug={SLUG}
      title={TITLE}
      badge="KTU · 2019 Scheme"
      description={DESC}
      faqs={FAQS}
      intro={<p>Enter your subjects, credits and KTU grades to get your semester SGPA instantly. The calculator uses APJ Abdul Kalam Technological University’s half-point grade scale, so an <b>A</b> counts as 8.5 and a <b>B</b> as 7.5 — exactly as on your KTU grade card.</p>}
      tool={<GpaCalculator university="ktu" mode="sgpa" storageKey="skillsha-ktu-sgpa" subjectPlaceholder="Course code" resultLabel="SGPA" />}
    >
      <Section title="How to use the KTU SGPA calculator">
        <Steps items={[
          "Type the course code or name (e.g. MAT101, PHT100) — this is optional but helps you check entries against your result sheet.",
          "Enter the credits shown in your KTU curriculum for that course. Theory courses are usually 3–4 credits; labs are often 1–2.",
          "Pick the letter grade from your KTU result. The grade point is filled in automatically.",
          "Add or remove rows until every registered course is listed, including any F or Ab grades.",
          "Read your SGPA, total credits and weighted grade points. Open the breakdown to see the exact maths.",
          "Use “Add semester” to calculate S1, S2, S3… separately and see your running CGPA.",
        ]} />
      </Section>

      <Section title="KTU grade points (2019 B.Tech scheme)">
        <p>KTU awards letter grades on the total of Continuous Internal Evaluation (CIE) and End Semester Examination (ESE) marks. Each grade maps to a fixed grade point:</p>
        <GradeTable grades={grades} />
        <p>To pass a course you generally need at least 50% overall along with the minimum ESE mark fixed by the university. FE is awarded when a student is not eligible to write the exam (usually due to attendance shortage).</p>
        <Note>Grade points can differ for other schemes (such as earlier 2015 regulations) or for some programmes. If your grade card shows different values, click <b>View / edit grade points</b> in the calculator and adjust them.</Note>
      </Section>

      <Section title="KTU SGPA formula">
        <Formula>SGPA = Σ (Cᵢ × GPᵢ) ÷ Σ Cᵢ</Formula>
        <p>Cᵢ is the credit of course i and GPᵢ is the grade point earned in it. CGPA uses the same formula across every course from all completed semesters.</p>
      </Section>

      <Section title="Worked example: S3 SGPA">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-left text-[14px]">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-2.5 px-4">Course</th><th className="py-2.5 px-4">Credits</th><th className="py-2.5 px-4">Grade</th><th className="py-2.5 px-4">C × GP</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              <tr><td className="py-2 px-4">Discrete Mathematics</td><td className="px-4">4</td><td className="px-4">A+ (9)</td><td className="px-4">36</td></tr>
              <tr><td className="py-2 px-4">Data Structures</td><td className="px-4">4</td><td className="px-4">A (8.5)</td><td className="px-4">34</td></tr>
              <tr><td className="py-2 px-4">Logic System Design</td><td className="px-4">4</td><td className="px-4">B (7.5)</td><td className="px-4">30</td></tr>
              <tr><td className="py-2 px-4">OOP Using Java</td><td className="px-4">4</td><td className="px-4">B+ (8)</td><td className="px-4">32</td></tr>
              <tr><td className="py-2 px-4">Data Structures Lab</td><td className="px-4">2</td><td className="px-4">S (10)</td><td className="px-4">20</td></tr>
              <tr><td className="py-2 px-4">Design &amp; Engineering</td><td className="px-4">2</td><td className="px-4">C+ (7)</td><td className="px-4">14</td></tr>
            </tbody>
          </table>
        </div>
        <p>Total credits = 20. Weighted points = 36 + 34 + 30 + 32 + 20 + 14 = 166. <b>SGPA = 166 ÷ 20 = 8.30</b>.</p>
      </Section>

      <Section title="Why use this KTU calculator">
        <ul className="list-disc pl-5 space-y-2">
          <li>Uses KTU’s half-point grade values — most generic GPA calculators wrongly treat A as 9 or 8.</li>
          <li>Shows the full working so you can verify it against your official result.</li>
          <li>Handles multiple semesters and saves your entries in your browser.</li>
          <li>Helps you plan: try different expected grades to see the SGPA you need for placements or higher studies.</li>
        </ul>
        <p>Preparing for campus placements after KTU? See Skillsha’s <Link href="/courses" className="text-brand-orange font-semibold hover:underline">industry-led courses</Link>, or practise database queries in our <Link href="/tool/sql-online-compiler" className="text-brand-orange font-semibold hover:underline">SQL online compiler</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
