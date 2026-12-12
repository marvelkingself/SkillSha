import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, GradeTable, Sources } from "@/components/tools/shared/ToolPageShell";
import MultiSemCgpa from "@/components/tools/gpa/MultiSemCgpa";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "rtu-sgpa-calculator";
const TITLE = "RTU SGPA Calculator With RTU Grade Points";
const DESC = "RTU SGPA calculator for Rajasthan Technical University, Kota: enter subject credits and grades (A++ to F) to get SGPA, credit points, grade distribution and CGPA across semesters. Manual grade points supported.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "RTU SGPA Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Rajasthan Technical University · Kota" description={DESC}
      intro={<p><b>RTU SGPA = Σ(subject credits × grade points) ÷ Σ credits for the semester.</b> Under RTU&apos;s CBCS grading (as reported) A++ = 10, A+ = 9, A = 8.5, B+ = 8, B = 7.5, C+ = 7, C = 6.5, D+ = 6, D = 5.5, E+ = 5, E = 4 and F = 0. Enter each subject&apos;s credits and grade – subjects carry different credits, so the weighting matters – and add more semesters to get your CGPA.</p>}
      tool={<MultiSemCgpa preset="rtu" uniName="RTU" />}
      faqs={[
        { q: "How do I calculate RTU SGPA?", a: "Multiply each subject's credits by its grade point, add the products and divide by the semester's total credits. Example: 4 cr A+ (36) + 3 cr A (25.5) + 3 cr B+ (24) + 1.5 cr A++ lab (15) = 100.5 over 11.5 credits → SGPA 8.74." },
        { q: "What are the RTU grade points?", a: "The reported RTU CBCS scale is A++ 10, A+ 9, A 8.5, B+ 8, B 7.5, C+ 7, C 6.5, D+ 6, D 5.5, E+ 5, E 4 and F 0. Skillsha did not confirm it from the official ordinance, so check your marksheet; use Grade points if your scale differs." },
        { q: "How is RTU CGPA calculated?", a: "CGPA is the credit-weighted average over all semesters. Add a semester for each one you have completed. Your university's rules decide how failed (F) subjects are treated until they are cleared." },
        { q: "Does this calculator convert RTU CGPA to percentage?", a: "No. Different conversion figures circulate online and Skillsha could not verify an official RTU formula, so no percentage is shown. Use the rule printed on your transcript." },
        { q: "Is this for BTER polytechnic or other RTUs?", a: "No. This tool is for Rajasthan Technical University, Kota and its affiliated engineering colleges. It does not apply to BTER (Board of Technical Education Rajasthan) diplomas or to other universities abbreviated RTU." },
      ]}>
      <Note>RTU here means Rajasthan Technical University, Kota – not BTER or any other university with the same initials. The grade table is shown as reported and was not confirmed from the official RTU ordinance by Skillsha. Different schemes may differ – use Grade points or Custom scale if needed. Your official marksheet prevails.</Note>
      <Section title="How do I use the RTU SGPA calculator?">
        <Steps items={["Keep the RTU CBCS scale or switch to Grade points / Custom scale for your scheme.", "Enter each subject's credits and grade – theory and labs usually have different credits.", "Read the semester SGPA, total credits, credit points and grade distribution.", "Add semesters to see your CGPA.", "Copy the summary or reset."]} />
      </Section>
      <Section title="RTU grade points (CBCS, as reported)">
        <GradeTable grades={[{ grade: "A++", points: 10 }, { grade: "A+", points: 9 }, { grade: "A", points: 8.5 }, { grade: "B+", points: 8 }, { grade: "B", points: 7.5 }, { grade: "C+", points: 7 }, { grade: "C", points: 6.5 }, { grade: "D+", points: 6 }, { grade: "D", points: 5.5 }, { grade: "E+", points: 5 }, { grade: "E", points: 4 }, { grade: "F", points: 0, label: "Fail" }]} />
      </Section>
      <Section title="SGPA and CGPA formulas">
        <Formula>SGPA = Σ(cᵢ × gᵢ) ÷ Σcᵢ</Formula>
        <Formula>CGPA = Σ(all credit points) ÷ Σ(all credits)</Formula>
      </Section>
      <Section title="Worked example">
        <p>4 cr A+ (4 × 9 = 36) + 3 cr A (3 × 8.5 = 25.5) + 3 cr B+ (3 × 8 = 24) + 1.5 cr lab A++ (15) = 100.5 credit points over 11.5 credits → SGPA = <b>8.74</b>.</p>
      </Section>
      <Section title="Related tools">
        <p>Use the general <Link href="/tool/cgpa-calculator" className={a}>CGPA calculator</Link>, the <Link href="/tool/sgpa-calculator" className={a}>SGPA calculator</Link> or the <Link href="/tool/cgpa-to-percentage-calculator" className={a}>CGPA to percentage converter</Link> to compare university rules.</p>
      </Section>
      <Sources reviewed="December 2026" items={[{ label: "Rajasthan Technical University, Kota – official website (ordinances and schemes)", href: "https://www.rtu.ac.in/" }]} />
    </ToolPageShell>
  );
}
