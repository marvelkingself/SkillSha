import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import InternalMarksPlanner from "@/components/tools/internal/InternalMarksPlanner";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "vtu-cie-marks-calculator";
const TITLE = "VTU CIE Marks Calculator";
const DESC = "Free VTU CIE marks calculator for 2022, 2021 and CBCS (2015–2018) schemes: enter IA tests and assignments, see the CIE total, the minimum-CIE check and the marks needed for your target.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "VTU CIE Marks Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Visvesvaraya Technological University" description={DESC}
      intro={<p>Continuous Internal Evaluation (CIE) at VTU is built from internal assessment (IA) tests and other components such as assignments and quizzes – and the split is different in the <b>2022</b>, <b>2021</b> and older <b>CBCS</b> schemes. This <b>VTU CIE marks calculator</b> loads the right structure for your scheme, checks the minimum CIE needed for eligibility and tells you what you still need for a target.</p>}
      tool={<InternalMarksPlanner university="vtu" />}
      faqs={[
        { q: "How is VTU CIE calculated in the 2022 scheme?", a: "For theory courses CIE is 50: IA tests scaled to 25 plus other components (assignments, quizzes, seminars) scaled to 25. You need at least 40% of CIE (20/50) to be eligible for the SEE." },
        { q: "What is the minimum CIE in VTU?", a: "40% of the CIE maximum: 20 out of 50 in the 2021 and 2022 schemes, and 16 out of 40 in the CBCS (2015/2017/2018) schemes." },
        { q: "How were IA marks counted in the 2018 scheme?", a: "CIE was 40: the average of the best two of three IA tests (out of 30) plus 10 marks for assignments." },
        { q: "Do integrated (IPCC) and lab courses use the same split?", a: "No. Integrated professional core courses and labs have different CIE components. Choose Custom and enter the weights from your scheme document." },
        { q: "Is the 2021 preset verified?", a: "Only partly – the 50-mark total and 40% minimum are standard, but the exact test/assignment split varies by course, so the preset is labelled unverified and fully editable." },
      ]}>
      <Section title="How to use the VTU CIE marks calculator">
        <Steps items={["Select your scheme: 2022, 2021 or CBCS 2015/2017/2018 (or Custom).", "Enter your IA test scores (choose average or best two) and assignment/quiz marks.", "Watch the eligibility badge – it compares your CIE with the minimum for the scheme.", "Enter a target CIE to see how many marks you need in the tests or assignments still to come."]} />
      </Section>
      <Section title="VTU CIE pattern by scheme">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-[14px] text-left">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-2.5 px-4">Scheme</th><th className="py-2.5 px-4">IA tests</th><th className="py-2.5 px-4">Other components</th><th className="py-2.5 px-4">CIE max</th><th className="py-2.5 px-4">Minimum</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              <tr><td className="py-2 px-4">2022 (theory)</td><td className="py-2 px-4">scaled to 25</td><td className="py-2 px-4">25</td><td className="py-2 px-4">50</td><td className="py-2 px-4">20</td></tr>
              <tr><td className="py-2 px-4">2021 (theory) – unverified split</td><td className="py-2 px-4">avg of 3, scaled to 30</td><td className="py-2 px-4">20</td><td className="py-2 px-4">50</td><td className="py-2 px-4">20</td></tr>
              <tr><td className="py-2 px-4">CBCS 2015/17/18</td><td className="py-2 px-4">best 2 of 3 → 30</td><td className="py-2 px-4">10</td><td className="py-2 px-4">40</td><td className="py-2 px-4">16</td></tr>
            </tbody>
          </table>
        </div>
        <Note>Always confirm the CIE scheme printed in your course syllabus; VTU publishes course-specific evaluation patterns, especially for integrated and laboratory courses.</Note>
      </Section>
      <Section title="Formula">
        <Formula>Test component = (average of counted tests ÷ test max) × weight</Formula>
        <Formula>CIE = test component + Σ other components;   eligible if CIE ≥ 40% of CIE max</Formula>
      </Section>
      <Section title="Worked example (2022 scheme)">
        <p>IA tests 18 and 21 out of 25 → average 19.5 → 19.5/25 × 25 = 19.5. Assignments/quizzes 22/25 → 22. <b>CIE = 41.5 / 50</b> – comfortably above the 20-mark minimum.</p>
        <p>After results, convert your CGPA with the <Link href="/tool/vtu-cgpa-to-percentage-calculator" className="text-brand-orange font-semibold hover:underline">VTU CGPA to Percentage Calculator</Link>.</p>
      </Section>
      <Section title="Benefits">
        <p>Scheme presets, a minimum-CIE eligibility check, target planning and a visual breakdown. Skillsha is independent of VTU; marks on the VTU portal are final.</p>
      </Section>
    </ToolPageShell>
  );
}
