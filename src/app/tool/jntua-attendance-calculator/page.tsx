import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import JntuaAttendanceCalculator from "@/components/tools/attendance/JntuaAttendanceCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "jntua-attendance-calculator";
const TITLE = "JNTUA Attendance Calculator: Stay Above 75%";
const DESC = "Free JNTUA attendance calculator: enter classes conducted and attended to see your %, how many classes you must attend to reach 75%, and how many you can still miss.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "JNTUA Attendance Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="JNTUA · 75% target" description={DESC}
      intro={<p>Check where your attendance stands at Jawaharlal Nehru Technological University Anantapur or its affiliated colleges. You’ll see your current percentage, how many classes in a row you need to reach 75%, and how many you can miss and still stay above it. The target is editable.</p>}
      tool={<JntuaAttendanceCalculator />}
      faqs={[
        { q: "How do I calculate my attendance percentage?", a: "Attendance % = classes attended ÷ classes conducted × 100. For example, 84 of 120 classes = 70%." },
        { q: "How many classes do I need to attend to reach 75%?", a: "Classes needed = ⌈(0.75 × conducted − attended) ÷ 0.25⌉, assuming you attend every upcoming class. For 84 of 120, that is ⌈(90 − 84) ÷ 0.25⌉ = 24 classes in a row." },
        { q: "How many classes can I miss and stay above 75%?", a: "Classes you can miss = ⌊attended ÷ 0.75 − conducted⌋. With 100 of 120 attended, ⌊133.33 − 120⌋ = 13 classes." },
        { q: "What do Safe, Near Target and Below Target mean?", a: "Safe means at least 5 percentage points above your target. Near Target means at or above the target but within 5 points of it. Below Target means under the target." },
        { q: "Does this tool tell me about condonation?", a: "No. Condonation and eligibility rules are set by JNTUA and your college, and they can change. This tool only does the attendance arithmetic. Check the current regulation or your college office for eligibility." },
      ]}>
      <Section title="How to use the JNTUA attendance calculator">
        <Steps items={[
          "Enter the total classes conducted so far (from your college portal or attendance register).",
          "Enter how many of those classes you attended.",
          "Keep the target at 75% or change it if your college uses a different figure for a subject.",
          "Read your status, the classes you need to attend or can miss, and the breakdown.",
        ]} />
      </Section>
      <Section title="Attendance formulas used">
        <Formula>Attendance % = A ÷ T × 100</Formula>
        <Formula>Classes to attend (in a row) = ⌈(t·T − A) ÷ (1 − t)⌉</Formula>
        <Formula>Classes you can miss = ⌊A ÷ t − T⌋</Formula>
        <p>A = classes attended, T = classes conducted, t = target as a fraction (0.75 for 75%). The results assume each future class counts once and that no other classes are added in between.</p>
      </Section>
      <Section title="Worked example">
        <p>You attended 84 out of 120 classes, so your attendance is <b>70%</b> (Below Target). To reach 75% you need ⌈(90 − 84) ÷ 0.25⌉ = <b>24</b> more classes without a break. Check: 108 ÷ 144 = 75%.</p>
        <Note>This calculator does not decide exam eligibility. JNTUA regulations and your college’s attendance records are final.</Note>
        <p>Studying at KL University? Try our <Link href="/tool/kl-university-attendance-calculator" className="text-brand-orange font-semibold hover:underline">KL University Attendance Calculator</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
