import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Sources } from "@/components/tools/shared/ToolPageShell";
import MockTestEngine from "@/components/tools/exams/MockTestEngine";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "ibps-so-it-officer-mock-test";
const TITLE = "IBPS SO IT Officer Mock Test: Professional Knowledge Practice";
const DESC = "Free IBPS SO IT Officer mock test with original professional knowledge questions on DBMS, SQL, OS, networks, DSA, programming, software engineering, computer organisation and cybersecurity – timed or untimed, with difficulty levels and explanations.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "IBPS SO IT Officer Mock Test by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Bank exam prep · IT Officer" description={DESC}
      intro={<p><b>This is a free practice test for the professional knowledge part of the IBPS Specialist Officer (IT Officer) exam.</b> It draws 60 original questions from a bank of 144, covering DBMS and SQL, operating systems, computer networks, data structures and algorithms, programming, software engineering, computer organisation and cybersecurity. Pick a difficulty, choose timed (45 minutes) or untimed practice, then review every answer with an explanation and a topic-wise score.</p>}
      tool={<MockTestEngine exam="ibps-so-it" />}
      faqs={[
        { q: "Are these actual IBPS SO IT Officer questions?", a: "No. Every question is an original practice question written for Skillsha on topics in the IT Officer professional knowledge syllabus. None are copied from IBPS papers, and the test does not claim to replicate the latest official exam." },
        { q: "What marking does this mock test use?", a: "+1 for a correct answer, −0.25 for a wrong answer and 0 for an unanswered question. This is a practice configuration; check the current IBPS SO notification for the official marking scheme." },
        { q: "Can I practise without a timer?", a: "Yes. Choose Untimed practice on the start screen. There is no countdown and you submit whenever you are ready; your time taken is still shown in the result." },
        { q: "How does the difficulty filter work?", a: "Mixed draws from all levels. Easy, Medium or Hard uses only questions tagged at that level, up to each section's count, so a single-difficulty test can be shorter than 60 questions." },
        { q: "Are my answers saved if the page reloads?", a: "Yes. Answers, marked questions and the remaining time are saved in your browser during the attempt and you can resume it." },
        { q: "Will I get the same questions on a retake?", a: "Questions are drawn at random from the bank and shuffled, and the options are shuffled too, so each attempt is different." },
      ]}>
      <Note>Independent practice resource. Skillsha is not affiliated with IBPS. The section split, question count and timing here are a practice configuration – the official exam pattern is published in each year&apos;s IBPS SO notification.</Note>
      <Section title="How do I take the IBPS SO IT Officer mock test?">
        <Steps items={["Choose Full test (60 questions) or Half test (30 questions).", "Pick Mixed, Easy, Medium or Hard difficulty.", "Select Timed or Untimed mode and press Start.", "Answer using the palette to jump between questions; use Mark for review for ones you want to revisit.", "Submit and confirm. Review the score, topic-wise analysis and the explanation for every question, then retake for a new set."]} />
      </Section>
      <Section title="Which topics does the professional knowledge test cover?">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-[14px] text-left">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-2.5 px-4">Topic</th><th className="py-2.5 px-4">Questions per full test</th><th className="py-2.5 px-4">Examples</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              {[["DBMS and SQL", 10, "Normalisation, keys, joins, ACID, indexing"], ["Operating Systems", 8, "Scheduling, deadlock, paging, semaphores"], ["Computer Networks", 9, "OSI/TCP-IP, subnetting, protocols, ports"], ["Data Structures and Algorithms", 8, "Complexity, trees, graphs, sorting, hashing"], ["Programming Languages", 7, "C, C++, Java, Python, OOP"], ["Software Engineering", 6, "SDLC models, testing, UML, COCOMO"], ["Computer Organization", 6, "Cache, pipelining, addressing modes"], ["Cybersecurity", 6, "Cryptography, attacks, firewalls, authentication"]].map(([t, n, e]) => (
                <tr key={t as string}><td className="py-2 px-4 font-semibold">{t}</td><td className="py-2 px-4">{n}</td><td className="py-2 px-4 text-zinc-600 dark:text-zinc-400">{e}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section title="How is the score calculated?">
        <p>Score = (correct × 1) − (wrong × 0.25). For example, 40 correct, 12 wrong and 8 unanswered gives 40 − 3 = <b>37 out of 60</b>. Accuracy is correct ÷ attempted, here 40 ÷ 52 = 77%. Use the topic-wise bars to find the sections that cost you the most marks.</p>
      </Section>
      <Section title="Related tools">
        <p>Practise more with the <Link href="/tool/gate-cse-mock-test" className={a}>GATE CSE mock test</Link>, the <Link href="/tool/ssc-computer-awareness-quiz" className={a}>SSC computer awareness quiz</Link> or the <Link href="/tool/sql-online-compiler" className={a}>SQL online compiler</Link> for hands-on query practice. Browse every tool in the <Link href="/tool" className={a}>Skillsha tools directory</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[{ label: "IBPS – official website (Specialist Officer notifications and exam pattern)", href: "https://www.ibps.in/" }]} />
    </ToolPageShell>
  );
}
