import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import MockTestEngine from "@/components/tools/exams/MockTestEngine";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "gate-da-mock-test";
const TITLE = "GATE DA Mock Test: Data Science and AI in the GATE Format";
const DESC = "Free GATE DA mock test: 65 original questions (MCQ, MSQ and NAT) on probability, linear algebra, calculus, Python and DSA, DBMS, machine learning, AI and general aptitude with GATE-style marking and analysis.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "GATE DA Mock Test by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="GATE · Data Science & AI (DA)" description={DESC}
      intro={<p>Attempt a full <b>GATE DA mock test</b> in the real GATE format: <b>65 questions, 100 marks, 180 minutes</b>, with 1-mark and 2-mark questions of three types – <b>MCQ</b> (one correct option), <b>MSQ</b> (one or more correct options) and <b>NAT</b> (type a numerical answer). Every question is original and mapped to the official GATE Data Science and Artificial Intelligence syllabus. Shorter quick and sprint mocks are also available.</p>}
      tool={<MockTestEngine exam="gate-da" />}
      faqs={[
        { q: "What is the GATE DA exam pattern?", a: "GATE DA has 65 questions for 100 marks in 3 hours: General Aptitude carries 15 marks and the subject syllabus 85 marks, using 1-mark and 2-mark MCQ, MSQ and NAT questions." },
        { q: "Is there negative marking in GATE DA?", a: "Only for MCQs: a wrong answer costs 1/3 mark for a 1-mark question and 2/3 mark for a 2-mark question. MSQ and NAT questions have no negative marking." },
        { q: "How are MSQs scored here?", a: "An MSQ earns full marks only if you select exactly all the correct options; there is no partial credit and no negative marking, as in GATE." },
        { q: "How are NAT answers checked?", a: "Your number is accepted if it falls within the answer range given for the question (to allow for rounding). Read the rounding instruction in each question." },
        { q: "Is my mock score a GATE score?", a: "No. It is a raw practice score out of 100 for the questions you attempted. GATE scores and ranks are normalised by IIT/IISc across all candidates." },
      ]}>
      <Note>Practice scoring only – it is not a GATE score or rank. Check the official GATE website for the current year’s syllabus, pattern and rules.</Note>
      <Section title="How to take the GATE DA mock">
        <Steps items={["Choose the full mock (65 Q, 180 min), quick mock (~33 Q, 90 min) or sprint (~16 Q, 45 min).", "MCQ: pick one option. MSQ: tick every correct option. NAT: type a number using the on-screen field.", "Use section tabs and the palette; mark questions for review.", "Submit to see marks by subject, accuracy, and worked explanations for every question."]} />
      </Section>
      <Section title="Marking scheme used">
        <Formula>MCQ: +1 / −1/3 (1-mark)   ·   +2 / −2/3 (2-mark)</Formula>
        <Formula>MSQ and NAT: +1 or +2 if fully correct, 0 otherwise (no negative)</Formula>
      </Section>
      <Section title="Syllabus areas">
        <p>General Aptitude · Probability and Statistics · Linear Algebra · Calculus and Optimization · Programming, Data Structures and Algorithms (Python) · Database Management and Warehousing · Machine Learning (supervised and unsupervised) · Artificial Intelligence (search, logic, reasoning under uncertainty).</p>
      </Section>
      <Section title="Preparation tips">
        <p>Linear algebra and probability feed almost every ML question, so master eigenvalues, SVD intuition, Bayes’ theorem and common distributions first. Practise NAT questions without options, and only attempt MCQs you can narrow down because of negative marking. Brush up SQL with the <Link href="/tool/sql-online-compiler" className="text-brand-orange font-semibold hover:underline">SQL Online Compiler</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
