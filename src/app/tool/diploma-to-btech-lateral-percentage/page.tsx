import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import DiplomaPercentCalculator from "@/components/tools/marks/DiplomaPercentCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "diploma-to-btech-lateral-percentage";
const TITLE = "Diploma Percentage Calculator: For B.Tech Lateral Entry";
const DESC = "Diploma percentage calculator for B.Tech lateral entry: enter semester-wise or subject-wise marks to get each semester's percentage, aggregate diploma percentage and alternative methods, then compare with your admission threshold.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Diploma Percentage Calculator for B.Tech Lateral Entry by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Polytechnic · Lateral entry" description={DESC}
      intro={<p><b>Aggregate diploma percentage = total marks obtained in all semesters ÷ total maximum marks × 100.</b> For example, 3,150 out of 4,500 across six semesters is 70%. This is different from averaging each semester&apos;s percentage, and some boards or admission notifications use only final-year marks – so the calculator shows every method side by side and lets you compare the result with the minimum percentage in your lateral entry notification.</p>}
      tool={<DiplomaPercentCalculator />}
      faqs={[
        { q: "How do I calculate my diploma percentage?", a: "Add the marks obtained in every semester and divide by the total maximum marks of those semesters, then multiply by 100. Example: 3,150 ÷ 4,500 × 100 = 70%." },
        { q: "Is aggregate percentage the same as the average of semester percentages?", a: "Only when every semester has the same maximum marks. If semesters carry different totals, the aggregate (total ÷ total) and the simple average of semester percentages differ. Use the method stated in your notification." },
        { q: "What percentage is needed for B.Tech lateral entry?", a: "It depends on the state counselling authority, university and admission year. Many notifications ask for about 45% (often 40% for reserved categories), but this is not universal. Enter the exact figure from your notification as the threshold." },
        { q: "My board gives only final-year marks. What should I use?", a: "Some boards and admission rules consider only the last two semesters or the final year. Enter all semesters and read the Final-year value, or leave earlier semesters blank." },
        { q: "Can I convert diploma CGPA to percentage here?", a: "No. If your board issues CGPA, use the conversion rule printed on your marksheet or published by the board. Skillsha does not assume a conversion formula." },
      ]}>
      <Note>This calculator only does the arithmetic. Final admission eligibility depends on the relevant university, the state counselling authority and the admission notification – including category relaxations, subject requirements and the method of calculating percentage.</Note>
      <Section title="How do I use the diploma percentage calculator?">
        <Steps items={["Select the number of semesters in your diploma (usually 6).", "For each semester tab, enter total marks obtained and maximum, or switch to subject-wise entry.", "Read each semester's percentage and the aggregate, average, final-year and weighted results.", "Choose the method your notification prescribes.", "Enter the minimum percentage from the notification to see whether you meet it, then copy or reset."]} />
      </Section>
      <Section title="Which formulas are used?">
        <Formula>Semester % = semester marks obtained ÷ semester maximum × 100</Formula>
        <Formula>Aggregate % = Σ marks obtained ÷ Σ maximum marks × 100</Formula>
        <Formula>Average % = (Σ semester %) ÷ number of semesters</Formula>
        <Formula>Weighted % = Σ(semester % × weight) ÷ Σ weights</Formula>
        <p>Use the weighted method only if your board prescribes weights (for example, higher weight for final-year semesters).</p>
      </Section>
      <Section title="Worked example">
        <p>Six semesters of 750 marks each, with 480, 510, 525, 540, 540 and 555 obtained. Total = 3,150 of 4,500 → <b>aggregate 70.00%</b>. Final-year (semesters 5–6) = 1,095 of 1,500 → <b>73.00%</b>. Against a 45% threshold, both comfortably meet it.</p>
      </Section>
      <Section title="Related tools">
        <p>Work out marks with the <Link href="/tool/marks-percentage-calculator" className={a}>marks percentage calculator</Link>, plan your B.Tech grades with the <Link href="/tool/cgpa-calculator" className={a}>CGPA calculator</Link>, or keep attendance on track with the <Link href="/tool/attendance-calculator" className={a}>attendance calculator</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
