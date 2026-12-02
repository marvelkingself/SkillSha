import Link from "next/link";
import ToolPageShell, { Section, GradeTable, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import GpaCalculator from "@/components/tools/gpa/GpaCalculator";
import { SCHEMES } from "@/lib/grading/schemes";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "sastra-cgpa-calculator";
const TITLE = "SASTRA CGPA Calculator With SASTRA Grade Points";
const DESC = "Free SASTRA CGPA calculator: add semesters and courses, choose S, A+, A, B, C, D grades and get each SGPA plus your cumulative CGPA with a credit-weighted breakdown.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "SASTRA CGPA Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="SASTRA Deemed University" description={DESC}
      intro={<p>Work out your SASTRA SGPA for each semester and your overall CGPA using SASTRA’s 10-point letter grades (S = 10 down to D = 5). SASTRA documents treat F/E grades in more than one way, so you can choose whether they count as 0 or 2 points.</p>}
      tool={<GpaCalculator university="sastra" mode="cgpa" storageKey="skillsha-sastra-cgpa" subjectPlaceholder="Course code" resultLabel="SGPA" />}
      faqs={[
        { q: "How is SASTRA CGPA calculated?", a: "CGPA = Σ(SGPA × semester credits) ÷ Σ semester credits, which is the same as the credit-weighted average of grade points across all courses." },
        { q: "What are SASTRA grade points?", a: "S = 10, A+ = 9, A = 8, B = 7, C = 6, D = 5. F (fail) and E (exposure, or absent for the end exam) are fail grades. Some SASTRA documents give them 2 points and others treat them as 0, so the calculator offers both options." },
        { q: "Does an F grade affect SASTRA CGPA?", a: "Yes. While a course is not cleared, its credits are counted at the F/E point value you select, which lowers the CGPA. After you clear the course, update the grade." },
        { q: "How do I convert SASTRA CGPA to percentage?", a: "CGPA × 10 is commonly used as an estimate (for example, 8.5 ≈ 85%). Use the conversion stated on your SASTRA transcript for official purposes." },
        { q: "Is this calculator official?", a: "No. It is an independent Skillsha tool. Your SASTRA grade sheet is the official record." },
      ]}>
      <Section title="How to use the SASTRA CGPA calculator">
        <Steps items={[
          "Choose how F/E grades should be counted (0 or 2 points), based on your regulation.",
          "Add each course in semester 1 with its credits and letter grade.",
          "Use “Add semester” for each further semester, and add or remove courses as needed.",
          "Check each SGPA, your cumulative CGPA, total credits and weighted grade points in the breakdown.",
        ]} />
      </Section>
      <Section title="SASTRA grade points">
        <GradeTable grades={SCHEMES.sastra[0].grades} />
        <Note>Grade names and fail-grade points can differ between SASTRA programmes and regulation years. Use <b>View / edit grade points</b> in the calculator to match your grade sheet exactly.</Note>
      </Section>
      <Section title="SASTRA SGPA and CGPA formula">
        <Formula>SGPA = Σ (Cᵢ × Pᵢ) ÷ Σ Cᵢ</Formula>
        <Formula>CGPA = Σ (SGPAₖ × Nₖ) ÷ Σ Nₖ</Formula>
        <p>Cᵢ is the credit of course i, Pᵢ the grade point earned in it, and Nₖ the credits registered in semester k.</p>
      </Section>
      <Section title="Worked example">
        <p>Semester 1: 22 credits with 183 weighted points, so SGPA 8.32. Semester 2: 24 credits with 192 points, so SGPA 8.00. <b>CGPA = (183 + 192) ÷ (22 + 24) = 375 ÷ 46 = 8.15</b>.</p>
        <p>Studying elsewhere in Tamil Nadu? Try the <Link href="/tool/sathyabama-cgpa-calculator" className="text-brand-orange font-semibold hover:underline">Sathyabama CGPA Calculator</Link> or the <Link href="/tool/anna-university-passing-marks-calculator" className="text-brand-orange font-semibold hover:underline">Anna University Passing Marks Calculator</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
