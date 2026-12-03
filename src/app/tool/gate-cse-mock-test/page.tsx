import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import MockTestEngine from "@/components/tools/exams/MockTestEngine";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "gate-cse-mock-test";
const TITLE = "GATE CSE Mock Test: 65 Questions in the Real GATE Format";
const DESC = "Free GATE CSE mock test: 65 original MCQ, MSQ and NAT questions for 100 marks in 180 minutes, with GATE-style negative marking, question palette, subject-wise analysis and worked solutions.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "GATE CSE Mock Test by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="GATE · Computer Science (CS)" description={DESC}
      intro={<p><b>The GATE CS paper has 65 questions worth 100 marks in 3 hours: 15 marks of General Aptitude and 85 marks of Computer Science, using MCQ, MSQ and NAT questions.</b> This free mock follows that format with 65 original questions, a 180-minute timer, a question palette and GATE-style marking, and then shows your score, subject-wise analysis and a worked solution for every question. Quick (90 min) and sprint (45 min) versions are available when you are short of time.</p>}
      tool={<MockTestEngine exam="gate-cse" />}
      faqs={[
        { q: "What is the GATE CSE exam pattern?", a: "GATE CS has 65 questions for 100 marks in 180 minutes. General Aptitude has 10 questions (15 marks) and the Computer Science part has 55 questions (85 marks). Questions carry 1 or 2 marks and are MCQ, MSQ or NAT." },
        { q: "Is there negative marking in GATE CSE?", a: "Only for MCQs. A wrong answer to a 1-mark MCQ costs 1/3 mark and to a 2-mark MCQ costs 2/3 mark. MSQ and NAT questions have no negative marking." },
        { q: "How is this mock different from the real GATE exam?", a: "The marks, timing, question types and marking match the GATE CS pattern. The difference is that this mock groups questions by subject with a fixed number per subject so you get a subject-wise analysis; the real GATE paper does not fix questions per subject or show subject sections." },
        { q: "Are these previous year GATE questions?", a: "No. All questions are original and written in the GATE style for practice. For official previous papers, use the GATE website." },
        { q: "Can I pause and come back later?", a: "Your answers and remaining time are saved in this browser during the test. If the page reloads, you can resume the attempt from the start screen." },
      ]}>
      <Note>Practice simulation. Marks, timing, question types and marking follow the GATE CS pattern published by the organising institute; the fixed per-subject question counts are a practice choice and differ from the real exam. Your result here is not a GATE score.</Note>
      <Section title="How do I take the GATE CSE mock test?">
        <Steps items={["Choose the full mock (65 questions, 180 minutes), the quick mock or the sprint.", "MCQ: choose one option. MSQ: tick every correct option. NAT: type a number using the on-screen field.", "Move between subjects with the section tabs or the palette, and mark questions for review.", "Submit (or let the timer submit for you) to see marks, accuracy, subject-wise performance and explanations.", "Retake later – your previous attempt is cleared and a new attempt starts."]} />
      </Section>
      <Section title="Marking scheme used in this mock">
        <Formula>MCQ: +1 / −1/3 (1-mark)   ·   +2 / −2/3 (2-mark)</Formula>
        <Formula>MSQ and NAT: full marks only if exactly correct, no negative marking</Formula>
        <p>MSQs earn marks only when you select all the correct options and nothing else. NAT answers are accepted within the range stated in the solution, to allow for rounding.</p>
      </Section>
      <Section title="Which subjects are covered?">
        <p>General Aptitude (10 questions), Engineering Mathematics (6), Discrete Mathematics (6), Digital Logic (5), Computer Organization and Architecture (5), Programming and Data Structures (6), Algorithms (6), Theory of Computation (5), Compiler Design (4), Operating Systems (5), Databases (4) and Computer Networks (3).</p>
      </Section>
      <Section title="Using mocks well">
        <p>Spend as much time analysing a mock as taking it: list every mistake as a concept gap, a calculation slip or a time problem. Attempt MCQs only when you can eliminate options, because of negative marking. Build your timetable with the <Link href="/tool/gate-study-planner" className={a}>GATE Study Planner</Link> and estimate your score with the <Link href="/tool/gate-score-calculator" className={a}>GATE Score Calculator</Link>. Practise Booth&apos;s algorithm for COA with the <Link href="/tool/booths-multiplication-calculator" className={a}>Booth&apos;s Multiplication Calculator</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[
        { label: "GATE 2026 official website (IIT Guwahati) – syllabus and exam pattern", href: "https://gate2026.iitg.ac.in/" },
      ]} />
    </ToolPageShell>
  );
}
