import Link from "next/link";
import ConverterPage from "@/components/tools/converter/ConverterPage";
import { Section } from "@/components/tools/shared/ToolPageShell";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "gtu-cgpa-to-percentage-calculator";
const TITLE = "GTU CGPA to Percentage Calculator";
const DESC = "Convert Gujarat Technological University CGPA, CPI or SPI to percentage using GTU's official (CGPA − 0.5) × 10 rule, with full working, a worked example and input validation.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "GTU CGPA to Percentage Calculator by Skillsha");

export default function Page() {
  return (
    <ConverterPage uni="gtu" slug={SLUG} title={TITLE} description={DESC} badge="GTU · CGPA / CPI / SPI" name="GTU" fullName="Gujarat Technological University" example="8.0"
      intro={<p>Gujarat Technological University converts grade averages to percentage with <b>Percentage = (CGPA − 0.5) × 10</b>. The same rule applies to CPI and SPI on your GTU grade history. Enter your value to see the percentage and every step.</p>}
      warning={<>GTU’s published rule is (CGPA − 0.5) × 10 for its programmes. If your college, an employer or a foreign university asks for a different method, use <b>Custom formula</b>, and always attach GTU’s official equivalence certificate where required.</>}
      extra={
        <Section title="CGPA vs percentage: what’s the difference?">
          <p><b>CGPA</b> (or CPI) is a credit-weighted average of grade points on a 10-point scale. A <b>percentage</b> is a share of marks out of 100. Because GTU awards grades in bands, a CGPA cannot be turned back into exact marks. The (CGPA − 0.5) × 10 rule gives an agreed equivalent for forms and job applications.</p>
          <p>GTU class awards (commonly cited): CGPA ≥ 7.1 First Class with Distinction, 6.5 to below 7.1 First Class, 5.5 to below 6.5 Second Class. Need to calculate a percentage from raw marks instead? Use our <Link href="/tool/marks-percentage-calculator" className="text-brand-orange font-semibold hover:underline">Marks Percentage Calculator</Link>.</p>
        </Section>
      }
      faqs={[
        { q: "What is the GTU CGPA to percentage formula?", a: "Percentage = (CGPA − 0.5) × 10, as set out in GTU’s academic circular on CPI/CGPA equivalence. It applies to CPI and SPI as well." },
        { q: "What is 8 CGPA in percentage in GTU?", a: "(8.0 − 0.5) × 10 = 75%." },
        { q: "How do I convert percentage back to GTU CGPA?", a: "Reverse the formula: CGPA = Percentage ÷ 10 + 0.5. For example, 70% corresponds to a CGPA of 7.5." },
        { q: "Is CPI the same as CGPA in GTU?", a: "Yes. GTU uses CPI (Cumulative Performance Index) on grade histories, which is its term for CGPA. SPI is the semester equivalent of SGPA." },
        { q: "Is this calculator official?", a: "No. It is an independent Skillsha tool. Use GTU’s official equivalence certificate when a document needs to be certified." },
      ]}
    />
  );
}
