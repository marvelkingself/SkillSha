import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import AttendanceCalculator from "@/components/tools/attendance/AttendanceCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "attendance-calculator";
const TITLE = "Attendance Calculator: How Many Classes Can You Miss?";
const DESC = "Free attendance calculator: enter classes held and attended to see your percentage, how many classes you can miss, how many you must attend to reach 75% or any target, your shortage and what-if projections.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Attendance Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="College · Attendance" description={DESC}
      intro={<p><b>Classes you can miss = ⌊attended ÷ target − total⌋. Classes you must attend = ⌈(target × total − attended) ÷ (1 − target)⌉.</b> With 60 of 75 classes attended (80%) and a 75% target, you can miss 5 more classes. Enter your own numbers below – the target defaults to 75% but you can set any value your college uses.</p>}
      tool={<AttendanceCalculator />}
      faqs={[
        { q: "How many classes can I miss and stay at 75%?", a: "Divide classes attended by 0.75, subtract total classes, and round down. With 60 of 75 attended: 60 ÷ 0.75 − 75 = 5, so you can miss 5 classes (60/80 = 75%)." },
        { q: "How many classes do I need to attend to reach 75%?", a: "Use (0.75 × total − attended) ÷ 0.25 and round up. With 50 of 80: (60 − 50) ÷ 0.25 = 40, so you must attend the next 40 classes in a row (90/120 = 75%)." },
        { q: "Why does the calculator round down for classes I can miss?", a: "You can only miss whole classes. Rounding up would push you below the target, so the safe answer is always rounded down. Classes needed are rounded up for the same reason." },
        { q: "What is attendance shortage?", a: "Shortage is how many more attended classes you would need today, without any new classes being held, to be at the target: ⌈target × total − attended⌉." },
        { q: "Is 75% attendance compulsory everywhere?", a: "No universal rule applies. 75% is common in Indian universities, but some programmes use 65%, 80% or 85%, and some count attendance subject-wise. Check your university's ordinance and set the target accordingly." },
      ]}>
      <Note>This calculator works on one combined count. If your college applies the rule per subject, run it separately for each subject or use the <Link href="/tool/aktu-attendance-calculator" className={a}>subject-wise attendance calculator</Link>. Medical or duty leave is only counted if your college condones it.</Note>
      <Section title="How do I use the attendance calculator?">
        <Steps items={["Enter the total classes held so far.", "Enter the classes you attended.", "Pick a target (75% by default) or type your own.", "Read how many classes you can miss, must attend, and your shortage.", "Use What if…? to see your percentage after attending or missing upcoming classes, then copy or reset."]} />
      </Section>
      <Section title="What are the attendance formulas?">
        <Formula>Attendance % = attended ÷ total × 100</Formula>
        <Formula>Can miss = ⌊attended ÷ t − total⌋   (t = 0.75 for 75%)</Formula>
        <Formula>Must attend = ⌈(t × total − attended) ÷ (1 − t)⌉</Formula>
        <Formula>Projection = (attended + a) ÷ (total + a + m) × 100</Formula>
        <p>⌊ ⌋ means round down and ⌈ ⌉ means round up. Both directions keep you on the safe side of the target because classes only come in whole numbers.</p>
      </Section>
      <Section title="Worked examples">
        <p><b>Above target:</b> 60 of 75 = 80%. Can miss ⌊60 ÷ 0.75 − 75⌋ = ⌊5⌋ = 5. After missing 5: 60/80 = 75%.</p>
        <p><b>Below target:</b> 50 of 80 = 62.5%. Must attend ⌈(60 − 50) ÷ 0.25⌉ = 40. Shortage today = ⌈60 − 50⌉ = 10 classes.</p>
        <p><b>Custom target 85%:</b> 70 of 80 = 87.5%. Can miss ⌊70 ÷ 0.85 − 80⌋ = ⌊2.35⌋ = 2.</p>
      </Section>
      <Section title="Related tools">
        <p>University-specific versions: <Link href="/tool/amity-attendance-calculator" className={a}>Amity</Link>, <Link href="/tool/lpu-attendance-calculator" className={a}>LPU</Link>, <Link href="/tool/kl-university-attendance-calculator" className={a}>KL University</Link>, <Link href="/tool/jntua-attendance-calculator" className={a}>JNTUA</Link> and <Link href="/tool/sathyabama-attendance-calculator" className={a}>Sathyabama</Link>. Also see the <Link href="/tool/cgpa-calculator" className={a}>CGPA calculator</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
