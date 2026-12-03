import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, GradeTable, Sources } from "@/components/tools/shared/ToolPageShell";
import FlexGpaCalculator from "@/components/tools/gpa/FlexGpaCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "gpa-calculator";
const TITLE = "GPA Calculator: Find Your GPA on a 4.0 or 10-Point Scale";
const DESC = "Free GPA calculator for 4.0, 10-point and custom grading scales. Add courses with grades and credit hours to get your credit-weighted GPA, weighted GPA for honors/AP courses and a full calculation breakdown.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "GPA Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="GPA · 4.0, 10-point or custom" description={DESC}
      intro={<p><b>GPA = Σ(grade points × credits) ÷ Σ credits.</b> Multiply each course&apos;s grade points by its credit hours, add the results, and divide by the total credits. Choose a 4.0 scale, the 10-point scale used by many Indian universities, or build your own scale, then add your courses below to get your semester GPA with every step shown.</p>}
      tool={<FlexGpaCalculator />}
      faqs={[
        { q: "How do I calculate my GPA?", a: "Convert each grade to grade points, multiply by the course's credits, add all those products and divide by the total credits. For example, A (4.0) in a 3-credit course and B (3.0) in a 4-credit course gives (12 + 12) ÷ 7 = 3.43." },
        { q: "What is the difference between weighted and unweighted GPA?", a: "Unweighted GPA uses the normal scale for every course (A = 4.0). Weighted GPA adds extra points for harder courses – commonly +0.5 for honors and +1.0 for AP or IB – so it can exceed 4.0. Schools differ, so check your school's policy." },
        { q: "What is the difference between GPA, SGPA and CGPA?", a: "GPA is a grade point average for any set of courses. SGPA is the GPA for one semester. CGPA is the cumulative GPA across all semesters, calculated from the total grade points and total credits of every semester." },
        { q: "Can I convert a 10-point GPA to a 4.0 GPA?", a: "There is no single official conversion. Universities and evaluation services use their own methods, so this calculator does not convert between scales automatically. Use the scale your institution uses." },
        { q: "Which grades does the 10-point scale use?", a: "The 10-point option uses the UGC Choice Based Credit System letter grades: O = 10, A+ = 9, A = 8, B+ = 7, B = 6, C = 5, P = 4 and F = 0. If your university uses different points, switch to Custom." },
      ]}>
      <Note>Grading scales and conversions differ between universities and schools. The 4.0 option uses a common US letter scale and the 10-point option uses UGC CBCS grades – edit the scale with “Custom” if yours is different.</Note>
      <Section title="How do I use the GPA calculator?">
        <Steps items={["Choose the 4.0 scale, the 10-point scale or a custom scale.", "Enter results as letter grades or as grade points.", "Add each course with its credit hours. Use + Add course for more rows and the bin icon to remove one.", "On the 4.0 scale, set honors or AP/IB courses to see a weighted GPA as well.", "Read your GPA and the breakdown, then copy the result if you need it."]} />
      </Section>
      <Section title="GPA formula">
        <Formula>GPA = Σ (grade points × credits) ÷ Σ credits</Formula>
        <p>A course with more credits counts for more. A simple average of grade points that ignores credits is shown for comparison, but universities report the credit-weighted figure.</p>
      </Section>
      <Section title="Grade points on each scale">
        <h3 className="text-lg font-bold text-zinc-900 dark:text-white">4.0 scale (common US letter grades)</h3>
        <GradeTable grades={[{ grade: "A / A+", points: 4.0 }, { grade: "A-", points: 3.7 }, { grade: "B+", points: 3.3 }, { grade: "B", points: 3.0 }, { grade: "B-", points: 2.7 }, { grade: "C+", points: 2.3 }, { grade: "C", points: 2.0 }, { grade: "C-", points: 1.7 }, { grade: "D+", points: 1.3 }, { grade: "D", points: 1.0 }, { grade: "F", points: 0 }]} />
        <h3 className="text-lg font-bold text-zinc-900 dark:text-white mt-6">10-point scale (UGC CBCS)</h3>
        <GradeTable grades={[{ grade: "O", points: 10, label: "Outstanding" }, { grade: "A+", points: 9, label: "Excellent" }, { grade: "A", points: 8, label: "Very good" }, { grade: "B+", points: 7, label: "Good" }, { grade: "B", points: 6, label: "Above average" }, { grade: "C", points: 5, label: "Average" }, { grade: "P", points: 4, label: "Pass" }, { grade: "F", points: 0, label: "Fail" }]} />
      </Section>
      <Section title="Worked example">
        <p>Three courses on the 4.0 scale: A in a 3-credit course (3 × 4.0 = 12), B+ in a 4-credit course (4 × 3.3 = 13.2) and A- in a 2-credit course (2 × 3.7 = 7.4). Total = 32.6 grade points over 9 credits, so GPA = 32.6 ÷ 9 = <b>3.62</b>.</p>
      </Section>
      <Section title="Related tools">
        <p>For one semester on an Indian university scheme use the <Link href="/tool/sgpa-calculator" className={a}>SGPA Calculator</Link>; to convert a CGPA into a percentage use a university converter such as the <Link href="/tool/vtu-cgpa-to-percentage-calculator" className={a}>VTU CGPA to Percentage Calculator</Link>, or browse the university-specific calculators in the <Link href="/tool" className={a}>tools directory</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[
        { label: "University Grants Commission – Choice Based Credit System guidelines", href: "https://www.ugc.gov.in/" },
      ]} />
    </ToolPageShell>
  );
}
