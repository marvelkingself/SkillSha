import Link from "next/link";
import ToolPageShell, { Section, Steps, Note } from "@/components/tools/shared/ToolPageShell";
import AdcaTest from "@/components/tools/adca/AdcaTest";
import { ADCA_CATEGORIES } from "@/components/tools/adca/types";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "adca-practice-test";
const TITLE = "ADCA Practice Test: Fundamentals, Office, Internet and Tally";
const DESC = "Free ADCA online mock test with 200+ original MCQs on computer fundamentals, OS, MS Word, Excel, PowerPoint, internet, Tally, DBMS and programming, with a timer and explanations.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "ADCA Practice Test by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="ADCA · 200+ MCQs" description={DESC}
      intro={<p>Practise for your <b>Advanced Diploma in Computer Applications (ADCA)</b> exam with a timed mock test. Pick topics, difficulty and number of questions. Every attempt shuffles the questions and options, and after you submit you get your score and an explanation for every answer.</p>}
      tool={<AdcaTest />}
      faqs={[
        { q: "What topics does the ADCA practice test cover?", a: `It covers ${ADCA_CATEGORIES.join(", ")}.` },
        { q: "How many questions are in the ADCA question bank?", a: "The bank has more than 200 original multiple-choice questions, each with four options, a difficulty level and an explanation." },
        { q: "Are the questions the same every time?", a: "No. Each attempt picks a random set from the topics you choose, and the order of the options is shuffled too." },
        { q: "Is there negative marking?", a: "No. Each correct answer scores 1 mark and wrong or skipped answers score 0. You can set your own pass mark before you start." },
        { q: "Is this the official ADCA exam?", a: "No. It is a free Skillsha practice resource. Syllabi differ between institutes, so also check your institute’s syllabus." },
      ]}>
      <Section title="How the ADCA mock test works">
        <Steps items={[
          "Choose topics (all are selected by default), difficulty, number of questions, time limit and pass mark.",
          "Click Start. Answer with the option buttons, move with Previous/Next or jump using the question palette.",
          "Use “Mark for review” on questions you want to revisit. The palette shows answered, marked and unanswered questions.",
          "Submit when you are ready. The test also submits automatically when the timer runs out.",
          "See your score, percentage, time taken and topic-wise results, then review correct, incorrect and skipped answers with explanations.",
          "Click Retake for a fresh random set.",
        ]} />
      </Section>
      <Section title="ADCA syllabus topics in this test">
        <ul className="grid sm:grid-cols-2 gap-2 list-disc pl-5">{ADCA_CATEGORIES.map((c) => <li key={c}>{c}</li>)}</ul>
        <Note>Tips: start with 25 questions in 30 minutes, then work up to 100 questions. Use the review screen to revise topics where you score below 60%.</Note>
      </Section>
      <Section title="Learn more with Skillsha">
        <p>Want to go beyond ADCA? Skillsha offers <Link href="/courses" className="text-brand-orange font-semibold hover:underline">industry-led IT courses</Link> with placement support. You can also practise queries in our <Link href="/tool/sql-online-compiler" className="text-brand-orange font-semibold hover:underline">SQL online compiler</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
