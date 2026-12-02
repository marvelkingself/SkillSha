import Link from "next/link";
import ToolPageShell, { Section, Steps, Note } from "@/components/tools/shared/ToolPageShell";
import QuizEngine from "@/components/tools/exams/QuizEngine";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "tally-prime-mcq-quiz";
const TITLE = "Tally Prime MCQ Quiz: Test Your Accounting and Tally Skills";
const DESC = "Free Tally Prime MCQ quiz with 210 original questions on company creation, ledgers, groups, vouchers, inventory, GST, banking and reports – choose topics and levels, get instant feedback and explanations.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Tally Prime MCQ Quiz by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="TallyPrime · Accounting · GST" description={DESC}
      intro={<p>Test your <b>TallyPrime</b> knowledge with 210 original MCQs written in current TallyPrime terminology – from the Gateway of Tally and company creation to vouchers, inventory, GST returns, banking and financial reports. Pick the topics you are studying, choose a difficulty level and see explanations as you go.</p>}
      tool={<QuizEngine quiz="tally" />}
      faqs={[
        { q: "Which version of Tally does this quiz use?", a: "Questions use TallyPrime terminology and shortcuts. Where a feature or menu differs from the older Tally.ERP 9, the explanation says so." },
        { q: "What topics are included?", a: "Tally Prime Fundamentals, Company Creation, Ledger Creation, Groups and Ledgers, Accounting Vouchers, Inventory Management, GST in Tally Prime, Purchase and Sales Entries, Banking, and Reports and Financial Statements." },
        { q: "What are the main voucher shortcut keys in TallyPrime?", a: "F4 Contra, F5 Payment, F6 Receipt, F7 Journal, F8 Sales and F9 Purchase; Ctrl+A accepts a screen." },
        { q: "How many predefined groups does Tally have?", a: "28 – 15 primary groups and 13 sub-groups." },
        { q: "Is this quiz useful for job interviews?", a: "Yes – accounts executive and data-entry interviews often test voucher types, GST handling and reports, which this quiz covers with explanations." },
      ]}>
      <Section title="How to use the Tally Prime quiz">
        <Steps items={["Select one or more topics (e.g. only GST in Tally Prime).", "Choose Beginner, Intermediate, Advanced or Mixed and the number of questions.", "Use Practice mode for instant explanations or Exam mode for a final score.", "Finish to see topic-wise results and review every answer."]} />
      </Section>
      <Section title="What you will practise">
        <ul className="list-disc pl-5 space-y-1">
          <li>Creating and altering companies, features (F11) and security.</li>
          <li>Ledgers under the right groups – debtors, creditors, bank, duties and taxes.</li>
          <li>Contra, payment, receipt, journal, sales, purchase, debit and credit notes.</li>
          <li>Stock items, groups, units, godowns and stock journals.</li>
          <li>GST rates, CGST/SGST/IGST, HSN/SAC, GSTR-1 and GSTR-3B reports.</li>
          <li>Bank reconciliation, cheque printing, Day Book, Trial Balance, P&amp;L and Balance Sheet.</li>
        </ul>
        <Note>TallyPrime is a product of Tally Solutions Pvt. Ltd. This quiz is an independent learning resource and is not affiliated with Tally Solutions.</Note>
      </Section>
      <Section title="Results">
        <p>Your summary shows score, accuracy, time and your weakest topics first, followed by the full review. Also try the <Link href="/tool/adca-practice-test" className="text-brand-orange font-semibold hover:underline">ADCA Practice Test</Link> and the <Link href="/tool/dca-practice-test" className="text-brand-orange font-semibold hover:underline">DCA Practice Test</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
