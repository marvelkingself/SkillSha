import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Sources } from "@/components/tools/shared/ToolPageShell";
import QuizEngine from "@/components/tools/exams/QuizEngine";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "ssc-computer-awareness-quiz";
const TITLE = "SSC Computer Awareness Quiz: Practice for CGL, CHSL and MTS";
const DESC = "Free SSC computer awareness quiz with 150+ original MCQs for SSC CGL, CHSL and MTS: fundamentals, hardware, OS, MS Office, internet, cybersecurity, abbreviations, I/O devices and memory, with explanations and weak-topic analysis.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "SSC Computer Awareness Quiz by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="SSC · Computer awareness" description={DESC}
      intro={<p><b>Computer awareness questions in SSC exams test basic knowledge of computer fundamentals, hardware and software, operating systems, MS Office, the internet, security, abbreviations, input/output devices and memory.</b> This quiz has more than 150 original practice MCQs on exactly these topics. Pick SSC MTS, CHSL or CGL to set the difficulty, choose topics, take it timed or untimed, and get an explanation for every answer plus a list of your weak topics.</p>}
      tool={<QuizEngine quiz="ssc" />}
      faqs={[
        { q: "Which SSC exams ask computer awareness questions?", a: "Computer knowledge appears in several SSC exams, including a computer knowledge module in SSC CGL and computer-related questions in CHSL. The exact pattern changes from year to year, so check the latest notice on ssc.gov.in for your exam." },
        { q: "Are these SSC previous year questions?", a: "No. They are original questions written in the style of SSC exams to help you practise. They are not copied from or claimed to be official previous-year papers." },
        { q: "How do the CGL, CHSL and MTS options differ?", a: "They set the difficulty: MTS uses basic questions, CHSL uses moderate questions, and CGL uses a mix that includes the hardest questions in the bank. You can also choose the level manually." },
        { q: "Can I practise only the questions I got wrong?", a: "Yes. After finishing, press 'Retry the ones I missed' to take a new quiz made only of questions you got wrong or skipped." },
        { q: "What is the difference between practice and exam mode?", a: "Practice mode shows the correct answer and explanation right after you answer each question. Exam mode hides answers until you finish the quiz." },
      ]}>
      <Note>Practice questions are original and written in SSC style; they are not official SSC questions. Confirm the current syllabus and pattern in the latest SSC notification.</Note>
      <Section title="How do I take the SSC computer quiz?">
        <Steps items={["Choose SSC MTS, CHSL or CGL – or pick a level yourself.", "Select the topics you want, the number of questions and a timer (or no timer).", "Choose practice mode for instant feedback, or exam mode to see results only at the end.", "Review your score, topic-wise performance and the explanation for each question.", "Retry only the questions you missed until you get them right."]} />
      </Section>
      <Section title="SSC computer awareness syllabus covered">
        <ul className="list-disc pl-5 space-y-1.5">
          <li><b>Computer fundamentals</b> – generations, number systems, parts of a computer, types of computers.</li>
          <li><b>Hardware and software</b> – system, application and utility software, firmware, licences.</li>
          <li><b>Operating systems</b> – functions, types, files and folders, Windows and Linux basics.</li>
          <li><b>MS Office</b> – Word, Excel and PowerPoint features and keyboard shortcuts.</li>
          <li><b>Internet and networking</b> – LAN/WAN, devices, protocols, IP addresses, email and web basics.</li>
          <li><b>Cybersecurity basics</b> – malware types, phishing, firewalls, passwords and encryption.</li>
          <li><b>Computer abbreviations</b> – common expansions such as ALU, BIOS, DNS and URL.</li>
          <li><b>Input and output devices</b> – keyboards, scanners, MICR, OMR, printers and plotters.</li>
          <li><b>Memory and storage</b> – RAM, ROM, cache, secondary storage and storage units.</li>
        </ul>
      </Section>
      <Section title="How to prepare computer awareness for SSC">
        <p>Most SSC computer questions test facts and definitions, so short daily revision works better than long sessions. Make flash cards for abbreviations and shortcuts, learn the memory hierarchy and storage units, and take a 20-question timed quiz every few days. For more computer basics practice try the <Link href="/tool/dca-practice-test" className={a}>DCA Practice Test</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[
        { label: "Staff Selection Commission – official website (notices and schemes of examination)", href: "https://ssc.gov.in/" },
      ]} />
    </ToolPageShell>
  );
}
