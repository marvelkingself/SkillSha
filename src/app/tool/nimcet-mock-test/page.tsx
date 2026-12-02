import Link from "next/link";
import ToolPageShell, { Section, Steps, Note } from "@/components/tools/shared/ToolPageShell";
import MockTestEngine from "@/components/tools/exams/MockTestEngine";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "nimcet-mock-test";
const TITLE = "NIMCET Mock Test: 120 Questions for the NIT MCA Entrance";
const DESC = "Free NIMCET mock test online: 120 original questions in Mathematics, Analytical Ability & Logical Reasoning, Computer Awareness and General English with a timer, question palette, mark-for-review and detailed results.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "NIMCET Mock Test by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="NIT MCA Common Entrance Test" description={DESC}
      intro={<p>Practise for the <b>NIMCET</b> – the entrance test for MCA programmes at participating NITs – with a full-length, timed <b>120-question mock test</b>. Questions are original and span the four NIMCET areas: Mathematics, Analytical Ability &amp; Logical Reasoning, Computer Awareness and General English. Navigate with a section-wise palette, mark questions for review and get a detailed scorecard with explanations when you submit.</p>}
      tool={<MockTestEngine exam="nimcet" />}
      faqs={[
        { q: "What is the NIMCET exam pattern?", a: "NIMCET has historically been a 120-question, 2-hour objective paper covering Mathematics, Analytical Ability & Logical Reasoning, Computer Awareness and General English, with section-wise weightage and negative marking. The pattern can change each year, so always check the official NIMCET information brochure for your exam year." },
        { q: "How is this mock test marked?", a: "This practice configuration uses +4 for a correct answer, −1 for a wrong answer and 0 for unanswered questions. The official NIMCET applies different section-wise weights, so your mock score is for practice only." },
        { q: "How many questions are in each section of the mock?", a: "Mathematics 50, Analytical Ability & Logical Reasoning 40, Computer Awareness 10 and General English 20. A 60-question half mock is also available." },
        { q: "Are these previous-year NIMCET questions?", a: "No. All questions are original practice questions written to match NIMCET topics and difficulty; they are not copied from past papers." },
        { q: "Can I retake the mock?", a: "Yes. Each attempt shuffles questions within sections and shuffles answer options." },
      ]}>
      <Note>This is a <b>practice configuration</b> (120 questions, 120 minutes, +4/−1). The real NIMCET pattern and marking are set by the conducting NIT each year – verify them in the official brochure.</Note>
      <Section title="How to take the NIMCET mock test">
        <Steps items={["Choose the full mock (120 questions, 120 min) or the half mock and press Start.", "Use the section tabs or the palette to move around; Save & next records your answer.", "Mark tricky questions for review and clear a response if you change your mind.", "Submit (or let the timer submit) to see your score, section analysis and explanations."]} />
      </Section>
      <Section title="Syllabus covered">
        <ul className="list-disc pl-5 space-y-1">
          <li><b>Mathematics:</b> set theory, probability, matrices and determinants, vectors, 3D and coordinate geometry, calculus, trigonometry, algebra and statistics.</li>
          <li><b>Analytical Ability & Logical Reasoning:</b> series, coding-decoding, blood relations, directions, syllogisms, arrangements and puzzles.</li>
          <li><b>Computer Awareness:</b> number systems, binary arithmetic, Boolean algebra and logic gates, computer organisation and memory.</li>
          <li><b>General English:</b> vocabulary, grammar, error spotting, idioms and one-word substitution.</li>
        </ul>
      </Section>
      <Section title="Scoring and result analysis">
        <p>Your result shows total score, correct, incorrect and unanswered counts, accuracy, time taken and a section-wise bar for each area. The review lists every question with the correct answer and a short explanation, filterable by correct, incorrect or skipped.</p>
      </Section>
      <Section title="Preparation tips">
        <p>Mathematics carries the most weight in NIMCET, so time-box it and avoid blind guesses where negative marking applies. Build speed in reasoning with daily sets, and revise number-system conversions for quick computer-awareness marks. Also practise the <Link href="/tool/cuet-pg-mca-practice-test" className="text-brand-orange font-semibold hover:underline">CUET PG MCA Practice Test</Link> for another MCA entrance format.</p>
      </Section>
    </ToolPageShell>
  );
}
