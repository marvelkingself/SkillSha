import Link from "next/link";
import ToolPageShell, { Section, Steps, Note } from "@/components/tools/shared/ToolPageShell";
import OfferLetterChecker from "@/components/tools/offer/OfferLetterChecker";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "fake-offer-letter-checker";
const TITLE = "Fake Offer Letter Checker: Check Before You Pay or Share";
const DESC = "Free fake offer letter checker: paste a job offer to spot fee demands, free-email recruiters, urgency and other job-scam red flags. Runs privately in your browser – nothing is uploaded.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Fake Offer Letter Checker by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Job fraud awareness · Private" description={DESC} appCategory="UtilitiesApplication"
      intro={<p>Got an offer that seems too good to be true? Paste the letter or recruiter message and fill in the company details. The checker highlights <b>common job-scam warning signs</b>, such as fee demands, UPI payment requests, free email addresses and pressure tactics, and gives you a <b>preliminary risk category</b> with steps to verify the offer. It never tells you a letter is definitely fake or genuine.</p>}
      tool={<OfferLetterChecker />}
      faqs={[
        { q: "How can I identify a fake offer letter?", a: "Common signs include requests for registration, training or security-deposit fees; payment by UPI or to a personal account; a recruiter using Gmail or Yahoo instead of a company domain; selection without an interview; pressure to pay within hours; and missing company address or contact details." },
        { q: "Can this tool confirm an offer letter is genuine?", a: "No. It is an automated, pattern-based preliminary risk assessment. Only the employer can confirm an offer. Contact HR through details you find yourself on the company’s official website." },
        { q: "Is my offer letter uploaded or stored?", a: "No. The analysis runs entirely in your browser. Nothing is sent to Skillsha’s servers or to any AI service, and the text is cleared when you refresh or press Clear." },
        { q: "Do genuine companies ask for money before joining?", a: "Reputable employers do not charge candidates to get a job or to join. Treat any request for payment to secure a job as a serious warning sign." },
        { q: "What should I do if I’ve been scammed?", a: "Stop all payments, keep the messages and receipts, inform your bank and report the fraud at cybercrime.gov.in or by calling 1930 (India’s cybercrime helpline)." },
      ]}>
      <Section title="How to use the fake offer letter checker">
        <Steps items={[
          "Copy the full text of the offer letter, email or WhatsApp/Telegram message and paste it in the box. You can remove your own personal details first.",
          "Fill in the company checklist (company name, website, recruiter email and phone, office address, HR contact) with what you were given.",
          "Click “Check risk indicators”.",
          "Review the risk category, each indicator and why it matters, and the highlighted phrases in your text.",
          "Follow the verification steps before you pay anything or share documents.",
        ]} />
      </Section>
      <Section title="How the risk assessment works">
        <p>The checker looks for patterns that appear often in recruitment fraud and gives each one a weight:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><b>High-weight signs:</b> requests for fees or deposits, UPI or wallet payments, OTP or banking details, and task-based “like and earn” jobs.</li>
          <li><b>Medium-weight signs:</b> urgency, no interview, unrealistic pay, WhatsApp-only contact, a free email domain, an email domain that doesn’t match the website, and requests for ID documents.</li>
          <li><b>Low-weight signs:</b> generic greetings, requests for secrecy, “authorised agency” claims, and missing company details.</li>
        </ul>
        <p>Details usually seen in genuine letters, such as a CTC breakup, probation terms, reporting manager or a CIN/GSTIN, lower the score slightly. Any high-weight sign places the letter in <b>High Risk Indicators</b>.</p>
        <Note>Pattern matching can miss well-crafted scams and can flag harmless wording. Treat the result as a prompt to verify the offer, not as proof, and never as an accusation against any company.</Note>
      </Section>
      <Section title="Safety recommendations">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Never pay money to secure an unverified job.</li>
          <li>Verify the recruiter through the company’s official website and careers page.</li>
          <li>Contact HR using contact information you have verified independently.</li>
          <li>Check that email domains exactly match the company’s domain. Watch for look-alike spellings.</li>
          <li>Never share OTPs, passwords, card PINs or banking details.</li>
          <li>Be cautious of urgent payment demands and “offer expires today” messages.</li>
        </ul>
        <p>Building real skills is the best protection against fake job promises. See Skillsha’s <Link href="/courses" className="text-brand-orange font-semibold hover:underline">placement-focused courses</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
