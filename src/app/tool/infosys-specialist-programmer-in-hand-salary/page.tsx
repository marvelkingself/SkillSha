import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import TcsSalaryCalculator from "@/components/tools/salary/TcsSalaryCalculator";
import type { SalaryCompanyPreset } from "@/components/tools/salary/TcsSalaryCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "infosys-specialist-programmer-in-hand-salary";
const TITLE = "Infosys Specialist Programmer Salary: Your Monthly In-hand";
const DESC = "Infosys Specialist Programmer (SP) salary calculator: convert reported SP L1, L2 and L3 packages or your own CTC into monthly in-hand pay, with an old vs new tax regime comparison, gratuity, PF and state professional tax for FY 2025-26 and 2026-27.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Infosys Specialist Programmer In-hand Salary Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";
const REP = "Reported, not official – publicly reported fresher figure; your offer letter decides the real CTC.";

const PRESET: SalaryCompanyPreset = {
  summaryName: "Infosys Specialist Programmer",
  packages: [
    { id: "sp1", label: "SP L1 ≈ ₹9.5 LPA", ctc: 950000, note: "SP Level 1. " + REP },
    { id: "sp2", label: "SP L2 ≈ ₹16 LPA", ctc: 1600000, note: "SP Level 2. " + REP },
    { id: "sp3", label: "SP L3 ≈ ₹21 LPA", ctc: 2100000, note: "SP Level 3. " + REP },
  ],
  basicPct: 40,
  hraPct: 50,
  compareFirst: true,
};

