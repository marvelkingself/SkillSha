import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, GradeTable, Sources } from "@/components/tools/shared/ToolPageShell";
import CgpaToPercentConverter from "@/components/tools/converter/CgpaToPercentConverter";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "aktu-cgpa-to-percentage-calculator";
const TITLE = "AKTU CGPA to Percentage Calculator";
const DESC = "Convert AKTU B.Tech CGPA to percentage with the official formula from the 2018-19 ordinance: (CGPA − 0.75) × 10. Includes the worked example from the ordinance, grade table, division rules and the official source.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "AKTU CGPA to Percentage Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="AKTU Lucknow · Conversion" description={DESC}
      intro={<p><b>AKTU percentage = (CGPA − 0.75) × 10.</b> This rule is Clause 15 of AKTU&apos;s B.Tech ordinance on the AICTE model curriculum, effective from session 2018-19. The ordinance&apos;s own example: (8.66 − 0.75) × 10 = <b>79.1%</b>. Enter your CGPA below to get your percentage and the full working.</p>}
      tool={<CgpaToPercentConverter university="aktu" name="AKTU" example="8.66" />}
      faqs={[
        { q: "What is the AKTU CGPA to percentage formula?", a: "Clause 15 of the AKTU B.Tech ordinance effective from 2018-19 states: (CGPA − 0.75) × 10 = percentage of marks scored, with the illustration (8.66 − 0.75) × 10 = 79.1%." },
        { q: "What is 8 CGPA in percentage in AKTU?", a: "(8 − 0.75) × 10 = 72.5%." },
        { q: "What is 7.5 CGPA in percentage in AKTU?", a: "(7.5 − 0.75) × 10 = 67.5%. Under Clause 16.1 a CGPA of 7.5 or more qualifies for First Division with Distinction/Honours, subject to the ordinance's conditions." },
        { q: "Does this formula apply to my batch?", a: "It is verified for the B.Tech ordinance effective from session 2018-19. If your batch follows an earlier or later scheme, or your grade card prints a different rule, use that rule instead – the calculator offers a Custom formula." },
        { q: "Is this different from the AKTU CGPA calculator?", a: "Yes. This page converts a final CGPA to percentage. To calculate SGPA or CGPA from marks and credits, use the AKTU CGPA Calculator." },
      ]}>
      <Note>Verified scope: AKTU B.Tech ordinance (AICTE model curriculum) effective from session 2018-19. A &quot;CGPA × 10&quot; rule is sometimes quoted online – it does not appear in this ordinance, so it is offered only as an unverified option for grade cards that state it.</Note>
      <Section title="How do I convert my AKTU CGPA?">
        <Steps items={["Enter your final CGPA from your grade sheet.", "Keep the 2018-19 ordinance scheme selected (or choose the alternative only if your grade card states it).", "Read your percentage and the working.", "Quote the formula alongside the percentage when an employer asks."]} />
      </Section>
      <Section title="Formula and worked example">
        <Formula>Percentage = (CGPA − 0.75) × 10</Formula>
        <p>Official illustration: (8.66 − 0.75) × 10 = 7.91 × 10 = <b>79.1%</b>. Another example: CGPA 6.9 → (6.9 − 0.75) × 10 = <b>61.5%</b>.</p>
      </Section>
      <Section title="AKTU grade table (Clause 14.1)">
        <GradeTable grades={[{ grade: "A+", points: 10, range: "90–100" }, { grade: "A", points: 9, range: "80–89" }, { grade: "B+", points: 8, range: "70–79" }, { grade: "B", points: 7, range: "60–69" }, { grade: "C", points: 6, range: "50–59" }, { grade: "D", points: 5, range: "45–49" }, { grade: "E", points: 4, range: "40–44" }, { grade: "F", points: 0, range: "Below 40" }]} />
        <p>SGPA = Σ(Cᵢ × Gᵢ) ÷ ΣCᵢ and CGPA = Σ(Cᵢ × Sᵢ) ÷ ΣCᵢ across semesters, rounded to two decimals (Clause 14.4).</p>
      </Section>
      <Section title="What division does my CGPA give? (Clause 16.1)">
        <ul className="list-disc pl-5 space-y-1">
          <li>CGPA ≥ 7.50 – First Division with Distinction / Honours (subject to the ordinance&apos;s conditions)</li>
          <li>6.50 – 7.49 – First Division</li>
          <li>5.00 – 6.49 – Second Division</li>
        </ul>
      </Section>
      <Section title="Related tools">
        <p>Calculate SGPA/CGPA with the <Link href="/tool/aktu-cgpa-calculator" className={a}>AKTU CGPA Calculator</Link>, check attendance with the <Link href="/tool/aktu-attendance-calculator" className={a}>AKTU attendance calculator</Link>, or compare other universities in the <Link href="/tool/cgpa-to-percentage-calculator" className={a}>CGPA to Percentage converter</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[{ label: "AKTU – Rules and Regulations for B.Tech on AICTE Model Curriculum, effective from session 2018-19 (Clauses 14, 15, 16)", href: "https://aktu.ac.in/pdf/syllabus/Syllabus1819/all/B.%20Tech.%20Ordinance_2018-19.pdf" }]} />
    </ToolPageShell>
  );
}
