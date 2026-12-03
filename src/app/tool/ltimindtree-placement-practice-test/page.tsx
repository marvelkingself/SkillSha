import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Sources } from "@/components/tools/shared/ToolPageShell";
import MockTestEngine from "@/components/tools/exams/MockTestEngine";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "ltimindtree-placement-practice-test";
const TITLE = "LTIMindtree Placement Practice Test: Four Sections, 60 Questions";
const DESC = "Free LTIMindtree placement practice test with 60 original questions in four sections – quantitative aptitude, logical reasoning, verbal ability and technical fundamentals – with timer, question palette, scoring and explanations.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "LTIMindtree Placement Practice Test by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Placement prep · Practice test" description={DESC}
      intro={<p><b>This is a free, timed practice test for students preparing for the LTIMindtree campus or off-campus hiring process.</b> It has 60 original multiple-choice questions in four sections of 15 – quantitative aptitude, logical reasoning, verbal ability and technical fundamentals – with a 60-minute timer, a question palette, mark-for-review and detailed explanations after you submit. Questions are drawn at random from a larger bank, so every attempt is different.</p>}
      tool={<MockTestEngine exam="ltim" />}
      faqs={[
        { q: "Are these real LTIMindtree questions?", a: "No. All 60 questions are original practice questions written for Skillsha on topics that placement aptitude tests commonly cover. They are not taken from any LTIMindtree assessment." },
        { q: "Does this test copy the current LTIMindtree pattern?", a: "No. The four-section, 60-question, 60-minute format is a practice configuration. LTIMindtree's actual assessment, sections, timing and difficulty can differ between drives and years – check the details shared with your hiring invitation." },
        { q: "Is there negative marking?", a: "This practice test gives +1 for each correct answer and does not deduct marks for wrong answers." },
        { q: "Will I lose my answers if the page reloads?", a: "No. Your answers, marked questions and remaining time are saved in your browser during the test, and you can resume the attempt when you return." },
        { q: "Can I retake the test?", a: "Yes. Each retake draws a fresh selection of questions in a new order, with the options shuffled." },
      ]}>
      <Note>Independent practice material. Skillsha is not affiliated with LTIMindtree, and this test is not an official LTIMindtree assessment.</Note>
      <Section title="How does the practice test work?">
        <Steps items={["Choose the full test (60 questions, 60 minutes) or the half test (30 questions, 30 minutes).", "Answer questions in any order using the section tabs and the question palette. Mark tricky ones for review.", "Your answers save automatically. Submit when you are done – the test also submits itself when time runs out.", "Review your total score, section-wise performance, and the correct answer with an explanation for every question.", "Retake with a new set of questions to track improvement."]} />
      </Section>
      <Section title="What do the four sections cover?">
        <ul className="list-disc pl-5 space-y-1.5">
          <li><b>Quantitative Aptitude</b> – percentages, profit and loss, ratios, time and work, speed and distance, averages, interest, permutations and probability.</li>
          <li><b>Logical Reasoning</b> – number and letter series, coding–decoding, blood relations, directions, syllogisms, seating arrangements and data sufficiency.</li>
          <li><b>Verbal Ability</b> – synonyms and antonyms, error spotting, fill in the blanks, sentence ordering and short reading comprehension.</li>
          <li><b>Technical Fundamentals</b> – output of short C, Java and Python programs, OOP, DBMS and SQL, operating systems, networking and data structures.</li>
        </ul>
      </Section>
      <Section title="Tips for placement aptitude tests">
        <p>Do not spend more than about a minute on one question in a first pass – mark it and move on. Learn shortcuts for percentages and ratios, practise reading code without running it, and revise SQL joins with the <Link href="/tool/sql-online-compiler" className={a}>SQL Online Compiler</Link>. Check your eligibility for other recruiters with the <Link href="/tool/mit-manipal-placement-eligibility" className={a}>placement eligibility checker</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[
        { label: "LTIMindtree – official careers page", href: "https://www.ltimindtree.com/careers/" },
      ]} />
    </ToolPageShell>
  );
}
