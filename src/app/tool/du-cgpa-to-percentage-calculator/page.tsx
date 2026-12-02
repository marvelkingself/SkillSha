import Link from "next/link";
import ConverterPage from "@/components/tools/converter/ConverterPage";
import { Section } from "@/components/tools/shared/ToolPageShell";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "du-cgpa-to-percentage-calculator";
const TITLE = "Delhi University CGPA to Percentage Calculator";
const DESC = "Convert Delhi University (DU) CGPA to percentage with the CBCS/LOCF/UGCF rule Percentage = CGPA × 9.5, with step-by-step working, a worked example and validation.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Delhi University CGPA to Percentage Calculator by Skillsha");

export default function Page() {
  return (
    <ConverterPage uni="du" slug={SLUG} title={TITLE} description={DESC} badge="University of Delhi · CBCS / UGCF" name="DU" fullName="the University of Delhi" example="8.2"
      intro={<p>The University of Delhi follows the UGC choice-based credit system, under which the equivalent percentage is <b>CGPA × 9.5</b>. This <b>Delhi University CGPA to percentage calculator</b> applies that rule for CBCS, LOCF and NEP-UGCF batches and shows the full working, so you can quote a percentage on job, CAT or higher-studies forms.</p>}
      warning={<>CGPA × 9.5 applies to DU’s CBCS-era grading (2015 onwards, including LOCF and UGCF). Annual-mode or marks-based results from older batches are reported as percentages already. If your marksheet prints a different rule, use <b>Custom formula</b>.</>}
      extra={
        <Section title="Why 9.5?">
          <p>UGC’s CBCS guidelines suggested multiplying CGPA by 9.5, based on the historical relationship between grades and marks across universities. DU adopted this equivalence for its semester-mode programmes. Remember that the percentage is an equivalence, not your exact marks.</p>
          <p>Calculating a semester score first? Use the <Link href="/tool/sgpa-calculator" className="text-brand-orange font-semibold hover:underline">SGPA Calculator</Link>; for raw marks, the <Link href="/tool/marks-percentage-calculator" className="text-brand-orange font-semibold hover:underline">Marks Percentage Calculator</Link>.</p>
        </Section>
      }
      faqs={[
        { q: "How do I convert DU CGPA to percentage?", a: "Multiply your CGPA by 9.5. For example, 8.2 CGPA × 9.5 = 77.9%." },
        { q: "What is 7 CGPA in percentage in DU?", a: "7 × 9.5 = 66.5%." },
        { q: "Does DU use CGPA × 10 anywhere?", a: "Not for CBCS/UGCF equivalence. Some employers multiply by 10 informally, but DU’s rule is × 9.5." },
        { q: "Can I convert SGPA the same way?", a: "The same multiplier is often used for a single semester’s SGPA, but official documents use the final CGPA." },
        { q: "Is this an official DU tool?", a: "No, it is an independent Skillsha calculator; your DU marksheet is the official record." },
      ]} />
  );
}
