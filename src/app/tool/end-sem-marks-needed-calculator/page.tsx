import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import EndSemNeeded from "@/components/tools/marks/EndSemNeeded";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "end-sem-marks-needed-calculator";
const TITLE = "End Sem Marks Needed: Know Your Target Before the Exam";
const DESC = "End semester marks needed calculator: enter internal marks, weights and pass rules to find the minimum whole marks you need in the end-sem exam to pass or hit a target, with impossible / achieved detection and a scenario slider.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "End Sem Marks Needed Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Any university · Exam planner" description={DESC}
      intro={<p><b>End-sem marks needed = ceil((target % − internal contribution) ÷ external weight × end-sem maximum).</b> With 28/40 internals worth 40% and a 100-mark end-sem worth 60%, you need <b>54/100</b> for a 60% total – and at least 45/100 to pass if the end-sem minimum is 45% and the aggregate pass mark is 50%. Your university&apos;s pass rules are entered by you, not assumed.</p>}
      tool={<EndSemNeeded />}
      faqs={[
        { q: "How do I calculate the end sem marks needed to pass?", a: "Work out what your internals already contribute (obtained ÷ max × internal weight). Subtract that from the pass percentage, divide by the external weight and multiply by the end-sem maximum. Round up. Then compare with any separate end-sem minimum – you need the larger of the two." },
        { q: "What is the difference between aggregate and component passing?", a: "Aggregate passing means internal + external together must reach a percentage. Component passing means the end-sem paper alone must also reach a minimum. Many universities use both, so the tool checks them separately." },
        { q: "Why is the result rounded up?", a: "Exams award whole marks (usually). Rounding up guarantees the target; rounding down could leave you a fraction short." },
        { q: "What does 'Not reachable' mean?", a: "Even full marks in the end-sem would not reach your target. The tool shows the maximum total you can still achieve." },
        { q: "What does 'Already achieved' mean?", a: "Your internals alone already meet the target and there is no separate end-sem minimum. If there is a minimum, you still need that." },
        { q: "What weights should I use?", a: "Use your university's scheme – for example 30/70, 40/60 or 50/50. Enter the internal share; the external share is 100 minus it." },
        { q: "Can I plan several subjects?", a: "Yes. Add a subject for each course; each has its own marks, weights and rules." },
      ]}>
      <Note>This is a general calculator. It does not contain any university&apos;s official pass rules – enter the aggregate pass % and end-sem minimum from your own regulation. Grace marks, moderation and rounding policies are not applied.</Note>
      <Section title="How to find the marks you need in the end-sem exam">
        <Steps items={["Enter internal marks obtained and the internal maximum.", "Enter the end-sem maximum and the internal weight (external weight fills in automatically).", "Enter your target total %, the aggregate pass % and the end-sem minimum % (0 if none).", "Read the minimum to pass and the marks needed for your target.", "Drag the scenario slider to test any end-sem score.", "Add subjects, copy the summary or reset."]} />
      </Section>
      <Section title="The formula">
        <Formula>Internal contribution I = internal obtained ÷ internal max × internal weight<br />E for X% = ceil((X − I) ÷ (100 − internal weight) × end-sem max)<br />Pass E = max(E for aggregate pass %, ceil(end-sem min % × end-sem max))</Formula>
      </Section>
      <Section title="Worked examples (checked by hand)">
        <ul className="list-disc pl-5 space-y-2">
          <li><b>Normal case:</b> 28/40 internal, 40/60 weights, end-sem /100. I = 28. Target 60% → (32 ÷ 60) × 100 = 53.33 → <b>54</b>. Aggregate pass 50% → 36.67 → 37; end-sem minimum 45% → 45. Need <b>45</b> to pass.</li>
          <li><b>Low internals:</b> 18/40 → I = 18. Target 50% → 53.33 → <b>54</b>. Aggregate 40% → 36.67 → 37; end-sem minimum 40% → 40. Need <b>40</b> to pass.</li>
          <li><b>Impossible:</b> 5/40 → I = 5. Target 90% → 141.67 &gt; 100 → <b>not reachable</b>. Maximum total = 5 + 60 = 65%.</li>
        </ul>
      </Section>
      <Section title="Why can I pass the aggregate but still fail?">
        <p>If your university sets a separate end-sem minimum, strong internals cannot make up for a weak end-sem paper. In the first example, 37 would satisfy the 50% aggregate, but 45 is needed for the end-sem minimum – so 45 is the real pass mark.</p>
      </Section>
      <Section title="Limitations">
        <ul className="list-disc pl-5 space-y-1">
          <li>Assumes end-sem marks are whole numbers and your total is a straight weighted sum.</li>
          <li>Does not apply grace marks, relative grading, moderation or internal minimums.</li>
        </ul>
      </Section>
      <Section title="Related tools">
        <p>Work out internals first with the <Link href="/tool/internal-marks-calculator" className={a}>internal marks calculator</Link> or the <Link href="/tool/anna-university-internal-marks-calculator" className={a}>Anna University internal marks calculator</Link>; see university-specific rules in the <Link href="/tool/sppu-passing-marks-calculator" className={a}>SPPU</Link> and <Link href="/tool/ktu-passing-marks-calculator" className={a}>KTU</Link> passing marks calculators.</p>
      </Section>
      <Section title="Method and review">
        <p className="text-[13px] text-zinc-500">This tool uses only arithmetic on the values you enter, so there is no external source to cite. Prepared and reviewed by the Skillsha Editorial Team · Last reviewed December 2026.</p>
      </Section>
    </ToolPageShell>
  );
}
