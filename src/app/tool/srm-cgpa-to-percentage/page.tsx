import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import CgpaToPercentConverter from "@/components/tools/converter/CgpaToPercentConverter";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "srm-cgpa-to-percentage";
const TITLE = "SRM CGPA to Percentage Calculator";
const DESC = "Convert SRM (SRMIST) CGPA to percentage by regulation. Uses the commonly cited CGPA × 10 rule for 2007-onward regulations with clear disclosure, links SRMIST's official conversion documents, and supports a custom formula.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "SRM CGPA to Percentage Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="SRMIST · Conversion" description={DESC}
      intro={<p><b>SRMIST does not use one conversion rule for every batch.</b> Its Controller of Examinations publishes a separate CGPA-to-percentage document for each regulation (UG 2003, UG 2004–2006 and UG 2007 onwards). For recent regulations the commonly cited rule is <b>Percentage = CGPA × 10</b>, so 8.4 CGPA ≈ 84%. Skillsha has not confirmed this from the official document, so check yours before you use the result.</p>}
      tool={<CgpaToPercentConverter university="srm" name="SRM" example="8.4" />}
      faqs={[
        { q: "What is the SRM CGPA to percentage formula?", a: "For SRMIST regulations from 2007 onwards the widely cited rule is Percentage = CGPA × 10. SRMIST publishes a separate official conversion document for each regulation, and Skillsha has not confirmed the formula from those documents. Check the one for your regulation." },
        { q: "What is 8.4 CGPA in percentage at SRM?", a: "Using CGPA × 10, 8.4 CGPA is 84%. Confirm the rule in the official document for your regulation." },
        { q: "Does the rule differ between SRM campuses?", a: "SRMIST's official page groups conversion documents by regulation, not by campus. Kattankulathur, Ramapuram, Vadapalani, NCR and other campuses under SRMIST follow the regulation of your batch. SRM University AP and SRM University Sikkim are separate universities with their own rules." },
        { q: "I studied under the 2003 or 2004–2006 regulations. What should I use?", a: "Open the official SRMIST document for your regulation and enter its formula using Custom formula in the calculator. We have not built those rules in because we could not verify their content." },
      ]}>
      <Note><b>Limitation:</b> the CGPA × 10 preset is marked unverified. SRMIST&apos;s official &quot;Rule of Conversion – CGPA into Percentage&quot; page links regulation-wise documents. Your transcript or the document for your regulation always takes precedence over this calculator.</Note>
      <Section title="How do I convert my SRM CGPA?">
        <Steps items={["Enter your final CGPA (10-point scale).", "Keep the UG 2007 regulations onwards preset, or choose Custom formula if your regulation's document gives a different rule.", "Read the percentage and the working.", "Check it against the official SRMIST conversion document for your regulation."]} />
      </Section>
      <Section title="Which rule applies to which regulation?">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-[14px] text-left">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-2.5 px-4">Regulation</th><th className="py-2.5 px-4">Rule in this tool</th><th className="py-2.5 px-4">Status</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              <tr><td className="py-2 px-4">UG 2007 onwards (incl. later regulations)</td><td className="py-2 px-4 font-mono">CGPA × 10</td><td className="py-2 px-4 text-amber-600">Commonly cited – not verified</td></tr>
              <tr><td className="py-2 px-4">UG 2004 – 2006</td><td className="py-2 px-4">Use official document + Custom formula</td><td className="py-2 px-4">Official document exists</td></tr>
              <tr><td className="py-2 px-4">UG 2003</td><td className="py-2 px-4">Use official document + Custom formula</td><td className="py-2 px-4">Official document exists</td></tr>
            </tbody>
          </table>
        </div>
      </Section>
      <Section title="Worked example">
        <Formula>Percentage = CGPA × 10</Formula>
        <p>An SRM B.Tech graduate with a final CGPA of 8.4 gets 8.4 × 10 = <b>84%</b>, provided their regulation uses this rule.</p>
      </Section>
      <Section title="Related tools">
        <p>Calculate your CGPA first with the <Link href="/tool/cgpa-calculator" className={a}>CGPA calculator</Link>, or compare rules across universities in the <Link href="/tool/cgpa-to-percentage-calculator" className={a}>CGPA to Percentage converter</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[{ label: "SRMIST Controller of Examinations – Rule of Conversion: CGPA into Percentage (regulation-wise documents)", href: "https://www.srmist.edu.in/controller-of-examinations/rule-of-conversion-cgpa-into-percentage/" }]} />
    </ToolPageShell>
  );
}
