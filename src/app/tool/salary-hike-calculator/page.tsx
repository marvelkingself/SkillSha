import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import SalaryHikeCalculator from "@/components/tools/salary/SalaryHikeCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "salary-hike-calculator";
const TITLE = "Salary Hike Calculator: See What Your Raise Is Really Worth";
const DESC = "Free salary hike calculator: enter your current salary and a hike % or the new salary to see the increment, monthly and annual difference, old vs new comparison and multiple hike scenarios.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Salary Hike Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Monthly or annual CTC" description={DESC} appCategory="FinanceApplication"
      intro={<p>Got an appraisal letter or a new offer? This <b>salary hike calculator</b> shows what the raise is really worth. Enter your current monthly salary or annual CTC, then either the <b>hike percentage</b> or the <b>revised salary</b>. You get the new salary, the increase per month and per year, a side-by-side comparison and a scenario table to compare several hike percentages at once.</p>}
      tool={<SalaryHikeCalculator />}
      faqs={[
        { q: "How do I calculate a salary hike percentage?", a: "Hike % = (new salary − old salary) ÷ old salary × 100. A rise from ₹6,00,000 to ₹6,72,000 is (72,000 ÷ 6,00,000) × 100 = 12%." },
        { q: "How do I calculate the new salary from a hike %?", a: "New salary = old salary × (1 + hike % ÷ 100). A 15% hike on ₹50,000 per month gives ₹57,500." },
        { q: "Does this show my take-home (in-hand) salary?", a: "No. It works on gross figures (monthly gross or annual CTC). Take-home depends on tax regime, PF, professional tax, variable pay and other deductions, which are not estimated here." },
        { q: "Should I enter CTC or monthly salary?", a: "Either – pick Annual CTC or Monthly salary at the top. The calculator shows both monthly and annual increments." },
        { q: "What is a good salary hike in India?", a: "Typical annual appraisals often fall in the single digits to low teens, while job switches commonly bring larger jumps – but it varies widely by industry, role and performance. Use the scenarios to compare options." },
      ]}>
      <Section title="How to use the salary hike calculator">
        <Steps items={["Choose Annual CTC or Monthly salary.", "Enter your current salary.", "Pick “I know the hike %” and type the percentage, or “I know the new salary” and type the revised figure.", "Compare old vs new and add scenarios (e.g. 10%, 15%, 30%) to see the difference each would make."]} />
      </Section>
      <Section title="Salary hike formulas">
        <Formula>Hike % = ((New Salary − Old Salary) ÷ Old Salary) × 100</Formula>
        <Formula>New Salary = Old Salary × (1 + Hike % ÷ 100)</Formula>
        <Formula>Monthly increment = Annual increment ÷ 12</Formula>
      </Section>
      <Section title="Worked examples">
        <p><b>Percentage mode:</b> CTC ₹6,00,000 with a 12% hike → ₹6,00,000 × 1.12 = <b>₹6,72,000</b>; increase ₹72,000 a year or ₹6,000 a month.</p>
        <p><b>New-salary mode:</b> monthly salary ₹45,000 revised to ₹52,000 → (7,000 ÷ 45,000) × 100 = <b>15.56%</b>; ₹84,000 more per year.</p>
        <Note>All results are gross amounts before tax, PF and other deductions. A hike in CTC may include variable or one-time components that are not paid monthly.</Note>
        <p>Writing the figure on a document? Use <Link href="/tool/number-to-words" className="text-brand-orange font-semibold hover:underline">Number to Words</Link> for rupee wording, and check a new offer with the <Link href="/tool/fake-offer-letter-checker" className="text-brand-orange font-semibold hover:underline">Fake Offer Letter Checker</Link>.</p>
      </Section>
      <Section title="Benefits">
        <p>Two calculation modes, monthly and annual views, a visual comparison and multi-scenario planning for negotiations – all private in your browser.</p>
      </Section>
    </ToolPageShell>
  );
}
