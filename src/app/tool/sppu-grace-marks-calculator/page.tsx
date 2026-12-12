import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Sources } from "@/components/tools/shared/ToolPageShell";
import SppuGraceCalculator from "@/components/tools/passing/SppuGraceCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "sppu-grace-marks-calculator";
const TITLE = "SPPU Grace Marks Calculator";
const DESC = "SPPU grace marks calculator: enter each subject's maximum, passing and obtained marks to estimate shortage, grace eligibility, the 1% overall cap and pass/fail status – with a manual mode for your official rule.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "SPPU Grace Marks Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Savitribai Phule Pune University" description={DESC}
      intro={<p><b>Under the grace rule widely reported for SPPU (Ordinance 1), a failing subject can receive 2 to 10 grace marks depending on its maximum marks – 3 marks for a 100-mark head – and the total grace in one examination cannot exceed 1% of the aggregate maximum marks.</b> So a student with 38/100 (passing 40) can be raised to 40 if the cap allows. Skillsha could not confirm this table from the official ordinance, so results are estimates; a manual mode lets you enter your official rule instead.</p>}
      tool={<SppuGraceCalculator />}
      faqs={[
        { q: "How many grace marks does SPPU give?", a: "The commonly reported SPPU Ordinance 1 scale allows up to 2 marks for a head of 50 marks or less, 3 for 51–100, 4 for 101–150, and so on up to 10 marks for heads above 400, with total grace limited to 1% of the examination's aggregate maximum marks. Confirm the current rule for your pattern with your college or the SPPU examination section." },
        { q: "Is every student eligible for grace marks?", a: "No. Grace is only considered when the shortage in a subject is within the limit for that head and the overall cap is not exceeded. Large shortages are not covered, and some programmes or exam types may have their own rules." },
        { q: "What is the difference between grace marks and condonation?", a: "Grace marks are added to help a candidate reach the passing mark in one or more heads within set limits. Condonation is a separate provision that can overlook a small deficiency (often in a single head) under its own conditions. This calculator models grace marks only." },
        { q: "Can grace marks increase my percentage or class?", a: "Grace for passing is used only to reach the minimum passing mark, not to raise an already passing score. Any separate provision for improving class or grade has its own conditions and is not modelled here." },
        { q: "Do I need to apply for grace marks?", a: "Grace under university ordinances is normally applied during result processing. Check your marksheet or contact your college's examination cell if you think it was not applied correctly." },
      ]}>
      <Note>Estimate only. The grace table is the one widely reported for SPPU and was not verified from the official ordinance text by Skillsha. Actual eligibility and results are decided by SPPU under the ordinance and examination regulations that apply to your programme and pattern. If you know your official limits, use Manual estimation.</Note>
      <Section title="How do I use the SPPU grace marks calculator?">
        <Steps items={["Choose your exam pattern and the calculation mode.", "For each subject or head of passing, enter the maximum, passing and obtained marks (credits are optional).", "In manual mode, also enter the grace allowed per subject and the overall cap from your official rule.", "Read the shortage, grace applied, marks after grace and status for each subject.", "Check the overall grace used against the cap, then copy or reset."]} />
      </Section>
      <Section title="What is the reported SPPU grace marks table?">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-[14px] text-left">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-2.5 px-4">Maximum marks of the head</th><th className="py-2.5 px-4">Maximum grace</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              {[["Up to 50", 2], ["51 – 100", 3], ["101 – 150", 4], ["151 – 200", 5], ["201 – 250", 6], ["251 – 300", 7], ["301 – 350", 8], ["351 – 400", 9], ["Above 400", 10]].map(([r, g]) => <tr key={r as string}><td className="py-2 px-4">{r}</td><td className="py-2 px-4 font-semibold">{g}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p>Overall cap: total grace in the examination ≤ 1% of the aggregate maximum marks, rounded down to whole marks in this calculator.</p>
      </Section>
      <Section title="How does the calculator decide?">
        <ol className="list-decimal pl-5 space-y-1">
          <li>Shortage = passing marks − obtained marks (rounded up).</li>
          <li>A subject is eligible only if its shortage is within the grace limit for that head.</li>
          <li>Grace is given to eligible subjects with the smallest shortage first, until the overall cap is used.</li>
          <li>Subjects still below passing are shown as fail.</li>
        </ol>
      </Section>
      <Section title="Worked example">
        <p>Four heads: 38/100, 55/100, 19/50 and 61/100 (aggregate maximum 350). Cap = ⌊1% × 350⌋ = 3. Subject 1 is short by 2 (limit 3) and Subject 3 is short by 1 (limit 2). Total needed = 3 ≤ cap, so both are raised to the passing mark and all four heads pass. If Subject 1 had 36/100, its shortage of 4 would exceed the limit of 3 and it would remain a fail.</p>
      </Section>
      <Section title="Related tools">
        <p>Check marks with the <Link href="/tool/marks-percentage-calculator" className={a}>marks percentage calculator</Link>, convert results with the <Link href="/tool/sppu-cgpa-to-percentage-calculator" className={a}>SPPU CGPA to percentage calculator</Link>, or plan internals with the <Link href="/tool/internal-marks-calculator" className={a}>internal marks calculator</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[{ label: "Savitribai Phule Pune University – Board of Examinations and Evaluation (official ordinances and circulars)", href: "https://www.unipune.ac.in/" }]} />
    </ToolPageShell>
  );
}
