import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import NumberToWords from "@/components/tools/numbers/NumberToWords";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "number-to-words";
const TITLE = "Number to Words: Lakh, Crore, Million and Rupee Wording";
const DESC = "Free number to words converter: write any number in words in the Indian system (lakh, crore, arab, kharab) or international system (million, billion, trillion), plus rupees and paise wording for cheques and invoices.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Number to Words Converter by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Indian & international systems" description={DESC} appCategory="UtilitiesApplication"
      intro={<p>Type a number and this <b>number to words converter</b> writes it out instantly – in the <b>Indian numbering system</b> (thousand, lakh, crore, arab, kharab), the <b>international system</b> (thousand, million, billion, trillion), as an <b>amount in Indian rupees and paise</b>, or in the formal “Rupees … Only” style used on cheques and invoices. Decimals and negative numbers are supported, and you can copy the result with one click.</p>}
      tool={<NumberToWords />}
      faqs={[
        { q: "How do you write 1250000 in words?", a: "Indian system: Twelve Lakh Fifty Thousand. International system: One Million Two Hundred Fifty Thousand." },
        { q: "How many zeros are in a lakh and a crore?", a: "1 lakh = 1,00,000 (5 zeros) = 100 thousand. 1 crore = 1,00,00,000 (7 zeros) = 10 million. 1 arab = 100 crore = 1 billion, and 1 kharab = 100 arab = 100 billion." },
        { q: "How do I write an amount in words on a cheque?", a: "Write “Rupees”, the amount in words, “and … Paise” if there are paise, then “Only” – for example ₹4,520.50 is “Rupees Four Thousand Five Hundred Twenty and Fifty Paise Only”. Use the Cheque / Invoice mode." },
        { q: "How are decimals converted?", a: "In plain modes the digits after the point are read one by one (12.05 → Twelve Point Zero Five). In rupee modes the decimal part is rounded to paise (two places)." },
        { q: "What is the largest number supported?", a: "Up to 15 digits before the decimal point – 999,999,999,999,999 (999 trillion; 99 neel 99 kharab… in the Indian system) – and up to 10 decimal places." },
      ]}>
      <Section title="How to use the number to words converter">
        <Steps items={["Choose a mode: Number to Words, Indian System, International System, Amount in Rupees or Cheque / Invoice.", "Type or paste the number – commas and spaces are ignored.", "Read the wording; switch letter case if you need UPPER CASE for a cheque.", "Click Copy to paste the words into your document, invoice or form."]} />
      </Section>
      <Section title="Indian vs international place values">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-[14px] text-left">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-2.5 px-4">Value</th><th className="py-2.5 px-4">Indian</th><th className="py-2.5 px-4">International</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              {[["1,000", "One Thousand", "One Thousand"], ["1,00,000 (100,000)", "One Lakh", "One Hundred Thousand"], ["10,00,000 (1,000,000)", "Ten Lakh", "One Million"], ["1,00,00,000 (10,000,000)", "One Crore", "Ten Million"], ["1,00,00,00,000 (1,000,000,000)", "One Arab", "One Billion"], ["1,00,00,00,00,000 (100,000,000,000)", "One Kharab", "One Hundred Billion"]].map((r) => (
                <tr key={r[0]}>{r.map((c) => <td key={c} className="py-2 px-4">{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section title="How the conversion works">
        <p>The Indian system groups the last three digits, then pairs of digits (12,50,000); the international system groups every three digits (1,250,000). Each group is converted to words (up to “Nine Hundred Ninety Nine”) and followed by its place name. Working on the digit string avoids rounding errors for very large numbers.</p>
        <Formula>12,50,000 → [12] Lakh [50] Thousand [000] → Twelve Lakh Fifty Thousand</Formula>
        <Note>Rupee rounding: paise are rounded half-up to two decimals, so ₹99.995 becomes One Hundred Rupees. Cheque mode does not accept negative amounts.</Note>
      </Section>
      <Section title="Examples">
        <ul className="list-disc pl-5 space-y-1">
          <li>99,999 → Ninety Nine Thousand Nine Hundred Ninety Nine</li>
          <li>1,00,00,000 → One Crore (Ten Million)</li>
          <li>45,250.75 as rupees → Forty Five Thousand Two Hundred Fifty Rupees and Seventy Five Paise</li>
          <li>−3,021 → Minus Three Thousand Twenty One</li>
        </ul>
        <p>Working with salaries? Try the <Link href="/tool/salary-hike-calculator" className="text-brand-orange font-semibold hover:underline">Salary Hike Calculator</Link>.</p>
      </Section>
      <Section title="Benefits">
        <p>Accurate wording for invoices, cheques, legal documents and homework, with both numbering systems side by side. Everything runs in your browser – nothing is sent to a server.</p>
      </Section>
    </ToolPageShell>
  );
}
