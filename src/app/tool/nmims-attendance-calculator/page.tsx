import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import UniAttendanceDashboard from "@/components/tools/attendance/UniAttendanceDashboard";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "nmims-attendance-calculator";
const TITLE = "NMIMS Attendance Calculator: Stay Above 80%";
const DESC = "NMIMS attendance calculator: see your current attendance, how many classes you can miss or must attend to stay above an 80% target (editable), with projections, shortage and a full breakdown.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "NMIMS Attendance Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="NMIMS · Attendance planner" description={DESC}
      intro={<p><b>To stay at or above 80%, you need attended ÷ total ≥ 0.80.</b> If you have attended 38 of 50 classes (76%), you must attend the next <b>10 classes in a row</b> to reach 80% (48 ÷ 60). Enter your numbers below. 80% is a default target that NMIMS students commonly quote; check your own school&apos;s student resource book, because rules can differ by school and programme.</p>}
      tool={<UniAttendanceDashboard uni="NMIMS" variant="gauge" defaultTarget={80}
        campuses={["Mumbai", "Navi Mumbai", "Bengaluru", "Hyderabad", "Indore", "Shirpur", "Chandigarh", "Dhule", "Other"]}
        programs={["MBA / PGDM", "B.Tech / MBA Tech", "BBA / B.Com", "Law", "Pharmacy", "Other"]} />}
      faqs={[
        { q: "What is the minimum attendance at NMIMS?", a: "Students commonly report 80% as the NMIMS minimum, which is why this tool uses 80% by default. Skillsha could not verify one university-wide figure from an official NMIMS document, so treat 80% as a target and confirm it in your school's student resource book." },
        { q: "How many classes can I miss and still stay above 80%?", a: "Can miss = floor((100 × attended − 80 × total) ÷ 80). With 80 attended out of 90, that is floor((8000 − 7200) ÷ 80) = 10 classes, giving 80 ÷ 100 = 80%." },
        { q: "How many classes do I need to attend to get back to 80%?", a: "Must attend = ceil((80 × total − 100 × attended) ÷ 20). With 38 of 50, that is ceil(200 ÷ 20) = 10 classes in a row." },
        { q: "Why does the calculator round to whole classes?", a: "You cannot attend part of a class. Classes needed are rounded up (so you definitely reach the target) and classes you can skip are rounded down (so you never drop below it)." },
        { q: "Is attendance calculated per subject or overall?", a: "That depends on your school's rules. Many students track each subject separately. Run the calculator once per subject if your school applies the limit subject-wise." },
        { q: "Do medical leaves count?", a: "Only if your school officially condones them. The calculator counts what you enter; if approved leave is added back as attended, include it in the attended figure." },
        { q: "Can I use a target other than 80%?", a: "Yes. Type any target from 1 to 100% – for example 75% or 85% – and every figure updates." },
      ]}>
      <Note>80% is used as a default target only. Skillsha could not open an official NMIMS document confirming a single university-wide rule (status: <b>as reported – confirm with your school</b>). Your school&apos;s student resource book and notices take precedence.</Note>
      <Section title="How do I use the NMIMS attendance calculator?">
        <Steps items={["Pick your campus and programme (these label the summary only).", "Enter total classes held and either classes attended or classes missed.", "Keep the 80% target or change it to the figure your school uses.", "Read the gauge: green means on track, amber is close, red is below target.", "Set a number of future classes to see your attendance if you attend all or miss all of them.", "Open the breakdown, then copy or reset."]} />
      </Section>
      <Section title="What formula does it use?">
        <Formula>Attendance % = attended ÷ total × 100<br />Must attend x = ceil((T × total − 100 × attended) ÷ (100 − T))<br />Can miss y = floor((100 × attended − T × total) ÷ T)</Formula>
        <p>T is your target percentage. These come from solving (attended + x) ÷ (total + x) ≥ T% and attended ÷ (total + y) ≥ T% for whole numbers.</p>
      </Section>
      <Section title="Worked examples at 80%">
        <ul className="list-disc pl-5 space-y-1">
          <li>38 of 50 attended = 76%. x = ceil((4000 − 3800) ÷ 20) = <b>10</b>. Check: 48 ÷ 60 = 80%.</li>
          <li>80 of 90 attended = 88.89%. y = floor((8000 − 7200) ÷ 80) = <b>10</b>. Check: 80 ÷ 100 = 80%.</li>
          <li>45 of 60 attended = 75%. Attend the next 10 → 55 ÷ 70 = 78.57%; miss the next 10 → 45 ÷ 70 = 64.29%.</li>
        </ul>
      </Section>
      <Section title="What happens if my attendance is below 80%?">
        <p>Consequences such as being barred from term-end exams depend on your school&apos;s rules. Use the &quot;must attend&quot; figure to plan recovery early – the further below target you are, the more consecutive classes you need, because each new class also adds to the total.</p>
      </Section>
      <Section title="Limitations">
        <ul className="list-disc pl-5 space-y-1">
          <li>It assumes every class has equal weight. Labs or double sessions counted differently will change the result.</li>
          <li>It does not know your school&apos;s condonation, medical-leave or debarment rules.</li>
          <li>Projections assume future classes are all attended or all missed.</li>
        </ul>
      </Section>
      <Section title="Related tools">
        <p>Track grades with the <Link href="/tool/nmims-cgpa-calculator" className={a}>NMIMS CGPA calculator</Link>, use the general <Link href="/tool/attendance-calculator" className={a}>attendance calculator</Link>, or compare with the <Link href="/tool/gitam-attendance-calculator" className={a}>GITAM attendance calculator</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[{ label: "SVKM's NMIMS – official website (check your school's student resource book for attendance rules)", href: "https://www.nmims.edu/" }]} />
    </ToolPageShell>
  );
}
