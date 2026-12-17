import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import UniAttendanceDashboard from "@/components/tools/attendance/UniAttendanceDashboard";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "gitam-attendance-calculator";
const TITLE = "GITAM Attendance Calculator: Stay Above 75%";
const DESC = "GITAM attendance calculator: find your attendance percentage, classes you can bunk or must attend to stay above a 75% target (editable), with future projections and shortage for Visakhapatnam, Hyderabad and Bengaluru.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "GITAM Attendance Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="GITAM (Deemed to be University)" description={DESC}
      intro={<p><b>At a 75% target, every 3 classes attended &quot;earn&quot; you 1 class you can miss.</b> If you have attended 40 of 60 classes (66.67%), you need <b>20 more classes in a row</b> to reach 75% (60 ÷ 80). 75% is the default target widely quoted by GITAM students; confirm the rule for your programme with GITAM.</p>}
      tool={<UniAttendanceDashboard uni="GITAM" variant="bar" defaultTarget={75}
        campuses={["Visakhapatnam", "Hyderabad", "Bengaluru", "Other"]}
        programs={["B.Tech", "BBA / MBA", "B.Sc / M.Sc", "B.Pharm", "Law", "Other"]} />}
      faqs={[
        { q: "What is the attendance requirement at GITAM?", a: "75% is the figure students commonly report, so it is the default here. Skillsha could not open an official GITAM document confirming it for every programme, so treat it as a target and confirm with your school." },
        { q: "How many classes can I bunk at GITAM with 75%?", a: "Can miss = floor((100 × attended − 75 × total) ÷ 75). With 36 attended out of 40, floor((3600 − 3000) ÷ 75) = 8 classes, leaving 36 ÷ 48 = 75%." },
        { q: "How do I get from 66% back to 75%?", a: "Must attend = ceil((75 × total − 100 × attended) ÷ 25). With 40 of 60, that is ceil(500 ÷ 25) = 20 consecutive classes." },
        { q: "Why are the results whole numbers?", a: "Classes are counted whole. Classes needed are rounded up and classes you can skip are rounded down, so following the result never drops you below the target." },
        { q: "Should I calculate per subject?", a: "If your school checks attendance course-wise, yes – enter each course separately. The tool works for any single set of classes." },
        { q: "Can I change the 75% target?", a: "Yes, enter any target. This is useful if your programme uses a different figure or you want a safety buffer such as 80%." },
        { q: "Does it work for lab sessions?", a: "Yes, provided you count each lab the way your attendance portal does. If a lab counts as two periods, enter it as two." },
      ]}>
      <Note>The 75% figure is a default target (<b>as reported – confirm with GITAM</b>). Skillsha did not find an official GITAM page stating it for all programmes. Official GITAM regulations and notices take precedence.</Note>
      <Section title="Steps to check your GITAM attendance">
        <Steps items={["Choose your campus and programme for the summary.", "Enter total classes and classes attended – or switch to classes missed.", "Keep 75% or type your own target.", "Read the bar: the blue tick is your target.", "Enter future classes to project best and worst cases.", "Copy the summary or reset."]} />
      </Section>
      <Section title="The 75% attendance formula">
        <Formula>Must attend x = ceil((75 × total − 100 × attended) ÷ 25)<br />Can miss y = floor((100 × attended − 75 × total) ÷ 75)</Formula>
        <p>At 75%, recovering is slow: each consecutive class you attend lifts you by only a fraction of a percent once the total is large, so act early.</p>
      </Section>
      <Section title="Worked examples">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-[14px] text-left">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-2.5 px-4">Attended / total</th><th className="py-2.5 px-4">Current</th><th className="py-2.5 px-4">Result at 75%</th><th className="py-2.5 px-4">Check</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              <tr><td className="py-2 px-4">40 / 60</td><td className="py-2 px-4">66.67%</td><td className="py-2 px-4">Attend 20</td><td className="py-2 px-4">60 ÷ 80 = 75%</td></tr>
              <tr><td className="py-2 px-4">36 / 40</td><td className="py-2 px-4">90%</td><td className="py-2 px-4">Miss 8</td><td className="py-2 px-4">36 ÷ 48 = 75%</td></tr>
              <tr><td className="py-2 px-4">30 / 40</td><td className="py-2 px-4">75%</td><td className="py-2 px-4">Miss 0</td><td className="py-2 px-4">30 ÷ 41 = 73.17% if you miss one</td></tr>
            </tbody>
          </table>
        </div>
      </Section>
      <Section title="Is 75% enough to be safe?">
        <p>Sitting exactly at 75% leaves no margin – one absence drops you below. Many students aim for a buffer of a few percent. Set the target to 78% or 80% to see how much room that leaves.</p>
      </Section>
      <Section title="Limitations">
        <ul className="list-disc pl-5 space-y-1">
          <li>Does not apply GITAM condonation, medical or event-leave rules.</li>
          <li>Assumes equal weight per class and that future classes are all attended or all missed.</li>
        </ul>
      </Section>
      <Section title="Related tools">
        <p>Calculate grades with the <Link href="/tool/gitam-cgpa-calculator" className={a}>GITAM CGPA calculator</Link>, try the <Link href="/tool/attendance-calculator" className={a}>general attendance calculator</Link> or the <Link href="/tool/nmims-attendance-calculator" className={a}>NMIMS attendance calculator</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[{ label: "GITAM (Deemed to be University) – official website", href: "https://www.gitam.edu/" }]} />
    </ToolPageShell>
  );
}
