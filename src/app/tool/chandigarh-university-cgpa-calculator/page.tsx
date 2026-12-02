import Link from "next/link";
import ToolPageShell, { Section, GradeTable, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import GpaCalculator from "@/components/tools/gpa/GpaCalculator";
import { SCHEMES } from "@/lib/grading/schemes";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "chandigarh-university-cgpa-calculator";
const TITLE = "Chandigarh University CGPA Calculator With Chandigarh University Grade Points";
const DESC = "Free Chandigarh University (CU) CGPA calculator: add semesters, subjects, credits and O to F grades to get SGPA, overall CGPA, total credits and a step-by-step calculation.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Chandigarh University CGPA Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="CU · Gharuan, Mohali" description={DESC}
      intro={<p>This <b>Chandigarh University CGPA calculator</b> applies the 10-point letter grades used under CU’s choice-based credit system – O = 10 down to P = 4 – to give you semester SGPA and cumulative CGPA. The selected scheme is shown above the table so you always know which grade points are being used.</p>}
      tool={<GpaCalculator university="cu" mode="cgpa" storageKey="skillsha-cu-cgpa" subjectPlaceholder="Subject e.g. 23CST-201" />}
      faqs={[
        { q: "What are the Chandigarh University grade points?", a: "O = 10, A+ = 9, A = 8, B+ = 7, B = 6, C = 5, P = 4 and F/absent = 0, under the CBCS 10-point system used for most UG and PG programmes." },
        { q: "How is CU SGPA calculated?", a: "SGPA = Σ(credits × grade points) ÷ Σ credits for the semester. CGPA applies the same formula to all semesters together." },
        { q: "Does Chandigarh University use relative grading?", a: "Letter grades may be awarded relatively in some courses, but each letter maps to a fixed grade point, so the CGPA formula does not change." },
        { q: "How do I convert CU CGPA to percentage?", a: "Use the conversion stated on your CU grade card or transcript. Many recruiters use CGPA × 10 as an approximation, but that is not an official CU rule." },
        { q: "Is this the official CU calculator?", a: "No. It is an independent Skillsha tool. Your result on CUIMS is the official record." },
      ]}>
      <Section title="How to use the CU CGPA calculator">
        <Steps items={["Enter the subject code or name and its credits from your CUIMS result.", "Choose the grade (O, A+, A, B+, B, C, P, F or AB).", "Use “Add semester” for every semester to get your running CGPA.", "Open the breakdown to check each credit × grade-point product."]} />
      </Section>
      <Section title="Chandigarh University grade points">
        <GradeTable grades={SCHEMES.cu[0].grades} />
        <Note>Grade points reflect CU’s CBCS academic regulations as published for recent batches. Older batches or specific programmes may differ – edit points in the calculator if needed.</Note>
      </Section>
      <Section title="Formula">
        <Formula>SGPA = Σ (Cᵢ × GPᵢ) ÷ Σ Cᵢ   |   CGPA = Σ all (Cᵢ × GPᵢ) ÷ Σ all Cᵢ</Formula>
      </Section>
      <Section title="Worked example">
        <p>4 credits at A+ (9) = 36, 3 credits at O (10) = 30, 4 credits at B+ (7) = 28, 2 credits at A (8) = 16 and 1 credit at O (10) = 10. Total 14 credits, 120 points → <b>SGPA = 8.57</b>.</p>
        <p>Track attendance with the <Link href="/tool/lpu-attendance-calculator" className="text-brand-orange font-semibold hover:underline">attendance calculator</Link> or practise MCA entrance questions in the <Link href="/tool/cuet-pg-mca-practice-test" className="text-brand-orange font-semibold hover:underline">CUET PG MCA Practice Test</Link>.</p>
      </Section>
      <Section title="Benefits">
        <p>Live results, semester tabs, saved progress in your browser and transparent working you can verify against your grade card.</p>
      </Section>
    </ToolPageShell>
  );
}
