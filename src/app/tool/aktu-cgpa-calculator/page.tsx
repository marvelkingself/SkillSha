import Link from "next/link";
import ToolPageShell, { Section, GradeTable, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import AktuModes from "@/components/tools/gpa/AktuModes";
import { SCHEMES } from "@/lib/grading/schemes";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "aktu-cgpa-calculator";
const TITLE = "AKTU CGPA Calculator: SGPA, CGPA and Percentage";
const DESC = "Free AKTU CGPA calculator with three modes: semester SGPA, cumulative CGPA and CGPA to percentage, using AKTU O to F grade points with a full step-by-step breakdown.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "AKTU CGPA, SGPA and percentage calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="AKTU · 10-point scale" description={DESC}
      intro={<p>Calculate your <b>AKTU SGPA</b> for one semester, your <b>cumulative CGPA</b> across semesters, or convert a CGPA into a <b>percentage</b>, all in one place. The calculator uses Dr. A.P.J. Abdul Kalam Technical University’s 10-point grades (O = 10 down to P = 4) and shows every step.</p>}
      tool={<AktuModes />}
      faqs={[
        { q: "How is AKTU SGPA calculated?", a: "SGPA = Σ(credits × grade points) ÷ Σ credits for all subjects in the semester. A failed subject (F) carries 0 points, but its credits still count until you clear it." },
        { q: "What are the AKTU grade points?", a: "O = 10 (90–100), A+ = 9 (80–89), A = 8 (70–79), B+ = 7 (60–69), B = 6 (50–59), C = 5 (45–49), P = 4 (40–44) and F = 0 (below 40)." },
        { q: "How do I calculate AKTU CGPA?", a: "CGPA is the credit-weighted average across all semesters: Σ(all credits × grade points) ÷ Σ all credits. It is not the simple average of your SGPAs unless every semester has the same credits." },
        { q: "How do I convert AKTU CGPA to percentage?", a: "Two rules are in circulation: Percentage = (CGPA − 0.75) × 10, which is widely cited from the CBCS ordinance, and Percentage = CGPA × 10, which is printed on some grade cards. Use the one printed on your own marksheet. The calculator lets you choose either." },
        { q: "Is this an official AKTU calculator?", a: "No. It is an independent Skillsha tool for estimates. Your official SGPA, CGPA and percentage are the ones on your AKTU result and grade card." },
      ]}>
      <Section title="How to use the AKTU CGPA calculator">
        <Steps items={[
          "Choose a mode: SGPA (one semester), CGPA (several semesters) or CGPA to Percentage.",
          "For SGPA or CGPA, enter each subject code or name, its credits and the grade from your AKTU result.",
          "Add or remove subjects. In CGPA mode, use “Add semester” for each completed semester.",
          "Read the SGPA, CGPA, total credits and weighted grade points, and open the breakdown to check them.",
          "In CGPA to Percentage mode, enter your CGPA and pick the conversion rule printed on your grade card.",
        ]} />
      </Section>
      <Section title="AKTU grade points and marks range">
        <GradeTable grades={SCHEMES.aktu[0].grades} />
        <Note>The grade-point table is commonly cited from AKTU’s CBCS ordinance, but we have not confirmed it from an official AKTU document. If your grade card shows different points, click <b>View / edit grade points</b> to change them.</Note>
      </Section>
      <Section title="AKTU SGPA, CGPA and percentage formulas">
        <Formula>SGPA = Σ (Cᵢ × GPᵢ) ÷ Σ Cᵢ</Formula>
        <Formula>CGPA = Σ (all Cᵢ × GPᵢ) ÷ Σ (all Cᵢ)</Formula>
        <Formula>Percentage = (CGPA − 0.75) × 10   or   CGPA × 10 (check your grade card)</Formula>
      </Section>
      <Section title="Worked example">
        <p>A semester with five subjects: 4 credits at A+ (9) = 36, 4 credits at A (8) = 32, 3 credits at B+ (7) = 21, 3 credits at O (10) = 30, and 2 credits at B (6) = 12. Total = 16 credits and 131 points, so <b>SGPA = 131 ÷ 16 = 8.19</b>.</p>
        <p>Using (CGPA − 0.75) × 10, a final CGPA of 7.8 becomes <b>70.5%</b>. Using CGPA × 10, it becomes 78%.</p>
      </Section>
      <Section title="Why use this calculator">
        <ul className="list-disc pl-5 space-y-2">
          <li>All three AKTU calculations in one tool, using the same grade table.</li>
          <li>The working is shown in full, so you can check it against your one-view marksheet.</li>
          <li>Your entries are saved in your browser, so you can come back and add the next semester.</li>
        </ul>
        <p>Preparing for placements? Explore Skillsha’s <Link href="/courses" className="text-brand-orange font-semibold hover:underline">career courses</Link> and the free <Link href="/tool/fake-offer-letter-checker" className="text-brand-orange font-semibold hover:underline">Fake Offer Letter Checker</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
