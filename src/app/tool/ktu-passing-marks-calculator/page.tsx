import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import KtuPassCalculator from "@/components/tools/passing/KtuPassCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "ktu-passing-marks-calculator";
const TITLE = "KTU Passing Marks Calculator";
const DESC = "Find the minimum KTU end-semester (ESE) marks you need to pass from your CIE internal marks. 2019-scheme presets (40% ESE and 50% aggregate), all values editable, with a pass/fail check.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "KTU Passing Marks Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="KTU · CIE + ESE" description={DESC}
      intro={<p>Enter your <b>Continuous Internal Evaluation (CIE)</b> marks to find the minimum <b>End Semester Examination (ESE)</b> marks you need to pass a KTU course. You can also enter an expected ESE score to check whether you would pass. The presets follow the KTU 2019 B.Tech scheme, and every rule can be edited.</p>}
      tool={<KtuPassCalculator />}
      faqs={[
        { q: "What are the KTU passing marks for the 2019 scheme?", a: "For a theory course with 50 CIE + 100 ESE marks, you need at least 40% in the ESE (40/100) and at least 50% of the combined total (75/150)." },
        { q: "How many ESE marks do I need if my internal is 38/50?", a: "The aggregate rule needs 75 − 38 = 37, and the ESE rule needs 40. You must meet both, so you need 40/100." },
        { q: "Is there a minimum internal mark in KTU?", a: "The 2019 scheme has no separate pass mark for CIE in the standard theory rule, so the calculator defaults to 0%. You can set a minimum if your course requires one." },
        { q: "What is the KTU internal marks calculation?", a: "CIE marks come from attendance, continuous assessment tests and assignments, as set out in your course syllabus. Enter your final CIE total here. To weight your internal components, use our Internal Marks Calculator." },
        { q: "Do lab courses follow the same rule?", a: "Lab and project courses can have different mark splits and rules. The lab preset is based on commonly cited values. Edit it to match your curriculum." },
      ]}>
      <Section title="How to use the KTU passing marks calculator">
        <Steps items={[
          "Select your KTU scheme and course type to load the preset.",
          "Enter your CIE (internal) marks and check the maximum CIE and ESE marks.",
          "Check or adjust the minimum internal %, ESE % and aggregate %.",
          "Optionally enter an expected ESE score to see whether you would pass.",
          "Read the minimum ESE marks needed, the internal contribution, the aggregate required and the breakdown.",
        ]} />
      </Section>
      <Section title="KTU pass criteria and formula (2019 scheme theory)">
        <ul className="list-disc pl-5 space-y-1">
          <li>ESE ≥ 40% of ESE maximum (40/100)</li>
          <li>CIE + ESE ≥ 50% of the total (75/150)</li>
        </ul>
        <Formula>ESE needed = max( minESE% × ESEmax ,  minTotal% × (CIEmax + ESEmax) − CIE )</Formula>
        <p>The result is rounded up to a whole mark. If it is more than the ESE maximum, or your internal marks are below a required minimum, a pass is not possible in that attempt.</p>
      </Section>
      <Section title="Worked examples (CIE 50 + ESE 100)">
        <ul className="list-disc pl-5 space-y-2">
          <li>CIE 38: aggregate needs 37 and ESE minimum is 40, so <b>40</b> is needed.</li>
          <li>CIE 25: aggregate needs 50 and ESE minimum is 40, so <b>50</b> is needed (the aggregate rule decides).</li>
          <li>CIE 30 with an expected ESE of 42: ESE is above 40, but the total of 72 is below 75, so it would <b>not pass</b>.</li>
        </ul>
        <Note>KTU rules on grace marks, moderation, supplementary attempts and newer schemes can differ. The KTU regulations and your official result are final.</Note>
        <p>Converting your final CGPA? Use the <Link href="/tool/ktu-cgpa-to-percentage-calculator" className="text-brand-orange font-semibold hover:underline">KTU CGPA to Percentage Calculator</Link> or the <Link href="/tool/ktu-sgpa-calculator" className="text-brand-orange font-semibold hover:underline">KTU SGPA Calculator</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
