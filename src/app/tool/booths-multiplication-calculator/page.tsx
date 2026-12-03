import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import BoothCalculator from "@/components/tools/booth/BoothCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "booths-multiplication-calculator";
const TITLE = "Booth's Multiplication Calculator: Every Step of the Register Table";
const DESC = "Booth's algorithm calculator for signed binary multiplication: converts decimals to two's complement and shows A, Q, Q-1 and M at every step, with add/subtract decisions, arithmetic right shifts and the final product.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Booth's Multiplication Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Computer organisation · Binary arithmetic" description={DESC} appCategory="UtilitiesApplication"
      intro={<p><b>Booth&apos;s algorithm multiplies two signed binary numbers in two&apos;s complement by looking at the last bit of Q and the extra bit Q₋₁ in each of n steps:</b> 10 means A = A − M, 01 means A = A + M, and 00 or 11 means no operation – then A, Q and Q₋₁ are shifted right arithmetically. Enter any two integers and a bit width below to see the real register values after every operation, step through them one at a time, and get the product in binary and decimal.</p>}
      tool={<BoothCalculator />}
      faqs={[
        { q: "What is Booth's multiplication algorithm?", a: "Booth's algorithm is a method for multiplying signed binary integers in two's complement form. It scans the multiplier bit pairs (Q0, Q-1) and adds or subtracts the multiplicand only when the pair is 01 or 10, then performs an arithmetic right shift. It was published by Andrew D. Booth in 1951." },
        { q: "What do A, Q, Q-1 and M mean?", a: "M holds the multiplicand, Q holds the multiplier, A is the accumulator that starts at 0, and Q-1 is an extra bit to the right of Q that starts at 0. At the end, A followed by Q holds the 2n-bit product." },
        { q: "What is an arithmetic right shift?", a: "All bits of the combined A, Q, Q-1 register move one place to the right, the last bit of Q moves into Q-1, the last bit of A moves into the first bit of Q, and the sign bit of A is copied so the sign is preserved." },
        { q: "How many steps does Booth's algorithm take?", a: "Exactly n steps for n-bit operands. Each step has one decision (add, subtract or nothing) followed by one arithmetic right shift." },
        { q: "Can Booth's algorithm overflow?", a: "The 2n-bit product of two n-bit numbers always fits, so the final result cannot overflow. The one special case is a multiplicand equal to the most negative n-bit value (for example −8 in 4 bits), whose negative does not fit in n bits; this calculator then adds one guard bit to A and M, which is the standard fix." },
      ]}>
      <Note>The table is produced by actually running Booth&apos;s algorithm on the registers – every row is a real intermediate value, and the final product is checked against ordinary multiplication. Inputs outside the range of the chosen bit width are rejected with the minimum width you need.</Note>
      <Section title="How do I use the Booth's algorithm calculator?">
        <Steps items={["Enter the multiplicand (M) and the multiplier (Q) as decimal integers – negative numbers are allowed.", "Choose a bit width. Each value must fit in that many bits of two's complement.", "Read the binary forms of M, −M and Q, then the register table for every step.", "Press Step through to reveal one operation at a time, with the active row highlighted.", "Check the final product in binary and decimal."]} />
      </Section>
      <Section title="Booth's algorithm steps">
        <Formula>Initialise: A = 0, Q = multiplier, Q₋₁ = 0, M = multiplicand, count = n</Formula>
        <Formula>Q₀Q₋₁ = 10 → A = A − M   ·   01 → A = A + M   ·   00 / 11 → no operation</Formula>
        <Formula>Arithmetic shift right A, Q, Q₋₁; count = count − 1; repeat until count = 0</Formula>
        <p>The product is the 2n-bit value A Q. If its first bit is 1 the product is negative; subtract 2<sup>2n</sup> from the unsigned value to get the decimal result.</p>
      </Section>
      <Section title="Worked example: 7 × 3 with 4 bits">
        <p>M = 0111, −M = 1001, Q = 0011. Step 1: Q₀Q₋₁ = 10, so A = 0000 + 1001 = 1001, then shift → A = 1100, Q = 1001, Q₋₁ = 1. Step 2: pair 11, shift → A = 1110, Q = 0100, Q₋₁ = 1. Step 3: pair 01, A = 1110 + 0111 = 0101, shift → A = 0010, Q = 1010, Q₋₁ = 0. Step 4: pair 00, shift → A = 0001, Q = 0101. Product = 0001 0101 = <b>21</b>.</p>
      </Section>
      <Section title="Why Booth's algorithm is used">
        <p>A run of 1s in the multiplier is handled with one subtraction at its start and one addition at its end instead of one addition per bit, and negative multipliers need no special handling. That is why Booth recoding is a standard topic in computer organisation and appears in GATE CS. Practise more COA questions in the <Link href="/tool/gate-cse-mock-test" className={a}>GATE CSE Mock Test</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[
        { label: "A. D. Booth (1951), A Signed Binary Multiplication Technique, The Quarterly Journal of Mechanics and Applied Mathematics 4(2), 236–240", href: "https://doi.org/10.1093/qjmam/4.2.236" },
      ]} />
    </ToolPageShell>
  );
}
