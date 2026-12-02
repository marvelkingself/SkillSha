import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import RingAttendanceCalculator from "@/components/tools/attendance/RingAttendanceCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "sathyabama-attendance-calculator";
const TITLE = "Sathyabama Attendance Calculator: Stay Above 80%";
const DESC = "Free Sathyabama attendance calculator: see your attendance %, missed classes, how many classes you can still skip and how many you must attend to reach 80% (editable), with a what-if planner.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Sathyabama Attendance Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Sathyabama · 80% default target" description={DESC}
      intro={<p>Sathyabama students are commonly expected to keep attendance at <b>80%</b> or more. This <b>Sathyabama attendance calculator</b> shows your current percentage on a ring gauge, how many classes you can still miss, how many you must attend in a row to get back above the target, and a what-if slider to plan the coming weeks. The 80% target is just a default – change it to whatever your department requires.</p>}
      tool={<RingAttendanceCalculator defaultTarget={80} college="Sathyabama" />}
      faqs={[
        { q: "How do I calculate my Sathyabama attendance percentage?", a: "Attendance % = classes attended ÷ classes conducted × 100. For example 70 ÷ 90 × 100 = 77.78%." },
        { q: "How many classes do I need to attend to reach 80%?", a: "Solve (attended + x) ÷ (conducted + x) ≥ 0.8. With 70 of 90, x = ⌈(0.8 × 90 − 70) ÷ 0.2⌉ = 10 consecutive classes." },
        { q: "How many classes can I miss and stay above 80%?", a: "Solve attended ÷ (conducted + y) ≥ 0.8, so y = ⌊attended ÷ 0.8 − conducted⌋. With 76 of 90, you can miss 5 more." },
        { q: "Is 80% the official Sathyabama rule?", a: "Attendance requirements are set by the institute and may vary by programme or year, and condonation rules may apply. Treat 80% as a default and confirm with your department; the target is editable." },
        { q: "Does the calculator count lab hours separately?", a: "Enter whatever your attendance portal counts. If labs and theory are tracked separately, run the calculator for each." },
      ]}>
      <Section title="How to use the Sathyabama attendance calculator">
        <Steps items={["Enter the total classes conducted so far and the classes you attended (from the student portal).", "Keep the target at 80% or set your department’s requirement.", "Read the status: safe, near target or below target, with classes you can miss or must attend.", "Drag the what-if slider to see your attendance after attending or missing the next few classes."]} />
      </Section>
      <Section title="Attendance formulas">
        <Formula>Attendance % = attended ÷ conducted × 100</Formula>
        <Formula>Classes to attend x = ⌈(t × conducted − attended) ÷ (1 − t)⌉</Formula>
        <Formula>Classes you can miss y = ⌊attended ÷ t − conducted⌋   (t = target ÷ 100)</Formula>
      </Section>
      <Section title="Worked example">
        <p>You attended 70 of 90 classes: 77.78% – below 80%. To recover you need ⌈(72 − 70) ÷ 0.2⌉ = <b>10</b> classes in a row: 80 ÷ 100 = 80%. If instead you had 78 of 90 (86.67%), you could miss ⌊78 ÷ 0.8 − 90⌋ = <b>7</b> classes and still be at 80.4%.</p>
        <Note>Status bands: <b>safe</b> = 5 or more points above the target, <b>near target</b> = 0–5 points above, <b>below target</b> = under the target.</Note>
        <p>Also try the <Link href="/tool/sathyabama-cgpa-calculator" className="text-brand-orange font-semibold hover:underline">Sathyabama CGPA Calculator</Link>.</p>
      </Section>
      <Section title="Benefits">
        <p>Plan leave without guesswork, catch a shortfall early and avoid detention. Skillsha is independent of Sathyabama Institute of Science and Technology; the institute’s attendance record is official.</p>
      </Section>
    </ToolPageShell>
  );
}
