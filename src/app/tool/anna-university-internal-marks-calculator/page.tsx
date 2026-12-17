import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import AnnaInternalCalculator from "@/components/tools/anna/AnnaInternalCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "anna-university-internal-marks-calculator";
const TITLE = "Anna University Internal Marks Calculator";
const DESC = "Anna University internal marks calculator for R2021 theory, lab and integrated courses (reported patterns) with manual components for other regulations, raw vs converted marks, multiple subjects and full breakdown.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Anna University Internal Marks Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Anna University · Continuous assessment" description={DESC}
      intro={<p><b>For an R2021 theory course, internal marks are reported as (Assessment I + Assessment II) ÷ 200 × 40.</b> Each assessment is reported as a 60-mark written test plus a 40-mark assignment or experiential component. So 81 + 88 out of 200 gives <b>33.8 ≈ 34 / 40</b>. Pick your course type below; every weight is editable, and older regulations use manual components.</p>}
      tool={<AnnaInternalCalculator />}
      faqs={[
        { q: "How are Anna University R2021 internal marks calculated for theory?", a: "As reported: two assessments of 100 marks each (written test 60 + assignment/case study/seminar/mini project 40). Their 200-mark total is scaled to 40 internal marks. Skillsha could not open the official regulation text, so confirm with your college." },
        { q: "What is the internal–external split in R2021 theory?", a: "Reported as 40 internal and 60 end-semester for theory courses. Laboratory courses are reported as 60 internal and 40 external, and integrated courses as 50 / 50." },
        { q: "Are attendance marks included?", a: "No. Skillsha could not verify any attendance marks in the R2021 internal pattern, so none are added. If your college awards them, add a component manually." },
        { q: "Does the calculator support R2017 or R2013?", a: "Not as presets. Those regulations are listed as unsupported; choose one and enter each component, its maximum and its weight yourself." },
        { q: "What is the difference between raw and converted marks?", a: "Raw marks are what you scored out of the component maximums (e.g. 169 / 200). Converted marks are scaled to the internal maximum using each component's weight (e.g. 33.8 / 40)." },
        { q: "How is the internal mark rounded?", a: "The tool shows the exact value and the nearest whole number. Your college or the university portal may round differently." },
        { q: "Can I add multiple subjects?", a: "Yes. Add a subject for every course; each has its own course type and components." },
      ]}>
      <Note>Status of every pattern: <b>R2021 theory, lab and integrated – as reported, confirm with your college</b> (Skillsha could not open the official R2021 regulation PDF). R2017 and R2013 – unsupported, manual mode. Your college and Anna University&apos;s official regulations take precedence.</Note>
      <Section title="How do I calculate my Anna University internal marks?">
        <Steps items={["Add a subject and choose its regulation and course type.", "Enter the marks you obtained in each component; maximums and weights are pre-filled but editable.", "Read raw marks, converted internal marks and the internal percentage.", "Open the breakdown to see each component's conversion.", "Add more subjects, then copy the summary or reset."]} />
      </Section>
      <Section title="Reported R2021 patterns">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-[14px] text-left">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-2.5 px-4">Course type</th><th className="py-2.5 px-4">Internal</th><th className="py-2.5 px-4">Components (reported)</th><th className="py-2.5 px-4">Status</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              <tr><td className="py-2 px-4">Theory</td><td className="py-2 px-4">40</td><td className="py-2 px-4">2 × (test 60 + assignment 40) → 200 scaled to 40</td><td className="py-2 px-4">As reported</td></tr>
              <tr><td className="py-2 px-4">Laboratory</td><td className="py-2 px-4">60</td><td className="py-2 px-4">Lab work/record 75% + model test 25%</td><td className="py-2 px-4">As reported</td></tr>
              <tr><td className="py-2 px-4">Integrated</td><td className="py-2 px-4">50</td><td className="py-2 px-4">Theory assessments → 25, lab → 25</td><td className="py-2 px-4">As reported</td></tr>
              <tr><td className="py-2 px-4">R2017 / R2013</td><td className="py-2 px-4">—</td><td className="py-2 px-4">Enter manually</td><td className="py-2 px-4">Unsupported</td></tr>
            </tbody>
          </table>
        </div>
      </Section>
      <Section title="Formula and worked example">
        <Formula>Converted internal = Σ (obtained ÷ maximum × weight)</Formula>
        <p>Theory example: Assessment I – test 45/60, assignment 36/40; Assessment II – test 50/60, assignment 38/40.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>45 ÷ 60 × 12 = 9; 36 ÷ 40 × 8 = 7.2; 50 ÷ 60 × 12 = 10; 38 ÷ 40 × 8 = 7.6</li>
          <li>Total = <b>33.8 / 40</b> (≈ 34). Same as (81 + 88) ÷ 200 × 40 = 33.8.</li>
        </ul>
      </Section>
      <Section title="How many internal marks do I need to pass?">
        <p>Passing depends on both internal and end-semester marks and on the minimums your regulation sets. Use the <Link href="/tool/anna-university-passing-marks-calculator" className={a}>Anna University passing marks calculator</Link> or the <Link href="/tool/end-sem-marks-needed-calculator" className={a}>end sem marks needed calculator</Link> once you know your internal mark.</p>
      </Section>
      <Section title="Limitations">
        <ul className="list-disc pl-5 space-y-1">
          <li>Reported patterns may differ from your college&apos;s implementation or later amendments.</li>
          <li>No attendance marks, bonus marks or moderation are applied.</li>
          <li>Rounding shown is to the nearest whole number; official rounding may differ.</li>
        </ul>
      </Section>
      <Section title="Related tools">
        <p>Convert grades with the <Link href="/tool/anna-university-gpa-calculator" className={a}>Anna University GPA calculator</Link> or use the general <Link href="/tool/internal-marks-calculator" className={a}>internal marks calculator</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[{ label: "Anna University, Chennai – official website (regulations and syllabi)", href: "https://www.annauniv.edu/" }]} />
    </ToolPageShell>
  );
}
