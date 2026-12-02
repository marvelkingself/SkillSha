import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import LpuAttendanceCalculator from "@/components/tools/attendance/LpuAttendanceCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "lpu-attendance-calculator";
const TITLE = "LPU Attendance Calculator: Stay Above 75%";
const DESC = "Free LPU attendance calculator: see your current attendance %, how many classes you can still miss and how many you must attend in a row to reach 75% (target editable).";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "LPU Attendance Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="LPU · Attendance dashboard" description={DESC}
      intro={<p>Lovely Professional University students can use this dashboard to track attendance against a 75% target. Enter your delivered and attended classes to see your percentage, how many more classes you can miss, and how many you need to attend in a row if you’ve fallen behind. You can change the target.</p>}
      tool={<LpuAttendanceCalculator />}
      faqs={[
        { q: "How do I calculate my LPU attendance percentage?", a: "Attendance % = classes attended ÷ classes delivered × 100. For example, 64 of 90 classes = 71.11%." },
        { q: "How many classes can I miss in LPU and stay above 75%?", a: "Classes you can miss = ⌊attended ÷ 0.75 − delivered⌋. With 80 of 90 attended, ⌊106.67 − 90⌋ = 16 more classes." },
        { q: "How many classes do I need to reach 75%?", a: "Classes needed = ⌈(0.75 × delivered − attended) ÷ 0.25⌉, assuming you attend every upcoming class. For 64 of 90, ⌈(67.5 − 64) ÷ 0.25⌉ = 14 classes." },
        { q: "Does this tool follow official LPU attendance rules?", a: "It only does the attendance arithmetic. Required percentages, medical or duty-leave adjustments and any relaxations are decided by LPU and can change. Check the current rules on UMS or with your department." },
        { q: "What do the statuses mean?", a: "Safe Attendance means at least 5 percentage points above your target. Near Attendance Target means at or above the target but within 5 points of it. Below Attendance Target means under the target." },
      ]}>
      <Section title="How to use the LPU attendance calculator">
        <Steps items={[
          "Check your delivered and attended classes on LPU UMS, for one course or overall.",
          "Enter both numbers. Keep the target at 75% or change it.",
          "Read the gauge, your status and the tiles for missed classes, classes you can still miss and classes you must attend.",
          "Recalculate after each week to stay on track.",
        ]} />
      </Section>
      <Section title="Attendance formulas">
        <Formula>Attendance % = A ÷ D × 100</Formula>
        <Formula>Can miss = ⌊A ÷ t − D⌋     Must attend = ⌈(t·D − A) ÷ (1 − t)⌉</Formula>
        <p>A = attended, D = delivered, t = target as a fraction (0.75). The results assume no other classes are added while you miss or attend the ones counted.</p>
      </Section>
      <Section title="Worked example">
        <p>64 of 90 classes gives <b>71.11%</b> (Below Attendance Target). To reach 75% you need ⌈(67.5 − 64) ÷ 0.25⌉ = <b>14</b> classes in a row. Check: 78 ÷ 104 = 75%.</p>
        <Note>Skillsha is not affiliated with LPU. This calculator makes no claim about LPU’s official attendance requirements, exemptions or relaxation policies. Always confirm the current regulations with the university.</Note>
        <p>Studying at another university? Try the <Link href="/tool/jntua-attendance-calculator" className="text-brand-orange font-semibold hover:underline">JNTUA</Link> or <Link href="/tool/kl-university-attendance-calculator" className="text-brand-orange font-semibold hover:underline">KL University</Link> attendance calculators.</p>
      </Section>
    </ToolPageShell>
  );
}
