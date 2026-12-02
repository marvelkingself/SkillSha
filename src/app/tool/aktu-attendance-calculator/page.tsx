import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import SubjectAttendanceCalculator from "@/components/tools/attendance/SubjectAttendanceCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "aktu-attendance-calculator";
const TITLE = "AKTU Attendance Calculator: Stay Above 75%";
const DESC = "Free AKTU attendance calculator: track attendance subject-wise and overall, see safe / near-target / below-target status, classes you can miss and classes you must attend to reach 75%.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "AKTU Attendance Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="AKTU · 75% default target" description={DESC}
      intro={<p>AKTU-affiliated colleges generally expect at least <b>75%</b> attendance. Because a shortage in a single subject can matter, this <b>AKTU attendance calculator</b> tracks each subject separately and also shows your overall attendance. For every subject you see whether you are safe, near the target or below it – and exactly how many classes to attend or how many you can still miss.</p>}
      tool={<SubjectAttendanceCalculator defaultTarget={75} />}
      faqs={[
        { q: "How is AKTU attendance percentage calculated?", a: "Attendance % = classes attended ÷ classes held × 100, per subject or overall." },
        { q: "How many classes must I attend to reach 75%?", a: "x = ⌈(0.75 × held − attended) ÷ 0.25⌉ classes in a row. With 29 of 42, x = ⌈(31.5 − 29) ÷ 0.25⌉ = 10." },
        { q: "How many classes can I miss at 75%?", a: "y = ⌊attended ÷ 0.75 − held⌋. With 40 of 48 you can miss ⌊53.33 − 48⌋ = 5 classes." },
        { q: "Is 75% compulsory in AKTU?", a: "AKTU ordinances and college rules commonly require 75% (with possible condonation in special cases). Rules can vary by college and programme, so the target is editable – confirm with your college." },
        { q: "Should I check attendance subject-wise?", a: "Yes. Many colleges apply the requirement per subject, so a good overall average can hide a shortage in one subject." },
      ]}>
      <Section title="How to use the AKTU attendance calculator">
        <Steps items={["Add each subject with classes held and classes attended (from your college ERP).", "Keep the target at 75% or change it to your college’s rule.", "Check each subject’s status and the overall attendance bar.", "Use “Attend next” or “Can miss” to plan the rest of the semester."]} />
      </Section>
      <Section title="Formulas used">
        <Formula>Attendance % = attended ÷ held × 100</Formula>
        <Formula>To reach target: x = ⌈(t × held − attended) ÷ (1 − t)⌉</Formula>
        <Formula>Can miss: y = ⌊attended ÷ t − held⌋</Formula>
      </Section>
      <Section title="Worked example">
        <p>Engineering Maths 40/48 = 83.3% (safe, can miss 5); Data Structures 29/42 = 69.0% (below – attend the next 10); Digital Electronics 31/40 = 77.5% (near target, can miss 1). Overall 100/130 = 76.9%, which looks fine – but Data Structures still needs attention.</p>
        <Note>Status bands: safe = 5+ points above the target; near target = within 5 points above; below target = under the target.</Note>
        <p>Next: work out grades with the <Link href="/tool/aktu-cgpa-calculator" className="text-brand-orange font-semibold hover:underline">AKTU CGPA Calculator</Link>.</p>
      </Section>
      <Section title="Benefits">
        <p>Subject-wise tracking, clear status colours and exact class counts, all calculated in your browser. Skillsha is not affiliated with AKTU; your college’s records are official.</p>
      </Section>
    </ToolPageShell>
  );
}
