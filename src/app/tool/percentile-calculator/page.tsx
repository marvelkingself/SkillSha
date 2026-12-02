import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import PercentileCalculator from "@/components/tools/percentile/PercentileCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "percentile-calculator";
const TITLE = "Percentile Calculator: Where Does a Value Stand?";
const DESC = "Free percentile calculator: find the percentile rank of a score in any dataset (ties handled) or the value at a given percentile, with sorted data, a chart and full working.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Percentile Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Statistics · Two modes" description={DESC} appCategory="UtilitiesApplication"
      intro={<p>Paste a list of numbers to find out <b>what percentile a score is at</b>, or <b>which value sits at a given percentile</b>. Ties are handled with the standard mid-rank method, and you’ll see the sorted data, a dot plot and every step.</p>}
      tool={<PercentileCalculator />}
      faqs={[
        { q: "What is a percentile rank?", a: "A percentile rank is the percentage of values in a dataset that fall below a given score, with tied values counted as half. A score at the 80th percentile is higher than about 80% of the group." },
        { q: "How does this calculator handle ties?", a: "It uses PR = (B + 0.5 × E) ÷ N × 100, where B is the number of values below the score and E the number equal to it. Half of the ties are counted as below, which keeps the result fair when many people share a score." },
        { q: "How is the value at a percentile calculated?", a: "The data is sorted, the position is found with rank = P/100 × (N − 1) + 1, and the value is interpolated between the two neighbouring values. This matches Excel’s PERCENTILE.INC and NumPy’s default method." },
        { q: "What is the difference between percentile and percentage?", a: "A percentage measures your own score against the maximum (e.g. 72 out of 100 = 72%). A percentile compares you with other people (e.g. the 95th percentile means you scored higher than about 95% of them). A 72% score could be the 95th percentile in a hard exam." },
        { q: "Why might my exam’s percentile differ from this result?", a: "Exams such as JEE Main or CAT use their own published formulas and normalisation across sessions. This tool uses general statistical definitions." },
      ]}>
      <Section title="How to use the percentile calculator">
        <Steps items={[
          "Choose a mode: “Percentile rank of a score” or “Value at a percentile”.",
          "Paste or type your dataset, separated by commas, spaces or new lines. You can also load an example.",
          "Enter the score to rank, or the percentile (0–100) you want the value for.",
          "Read the result, the formula with your numbers, the sorted list and the dot plot.",
        ]} />
      </Section>
      <Section title="Formulas">
        <Formula>Percentile rank: PR = (B + 0.5·E) ÷ N × 100</Formula>
        <Formula>Value at P: r = P/100 × (N − 1);  value = x₍⌊r⌋₎ + (r − ⌊r⌋) × (x₍⌈r⌉₎ − x₍⌊r⌋₎)</Formula>
      </Section>
      <Section title="Worked example with ties">
        <p>Data: 60, 60, 60, 65, 70, 70, 75, 80 (N = 8). For a score of 60: B = 0 and E = 3, so PR = (0 + 1.5) ÷ 8 × 100 = <b>18.75</b>. For a score of 70: B = 4 and E = 2, so PR = (4 + 1) ÷ 8 × 100 = <b>62.5</b>.</p>
        <p>The 25th percentile value: r = 0.25 × 7 = 1.75 (0-based), which lies between the 2nd and 3rd values (60 and 60), so the value = <b>60</b>.</p>
        <Note>Different textbooks and software use slightly different percentile definitions, so small differences from other tools are normal.</Note>
      </Section>
    </ToolPageShell>
  );
}
