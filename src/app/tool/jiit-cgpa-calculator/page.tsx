import Link from "next/link";
import ToolPageShell, { Section, GradeTable, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import GpaCalculator from "@/components/tools/gpa/GpaCalculator";
import { SCHEMES } from "@/lib/grading/schemes";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "jiit-cgpa-calculator";
const TITLE = "JIIT CGPA Calculator With JIIT Grade Points";
const DESC = "Free JIIT CGPA calculator for Jaypee Institute of Information Technology students: enter credits and grades (A+ to F) to get semester SGPA, cumulative CGPA and a full grade-point breakdown.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "JIIT CGPA and SGPA Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Jaypee Institute · Noida" description={DESC}
      intro={<p>The <b>JIIT CGPA calculator</b> works out your Jaypee Institute of Information Technology SGPA for each semester and your running CGPA. Pick each course’s letter grade, enter its credits, and the JIIT grade points (A+ = 10 down to D = 4) are applied automatically, with every credit × grade-point product shown.</p>}
      tool={<GpaCalculator university="jiit" mode="cgpa" storageKey="skillsha-jiit-cgpa" subjectPlaceholder="Course e.g. 15B11CI111" />}
      faqs={[
        { q: "How do I calculate my JIIT SGPA?", a: "Multiply each course’s credits by the grade point of the letter you earned, add the products and divide by the total credits of the semester: SGPA = Σ(C × GP) ÷ ΣC." },
        { q: "What are the JIIT grade points?", a: "A+ = 10, A = 9, B+ = 8, B = 7, C+ = 6, C = 5, D = 4 and F = 0. JIIT uses relative grading to decide which letter you get, but the points per letter are fixed." },
        { q: "How is JIIT CGPA different from SGPA?", a: "SGPA covers one semester. CGPA uses the same weighted formula over every course you have taken so far, so semesters with more credits carry more weight." },
        { q: "Does an F grade count in the CGPA?", a: "An F carries 0 points and its credits stay in the calculation until you clear the course; once cleared, the new grade replaces it as per JIIT rules. Use the calculator’s editable points if your case differs." },
        { q: "Can I convert JIIT CGPA to percentage?", a: "JIIT does not publish a single conversion formula on its grade card in all cases; many employers simply use CGPA × 10. Check your transcript or the examination cell before quoting a percentage." },
      ]}>
      <Section title="How to use the JIIT CGPA calculator">
        <Steps items={["Type the course code or name and its credits as listed in your JIIT registration.", "Select the letter grade from the result (A+, A, B+, B, C+, C, D or F).", "Add more courses or a new semester tab – SGPA and CGPA update live.", "Scroll to the breakdown to see the credit × grade-point working for each course."]} />
      </Section>
      <Section title="JIIT grade points">
        <GradeTable grades={SCHEMES.jiit[0].grades} />
        <Note>These grade points are taken from JIIT’s published academic regulations as commonly reproduced; regulations can be revised. If your grade card shows different points, edit them in the calculator.</Note>
      </Section>
      <Section title="JIIT SGPA and CGPA formula">
        <Formula>SGPA = Σ (Cᵢ × GPᵢ) ÷ Σ Cᵢ   (one semester)</Formula>
        <Formula>CGPA = Σ all (Cᵢ × GPᵢ) ÷ Σ all Cᵢ   (all semesters)</Formula>
      </Section>
      <Section title="Worked example">
        <p>Semester courses: 4 credits at A (9) = 36, 4 credits at B+ (8) = 32, 3 credits at A+ (10) = 30, 3 credits at B (7) = 21 and 1 lab credit at A+ (10) = 10. Total = 15 credits and 129 points, so <b>SGPA = 129 ÷ 15 = 8.60</b>.</p>
        <p>Preparing for placements? Try the <Link href="/tool/sql-online-compiler" className="text-brand-orange font-semibold hover:underline">SQL online compiler</Link> or estimate an offer with the <Link href="/tool/salary-hike-calculator" className="text-brand-orange font-semibold hover:underline">Salary Hike Calculator</Link>.</p>
      </Section>
      <Section title="Why use this calculator">
        <p>It saves the manual arithmetic, catches missing credits, keeps your entries in your browser between visits and shows exactly how each grade moves your CGPA – useful before the official result is out. It is an independent Skillsha tool, not affiliated with JIIT; your official grade card is final.</p>
      </Section>
    </ToolPageShell>
  );
}
