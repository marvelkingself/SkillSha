import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import SrmAttendance from "@/components/tools/attendance/SrmAttendance";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "srm-attendance-calculator";
const TITLE = "SRM Attendance Calculator: Stay Above 75%";
const DESC = "SRM attendance calculator: enter classes conducted and attended or missed to see your percentage, how many classes you can miss, how many you must attend to reach 75% or your own target, and projections.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "SRM Attendance Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="SRMIST · Attendance" description={DESC}
      intro={<p><b>SRM attendance % = classes attended ÷ classes conducted × 100. To stay at 75%, you can miss ⌊attended ÷ 0.75 − conducted⌋ more classes; if you are below, you must attend ⌈(0.75 × conducted − attended) ÷ 0.25⌉ classes in a row.</b> With 70 of 90 classes attended (77.78%) you can miss 3 more. The 75% target is this calculator&apos;s default – enter the figure in your own SRM regulations if it differs.</p>}
      tool={<SrmAttendance />}
      faqs={[
        { q: "How many classes can I miss in SRM and stay above 75%?", a: "Divide classes attended by 0.75, subtract classes conducted and round down. With 70 of 90: 70 ÷ 0.75 − 90 = 3.33, so 3 classes (70/93 = 75.27%)." },
        { q: "How many classes must I attend to reach 75% in SRM?", a: "Use (0.75 × conducted − attended) ÷ 0.25 and round up. With 60 of 90: (67.5 − 60) ÷ 0.25 = 30, so you must attend the next 30 classes in a row (90/120 = 75%)." },
        { q: "Is 75% attendance mandatory at every SRM campus?", a: "75% is used here only as a calculator default. Attendance requirements, condonation and exam eligibility are set by the regulations of your institution and programme. SRMIST campuses follow SRMIST regulations, while SRM University AP and SRM University Sikkim are separate universities with their own rules." },
        { q: "Is SRM attendance counted per subject?", a: "Many universities apply the requirement course by course. If yours does, calculate each subject separately using that course's classes conducted and attended." },
        { q: "Why does the calculator round the numbers?", a: "Classes are whole units. Classes you can miss are rounded down so you never fall below the target, and classes you must attend are rounded up so you are guaranteed to reach it." },
      ]}>
      <Note>Not an official SRM tool. The 75% figure is a calculator default, not a universal official SRM policy. Examination eligibility is subject to the applicable official SRM regulations for your campus and programme, including any condonation rules.</Note>
      <Section title="How do I use the SRM attendance calculator?">
        <Steps items={["Select your campus (for reference – rules come from your regulations).", "Enter total classes conducted.", "Enter classes attended, or switch to Classes missed and enter that instead.", "Keep the 75% default or type your programme's requirement.", "Read your percentage, classes you can miss, classes needed, shortage and the projections for the next few classes."]} />
      </Section>
      <Section title="What formulas does it use?">
        <Formula>Attendance % = attended ÷ conducted × 100</Formula>
        <Formula>Can miss = ⌊attended ÷ t − conducted⌋</Formula>
        <Formula>Must attend = ⌈(t × conducted − attended) ÷ (1 − t)⌉</Formula>
        <Formula>Shortage = ⌈t × conducted − attended⌉</Formula>
        <p>t is the target as a decimal (0.75 for 75%). ⌊ ⌋ rounds down and ⌈ ⌉ rounds up.</p>
      </Section>
      <Section title="Worked examples">
        <p><b>Above 75%:</b> 70 of 90 = 77.78%. Can miss ⌊93.33 − 90⌋ = 3. Missing the next 10 would drop you to 70/100 = 70%.</p>
        <p><b>Below 75%:</b> 60 of 90 = 66.67%. Must attend 30 in a row; shortage today = ⌈67.5 − 60⌉ = 8 classes.</p>
      </Section>
      <Section title="Related tools">
        <p>Convert your grades with the <Link href="/tool/srm-cgpa-to-percentage" className={a}>SRM CGPA to percentage calculator</Link>, calculate grades with the <Link href="/tool/cgpa-calculator" className={a}>CGPA calculator</Link>, or use the general <Link href="/tool/attendance-calculator" className={a}>attendance calculator</Link>. Also see the <Link href="/tool/sathyabama-attendance-calculator" className={a}>Sathyabama</Link> and <Link href="/tool/kl-university-attendance-calculator" className={a}>KL University</Link> attendance tools.</p>
      </Section>
      <Sources reviewed="December 2026" items={[{ label: "SRM Institute of Science and Technology – official website (academic regulations)", href: "https://www.srmist.edu.in/" }]} />
    </ToolPageShell>
  );
}
