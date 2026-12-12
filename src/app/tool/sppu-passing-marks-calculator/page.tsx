import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import SppuPassingCalculator from "@/components/tools/passing/SppuPassingCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "sppu-passing-marks-calculator";
const TITLE = "SPPU In-Sem and End-Sem Passing Marks Calculator";
const DESC = "SPPU passing marks calculator: enter In-Sem and End-Sem marks for each subject to check the End-Sem minimum, the combined minimum and pass/fail status, and see the minimum End-Sem marks you need. Custom rules supported.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "SPPU In-Sem and End-Sem Passing Marks Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Savitribai Phule Pune University" description={DESC}
      intro={<p><b>For an SPPU 2019-pattern engineering theory subject (In-Sem 30 + End-Sem 70), the widely reported rule is: at least 28/70 (40%) in End-Sem and at least 40/100 (40%) combined, with no separate In-Sem minimum.</b> So 5 + 35 = 40 passes, but 25 + 15 = 40 fails because the End-Sem score is below 28. Enter your marks below to check each subject and see how many End-Sem marks you need. If your programme uses different rules, switch to Custom rules.</p>}
      tool={<SppuPassingCalculator />}
      faqs={[
        { q: "What are the SPPU In-Sem and End-Sem passing marks?", a: "For 2019-pattern engineering theory heads (30 + 70), the commonly reported rule is a minimum of 28 out of 70 in End-Sem and 40 out of 100 combined. In-Sem has no separate minimum under this rule. Other programmes and patterns can differ, so check your syllabus or examination rules." },
        { q: "Can I pass if I get 0 in In-Sem?", a: "Under the reported 2019 engineering rule, yes – if you score at least 40 out of 70 in End-Sem, you meet both the End-Sem minimum (28) and the combined minimum (40)." },
        { q: "Why does the calculator show fail when my total is 40?", a: "Because separate component rules apply. If your End-Sem score is below the End-Sem minimum, you fail the subject even when the combined total reaches 40. The calculator only shows Pass when every component rule and the combined rule are met." },
        { q: "How many End-Sem marks do I need to pass SPPU?", a: "Required End-Sem = the larger of the End-Sem minimum (28 for 70 marks) and the combined minimum minus your In-Sem marks (40 − In-Sem). With 18 In-Sem marks you need max(28, 22) = 28." },
        { q: "Do these rules apply to practicals, term work or oral heads?", a: "Those heads usually have their own passing criteria and are separate heads of passing. Use Custom rules with that head's maximum and minimum marks." },
      ]}>
      <Note>The 2019 Engineering preset is based on widely reported criteria and was not confirmed from the official SPPU examination rules by Skillsha. Not all SPPU courses use identical In-Sem and End-Sem criteria – use Custom rules for your programme. Official results and SPPU regulations always prevail.</Note>
      <Section title="How do I use the SPPU passing marks calculator?">
        <Steps items={["Choose your programme and the exam pattern rule set (or Custom rules).", "For each subject, enter In-Sem and End-Sem maximum and obtained marks. Leave End-Sem blank if you have not written it yet.", "Read the component checks (In-Sem, End-Sem, combined) and the Pass/Fail status.", "If End-Sem is blank, read the minimum End-Sem marks you need.", "Add or remove subjects, then copy or reset."]} />
      </Section>
      <Section title="What is the difference between component and aggregate passing?">
        <p><b>Component passing</b> means meeting a minimum in a specific part, such as End-Sem. <b>Aggregate passing</b> means meeting a minimum on the combined total. When both apply, a high total cannot make up for failing a component – both must be met.</p>
      </Section>
      <Section title="Formulas used">
        <Formula>Minimum in a component = ⌈component min % × component maximum⌉</Formula>
        <Formula>Required End-Sem = max(End-Sem minimum, combined minimum − In-Sem marks)</Formula>
        <Formula>Required In-Sem = max(In-Sem minimum, combined minimum − End-Sem marks)</Formula>
      </Section>
      <Section title="Worked examples (2019 engineering, 30 + 70)">
        <ul className="list-disc pl-5 space-y-1">
          <li>18 + 34 = 52/100 → End-Sem 34 ≥ 28 and total ≥ 40 → <b>Pass</b>.</li>
          <li>25 + 15 = 40/100 → End-Sem 15 &lt; 28 → <b>Fail</b> (13 End-Sem marks short).</li>
          <li>5 + 35 = 40/100 → both rules met → <b>Pass</b>.</li>
          <li>22 In-Sem, End-Sem not yet written → need max(28, 40 − 22) = <b>28/70</b>.</li>
        </ul>
      </Section>
      <Section title="Related tools">
        <p>Calculate grades with the <Link href="/tool/sppu-sgpa-calculator" className={a}>SPPU SGPA calculator</Link>, estimate grace with the <Link href="/tool/sppu-grace-marks-calculator" className={a}>SPPU grace marks calculator</Link>, or convert with the <Link href="/tool/sppu-cgpa-to-percentage-calculator" className={a}>SPPU CGPA to percentage calculator</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[{ label: "Savitribai Phule Pune University – Board of Examinations and Evaluation (official rules and syllabi)", href: "https://www.unipune.ac.in/" }]} />
    </ToolPageShell>
  );
}
