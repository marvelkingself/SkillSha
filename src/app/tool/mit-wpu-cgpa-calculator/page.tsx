import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, GradeTable, Sources } from "@/components/tools/shared/ToolPageShell";
import MultiSemCgpa from "@/components/tools/gpa/MultiSemCgpa";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "mit-wpu-cgpa-calculator";
const TITLE = "MIT-WPU CGPA Calculator With MIT-WPU Grade Points";
const DESC = "MIT-WPU CGPA calculator: add semesters and courses with credits and grades (O to F) to get each semester's SGPA, your cumulative CGPA, total credits and a grade-wise summary. Manual grade points supported.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "MIT-WPU CGPA Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="MIT World Peace University · Pune" description={DESC}
      intro={<p><b>MIT-WPU CGPA = Σ(course credits × grade points) ÷ Σ credits over all semesters; SGPA uses one semester only.</b> The reported MIT-WPU 10-point scale is O = 10, A+ = 9, A = 8, B+ = 7, B = 6, C = 5, P = 4 and F/AB = 0. Add each course&apos;s credits and grade below to get SGPA for every semester, CGPA, total credits and a grade-wise summary.</p>}
      tool={<MultiSemCgpa preset="mitwpu" uniName="MIT-WPU" />}
      faqs={[
        { q: "How is SGPA calculated at MIT-WPU?", a: "Multiply each course's credits by its grade point, add them, and divide by the semester's total credits. Example: 3 credits with A (8) and 4 credits with B+ (7) give (24 + 28) ÷ 7 = 7.43." },
        { q: "How is MIT-WPU CGPA calculated?", a: "CGPA is the credit-weighted average over all semesters: total credit points ÷ total credits. Semesters with more credits count more than lighter ones." },
        { q: "What are the MIT-WPU grade points?", a: "The reported scale is O 10, A+ 9, A 8, B+ 7, B 6, C 5, P 4, and F or AB 0. Skillsha could not confirm it from an official MIT-WPU regulation, and some programmes may differ, so check your grade card. Use Grade points or Custom scale if yours is different." },
        { q: "How do I convert MIT-WPU CGPA to percentage?", a: "This tool does not convert CGPA to percentage because an official MIT-WPU conversion rule could not be verified. Use the formula printed on your transcript or provided by the university." },
        { q: "Is MIT-WPU the same as MIT Manipal or MIT ADT?", a: "No. Dr. Vishwanath Karad MIT World Peace University, Pune is a separate university from Manipal Institute of Technology and from MIT Art, Design and Technology University. Use the right calculator for your institution." },
      ]}>
      <Note>The grade table is shown as reported and was not confirmed from an official MIT-WPU academic regulation by Skillsha. Programmes and batches can follow different regulations – if your grade card differs, switch to Grade points or Custom scale. A disclaimer appears whenever custom values are used.</Note>
      <Section title="How do I use the MIT-WPU CGPA calculator?">
        <Steps items={["Keep the MIT-WPU scale or switch to Grade points / Custom scale for your regulation.", "Enter each course's credits and grade for Semester 1; add or remove rows.", "Add a semester for each completed term.", "Read SGPA per semester, overall CGPA, total credits and the grade-wise summary.", "Open Breakdown for the weighted calculation, then copy or reset."]} />
      </Section>
      <Section title="MIT-WPU grade points (as reported)">
        <GradeTable grades={[{ grade: "O", points: 10, label: "Outstanding" }, { grade: "A+", points: 9, label: "Excellent" }, { grade: "A", points: 8, label: "Very good" }, { grade: "B+", points: 7, label: "Good" }, { grade: "B", points: 6, label: "Above average" }, { grade: "C", points: 5, label: "Average" }, { grade: "P", points: 4, label: "Pass" }, { grade: "F / AB", points: 0, label: "Fail / Absent" }]} />
      </Section>
      <Section title="Formulas">
        <Formula>SGPA = Σ(Cᵢ × Gᵢ) ÷ ΣCᵢ</Formula>
        <Formula>CGPA = Σ(all credit points) ÷ Σ(all credits)</Formula>
      </Section>
      <Section title="Worked example">
        <p>Semester 1: 4 cr A+ (36) + 3 cr A (24) + 3 cr O (30) + 2 cr B+ (14) = 104 over 12 credits → SGPA <b>8.67</b>. Semester 2: 4 cr A (32) + 4 cr A+ (36) + 2 cr B (12) = 80 over 10 credits → SGPA <b>8.00</b>. CGPA = 184 ÷ 22 = <b>8.36</b>.</p>
      </Section>
      <Section title="Related tools">
        <p>Pune students can also use the <Link href="/tool/sppu-sgpa-calculator" className={a}>SPPU SGPA calculator</Link> and <Link href="/tool/sppu-cgpa-to-percentage-calculator" className={a}>SPPU CGPA to percentage calculator</Link>. For other universities, use the general <Link href="/tool/cgpa-calculator" className={a}>CGPA calculator</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[{ label: "Dr. Vishwanath Karad MIT World Peace University – official website (academic regulations)", href: "https://mitwpu.edu.in/" }]} />
    </ToolPageShell>
  );
}
