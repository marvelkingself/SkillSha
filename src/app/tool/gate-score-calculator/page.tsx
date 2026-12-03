import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import GateScoreCalculator from "@/components/tools/gate/GateScoreCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "gate-score-calculator";
const TITLE = "GATE Score Calculator: Turn Your Marks into a GATE Score";
const DESC = "Estimate your GATE score out of 1000 from your marks with the official GATE formula. Includes qualifying marks by category, multi-session normalisation and a step-by-step calculation.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "GATE Score Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="GATE · Score predictor" description={DESC}
      intro={<p><b>Your GATE score is calculated as 350 + 550 × (M − Mq) ÷ (Mt − Mq)</b>, where M is your marks out of 100, Mq is the general category qualifying mark of your paper and Mt is the average marks of the top 0.1% of candidates. Marks equal to the qualifying mark give a score of 350, and marks equal to Mt give 900. Enter your marks below to convert them into an estimated GATE score, see whether you qualify for your category, and follow every step of the calculation.</p>}
      tool={<GateScoreCalculator />}
      faqs={[
        { q: "How is the GATE score calculated?", a: "GATE score = Sq + (St − Sq) × (M − Mq) ÷ (Mt − Mq), with Sq = 350 and St = 900. M is your marks (normalised marks for multi-session papers), Mq is the general category qualifying mark and Mt is the mean marks of the top 0.1% of candidates in the paper." },
        { q: "What is Mt in the GATE score formula?", a: "Mt is the average marks of the top 0.1% of candidates who appeared in the paper, or the top 10 candidates if fewer than 10,000 appeared. It changes every year and is not always published, which is why any score calculated before the results is an estimate." },
        { q: "Is qualifying the same as getting a good GATE score?", a: "No. Qualifying only means your marks are at or above your category's cut-off. The score then depends on how far above the qualifying mark you are compared with the toppers. Admissions and PSU shortlists use their own, usually much higher, cut-offs." },
        { q: "What were the GATE 2025 qualifying marks for CSE?", a: "For GATE 2025 Computer Science and Information Technology (CS) the qualifying marks were 29.2 for General, 26.2 for OBC-NCL/EWS and 19.4 for SC/ST/PwD candidates." },
        { q: "How does GATE normalisation work for multi-session papers?", a: "For papers held in more than one session, raw marks are converted with M̂ = (M̄tg − Mgq) ÷ (M̄ti − Miq) × (M − Miq) + Mgq, using the top-0.1% mean and mean-plus-standard-deviation of your session and of all sessions together. The normalised marks are then used in the score formula." },
        { q: "Can my GATE score be more than 900?", a: "Yes. A candidate who scores more than Mt gets a score above 900. GATE scores are reported out of 1000." },
      ]}>
      <Note>This calculator uses the formula published in the GATE information brochure. Mt and the normalisation parameters are released by the organising institute only after evaluation, so the score shown is an <b>estimate</b> unless you enter official values. Qualifying marks shown are from the GATE 2025 results; enter newer figures when they are announced.</Note>
      <Section title="How do I use the GATE score calculator?">
        <Steps items={["Choose the GATE year and your paper, then select your category.", "Enter your marks and the maximum marks (100 for every GATE paper).", "Check the qualifying marks. They are filled in for GATE 2025 CS, DA, EC, EE, ME and CE; for other papers or years, type the official general cut-off.", "Enter Mt, the top-0.1% average. If you do not know it, try a likely value and use the sensitivity table to see the range.", "If your paper was held in more than one session, switch on normalisation and enter the four session statistics."]} />
      </Section>
      <Section title="What is the official GATE score formula?">
        <Formula>GATE Score = Sq + (St − Sq) × (M − Mq) / (Mt − Mq)</Formula>
        <ul className="list-disc pl-5 space-y-1">
          <li><b>M</b> – marks out of 100 (normalised marks for multi-session papers)</li>
          <li><b>Mq</b> – qualifying marks for general category candidates in the paper</li>
          <li><b>Mt</b> – mean marks of the top 0.1% of candidates (top 10 if fewer than 10,000 appeared)</li>
          <li><b>Sq = 350</b> – score given at the qualifying mark; <b>St = 900</b> – score given at Mt</li>
        </ul>
        <p>Category qualifying marks are 90% of the general cut-off for OBC-NCL/EWS and two-thirds of it for SC/ST/PwD candidates.</p>
      </Section>
      <Section title="Worked example">
        <p>Suppose a CS candidate scores 54.6 marks, the general qualifying mark is 29.2 and Mt is 80. Then (54.6 − 29.2) ÷ (80 − 29.2) = 25.4 ÷ 50.8 = 0.5, so the score is 350 + 550 × 0.5 = <b>625</b>. The candidate also clears the General cut-off of 29.2, so they qualify. If the real Mt were 85 instead, the same marks would give about 600 – that is why Mt matters.</p>
      </Section>
      <Section title="GATE 2025 qualifying marks used in this tool">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-left text-[14px]">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-2.5 px-4">Paper</th><th className="py-2.5 px-4">General</th><th className="py-2.5 px-4">OBC-NCL / EWS</th><th className="py-2.5 px-4">SC / ST / PwD</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              {[["CS", 29.2, 26.2, 19.4], ["DA", 29.0, 26.1, 19.3], ["EC", 25.0, 22.5, 16.6], ["EE", 25.0, 22.5, 16.6], ["ME", 35.8, 32.2, 23.8], ["CE", 29.2, 26.2, 19.4]].map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className="py-2 px-4">{c}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
      </Section>
      <Section title="Related tools">
        <p>Plan the months before the exam with the <Link href="/tool/gate-study-planner" className={a}>GATE Study Planner</Link>, then test yourself with the <Link href="/tool/gate-cse-mock-test" className={a}>GATE CSE Mock Test</Link> or the <Link href="/tool/gate-da-mock-test" className={a}>GATE DA Mock Test</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[
        { label: "GATE 2026 official website (IIT Guwahati) – information brochure and score formula", href: "https://gate2026.iitg.ac.in/" },
        { label: "GATE 2025 official website (IIT Roorkee) – results and qualifying marks", href: "https://gate2025.iitr.ac.in/" },
      ]} />
    </ToolPageShell>
  );
}
