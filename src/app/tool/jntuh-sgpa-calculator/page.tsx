import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, GradeTable, Sources } from "@/components/tools/shared/ToolPageShell";
import MultiSemCgpa from "@/components/tools/gpa/MultiSemCgpa";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "jntuh-sgpa-calculator";
const TITLE = "JNTUH SGPA Calculator: R22 SGPA, CGPA and Percentage";
const DESC = "JNTUH R22 SGPA calculator: enter subject grades and credits to get SGPA for each semester, cumulative CGPA and the reported R22 percentage, with the R22 grade-point table. For JNTU Hyderabad only.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "JNTUH R22 SGPA Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="JNTU Hyderabad · R22" description={DESC}
      intro={<p><b>JNTUH SGPA = Σ(credits × grade points) ÷ Σ credits for one semester, using the R22 grade points O = 10, A+ = 9, A = 8, B+ = 7, B = 6, C = 5, F/Ab = 0.</b> CGPA is the same weighted average over all semesters. Add each subject&apos;s credits and grade below to get your SGPA, CGPA and the reported R22 percentage.</p>}
      tool={<MultiSemCgpa preset="jntuh-r22" />}
      faqs={[
        { q: "How is SGPA calculated in JNTUH R22?", a: "Multiply each subject's credits by its grade point, add them up, and divide by the total credits registered in that semester. Example: 3 subjects of 3 credits with A+, A and O give (27 + 24 + 30) ÷ 9 = 9.00." },
        { q: "What is the JNTUH R22 CGPA to percentage formula?", a: "Percentage = (CGPA − 0.5) × 10 is reported for JNTUH R22. Skillsha could not open the official R22 regulation to verify this clause, so treat it as indicative and confirm with your college or the regulation book." },
        { q: "Is this calculator valid for JNTUA or JNTUK?", a: "No. JNTUH (Hyderabad), JNTUA (Anantapur) and JNTUK (Kakinada) are separate universities with their own regulations and grade tables. This tool is for JNTUH R22 only." },
        { q: "Can I use it for R18 or R16?", a: "No. Older JNTUH regulations use different rules, so this calculator does not mix them with R22. Use the regulation book for your batch." },
        { q: "Do F and Ab grades count?", a: "Yes. F and Ab carry 0 grade points and their credits stay in the total until you clear the subject, which lowers your SGPA." },
      ]}>
      <Note><b>JNTUH ≠ JNTUA.</b> This tool covers <b>JNTU Hyderabad R22</b> only. The grade map follows the R22 regulation as published in secondary sources and the percentage rule is shown with a disclosure. Your official memorandum of grades always takes precedence. Students of JNTU Anantapur should use the <Link href="/tool/jntua-attendance-calculator" className={a}>JNTUA tools</Link>.</Note>
      <Section title="How do I calculate my JNTUH R22 SGPA?">
        <Steps items={["For each subject in the semester, enter the credits and pick your grade (O to F/Ab).", "Add or remove subject rows to match your memo.", "Press + Add semester to include further semesters for CGPA.", "Read the SGPA of each semester, your CGPA and the reported percentage, then copy or reset."]} />
      </Section>
      <Section title="JNTUH R22 grade points">
        <GradeTable grades={[{ grade: "O", points: 10, range: "90–100", label: "Outstanding" }, { grade: "A+", points: 9, range: "80–89", label: "Excellent" }, { grade: "A", points: 8, range: "70–79", label: "Very Good" }, { grade: "B+", points: 7, range: "60–69", label: "Good" }, { grade: "B", points: 6, range: "50–59", label: "Average" }, { grade: "C", points: 5, range: "40–49", label: "Pass" }, { grade: "F", points: 0, range: "Below 40", label: "Fail" }, { grade: "Ab", points: 0, range: "–", label: "Absent" }]} />
      </Section>
      <Section title="Formulas">
        <Formula>SGPA = Σ(Cᵢ × Gᵢ) ÷ ΣCᵢ</Formula>
        <Formula>CGPA = Σ(all credit points) ÷ Σ(all credits)</Formula>
        <Formula>Percentage (reported R22 rule) = (CGPA − 0.5) × 10</Formula>
      </Section>
      <Section title="Worked example">
        <p>Semester subjects: 4 cr O (40), 3 cr A+ (27), 3 cr A (24), 3 cr B+ (21), 1.5 cr O lab (15), 1.5 cr A lab (12). Total = 139 credit points over 16 credits → SGPA = <b>8.69</b>. If this is your final CGPA, the reported R22 rule gives (8.69 − 0.5) × 10 = <b>81.9%</b>.</p>
      </Section>
      <Section title="Limitations">
        <ul className="list-disc pl-5 space-y-1">
          <li>The percentage formula and grade table were not verified from an official JNTUH R22 document by Skillsha.</li>
          <li>Credits differ by branch and semester – copy them from your syllabus or memo.</li>
          <li>Rules on supplementary exams, grace marks and minimum CGPA are not modelled.</li>
        </ul>
      </Section>
      <Section title="Related tools">
        <p>Use the general <Link href="/tool/cgpa-calculator" className={a}>CGPA calculator</Link> for other universities or the <Link href="/tool/cgpa-to-percentage-calculator" className={a}>CGPA to Percentage converter</Link> to compare rules.</p>
      </Section>
      <Sources reviewed="December 2026" items={[{ label: "JNTUH – Academic Regulations (official regulation books)", href: "https://jntuh.ac.in/academics/academic-regulations" }]} />
    </ToolPageShell>
  );
}
