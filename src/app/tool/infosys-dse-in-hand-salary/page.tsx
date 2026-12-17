import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import TcsSalaryCalculator from "@/components/tools/salary/TcsSalaryCalculator";
import type { SalaryCompanyPreset } from "@/components/tools/salary/TcsSalaryCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "infosys-dse-in-hand-salary";
const TITLE = "Infosys Digital Specialist Engineer Salary: Your Monthly In-hand";
const DESC = "Infosys DSE salary calculator: turn the reported ₹6.25 LPA Digital Specialist Engineer CTC (or your own offer) into monthly in-hand pay with editable basic, HRA, PF, gratuity, state professional tax and old vs new tax regime for FY 2025-26 and 2026-27.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Infosys DSE In-hand Salary Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

const PRESET: SalaryCompanyPreset = {
  summaryName: "Infosys Digital Specialist Engineer",
  packages: [{ id: "dse", label: "Infosys DSE (reported)", ctc: 625000, note: "the package publicly reported for Infosys Digital Specialist Engineer freshers. Reported, not official – your offer letter decides the real CTC." }],
  basicPct: 40,
  hraPct: 50,
};

const card = "rounded-2xl border border-zinc-200 dark:border-white/10 p-4 bg-white/70 dark:bg-zinc-900/40";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Salary · Infosys DSE" description={DESC} appCategory="FinanceApplication"
      intro={<p><b>On the reported ₹6.25 LPA Infosys Digital Specialist Engineer (DSE) package, the estimated monthly in-hand is about ₹45,900 under the new tax regime</b> (Maharashtra professional tax, default assumptions). Income tax is nil because taxable income stays well under ₹12 lakh. This is an estimate, not an Infosys salary slip – edit any component to match your offer letter.</p>}
      tool={<TcsSalaryCalculator company={PRESET} />}
      faqs={[
        { q: "What is the Infosys DSE in-hand salary per month?", a: "On a ₹6,25,000 CTC with basic at 40% of CTC, PF at 12% of basic, gratuity at 4.81% of basic and Maharashtra professional tax, the new-regime estimate is about ₹45,873 a month. Your actual figure depends on the component split in your offer letter." },
        { q: "Is ₹6.25 LPA the official Infosys DSE package?", a: "No. ₹6.25 LPA is the figure publicly reported for Digital Specialist Engineer fresher offers in recent hiring cycles. Skillsha has not seen an official Infosys salary structure; use Custom CTC to enter your own offer." },
        { q: "Will I pay income tax on a ₹6.25 LPA DSE salary?", a: "Under the new regime for FY 2025-26, no. Taxable income after the ₹75,000 standard deduction is about ₹5.08 lakh, and the Section 87A rebate makes tax nil up to ₹12 lakh." },
        { q: "What is the difference between CTC, gross and take-home for Infosys DSE?", a: "CTC includes employer PF and gratuity, which you do not receive monthly. Gross = CTC − employer PF − gratuity. Take-home = gross − employee PF − professional tax − income tax." },
        { q: "How much gratuity is included in the DSE CTC?", a: "This calculator assumes 4.81% of basic (15/26 of a month's basic per year), about ₹12,025 a year on ₹6.25 LPA. It is paid only on leaving after the qualifying service period, generally five years." },
        { q: "Does professional tax change my DSE in-hand?", a: "Yes, slightly. Karnataka, Maharashtra, Telangana, Tamil Nadu, West Bengal and Gujarat levy up to ₹2,500 a year; Delhi NCR, Haryana and Uttar Pradesh do not. Pick your work state in the calculator." },
        { q: "Are joining bonus or variable pay included?", a: "No. One-time bonuses and variable pay are not part of monthly salary. Remove them from the CTC you enter if your offer letter bundles them in." },
      ]}>
      <Note>Estimates only. Skillsha is not affiliated with Infosys Limited. The ₹6.25 LPA preset is a publicly reported figure, not an official Infosys number, and the result is not an official salary slip.</Note>

      <Section title="How much does an Infosys DSE take home in each state?">
        <p>Same ₹6.25 LPA CTC, new regime, default components. Only professional tax changes:</p>
        <div className="grid sm:grid-cols-3 gap-3">
          <div className={card}><b>Maharashtra / Tamil Nadu</b><div className="text-2xl font-black mt-1">≈ ₹45,873</div><div className="text-[13px] text-zinc-500">PT ₹2,500 a year</div></div>
          <div className={card}><b>Karnataka / Telangana / Gujarat</b><div className="text-2xl font-black mt-1">≈ ₹45,881</div><div className="text-[13px] text-zinc-500">PT ₹2,400 a year</div></div>
          <div className={card}><b>Delhi NCR / Haryana / UP</b><div className="text-2xl font-black mt-1">≈ ₹46,081</div><div className="text-[13px] text-zinc-500">No PT</div></div>
        </div>
      </Section>

      <Section title="How do I use the Infosys DSE salary calculator?">
        <Steps items={["Keep the Infosys DSE preset (₹6.25 LPA, reported) or choose Custom CTC.", "Choose the financial year and your work state.", "Pick the new or old regime; for the old regime add rent, 80C and other deductions.", "Edit basic %, HRA %, PF basis and gratuity to match your offer letter.", "Read the monthly in-hand, breakup table and regime comparison; copy or reset."]} />
      </Section>

      <Section title="How is the DSE CTC converted to in-hand pay?">
        <Formula>Gross = CTC − employer PF (12% × basic) − gratuity (4.81% × basic)</Formula>
        <Formula>Take-home = gross − employee PF − professional tax − income tax</Formula>
        <p>HRA defaults to 50% of basic and special allowance is the balance of gross. New regime: ₹75,000 standard deduction, slabs 0/5/10/15/20/25/30% at ₹4/8/12/16/20/24 lakh, 87A rebate up to ₹12 lakh, 4% cess. Old regime: ₹50,000 standard deduction, HRA exemption, 80C (incl. employee PF) up to ₹1.5 lakh. <b>FY 2026-27 is assumed to use the same rules as FY 2025-26</b>; verify against the latest Finance Act.</p>
      </Section>

      <Section title="Worked example: ₹6.25 LPA, Maharashtra, new regime">
        <p>Basic = 40% × 6,25,000 = ₹2,50,000. Employer PF = ₹30,000; gratuity = ₹12,025. Gross = 6,25,000 − 30,000 − 12,025 = <b>₹5,82,975</b>. Taxable = 5,82,975 − 75,000 = ₹5,07,975 → tax nil. Take-home = 5,82,975 − 30,000 − 2,500 = <b>₹5,50,475 a year ≈ ₹45,873 a month</b>.</p>
      </Section>

      <Section title="What are the limitations of this estimate?">
        <ul className="list-disc pl-5 space-y-1">
          <li>Infosys&apos;s real component split (basic %, allowances, meal cards, NPS) may differ.</li>
          <li>Variable pay, joining bonus, relocation and insurance premiums are not modelled.</li>
          <li>Surcharge above ₹50 lakh and mid-year joining (part-year salary) are not modelled.</li>
          <li>Professional tax slabs are simplified; local rules can vary.</li>
        </ul>
      </Section>

      <Section title="Related tools">
        <p>Compare with the <Link href="/tool/infosys-specialist-programmer-in-hand-salary" className={a}>Infosys Specialist Programmer salary calculator</Link> or the <Link href="/tool/tcs-digital-in-hand-salary" className={a}>TCS Digital salary calculator</Link>, plan a raise with the <Link href="/tool/salary-hike-calculator" className={a}>salary hike calculator</Link>, or check an offer with the <Link href="/tool/fake-offer-letter-checker" className={a}>fake offer letter checker</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[
        { label: "Income Tax Department – tax slabs and rebate (official)", href: "https://www.incometax.gov.in/" },
        { label: "EPFO – contribution rates (official)", href: "https://www.epfindia.gov.in/" },
        { label: "Payment of Gratuity Act, 1972 – Ministry of Labour & Employment", href: "https://labour.gov.in/" },
      ]} />
    </ToolPageShell>
  );
}
