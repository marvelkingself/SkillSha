import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import InternalMarksCalculator from "@/components/tools/internal/InternalMarksCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "internal-marks-calculator";
const TITLE = "Internal Marks Calculator: Weighted Internals and Your Pass Target";
const DESC = "Free internal marks calculator: combine assignments, quizzes, mid-terms, attendance and practicals by weight, then see the final-exam marks you need to pass.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Internal Marks Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Any university · Configurable" description={DESC}
      intro={<p>Add each internal assessment with its maximum marks, your score and its weight. The calculator works out your weighted internal score and the <b>minimum marks you need in the final exam</b> to reach the pass target. It works for any college’s scheme.</p>}
      tool={<InternalMarksCalculator />}
      faqs={[
        { q: "How are weighted internal marks calculated?", a: "Each component’s score is turned into a fraction (obtained ÷ max), multiplied by its weight share, and then scaled to the internal maximum. Internal = Σ (obtained/max × weight/Σweights) × internal max." },
        { q: "Do my weights need to add up to 100?", a: "No. The calculator normalises the weights, so 20/10/50/10/10 and 2/1/5/1/1 give the same result." },
        { q: "How many marks do I need in the final exam?", a: "Needed = pass total − internal score, raised to any minimum the final exam itself requires, and rounded up to a whole mark. If that is more than the final exam’s maximum, the pass target cannot be reached." },
        { q: "Can I use this for Anna University, JNTU or VTU?", a: "Yes. Enter your university’s internal and final maximum marks and its pass rule. For Anna University specifically, the Anna University Passing Marks Calculator has presets." },
        { q: "What if I don’t know the weights?", a: "Ask your faculty or check the course plan or syllabus, which usually lists the internal assessment breakdown." },
      ]}>
      <Section title="How to use the internal marks calculator">
        <Steps items={[
          "Edit the component list: rename, add or remove assignments, quizzes, mid-terms, attendance, practicals or projects.",
          "For each one, enter the maximum marks, your marks and its weight %.",
          "Set what internals are out of (e.g. 40) and the final exam maximum (e.g. 60).",
          "Enter the pass rule as a percentage or as total marks, plus any minimum % required in the final exam itself.",
          "Read your weighted internal score, the marks needed in the final, the status and the breakdown.",
        ]} />
      </Section>
      <Section title="Formula">
        <Formula>Internal = Σ ( obtainedᵢ ÷ maxᵢ × wᵢ ÷ Σw ) × InternalMax</Formula>
        <Formula>Final needed = max( PassTotal − Internal , FinalMin , 0 )</Formula>
      </Section>
      <Section title="Worked example">
        <p>Assignments 8/10 (20%), quizzes 7/10 (10%), mid-term 34/50 (50%), attendance 4/5 (10%), practical 16/20 (10%), with internals out of 40:</p>
        <p>(0.8×0.2 + 0.7×0.1 + 0.68×0.5 + 0.8×0.1 + 0.8×0.1) × 40 = 0.73 × 40 = <b>29.2 / 40</b>. With a 40% pass rule on 100 marks, you need 40 − 29.2 = 10.8, so <b>11 / 60</b> in the final.</p>
        <Note>This is a planning tool. Your institution’s rounding and moderation rules may differ slightly.</Note>
      </Section>
    </ToolPageShell>
  );
}
