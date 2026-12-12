import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import TcsSalaryCalculator from "@/components/tools/salary/TcsSalaryCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "tcs-digital-in-hand-salary";
const TITLE = "TCS Digital Salary: Your Monthly In-hand";
const DESC = "TCS Digital salary calculator: convert CTC to monthly in-hand salary with editable basic, HRA, PF and gratuity assumptions, state professional tax, and old vs new income tax regime for FY 2025-26 and 2026-27.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "TCS Digital In-hand Salary Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Salary · CTC to in-hand" description={DESC} appCategory="FinanceApplication"
      intro={<p><b>On a ₹7 lakh CTC – the package commonly reported for TCS Digital freshers – the estimated monthly in-hand is about ₹51,000 under the new tax regime</b>, after employer PF and gratuity come out of CTC and employee PF and professional tax are deducted. Income tax is nil because taxable income stays under ₹12 lakh. Your figure depends on your actual offer letter, work state and tax choices, so every assumption below can be edited.</p>}
      tool={<TcsSalaryCalculator />}
      faqs={[
        { q: "What is the TCS Digital in-hand salary per month?", a: "With a ₹7,00,000 CTC and this calculator's default assumptions (basic 40% of CTC, PF 12% of basic, gratuity 4.81% of basic, Maharashtra professional tax, new regime), the estimate is about ₹51,400 a month. This is an estimate, not a TCS salary slip figure – your offer letter's component split decides the real number." },
        { q: "Is ₹7 LPA the official TCS Digital package?", a: "No official TCS figure is used here. ₹7 LPA is the package commonly reported for TCS Digital fresher roles in recent hiring cycles. Choose Custom CTC to enter the amount on your own offer letter." },
        { q: "What is the difference between CTC, gross salary, taxable income and take-home?", a: "CTC is the total annual cost to the company, including employer PF and gratuity. Gross salary is CTC minus those employer-side items. Taxable income is gross minus the standard deduction and any allowed exemptions. Take-home is gross minus employee PF, professional tax and income tax." },
        { q: "Which tax regime is better for a TCS Digital fresher?", a: "At around ₹7 lakh, the new regime usually gives nil tax because of the ₹12 lakh rebate limit and ₹75,000 standard deduction. The old regime can only win if you have large HRA exemptions and deductions; the comparison panel shows both." },
        { q: "Why is gratuity in my CTC but not in my salary?", a: "Gratuity is payable only when you leave after completing the qualifying service (generally five years) under the Payment of Gratuity Act, so it is part of CTC but not paid monthly." },
        { q: "Does the calculator include the variable pay or joining bonus?", a: "No. Variable pay and one-time bonuses are not paid monthly and differ by offer, so they are left out. Remove them from the CTC you enter if your offer letter includes them." },
      ]}>
      <Note>Estimates only. Skillsha is not affiliated with Tata Consultancy Services. Salary components are editable assumptions, not TCS&apos;s official salary structure, and the result will not exactly match a TCS salary slip.</Note>
      <Section title="How do I use the TCS Digital salary calculator?">
        <Steps items={["Keep the TCS Digital default (₹7 LPA, commonly reported) or choose Custom CTC and enter your offer amount.", "Pick the financial year and the state where you will work (for professional tax).", "Choose the new or old tax regime; in the old regime add rent and deductions.", "Edit basic %, HRA %, PF basis and gratuity if your offer letter differs.", "Read the monthly in-hand, the breakup table and the regime comparison, then copy or reset."]} />
      </Section>
      <Section title="How is CTC converted to in-hand salary?">
        <Formula>Gross = CTC − employer PF − gratuity</Formula>
        <Formula>Employer PF = employee PF = 12% × basic (or 12% × min(basic, ₹15,000/month))</Formula>
        <Formula>Gratuity provision = 4.81% × basic (15/26 of one month&apos;s basic per year)</Formula>
        <Formula>Take-home = gross − employee PF − professional tax − income tax</Formula>
        <p>HRA and special allowance are parts of gross. Special allowance is whatever remains after basic and HRA.</p>
      </Section>
      <Section title="Which income tax rules are used?">
        <p><b>New regime (default, FY 2025-26):</b> nil up to ₹4 lakh, 5% to ₹8 lakh, 10% to ₹12 lakh, 15% to ₹16 lakh, 20% to ₹20 lakh, 25% to ₹24 lakh and 30% above; standard deduction ₹75,000; Section 87A rebate makes tax nil up to ₹12 lakh taxable income, with marginal relief just above it.</p>
        <p><b>Old regime:</b> nil up to ₹2.5 lakh, 5% to ₹5 lakh, 20% to ₹10 lakh, 30% above; standard deduction ₹50,000; 87A rebate up to ₹5 lakh; HRA exemption, 80C (including employee PF, capped at ₹1.5 lakh), 80D and professional tax are deductible.</p>
        <p>Both add 4% health and education cess. Surcharge (income above ₹50 lakh) is not modelled. FY 2026-27 uses the same slabs on the assumption they are unchanged – verify against the latest Finance Act.</p>
      </Section>
      <Section title="Worked example: ₹7 LPA in Maharashtra, new regime">
        <p>Basic = 40% × 7,00,000 = ₹2,80,000. Employer PF = ₹33,600; gratuity = ₹13,468. Gross = 7,00,000 − 33,600 − 13,468 = <b>₹6,52,932</b>. Taxable = 6,52,932 − 75,000 = ₹5,77,932 → tax nil (87A). Take-home = 6,52,932 − 33,600 (employee PF) − 2,500 (PT) = <b>₹6,16,832 a year ≈ ₹51,403 a month</b>.</p>
      </Section>
      <Section title="Related tools">
        <p>Plan a raise with the <Link href="/tool/salary-hike-calculator" className={a}>salary hike calculator</Link>, write amounts in words with <Link href="/tool/number-to-words" className={a}>number to words</Link>, check an offer with the <Link href="/tool/fake-offer-letter-checker" className={a}>fake offer letter checker</Link>, or estimate other roles with the <Link href="/tools/salary-estimator" className={a}>salary estimator</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[
        { label: "Income Tax Department – tax slabs and rebate (official)", href: "https://www.incometax.gov.in/" },
        { label: "EPFO – contribution rates (official)", href: "https://www.epfindia.gov.in/" },
        { label: "Payment of Gratuity Act, 1972 – Ministry of Labour & Employment", href: "https://labour.gov.in/" },
      ]} />
    </ToolPageShell>
  );
}
