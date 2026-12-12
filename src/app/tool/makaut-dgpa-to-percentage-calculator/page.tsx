import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import MakautDgpaConverter from "@/components/tools/converter/MakautDgpaConverter";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "makaut-dgpa-to-percentage-calculator";
const TITLE = "MAKAUT DGPA to Percentage Calculator";
const DESC = "MAKAUT DGPA to percentage calculator based on MAKAUT's official grade point to percentage table (6.25 = 55% … 8.25 = 75%), using (DGPA − 0.75) × 10, with regulation selector, working and official reference.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "MAKAUT DGPA to Percentage Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="MAKAUT (formerly WBUT) · West Bengal" description={DESC}
      intro={<p><b>MAKAUT percentage = (DGPA − 0.75) × 10.</b> This reproduces every point of MAKAUT&apos;s official certificate from the Controller of Examinations, which lists 6.25 → 55%, 6.75 → 60%, 7.25 → 65%, 7.75 → 70% and 8.25 → 75% as the minimum assured percentage. So a DGPA of 8.00 is about 72.5%. Enter your DGPA below for the exact working.</p>}
      tool={<MakautDgpaConverter />}
      faqs={[
        { q: "What is the MAKAUT DGPA to percentage formula?", a: "Percentage = (DGPA − 0.75) × 10. MAKAUT's official certificate gives a table – 6.25 = 55%, 6.75 = 60%, 7.25 = 65%, 7.75 = 70%, 8.25 = 75% (minimum assured) – and this formula matches all five points exactly." },
        { q: "What is 8 DGPA in percentage in MAKAUT?", a: "(8 − 0.75) × 10 = 72.5%." },
        { q: "What is the difference between DGPA, CGPA and SGPA in MAKAUT?", a: "SGPA is the grade point average of one semester. CGPA (or YGPA for a year) accumulates semesters. DGPA – Degree Grade Point Average – is the final figure for the whole degree printed on the final grade card, which can weight years differently. Convert the DGPA when a percentage for the degree is asked." },
        { q: "Does MAKAUT award a class or division?", a: "The official certificate quotes clause (iv), Chapter I, Part-2 of the First Regulation of WBUT: 'There shall be no class/division awarded to a student either at semester or degree level.' So the percentage is an equivalence, not a class." },
        { q: "Does the same formula apply to newer AICTE-model regulations?", a: "Skillsha could not confirm a separate conversion rule for MAKAUT's newer regulations. The calculator applies the same relationship with a warning; if your transcript states another rule, use Custom formula." },
      ]}>
      <Note>The official MAKAUT certificate provides a grade point → minimum assured percentage table for 6.25–8.25. The formula is derived from, and matches, that table; values outside that range extend the same line and are flagged. Official transcripts and university-issued conversion rules take precedence.</Note>
      <Section title="How do I convert MAKAUT DGPA to percentage?">
        <Steps items={["Enter your DGPA from the final grade card (or use the slider).", "Keep the MAKAUT (formerly WBUT) scheme, or choose AICTE-model / Custom if your transcript says otherwise.", "Read the percentage and the working.", "Check where your DGPA sits against the official table on the chart, then copy or reset."]} />
      </Section>
      <Section title="MAKAUT official grade point table">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-[14px] text-left">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-2.5 px-4">Grade point</th><th className="py-2.5 px-4">% of marks (minimum assured)</th><th className="py-2.5 px-4">(GP − 0.75) × 10</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              {[[6.25, 55], [6.75, 60], [7.25, 65], [7.75, 70], [8.25, 75]].map(([g, p]) => <tr key={g}><td className="py-2 px-4 font-semibold">{g}</td><td className="py-2 px-4">{p}%</td><td className="py-2 px-4">{(g - 0.75) * 10}%</td></tr>)}
            </tbody>
          </table>
        </div>
        <p>The certificate describes MAKAUT&apos;s system as &quot;a seven point grading system on a basis of 10&quot;.</p>
      </Section>
      <Section title="Formula and examples">
        <Formula>Percentage = (DGPA − 0.75) × 10</Formula>
        <ul className="list-disc pl-5 space-y-1">
          <li>DGPA 8.25 → (8.25 − 0.75) × 10 = <b>75%</b> (official table point)</li>
          <li>DGPA 7.00 → 6.25 × 10 = <b>62.5%</b></li>
          <li>DGPA 9.10 → 8.35 × 10 = <b>83.5%</b> (beyond the table – extended formula)</li>
        </ul>
      </Section>
      <Section title="Related tools">
        <p>Compare other universities in the <Link href="/tool/cgpa-to-percentage-calculator" className={a}>CGPA to percentage converter</Link>, or calculate your grades with the <Link href="/tool/cgpa-calculator" className={a}>CGPA calculator</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[
        { label: "MAKAUT Controller of Examinations – 'To Whom It May Concern' certificate on grade point and percentage (PDF)", href: "https://makautexam.net/pdf18/Percentage-Conversion.pdf" },
        { label: "Maulana Abul Kalam Azad University of Technology, West Bengal – official website", href: "https://makautwb.ac.in/" },
      ]} />
    </ToolPageShell>
  );
}
