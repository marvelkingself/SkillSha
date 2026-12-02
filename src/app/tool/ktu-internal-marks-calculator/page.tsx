import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import InternalMarksPlanner from "@/components/tools/internal/InternalMarksPlanner";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "ktu-internal-marks-calculator";
const TITLE = "KTU Internal Marks Calculator";
const DESC = "Free KTU internal marks (CIE) calculator for 2019 and 2024 schemes: add attendance, assignments and series tests, see component-wise marks, total sessional marks and what you need for your target.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "KTU Internal Marks Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="APJ Abdul Kalam Technological University" description={DESC}
      intro={<p>Your KTU internal (CIE or sessional) marks come from several components, and the split depends on the scheme and the course type. This <b>KTU internal marks calculator</b> starts from the correct preset – <b>2019 theory (50)</b>, <b>2019 lab (75)</b> or <b>2024 theory (40)</b> – and lets you enter attendance, assignment and series-test marks to see your total and the marks still needed for a target.</p>}
      tool={<InternalMarksPlanner university="ktu" />}
      faqs={[
        { q: "How are KTU internal marks calculated in the 2019 scheme?", a: "For theory courses CIE is 50: attendance 10, continuous assessment (assignments/course project) 15 and internal series tests 25. Test marks are averaged and scaled to 25." },
        { q: "What is the KTU 2019 lab internal split?", a: "Practical courses have CIE 75: attendance 15, continuous evaluation 30 and an internal test 30." },
        { q: "What changed in the KTU 2024 scheme?", a: "Theory CIE was reported as 40 – attendance 5, assignment/micro-project 15 and internal examinations 20. We mark this preset as unverified; check your course syllabus and edit weights if needed." },
        { q: "How are KTU attendance marks given?", a: "Colleges award attendance marks in bands based on attendance percentage. The calculator uses a proportional estimate (attendance % × weight); replace it with your actual attendance mark if your college uses bands." },
        { q: "Is there a minimum internal mark to pass KTU?", a: "Under the 2019 scheme there is no separate CIE minimum for theory – you need at least 40% in the ESE and 50% overall. Use the KTU Passing Marks Calculator to check." },
      ]}>
      <Section title="How to use the KTU internal marks calculator">
        <Steps items={["Pick your scheme and course type (2019 theory, 2019 lab or 2024 theory) – or Custom.", "Enter your subject code if you like, then marks for each component (attendance as a percentage).", "Enter each series-test score and its maximum; choose average or best-2 if your teacher uses that.", "Set a target CIE mark to see how much you need in the components you have not done yet."]} />
      </Section>
      <Section title="KTU CIE structure by scheme">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-[14px] text-left">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-2.5 px-4">Scheme / course</th><th className="py-2.5 px-4">Attendance</th><th className="py-2.5 px-4">Assignment / CA</th><th className="py-2.5 px-4">Tests</th><th className="py-2.5 px-4">CIE total</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              <tr><td className="py-2 px-4">2019 theory</td><td className="py-2 px-4">10</td><td className="py-2 px-4">15</td><td className="py-2 px-4">25</td><td className="py-2 px-4 font-bold">50</td></tr>
              <tr><td className="py-2 px-4">2019 lab</td><td className="py-2 px-4">15</td><td className="py-2 px-4">30</td><td className="py-2 px-4">30</td><td className="py-2 px-4 font-bold">75</td></tr>
              <tr><td className="py-2 px-4">2024 theory (unverified)</td><td className="py-2 px-4">5</td><td className="py-2 px-4">15</td><td className="py-2 px-4">20</td><td className="py-2 px-4 font-bold">40</td></tr>
            </tbody>
          </table>
        </div>
        <Note>Some courses (projects, seminars, integrated or elective courses) have their own CIE pattern. Choose Custom and enter the weights from your syllabus.</Note>
      </Section>
      <Section title="Formula">
        <Formula>Component marks = (obtained ÷ maximum) × weight</Formula>
        <Formula>Tests = average of test scores ÷ test maximum × weight</Formula>
        <Formula>CIE = Σ component marks</Formula>
      </Section>
      <Section title="Worked example (2019 theory)">
        <p>Attendance 90% → 0.9 × 10 = 9. Assignment 13/15 → 13. Series tests 38 and 42 out of 50 → average 40 → 40/50 × 25 = 20. <b>CIE = 9 + 13 + 20 = 42 / 50</b>.</p>
        <p>Next, find the minimum end-semester score with the <Link href="/tool/ktu-passing-marks-calculator" className="text-brand-orange font-semibold hover:underline">KTU Passing Marks Calculator</Link>, or convert your final CGPA with the <Link href="/tool/ktu-cgpa-to-percentage-calculator" className="text-brand-orange font-semibold hover:underline">KTU CGPA to Percentage Calculator</Link>.</p>
      </Section>
      <Section title="Benefits">
        <p>Scheme-aware presets, editable weights, a colour-coded breakdown and a target planner. Skillsha is not affiliated with KTU; the marks uploaded by your college are final.</p>
      </Section>
    </ToolPageShell>
  );
}
