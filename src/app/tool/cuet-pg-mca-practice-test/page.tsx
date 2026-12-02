import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import MockTestEngine from "@/components/tools/exams/MockTestEngine";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "cuet-pg-mca-practice-test";
const TITLE = "CUET PG MCA Practice Test: 75 Questions with +4/−1 Marking";
const DESC = "Free CUET PG MCA practice test: 75 original MCQs on mathematics, reasoning, computer fundamentals, programming and data structures with +4/−1 marking, a timer, question palette and explanations.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "CUET PG MCA Practice Test by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="CUET PG · MCA" description={DESC}
      intro={<p>Get exam-ready for <b>CUET PG MCA</b> with a timed <b>75-question practice test</b> using <b>+4 / −1</b> marking. Questions are original and cover Mathematics, Logical Reasoning, Analytical Ability, Computer Fundamentals, Programming Basics and Data Structures. The test auto-submits when time runs out and gives a detailed scorecard with explanations.</p>}
      tool={<MockTestEngine exam="cuet-mca" />}
      faqs={[
        { q: "How is this CUET PG MCA practice test marked?", a: "+4 for each correct answer, −1 for each wrong answer and 0 for unanswered questions, so the maximum is 300." },
        { q: "Is this the official CUET PG MCA pattern?", a: "It is a practice configuration of 75 questions with +4/−1 marking. NTA publishes the official pattern and syllabus for each subject code in the CUET PG information bulletin – always verify the latest details there." },
        { q: "How long is the test?", a: "90 minutes. The timer starts when you press Start and the test is submitted automatically at zero." },
        { q: "What topics are covered?", a: "Mathematics (algebra, calculus, probability, matrices), logical reasoning, analytical ability, computer fundamentals, programming (C/Python output and logic) and data structures (stacks, queues, trees, sorting, complexity)." },
        { q: "Should I guess when unsure?", a: "With −1 for a wrong answer, a random guess among four options has an expected value of 0. Guess only when you can eliminate at least one option." },
      ]}>
      <Note>Practice configuration: 75 questions, 90 minutes, +4/−1. Check the current NTA CUET PG bulletin for the official MCA pattern.</Note>
      <Section title="How to take the practice test">
        <Steps items={["Press Start – the 75 questions are drawn section by section.", "Answer, skip, or mark questions for review using the palette.", "Use Clear response to undo an answer (unanswered = 0 marks).", "Submit to see your score out of 300, section analysis and explanations; retake for a fresh order."]} />
      </Section>
      <Section title="Marking scheme">
        <Formula>Score = 4 × correct − 1 × incorrect</Formula>
        <p>Example: 48 correct, 12 wrong and 15 unanswered → 4 × 48 − 12 = <b>180 / 300</b>.</p>
      </Section>
      <Section title="Question distribution">
        <p>Mathematics 20 · Logical Reasoning 12 · Analytical Ability 10 · Computer Fundamentals 13 · Programming Basics 10 · Data Structures 10.</p>
      </Section>
      <Section title="Preparation tips">
        <p>Trace small programs by hand, memorise sorting and searching complexities, and keep calculus and probability formulas at your fingertips. For more MCA practice, attempt the <Link href="/tool/nimcet-mock-test" className="text-brand-orange font-semibold hover:underline">NIMCET Mock Test</Link> and sharpen query skills in the <Link href="/tool/sql-online-compiler" className="text-brand-orange font-semibold hover:underline">SQL Online Compiler</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
