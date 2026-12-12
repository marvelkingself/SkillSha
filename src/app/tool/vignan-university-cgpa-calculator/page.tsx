import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, GradeTable, Sources } from "@/components/tools/shared/ToolPageShell";
import MultiSemCgpa from "@/components/tools/gpa/MultiSemCgpa";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "vignan-university-cgpa-calculator";
const TITLE = "Vignan University CGPA Calculator With Vignan University Grade Points";
const DESC = "Vignan University (VFSTR) CGPA calculator: enter subject credits and grades for each semester to get SGPA, cumulative CGPA, total credits and a grade-wise summary, with manual grade-point and custom-scale options.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Vignan University CGPA Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Vignan's (VFSTR) · Guntur" description={DESC}
      intro={<p><b>Vignan University CGPA = Σ(course credits × grade points) ÷ Σ credits across all semesters; SGPA is the same calculation for one semester.</b> Choose your grade for each course – O = 10, S = 9, A = 8, B = 7, C = 6, D = 5, P = 4, F = 0 as reported for the R22 regulations – and the calculator shows SGPA per semester, overall CGPA and total credits. If your grade sheet uses different points, switch to grade points or a custom scale.</p>}
      tool={<MultiSemCgpa preset="vignan-r22" uniName="Vignan" />}
      faqs={[
        { q: "How is SGPA calculated at Vignan University?", a: "Multiply each course's credits by the grade point you earned, add these products, and divide by the total credits of the semester. Example: 4 credits with S (9) and 3 credits with A (8) give (36 + 24) ÷ 7 = 8.57." },
        { q: "How is CGPA calculated at Vignan University?", a: "CGPA is the credit-weighted average of grade points over all courses in all semesters completed: total credit points ÷ total credits. It is not the simple average of SGPAs unless every semester has equal credits." },
        { q: "What are the Vignan University grade points?", a: "For the R22 relative grading scheme the reported points are O 10, S 9, A 8, B 7, C 6, D 5, P 4 and F 0. Skillsha could not confirm the full table from the official regulation document, so check your grade sheet – if it differs, use Grade points or Custom scale." },
        { q: "How do I convert Vignan CGPA to percentage?", a: "This calculator does not convert CGPA to percentage because Skillsha could not verify an official Vignan conversion rule. Use the formula printed on your transcript or confirmed by the examination section." },
        { q: "Does this work for Vignan Institute of Information Technology or other Vignan colleges?", a: "This tool is aimed at Vignan's Foundation for Science, Technology and Research (deemed university, Vadlamudi, Guntur). Affiliated Vignan colleges follow their affiliating university's regulations (for example JNTU), so use the matching calculator or a custom scale." },
      ]}>
      <Note>The grade table is shown as reported for Vignan (VFSTR) R22 and is not confirmed from the official regulation PDF. Older regulations may use different letters or points, so do not mix regulations – choose Grade points or Custom scale and enter your own values. Your official grade sheet always takes precedence.</Note>
      <Section title="How do I use the Vignan CGPA calculator?">
        <Steps items={["Keep 'Vignan (VFSTR) R22 – as reported' or switch to Grade points / Custom scale if your regulation differs.", "In Semester 1, enter each course's credits and pick your grade. Add or remove rows as needed.", "Press + Add semester for every completed semester; remove any extra one.", "Read each SGPA, your CGPA, total credits and the grade-wise summary.", "Open Breakdown to see the weighted calculation, then copy or reset."]} />
      </Section>
      <Section title="Vignan University grade points (R22, as reported)">
        <GradeTable grades={[{ grade: "O", points: 10, label: "Outstanding" }, { grade: "S", points: 9, label: "Excellent" }, { grade: "A", points: 8, label: "Very good" }, { grade: "B", points: 7, label: "Good" }, { grade: "C", points: 6, label: "Fair" }, { grade: "D", points: 5, label: "Satisfactory" }, { grade: "P", points: 4, label: "Pass" }, { grade: "F", points: 0, label: "Fail" }]} />
        <p>Vignan uses relative grading, so the marks range for each letter can change from course to course. That is why only grades and points are shown here.</p>
      </Section>
      <Section title="SGPA and CGPA formulas">
        <Formula>SGPA = Σ(Cᵢ × Gᵢ) ÷ ΣCᵢ</Formula>
        <Formula>CGPA = Σ(all credit points) ÷ Σ(all credits)</Formula>
      </Section>
      <Section title="Worked example">
        <p>Semester 1: 4 cr O (40) + 3 cr S (27) + 3 cr A (24) + 2 cr B (14) = 105 over 12 credits → SGPA <b>8.75</b>. Semester 2: 4 cr S (36) + 4 cr A (32) + 2 cr C (12) = 80 over 10 credits → SGPA <b>8.00</b>. CGPA = 185 ÷ 22 = <b>8.41</b>.</p>
      </Section>
      <Section title="Related tools">
        <p>Use the general <Link href="/tool/cgpa-calculator" className={a}>CGPA calculator</Link>, the <Link href="/tool/jntuh-sgpa-calculator" className={a}>JNTUH R22 SGPA calculator</Link> or the <Link href="/tool/kl-university-cgpa-calculator" className={a}>KL University CGPA calculator</Link>, and track attendance with the <Link href="/tool/attendance-calculator" className={a}>attendance calculator</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[{ label: "Vignan's Foundation for Science, Technology and Research – official website (academic regulations)", href: "https://vignan.ac.in/" }]} />
    </ToolPageShell>
  );
}
