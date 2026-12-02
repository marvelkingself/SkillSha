import Link from "next/link";
import ToolPageShell, { Section, Steps } from "@/components/tools/shared/ToolPageShell";
import QuizEngine from "@/components/tools/exams/QuizEngine";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "dca-practice-test";
const TITLE = "DCA Practice Test: Computer Basics, Office and Internet";
const DESC = "Free DCA practice test with 200+ original MCQs on computer fundamentals, hardware, operating systems, MS Word, Excel, PowerPoint, internet and email, networking, security and databases – with levels, timer and explanations.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "DCA Practice Test by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Diploma in Computer Applications" description={DESC}
      intro={<p>Prepare for your <b>DCA (Diploma in Computer Applications)</b> exam with an online practice test built from a bank of more than 200 original MCQs. Choose topics, pick Beginner, Intermediate or Advanced level, set the number of questions and a timer, and decide whether you want instant feedback (Practice mode) or results at the end (Exam mode).</p>}
      tool={<QuizEngine quiz="dca" />}
      faqs={[
        { q: "What topics does the DCA practice test cover?", a: "Computer Fundamentals, Computer Hardware, Software & Operating Systems, MS Word, MS Excel, MS PowerPoint, Internet & Email, Networking Basics, Computer Security and Basic Database Concepts." },
        { q: "How many questions are in the DCA test?", a: "The bank has over 200 questions. You choose how many to attempt (5 to 100) and which topics and level to include." },
        { q: "What is the difference between Practice and Exam mode?", a: "Practice mode shows the correct answer and explanation right after you answer. Exam mode hides answers until you finish, like a real test." },
        { q: "Is there negative marking?", a: "No. The score is simply the percentage of correct answers; skipped questions count as not correct." },
        { q: "How is DCA different from ADCA?", a: "DCA is a shorter foundation course on computer basics and office tools; ADCA adds topics like Tally, programming and more. Try our ADCA practice test for the advanced syllabus." },
      ]}>
      <Section title="How to use the DCA practice test">
        <Steps items={["Select the topics you want (or keep all ten).", "Choose a level – Beginner, Intermediate, Advanced or Mixed – and the number of questions.", "Pick Practice or Exam mode and a timer (or no timer).", "Answer, skip or flag questions; finish to see topic-wise performance and explanations."]} />
      </Section>
      <Section title="Syllabus covered">
        <ul className="list-disc pl-5 space-y-1">
          <li><b>Computer Fundamentals & Hardware:</b> generations, input/output devices, CPU, memory, storage and ports.</li>
          <li><b>Software & Operating Systems:</b> system vs application software, Windows basics, files and folders.</li>
          <li><b>MS Office:</b> Word formatting and mail merge, Excel formulas and charts, PowerPoint slides, transitions and slide shows.</li>
          <li><b>Internet, Email & Networking:</b> browsers, URLs, email etiquette, LAN/WAN, IP addresses and network devices.</li>
          <li><b>Security & Databases:</b> malware, passwords, phishing, firewalls; tables, records, keys and basic SQL ideas.</li>
        </ul>
      </Section>
      <Section title="Results and review">
        <p>See your percentage, correct / incorrect / skipped counts, time taken and a topic-wise chart sorted from weakest to strongest, then review every question with its explanation. Retake with a fresh set of questions any time.</p>
        <p>Going further? Attempt the <Link href="/tool/adca-practice-test" className="text-brand-orange font-semibold hover:underline">ADCA Practice Test</Link> or the <Link href="/tool/tally-prime-mcq-quiz" className="text-brand-orange font-semibold hover:underline">Tally Prime MCQ Quiz</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
