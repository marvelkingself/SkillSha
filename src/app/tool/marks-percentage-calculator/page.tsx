import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import MarksPercentCalculator from "@/components/tools/marks/MarksPercentCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "marks-percentage-calculator";
const TITLE = "Marks Percentage Calculator: Find Your Exam Percentage Fast";
const DESC = "Free marks percentage calculator for school and college: get your percentage for one exam or many subjects, with subject-wise percentages, total marks and the exact formula.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Marks Percentage Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="School · College · Board exams" description={DESC} appCategory="UtilitiesApplication"
      intro={<p>Convert your marks into a percentage in seconds. Use <b>Single Exam</b> mode for one paper, or <b>Multiple Subjects</b> mode for a full marksheet with a percentage for each subject and your overall result. It works for board exams, semester exams and unit tests.</p>}
      tool={<MarksPercentCalculator />}
      faqs={[
        { q: "How do I calculate my marks percentage?", a: "Percentage = (marks obtained ÷ maximum marks) × 100. For example, 432 out of 500 = 86.4%." },
        { q: "How do I calculate overall percentage for many subjects?", a: "Add all marks obtained and all maximum marks, then divide: (Σ obtained ÷ Σ maximum) × 100. Do not simply average the subject percentages unless every subject has the same maximum marks or your institution asks for an equal-weighted average." },
        { q: "Why is the average of subject percentages different from my overall percentage?", a: "If subjects have different maximum marks (e.g. 100 and 50), averaging the percentages gives each subject equal weight, while the total-based method weights them by marks. The total-based method is the standard one." },
        { q: "Can I calculate best-of-five percentage?", a: "Yes. Add only the five subjects you want to count, or remove the others, and the calculator gives the percentage for those subjects." },
        { q: "How do I convert CGPA to percentage instead?", a: "CGPA conversion depends on your university. Use one of our university converters, such as the GTU, VTU or KTU CGPA to Percentage calculators." },
      ]}>
      <Section title="How to use the marks percentage calculator">
        <Steps items={[
          "Pick Single Exam or Multiple Subjects.",
          "Single Exam: enter marks obtained and maximum marks.",
          "Multiple Subjects: enter each subject with its marks and maximum. Add or remove rows as needed.",
          "Choose the overall method: total-based (standard) or equal-weighted average.",
          "Read your percentage on the result ring, plus the totals and the formula with your numbers.",
        ]} />
      </Section>
      <Section title="Percentage formula">
        <Formula>Percentage = (Marks Obtained ÷ Maximum Marks) × 100</Formula>
        <Formula>Overall % = (Σ Marks Obtained ÷ Σ Maximum Marks) × 100</Formula>
      </Section>
      <Section title="Worked examples">
        <p><b>Single exam:</b> 432 ÷ 500 × 100 = <b>86.40%</b>.</p>
        <p><b>Multiple subjects:</b> English 78/100, Maths 92/100, Science 85/100 gives 255 ÷ 300 × 100 = <b>85.00%</b>.</p>
        <p><b>Different maximums:</b> Theory 80/100 (80%) and Practical 45/50 (90%). Total-based: 125 ÷ 150 = <b>83.33%</b>. An equal-weighted average would give 85%, which overstates the result.</p>
        <Note>Some boards and universities use special rules, such as best-of-five subjects, grace marks or excluding additional subjects. Follow your institution’s rule.</Note>
      </Section>
      <Section title="Why use this calculator">
        <ul className="list-disc pl-5 space-y-2">
          <li>It uses the correct total-based method by default and shows the equal-weighted result only if you choose it.</li>
          <li>Subject-wise percentages show at a glance where you lost marks.</li>
          <li>It checks your inputs, such as obtained marks above the maximum or a zero maximum.</li>
        </ul>
        <p>Also see the <Link href="/tool/percentile-calculator" className="text-brand-orange font-semibold hover:underline">Percentile Calculator</Link> to compare your score with classmates.</p>
      </Section>
    </ToolPageShell>
  );
}
