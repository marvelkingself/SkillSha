import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import RegulationConverter from "@/components/tools/converter/RegulationConverter";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "jntua-cgpa-to-percentage-calculator";
const TITLE = "JNTUA CGPA to Percentage Calculator";
const DESC = "Convert JNTUA CGPA to percentage with the widely reported (CGPA − 0.5) × 10 rule for R19, R20 and R23, a custom formula mode, step-by-step working and a clear JNTUA vs JNTUH note.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "JNTUA CGPA to Percentage Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="JNTU Anantapur · Andhra Pradesh" description={DESC} appCategory="EducationalApplication"
      intro={<p><b>JNTUA percentage = (CGPA − 0.5) × 10</b> is the conversion widely reported for JNTUA R19, R20 and R23 B.Tech regulations. Using it, a CGPA of 8.0 is 75% and 7.5 is 70%. Skillsha could not open the official regulation PDF to confirm the rule, so the result is labelled <i>as reported</i>; if your grade card prints a different rule, switch to Custom formula.</p>}
      tool={<RegulationConverter uniName="JNTUA" accent="#7c3aed" variant="dial" example={8} regulations={[
        { id: "r20", label: "R19 / R20 / R23 (B.Tech) – (CGPA − 0.5) × 10", status: "reported", subtract: 0.5, multiply: 10, note: "Widely reported for recent JNTUA regulations. Confirm with your college examination cell or the regulation booklet." },
      ]} />}
      faqs={[
        { q: "What is the JNTUA CGPA to percentage formula?", a: "For recent JNTUA regulations (R19, R20, R23) the widely reported rule is Percentage = (CGPA − 0.5) × 10. Skillsha shows it as 'as reported' because the official regulation text could not be opened for verification." },
        { q: "What is 8 CGPA in percentage in JNTUA?", a: "(8 − 0.5) × 10 = 75%." },
        { q: "What is 7.5 CGPA in percentage in JNTUA?", a: "(7.5 − 0.5) × 10 = 70%." },
        { q: "Is the JNTUA formula the same as JNTUH?", a: "Do not assume so. JNTUA (Anantapur) and JNTUH (Hyderabad) are separate universities with separate regulations. This calculator only applies the JNTUA rule; use Skillsha's JNTUH tools for JNTUH." },
        { q: "Should I convert SGPA or CGPA?", a: "Convert the CGPA (cumulative) when a percentage for the whole programme is asked. SGPA is a single semester's average and is converted the same way only if your university allows it." },
        { q: "Is the percentage from this tool official?", a: "No. Only the university or its transcript can issue an official percentage. This tool applies the reported formula transparently so you can check the arithmetic." },
      ]}>
      <Note>Formula status: <b>as reported</b>. It is consistently cited for JNTUA R19/R20/R23, but Skillsha did not verify it against the official regulation document. Official transcripts and university notifications take precedence.</Note>
      <Section title="How do I convert JNTUA CGPA to percentage?">
        <Steps items={["Enter your CGPA from the consolidated grade card (out of 10).", "Keep the R19 / R20 / R23 rule, or choose Custom formula if your regulation states another rule.", "Read the percentage and the step-by-step working.", "Copy the result or reset."]} />
      </Section>
      <Section title="Formula and worked examples">
        <Formula>Percentage = (CGPA − 0.5) × 10</Formula>
        <ul className="list-disc pl-5 space-y-1">
          <li>CGPA 9.0 → 8.5 × 10 = <b>85%</b></li>
          <li>CGPA 8.0 → 7.5 × 10 = <b>75%</b></li>
          <li>CGPA 6.5 → 6.0 × 10 = <b>60%</b></li>
        </ul>
      </Section>
      <Section title="CGPA vs SGPA vs percentage">
        <p>SGPA is the credit-weighted grade point average of one semester; CGPA is the credit-weighted average of all semesters so far. A percentage is a separate equivalence used by employers and admissions, which is why the conversion rule matters.</p>
      </Section>
      <Section title="Related tools">
        <p>Calculate your CGPA first with the <Link href="/tool/cgpa-calculator" className={a}>CGPA calculator</Link>, compare with the <Link href="/tool/jntuh-sgpa-calculator" className={a}>JNTUH SGPA calculator</Link>, or use the general <Link href="/tool/cgpa-to-percentage-calculator" className={a}>CGPA to percentage converter</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[{ label: "Jawaharlal Nehru Technological University Anantapur – official website", href: "https://www.jntua.ac.in/" }]} />
    </ToolPageShell>
  );
}