const levels = [
  { l: "SP L1", ctc: "₹9,50,000", gross: "₹8,86,122", nw: "₹69,835", od: "₹63,759" },
  { l: "SP L2", ctc: "₹16,00,000", gross: "₹14,92,416", nw: "₹1,09,733", od: "₹98,569" },
];

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Salary · Infosys SP" description={DESC} appCategory="FinanceApplication"
      intro={<p><b>On the reported ₹9.5 LPA Infosys Specialist Programmer (SP L1) package, the estimated monthly in-hand is about ₹69,800 under the new tax regime, versus about ₹63,800 under the old regime</b> with no extra deductions. The new regime wins because taxable income stays under the ₹12 lakh rebate limit. Higher reported tiers (L2 ≈ ₹16 LPA, L3 ≈ ₹21 LPA) are included as presets. All figures are estimates, not Infosys salary slips.</p>}
      tool={<TcsSalaryCalculator company={PRESET} />}
      faqs={[
        { q: "What is the Infosys Specialist Programmer in-hand salary per month?", a: "For the reported ₹9.5 LPA SP L1 package with default assumptions (basic 40% of CTC, PF 12% of basic, gratuity 4.81%, Maharashtra PT), the estimate is about ₹69,835 a month in the new regime. Reported L2 (₹16 LPA) works out to about ₹1,09,700 a month." },
        { q: "Are these SP packages official Infosys figures?", a: "No. ₹9.5 LPA, ₹16 LPA and ₹21 LPA are figures publicly reported by candidates and career sites for SP L1, L2 and L3 fresher offers. They are labelled 'Reported, not official'. Use Custom CTC for your real offer." },
        { q: "Old or new tax regime: which is better for an Infosys SP?", a: "At ₹9.5 LPA the new regime gives nil tax, so it beats the old regime by about ₹6,000 a month unless you have very large deductions. At ₹16 LPA the new regime still wins by about ₹11,000 a month without big HRA or 80C claims. The comparison card in the tool shows both." },
        { q: "How much tax does an SP L2 pay on ₹16 LPA?", a: "With default assumptions, new-regime taxable income is about ₹14.17 lakh and tax including 4% cess is about ₹96,300 a year. The old regime, with only employee PF under 80C, gives about ₹2.30 lakh." },
        { q: "What is the difference between CTC, gross and take-home?", a: "CTC includes employer PF and gratuity. Gross = CTC − employer PF − gratuity. Take-home = gross − employee PF − professional tax − income tax." },
        { q: "Is a joining bonus part of the SP CTC?", a: "Some reports mention a one-time joining bonus. It is not monthly salary, so subtract it from the CTC you enter if your offer letter includes it." },
        { q: "Does the calculator handle surcharge for high salaries?", a: "No. Surcharge applies only above ₹50 lakh of income, far above SP fresher packages." },
      ]}>
      <Note>Estimates only. Skillsha is not affiliated with Infosys Limited. SP package presets are publicly reported figures, not official Infosys numbers, and the result is not an official salary slip.</Note>

      <Section title="Old vs new regime: how much does each SP level take home?">
        <p>Default assumptions, Maharashtra, no rent or extra deductions in the old regime:</p>
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-[14px] text-left">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-3 px-4">Level (reported)</th><th className="py-3 px-4">CTC</th><th className="py-3 px-4">Gross</th><th className="py-3 px-4">New regime / month</th><th className="py-3 px-4">Old regime / month</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              {levels.map((r) => (
                <tr key={r.l}><td className="py-2.5 px-4 font-bold text-brand-orange">{r.l}</td><td className="py-2.5 px-4">{r.ctc}</td><td className="py-2.5 px-4">{r.gross}</td><td className="py-2.5 px-4 font-bold">{r.nw}</td><td className="py-2.5 px-4">{r.od}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[13px] text-zinc-500">SP L3 (≈ ₹21 LPA reported) is available as a preset in the calculator.</p>
      </Section>

      <Section title="How do I use the Infosys SP salary calculator?">
        <Steps items={["Choose SP L1, L2 or L3 (reported figures) or Custom CTC.", "Select financial year and work state for professional tax.", "Check the old vs new regime card at the top of the results.", "Switch to the old regime and add rent, 80C and 80D if you want to test deductions.", "Edit basic %, HRA %, PF basis and gratuity to match your offer; copy or reset."]} />
      </Section>

      <Section title="What formula converts SP CTC to in-hand salary?">
        <Formula>Gross = CTC − 12% × basic (employer PF) − 4.81% × basic (gratuity)</Formula>
        <Formula>New-regime taxable = gross − ₹75,000</Formula>
        <Formula>Old-regime taxable = gross − HRA exemption − ₹50,000 − PT − 80C/80D</Formula>
        <Formula>Take-home = gross − employee PF − PT − income tax (incl. 4% cess)</Formula>
        <p><b>FY 2026-27 is assumed to use the same slabs and rebate as FY 2025-26</b> (Finance Act 2025). Verify against the latest Finance Act.</p>
      </Section>

      <Section title="Worked example: SP L1 ₹9.5 LPA, both regimes">
        <p>Basic = ₹3,80,000; employer PF = ₹45,600; gratuity = ₹18,278. Gross = <b>₹8,86,122</b>.</p>
        <p><b>New:</b> taxable ₹8,11,122 → nil (87A). Take-home = 8,86,122 − 45,600 − 2,500 = ₹8,38,022 ≈ <b>₹69,835/month</b>.</p>
        <p><b>Old:</b> taxable = 8,86,122 − 50,000 − 2,500 − 45,600 = ₹7,88,022. Tax = 12,500 + 20% × 2,88,022 = ₹70,104 + 4% cess = ₹72,909. Take-home ≈ ₹7,65,113 ≈ <b>₹63,759/month</b>.</p>
      </Section>

      <Section title="What does this calculator not cover?">
        <ul className="list-disc pl-5 space-y-1">
          <li>Infosys&apos;s actual salary components, variable pay and joining bonus.</li>
          <li>Part-year salary if you join mid-year, and surcharge above ₹50 lakh.</li>
          <li>Employer NPS, meal cards or flexible benefit plans.</li>
        </ul>
      </Section>

      <Section title="Related tools">
        <p>See the <Link href="/tool/infosys-dse-in-hand-salary" className={a}>Infosys DSE salary calculator</Link> and the <Link href="/tool/tcs-digital-in-hand-salary" className={a}>TCS Digital salary calculator</Link>, or plan increments with the <Link href="/tool/salary-hike-calculator" className={a}>salary hike calculator</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[
        { label: "Income Tax Department – tax slabs and rebate (official)", href: "https://www.incometax.gov.in/" },
        { label: "EPFO – contribution rates (official)", href: "https://www.epfindia.gov.in/" },
        { label: "Payment of Gratuity Act, 1972 – Ministry of Labour & Employment", href: "https://labour.gov.in/" },
      ]} />
    </ToolPageShell>
  );
}
