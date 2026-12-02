import Link from "next/link";
import ToolPageShell, { Section, GradeTable, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import GpaCalculator from "@/components/tools/gpa/GpaCalculator";
import { SCHEMES } from "@/lib/grading/schemes";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "kl-university-cgpa-calculator";
const TITLE = "KL University CGPA Calculator With KL University Grade Points";
const DESC = "Free KL University (KLEF) CGPA calculator: add semesters and courses with O, A+, A, B+, B, C, P grades to get each SGPA and your overall CGPA, with a detailed breakdown.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "KL University CGPA Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="KL University · KLEF" description={DESC}
      intro={<p>Calculate your <b>KL University</b> (Koneru Lakshmaiah Education Foundation) SGPA for each semester and your cumulative CGPA using KLEF’s 10-point grade points. KL’s letter-grade cut-offs differ from other universities, and some courses are graded relatively, but the grade point for each letter is fixed.</p>}
      tool={<GpaCalculator university="klu" mode="cgpa" storageKey="skillsha-klu-cgpa" subjectPlaceholder="Course code e.g. 22CS2101" resultLabel="SGPA" />}
      faqs={[
        { q: "How is KL University CGPA calculated?", a: "CGPA = Σ(credits × grade points) ÷ Σ credits over all courses from every completed semester. SGPA uses the same formula for one semester." },
        { q: "What are the KL University grade points?", a: "O = 10, A+ = 9, A = 8, B+ = 7, B = 6, C = 5, P = 4, and F, AB (absent) or DT (detained) = 0." },
        { q: "Does KL University use relative grading?", a: "Some KLEF courses are graded relatively, based on class performance, so the marks range for each letter can vary. The grade point for each letter does not change." },
        { q: "How do I convert KLU CGPA to percentage?", a: "(CGPA − 0.75) × 10 is commonly quoted, but we could not confirm it from an official KLEF document. Use the conversion printed on your transcript." },
        { q: "Where can I check my KL University attendance?", a: "Use our KL University Attendance Calculator to see your percentage and how many classes you can miss or need to attend." },
      ]}>
      <Section title="How to use the KL University CGPA calculator">
        <Steps items={[
          "Enter each course code, its credits and the letter grade from your ERP result.",
          "Add or remove courses until the semester matches your result.",
          "Click “Add semester” for each further semester.",
          "Read your SGPAs, overall CGPA, total credits and the weighted grade-point breakdown.",
        ]} />
      </Section>
      <Section title="KL University grade points">
        <GradeTable grades={SCHEMES.klu[0].grades} />
        <Note>The marks ranges shown apply to absolute grading. Courses graded relatively can have different cut-offs. If your regulation uses different points, edit them with <b>View / edit grade points</b>.</Note>
      </Section>
      <Section title="Formula">
        <Formula>SGPA = Σ (Cᵢ × Gᵢ) ÷ Σ Cᵢ   |   CGPA = Σ (Cₖ × SGPAₖ) ÷ Σ Cₖ</Formula>
      </Section>
      <Section title="Worked example">
        <p>Semester 1: 20 credits, SGPA 8.6 (172 points). Semester 2: 23 credits, SGPA 8.1 (186.3 points). <b>CGPA = 358.3 ÷ 43 = 8.33</b>.</p>
        <p>Keep your attendance on track with the <Link href="/tool/kl-university-attendance-calculator" className="text-brand-orange font-semibold hover:underline">KL University Attendance Calculator</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
