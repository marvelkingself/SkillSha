import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import RegulationConverter from "@/components/tools/converter/RegulationConverter";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "kurukshetra-university-cgpa-to-percentage-calculator";
const TITLE = "Kurukshetra University CGPA to Percentage Calculator";
const DESC = "Convert Kurukshetra University (KUK) CGPA to percentage using the reported multiplication factor of 10 for CBCS/NEP schemes, with a custom formula mode and full working.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Kurukshetra University CGPA to Percentage Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Kurukshetra University (KUK) · Haryana" description={DESC} appCategory="EducationalApplication"
      intro={<p><b>KUK percentage = CGPA × 10</b> is the conversion reported for Kurukshetra University&apos;s CBCS and NEP-2020 ordinances (&quot;multiplication factor … shall be 10&quot;). So 8.0 CGPA ≈ 80%. Skillsha could not open the ordinance itself, so the result is labelled <i>as reported</i>. Older schemes or specific programmes may differ – use Custom formula if your grade card says so.</p>}
      tool={<RegulationConverter uniName="Kurukshetra University" accent="#e11d48" variant="split" example={8} regulations={[
        { id: "cbcs-nep", label: "CBCS / NEP-2020 schemes – CGPA × 10", status: "reported", subtract: 0, multiply: 10, note: "Reported from KUK UG/PG ordinances. Confirm with the KUK examination branch for your programme and batch." },
      ]} />}
      faqs={[
        { q: "What is the Kurukshetra University CGPA to percentage formula?", a: "For CBCS and NEP-2020 programmes the reported rule is Percentage = CGPA × 10. Skillsha labels it 'as reported' because the ordinance could not be opened for verification." },
        { q: "What is 7.5 CGPA in percentage at KUK?", a: "7.5 × 10 = 75% under the reported multiplication factor of 10." },
        { q: "Is KUK's multiplier 9.5 like CBSE?", a: "No. 9.5 is a CBSE school convention. The rule reported for KUK university programmes uses 10. Never apply a school multiplier to a university CGPA without an official rule." },
        { q: "Does it apply to SGPA as well?", a: "The reported ordinance wording covers SGPA/CGPA. For a degree percentage, convert the final CGPA." },
        { q: "Where can I get an official conversion certificate?", a: "From the Kurukshetra University examination branch / Controller of Examinations. Their certificate overrides any calculator." },
        { q: "What if my programme uses a different formula?", a: "Choose Custom formula and enter the subtract value and multiplier printed on your grade card or notification." },
      ]}>
      <Note>Formula status: <b>as reported</b>, not verified against the official KUK ordinance. Different programmes or older schemes may use other rules.</Note>
      <Section title="How do I convert KUK CGPA to percentage?">
        <Steps items={["Enter your CGPA (out of 10) from the KUK result or grade card.", "Keep the CBCS / NEP rule or pick Custom formula.", "Read the percentage and the working.", "Copy or reset."]} />
      </Section>
      <Section title="Formula and worked examples">
        <Formula>Percentage = CGPA × 10</Formula>
        <ul className="list-disc pl-5 space-y-1">
          <li>CGPA 8.0 → <b>80%</b></li>
          <li>CGPA 6.8 → <b>68%</b></li>
          <li>CGPA 9.25 → <b>92.5%</b></li>
        </ul>
      </Section>
      <Section title="Do not confuse CGPA with SGPA or DGPA">
        <p>SGPA covers one semester, CGPA the cumulative record, and DGPA (used by some other universities) a weighted degree average. KUK uses SGPA and CGPA; convert the CGPA for a degree-level percentage.</p>
      </Section>
      <Section title="Related tools">
        <p>Work out your CGPA with the <Link href="/tool/cgpa-calculator" className={a}>CGPA calculator</Link> or compare rules in the <Link href="/tool/cgpa-to-percentage-calculator" className={a}>CGPA to percentage converter</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[{ label: "Kurukshetra University – official website", href: "https://kuk.ac.in/" }]} />
    </ToolPageShell>
  );
}
