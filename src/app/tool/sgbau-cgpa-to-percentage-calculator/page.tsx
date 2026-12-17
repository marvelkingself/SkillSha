import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import RegulationConverter from "@/components/tools/converter/RegulationConverter";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "sgbau-cgpa-to-percentage-calculator";
const TITLE = "SGBAU CGPA to Percentage Calculator";
const DESC = "Convert Sant Gadge Baba Amravati University (SGBAU) CGPA to percentage with the reported CBCS rule (CGPA − 0.75) × 10, an alternative CGPA × 10 option, custom mode and full working.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "SGBAU CGPA to Percentage Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Sant Gadge Baba Amravati University · Maharashtra" description={DESC} appCategory="EducationalApplication"
      intro={<p><b>SGBAU percentage = (CGPA − 0.75) × 10</b> is the rule most often reported for SGBAU&apos;s CBCS programmes, so 7.5 CGPA ≈ 67.5%. Some older schemes are reported to use CGPA × 10 instead. Skillsha could not open the ordinance to verify either, so both are labelled <i>as reported</i> – check the reverse of your grade card and pick the matching rule, or enter it under Custom formula.</p>}
      tool={<RegulationConverter uniName="SGBAU" accent="#4f46e5" variant="stack" example={7.5} regulations={[
        { id: "cbcs", label: "CBCS – (CGPA − 0.75) × 10", status: "reported", subtract: 0.75, multiply: 10, note: "Most commonly reported for SGBAU CBCS programmes. Confirm on your grade card." },
        { id: "x10", label: "Some older schemes – CGPA × 10", status: "reported", subtract: 0, multiply: 10, note: "Reported for some older courses. Use only if your grade card states it." },
      ]} />}
      faqs={[
        { q: "What is the SGBAU CGPA to percentage formula?", a: "For CBCS programmes the commonly reported rule is (CGPA − 0.75) × 10. Some older schemes are reported to use CGPA × 10. Both are 'as reported'; your grade card or an SGBAU notification is the authority." },
        { q: "What is 7.5 CGPA in percentage at SGBAU?", a: "(7.5 − 0.75) × 10 = 67.5% under the CBCS rule, or 75% if your scheme uses CGPA × 10." },
        { q: "What is 8 CGPA in percentage at SGBAU?", a: "(8 − 0.75) × 10 = 72.5% under the CBCS rule." },
        { q: "Is SGPA converted the same way?", a: "Conversion is normally applied to the final CGPA. SGPA is a single semester's average; convert it only if your university permits." },
        { q: "Why does the calculator show two rules?", a: "Because reports differ by scheme and Skillsha could not verify the official ordinance. Showing both, clearly labelled, avoids presenting a guess as official." },
        { q: "Is the result official?", a: "No – it is an arithmetic conversion. Only SGBAU can issue an official percentage." },
      ]}>
      <Note>Formula status: <b>as reported</b> for both rules. Neither has been verified against an official SGBAU ordinance by Skillsha.</Note>
      <Section title="How do I convert SGBAU CGPA to percentage?">
        <Steps items={["Enter your CGPA out of 10.", "Choose the rule printed on your grade card (CBCS, CGPA × 10) or Custom formula.", "Read the percentage and the working.", "Copy or reset."]} />
      </Section>
      <Section title="Formula and worked examples">
        <Formula>CBCS: Percentage = (CGPA − 0.75) × 10</Formula>
        <ul className="list-disc pl-5 space-y-1">
          <li>CGPA 7.5 → 6.75 × 10 = <b>67.5%</b></li>
          <li>CGPA 8.0 → 7.25 × 10 = <b>72.5%</b></li>
          <li>CGPA 9.0 → 8.25 × 10 = <b>82.5%</b></li>
        </ul>
      </Section>
      <Section title="Related tools">
        <p>Calculate your SGPA/CGPA with the <Link href="/tool/cgpa-calculator" className={a}>CGPA calculator</Link>, or see the similar MAKAUT rule in the <Link href="/tool/makaut-dgpa-to-percentage-calculator" className={a}>MAKAUT DGPA to percentage calculator</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[{ label: "Sant Gadge Baba Amravati University – official website", href: "https://www.sgbau.ac.in/" }]} />
    </ToolPageShell>
  );
}
