import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import CgpaToPercentMulti from "@/components/tools/converter/CgpaToPercentMulti";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "cgpa-to-percentage-calculator";
const TITLE = "CGPA to Percentage: Convert With the Rule Your Institution Uses";
const DESC = "Convert CGPA to percentage with your institution's own rule – AKTU, VTU, KTU, SPPU, GTU, Mumbai, Delhi and more – or a custom multiplier or formula. See the working and compare methods side by side.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "CGPA to Percentage Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Grades · Conversion" description={DESC}
      intro={<p><b>There is no universal CGPA-to-percentage formula.</b> Each university sets its own rule – for example AKTU uses (CGPA − 0.75) × 10, the University of Delhi uses CGPA × 9.5 and the University of Mumbai uses 7.25 × CGPI + 11. Choose your institution and scheme below, or enter the multiplier or formula printed on your grade card, and see the exact working.</p>}
      tool={<CgpaToPercentMulti />}
      faqs={[
        { q: "Is CGPA × 9.5 the correct formula for everyone?", a: "No. CGPA × 9.5 comes from the UGC CBCS guideline and is used by some universities such as Delhi University. Many others use different rules, e.g. (CGPA − 0.75) × 10 for AKTU's 2018-19 ordinance or (CGPA − 0.5) × 10 for GTU. Always use the rule your own institution publishes." },
        { q: "What is 8 CGPA in percentage?", a: "It depends on the rule: 80% with CGPA × 10, 76% with CGPA × 9.5, 72.5% with (CGPA − 0.75) × 10 and 75% with (CGPA − 0.5) × 10. Use the comparison table to see all built-in rules for your CGPA." },
        { q: "What does 'Not officially verified' mean?", a: "It means the formula is widely cited but Skillsha could not confirm it from an official university document. Rules marked Verified are quoted from a named official ordinance, circular or regulation." },
        { q: "My university is not listed. What should I do?", a: "Check your grade card, transcript or university ordinance for the conversion rule, then use Custom multiplier (CGPA × k) or Custom formula ((CGPA − a) × b)." },
        { q: "Can I convert a 4-point GPA?", a: "Yes, switch the scale to 4-point and use a custom method stated by your institution. Built-in presets apply to 10-point scales only." },
      ]}>
      <Note>Employers and universities that ask for a percentage usually expect the conversion stated by your own institution. If none is published, mention both your CGPA and the formula you used.</Note>
      <Section title="How do I convert CGPA to percentage?">
        <Steps items={["Enter your CGPA and choose the scale (10-point by default).", "Under Institution rule, pick your university and your scheme or regulation.", "If your institution is not listed, switch to Custom multiplier or Custom formula.", "Read the percentage, formula, working, source and verification status.", "Scroll to the comparison table to see how other rules would convert the same CGPA."]} />
      </Section>
      <Section title="What formulas do universities use?">
        <Formula>Percentage = CGPA × k   (e.g. k = 10 or 9.5)</Formula>
        <Formula>Percentage = (CGPA − a) × b   (e.g. AKTU: a = 0.75, b = 10)</Formula>
        <Formula>Percentage = m × CGPA + c   (e.g. Mumbai: 7.25 × CGPI + 11)</Formula>
        <p>SPPU&apos;s 2019 pattern uses a different linear formula for each grade band. The tool handles that rule automatically.</p>
      </Section>
      <Section title="Worked examples">
        <p><b>AKTU (2018-19 ordinance):</b> (8.66 − 0.75) × 10 = <b>79.1%</b> – the illustration given in the ordinance itself.</p>
        <p><b>Delhi University:</b> 8.2 × 9.5 = <b>77.9%</b>.</p>
        <p><b>University of Mumbai:</b> 7.25 × 8.2 + 11 = <b>70.45%</b>.</p>
      </Section>
      <Section title="University-specific converters">
        <p><Link href="/tool/aktu-cgpa-to-percentage-calculator" className={a}>AKTU</Link> · <Link href="/tool/srm-cgpa-to-percentage" className={a}>SRM</Link> · <Link href="/tool/vtu-cgpa-to-percentage-calculator" className={a}>VTU</Link> · <Link href="/tool/ktu-cgpa-to-percentage-calculator" className={a}>KTU</Link> · <Link href="/tool/sppu-cgpa-to-percentage-calculator" className={a}>SPPU</Link> · <Link href="/tool/gtu-cgpa-to-percentage-calculator" className={a}>GTU</Link> · <Link href="/tool/mumbai-university-cgpa-to-percentage-calculator" className={a}>Mumbai</Link> · <Link href="/tool/du-cgpa-to-percentage-calculator" className={a}>Delhi</Link>. Need your CGPA first? Use the <Link href="/tool/cgpa-calculator" className={a}>CGPA calculator</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
