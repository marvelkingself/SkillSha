import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Sources } from "@/components/tools/shared/ToolPageShell";
import GateStudyPlanner from "@/components/tools/gate/GateStudyPlanner";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "gate-study-planner";
const TITLE = "GATE Study Planner: A Week-by-Week Plan for the Time You Have Left";
const DESC = "Free GATE study planner: enter your paper, exam date, daily hours and weak subjects to get a week-by-week timetable with daily tasks, revision, mock tests, progress tracking and time per subject.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "GATE Study Planner by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="GATE · Preparation timetable" description={DESC} appCategory="UtilitiesApplication"
      intro={<p><b>A realistic GATE plan fits every syllabus subject, regular practice, revision and full mock tests into the hours you can actually study before the exam.</b> Tell the planner your paper, exam date, hours per day, days per week, current level and weak subjects, and it builds a week-by-week timetable with daily tasks. Tick tasks off as you go – your plan and progress are saved in your browser – and regenerate whenever your schedule changes.</p>}
      tool={<GateStudyPlanner />}
      faqs={[
        { q: "How many hours a day should I study for GATE?", a: "There is no fixed number. What matters is total hours before the exam and consistency. The planner shows whether your hours are enough for the syllabus and warns you if the plan has to be compressed or if your daily target is unrealistically high." },
        { q: "How does the planner divide my time?", a: "In the learning phase each week is split roughly 70% new topics, 20% practice questions and 10% spaced revision of finished subjects. The final 15–30% of weeks (your choice) are for revision and full mock tests. Weak subjects get about 40% more time and are scheduled first; completed subjects get a short refresh." },
        { q: "Which syllabus does the planner use?", a: "Subjects follow the section headings of the official GATE syllabus for CS, DA, EC, EE, ME and CE. The relative time for each subject is Skillsha's estimate of study effort, not an official weightage. Check the official syllabus for your exam year for topic-level details." },
        { q: "Will following this plan guarantee my target score?", a: "No. A plan helps you cover the syllabus and practise under exam conditions, but your score depends on understanding, practice quality and the exam itself. The target score field is for your own motivation and does not change the plan." },
        { q: "Where is my plan saved?", a: "In your browser's local storage on this device. Clearing your browser data or using another device will not show the plan. Nothing is uploaded." },
      ]}>
      <Note>The planner uses the official GATE syllabus subjects for each paper, but time estimates per subject are Skillsha&apos;s suggestions. It does not guarantee any GATE score. Confirm the syllabus for your exam year on the official GATE website.</Note>
      <Section title="How do I create my GATE timetable?">
        <Steps items={["Choose the GATE year and your paper, then set your start date and exam date.", "Set realistic hours per study day and study days per week – leave at least one buffer day if you can.", "Pick your current preparation level, mark subjects you have already completed and subjects you find weak.", "Choose how many mock tests a week you want in the revision phase and how long that phase should be.", "Generate the plan, open the current week and tick off tasks as you complete them."]} />
      </Section>
      <Section title="What strategy does the plan follow?">
        <ul className="list-disc pl-5 space-y-1.5">
          <li><b>Weak subjects first</b>, so they get the most time to settle before revision.</li>
          <li><b>Practice every week</b> – topic tests and previous GATE papers for the subject you are studying.</li>
          <li><b>Spaced revision</b> of finished subjects, so early topics are not forgotten by exam time.</li>
          <li><b>Mocks in the run-up:</b> a full-length mock every other week in the last third of the learning phase, then one to three a week during revision, each followed by error analysis.</li>
          <li><b>No overloading:</b> no study day is given more hours than you set, except a 3-hour mock that needs one sitting.</li>
        </ul>
      </Section>
      <Section title="Tips for sticking to the plan">
        <p>Review the plan every Sunday, move unfinished tasks forward instead of skipping them, and regenerate if your available time changes by more than an hour a day. After each mock, estimate where you stand with the <Link href="/tool/gate-score-calculator" className={a}>GATE Score Calculator</Link>, and practise full papers with the <Link href="/tool/gate-cse-mock-test" className={a}>GATE CSE Mock Test</Link> or the <Link href="/tool/gate-da-mock-test" className={a}>GATE DA Mock Test</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[
        { label: "GATE 2026 official website (IIT Guwahati) – syllabus for each paper", href: "https://gate2026.iitg.ac.in/" },
      ]} />
    </ToolPageShell>
  );
}
