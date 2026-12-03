import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import ProjectionAttendance from "@/components/tools/attendance/ProjectionAttendance";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "amity-attendance-calculator";
const TITLE = "Amity Attendance Calculator: Stay Above 75%";
const DESC = "Amity attendance calculator: find your attendance percentage, how many classes you need to reach 75%, how many you can miss, your shortage and a projection to the end of the term.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Amity Attendance Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Amity University · Attendance" description={DESC}
      intro={<p><b>Attendance percentage = classes attended ÷ classes conducted × 100.</b> If you are below 75%, you need to attend (0.75 × conducted − attended) ÷ 0.25 more classes in a row to get back to 75%. Enter your numbers below to see your current Amity attendance, the classes you need, how many you can safely miss and where you will finish the term. The target defaults to 75% but you can change it to match your programme.</p>}
      tool={<ProjectionAttendance college="Amity" defaultTarget={75} />}
      faqs={[
        { q: "How do I calculate my attendance percentage?", a: "Divide the classes you attended by the classes conducted and multiply by 100. For example, 42 attended out of 60 conducted is 42 ÷ 60 × 100 = 70%." },
        { q: "How many classes do I need to attend to reach 75%?", a: "Use (0.75 × T − A) ÷ 0.25, rounded up, where T is classes conducted and A is classes attended. With 42 of 60, you need (45 − 42) ÷ 0.25 = 12 more classes in a row." },
        { q: "How many classes can I miss and stay above 75%?", a: "Use (A − 0.75 × T) ÷ 0.75, rounded down. With 50 of 60 attended you can miss (50 − 45) ÷ 0.75 = 6.67, so 6 classes." },
        { q: "Is 75% attendance compulsory at every Amity campus?", a: "75% is a widely used minimum and is the default here, but rules can differ by programme, campus and academic session, and some courses count attendance per subject. Check your programme's ordinance or ask your department, and change the target if needed." },
        { q: "Does the calculator include medical leave?", a: "No. Enter only the classes counted as attended in your records. Whether medical or duty leave is condoned depends on your university's rules and approval process." },
      ]}>
      <Note>Amity&apos;s attendance rules may vary by programme, campus and academic session. 75% is used as the default because it is the common minimum – it is not presented as a universal rule. Always follow your official attendance policy.</Note>
      <Section title="How do I use the Amity attendance calculator?">
        <Steps items={["Enter the total classes conducted so far and the classes you attended.", "Keep the target at 75% or change it to your programme's requirement.", "Read your current percentage, the classes needed to reach the target, the classes you can miss, and your shortage.", "Optionally enter the classes left this term and move the slider to plan how many you will attend."]} />
      </Section>
      <Section title="Attendance formulas">
        <Formula>Attendance % = attended ÷ conducted × 100</Formula>
        <Formula>Classes needed = ⌈(t × conducted − attended) ÷ (1 − t)⌉   (t = 0.75 for 75%)</Formula>
        <Formula>Classes you can miss = ⌊(attended − t × conducted) ÷ t⌋</Formula>
        <Formula>Shortage today = ⌈t × conducted − attended⌉ classes</Formula>
        <p>The “classes needed” figure assumes you attend every class from now on. The projection chart shows the best case (attend all remaining classes), worst case (miss all) and your own plan.</p>
      </Section>
      <Section title="Worked example">
        <p>An Amity student has attended 42 of 60 classes: 42 ÷ 60 = <b>70%</b>. To reach 75% they need ⌈(0.75 × 60 − 42) ÷ 0.25⌉ = ⌈3 ÷ 0.25⌉ = <b>12</b> consecutive classes (54 of 72 = 75%). Today they are 3 classes short. If 30 classes remain in the term, attending at least 26 of them (68 of 90 = 75.6%) keeps the final figure at 75% or above.</p>
      </Section>
      <Section title="Related tools">
        <p>Track attendance subject by subject with the <Link href="/tool/aktu-attendance-calculator" className={a}>subject-wise attendance calculator</Link>, or work out your grades with the <Link href="/tool/gpa-calculator" className={a}>GPA Calculator</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[
        { label: "Amity University – official website (programme rules and ordinances)", href: "https://www.amity.edu/" },
      ]} />
    </ToolPageShell>
  );
}
