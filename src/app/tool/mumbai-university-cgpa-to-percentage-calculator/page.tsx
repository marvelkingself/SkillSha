import Link from "next/link";
import ConverterPage from "@/components/tools/converter/ConverterPage";
import { Section } from "@/components/tools/shared/ToolPageShell";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "mumbai-university-cgpa-to-percentage-calculator";
const TITLE = "Mumbai University CGPI to Percentage Calculator";
const DESC = "Convert University of Mumbai CGPI to percentage with the 10-point rule Percentage = 7.25 × CGPI + 11, with full working, a worked example and validation.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Mumbai University CGPI to Percentage Calculator by Skillsha");

export default function Page() {
  return (
    <ConverterPage uni="mu" unit="CGPI" slug={SLUG} title={TITLE} description={DESC} badge="University of Mumbai · CGPI" name="Mumbai University" fullName="the University of Mumbai" example="8"
      intro={<p>The University of Mumbai reports results as a <b>CGPI</b> (Cumulative Grade Point Index), not a CGPA. For programmes on its 10-point grading system (introduced under CBCS from 2016-17), the university’s equivalence is <b>Percentage = 7.25 × CGPI + 11</b>. Enter your CGPI below to see the percentage and the working.</p>}
      warning={<>The 7.25 × CGPI + 11 rule applies to the <b>10-point</b> grading system. Older 7-point CGPI results and some professional or autonomous programmes follow different rules – do not use this formula for them. Your marksheet’s printed equivalence always takes precedence; use <b>Custom formula</b> if it differs.</>}
      extra={
        <Section title="CGPI vs SGPI vs CGPA">
          <p><b>SGPI</b> is the semester grade point index for one semester. <b>CGPI</b> is the credit-weighted average across all semesters and is what you convert for an overall percentage. Mumbai University uses “index” where most universities say “average” – the maths is the same Σ(C × G) ÷ ΣC.</p>
          <p>Need to work out a semester score first? Try the <Link href="/tool/sgpa-calculator" className="text-brand-orange font-semibold hover:underline">SGPA Calculator</Link>.</p>
        </Section>
      }
      faqs={[
        { q: "What is the Mumbai University CGPI to percentage formula?", a: "For the 10-point grading system, Percentage = 7.25 × CGPI + 11." },
        { q: "What is 8 CGPI in percentage?", a: "7.25 × 8 + 11 = 69%." },
        { q: "What is 10 CGPI in percentage?", a: "7.25 × 10 + 11 = 83.5%. The formula is designed for the 10-point scale and does not reach 100%." },
        { q: "Does this apply to the old 7-point CGPI?", a: "No. The 7-point system used different equivalence tables; check your marksheet or the university circular for that scheme." },
        { q: "Is CGPI the same as SGPI?", a: "No. SGPI covers one semester; CGPI is cumulative. Convert the CGPI for your overall percentage." },
      ]} />
  );
}
