import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import MultiSemCgpa from "@/components/tools/gpa/MultiSemCgpa";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "cgpa-calculator";
const TITLE = "CGPA Calculator: Work Out Your Score From Grades and Credits";
const DESC = "Free CGPA calculator: add semesters and subjects with credits and grades to get each semester's SGPA and your credit-weighted cumulative CGPA. Supports 10-point, 4-point and custom grading scales.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "CGPA Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Grades · CGPA" description={DESC}
      intro={<p><b>CGPA = Σ(credits × grade points) ÷ Σ credits, taken across every subject of every semester.</b> Add your semesters, enter each subject&apos;s credits and grade, and the calculator shows each semester&apos;s SGPA and your weighted cumulative CGPA. Choose a 10-point, 4-point or custom grading scale.</p>}
      tool={<MultiSemCgpa />}
      faqs={[
        { q: "How is CGPA calculated?", a: "Multiply each subject's credits by its grade point, add all of these credit points across all semesters, and divide by the total credits. This is a credit-weighted average." },
        { q: "What is the difference between GPA, SGPA and CGPA?", a: "GPA is a general term for a grade point average. SGPA (Semester Grade Point Average) covers one semester. CGPA (Cumulative Grade Point Average) covers all semesters completed so far." },
        { q: "Is CGPA the average of my SGPAs?", a: "Only if every semester has the same total credits. Otherwise CGPA is the credit-weighted average, which is what this calculator uses." },
        { q: "What is weighted GPA?", a: "A weighted GPA gives subjects with more credits a bigger effect on the result. Indian SGPA and CGPA are weighted by credits. In US high schools 'weighted GPA' can also mean extra points for honours or AP classes, which is different." },
        { q: "How do I convert CGPA to percentage?", a: "Use the rule your institution publishes – there is no universal formula. The CGPA to Percentage tool lists verified university rules and lets you enter a custom one." },
        { q: "Do failed subjects count?", a: "This calculator includes every row you enter, so an F (0 points) lowers the result. Some universities exclude failed attempts after a pass – check your regulations." },
      ]}>
      <Note>Grade points differ between universities. Pick the scale that matches your grade card, or set a custom scale like A=10, B=9 … F=0.</Note>
      <Section title="How do I use the CGPA calculator?">
        <Steps items={["Choose your grading scale and whether you enter letter grades or grade points.", "Fill in credits and grades for each subject of Semester 1. Add or remove subject rows as needed.", "Press + Add semester for each further semester.", "Read each semester's SGPA and your cumulative CGPA, total credits and breakdown.", "Copy the summary or reset to start again."]} />
      </Section>
      <Section title="What are the SGPA and CGPA formulas?">
        <Formula>SGPA = Σ(Cᵢ × Gᵢ) ÷ ΣCᵢ   (one semester)</Formula>
        <Formula>CGPA = Σ(all credit points) ÷ Σ(all credits)</Formula>
      </Section>
      <Section title="Worked example">
        <p>Semester 1: 4 cr × 9 + 3 cr × 8 + 3 cr × 10 = 90 points over 10 credits → SGPA <b>9.00</b>. Semester 2: 4 × 7 + 4 × 8 = 60 points over 8 credits → SGPA <b>7.50</b>. CGPA = (90 + 60) ÷ (10 + 8) = <b>8.33</b>. The simple average of the two SGPAs would give 8.25, which is wrong because the semesters have different credits.</p>
      </Section>
      <Section title="CGPA vs percentage">
        <p>CGPA is a grade-point average on a fixed scale; percentage is marks out of 100. A CGPA cannot be turned into a percentage without your institution&apos;s rule. Use the <Link href="/tool/cgpa-to-percentage-calculator" className={a}>CGPA to Percentage converter</Link>. For a single semester use the <Link href="/tool/sgpa-calculator" className={a}>SGPA calculator</Link>; for US-style GPA use the <Link href="/tool/gpa-calculator" className={a}>GPA calculator</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
