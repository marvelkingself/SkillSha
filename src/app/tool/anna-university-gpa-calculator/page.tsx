import Link from "next/link";
import ToolPageShell, { Section, GradeTable, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import GpaCalculator from "@/components/tools/gpa/GpaCalculator";
import { SCHEMES } from "@/lib/grading/schemes";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "anna-university-gpa-calculator";
const TITLE = "Anna University GPA Calculator: R2021 GPA and CGPA";
const DESC = "Free Anna University GPA calculator for Regulation 2021: enter credits and O, A+, A, B+, B, C grades to get semester GPA and CGPA, with RA, SA and W excluded until cleared.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Anna University R2021 GPA and CGPA Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Anna University · R2021 only" description={DESC}
      intro={<p>This <b>Anna University GPA calculator</b> is built specifically for <b>Regulation 2021</b> (R2021) UG and PG programmes of Anna University-affiliated colleges. It applies the R2021 grade points (O = 10 to C = 5) and, following the regulation, lets you keep RA, SA and W courses out of the GPA/CGPA until they are cleared.</p>}
      tool={<GpaCalculator university="anna-r2021" mode="cgpa" storageKey="skillsha-anna-r2021" subjectPlaceholder="Course code e.g. MA3151" resultLabel="GPA" allowExcludeFailed />}
      faqs={[
        { q: "What are the Anna University R2021 grade points?", a: "O = 10 (91–100), A+ = 9 (81–90), A = 8 (71–80), B+ = 7 (61–70), B = 6 (51–60), C = 5 (50), and RA (re-appearance), SA (shortage of attendance) and W (withdrawal) = 0." },
        { q: "How is GPA calculated under R2021?", a: "GPA = Σ(Cᵢ × GPᵢ) ÷ Σ Cᵢ over the courses of a semester, and CGPA uses the same formula over all semesters. Courses with RA, SA or W are not included until you pass them." },
        { q: "Can I use this for R2017 or R2013?", a: "No. Older regulations use different grade letters, ranges and points (for example an S grade in R2013). Applying R2021 points to them would give a wrong result." },
        { q: "What does the “exclude failed credits” toggle do?", a: "It removes 0-point courses (RA, SA, W) from both credits and points, which is how R2021 computes GPA/CGPA. Turn it off only if you want to see the effect of counting them." },
        { q: "How do I convert Anna University CGPA to percentage?", a: "R2021 specifies equivalence for classification; for a percentage figure, follow the method stated on your consolidated grade sheet or by your college." },
      ]}>
      <Note><b>R2021 only.</b> If you were admitted under R2017, R2013 or earlier, these grade points do not apply. Edit the points or use your regulation’s table.</Note>
      <Section title="How to use the Anna University GPA calculator">
        <Steps items={["Enter each course code and its credits from your R2021 curriculum.", "Pick the grade from the result (O, A+, A, B+, B, C, RA, SA or W).", "Keep “Exclude failed (0-point) credits” on to follow R2021 – RA/SA/W are ignored until cleared.", "Add semesters for the cumulative CGPA and see the credit × grade-point working."]} />
      </Section>
      <Section title="Anna University R2021 grades">
        <GradeTable grades={SCHEMES["anna-r2021"][0].grades} />
      </Section>
      <Section title="R2021 GPA and CGPA formula">
        <Formula>GPA = Σ (Cᵢ × GPᵢ) ÷ Σ Cᵢ   (passed courses of the semester)</Formula>
        <Formula>CGPA = Σ all passed (Cᵢ × GPᵢ) ÷ Σ all passed Cᵢ</Formula>
      </Section>
      <Section title="Worked example">
        <p>Semester 1: MA3151 4 credits at A+ (9) = 36, PH3151 3 credits at A (8) = 24, CY3151 3 credits at B+ (7) = 21, GE3151 3 credits at O (10) = 30 and a 2-credit lab at O (10) = 20. Total 15 credits, 131 points → <b>GPA = 8.73</b>. If PH3151 were RA, it would be left out: 107 ÷ 12 = 8.92 until cleared.</p>
        <p>Need the pass mark? Use the <Link href="/tool/anna-university-passing-marks-calculator" className="text-brand-orange font-semibold hover:underline">Anna University Passing Marks Calculator</Link>.</p>
      </Section>
      <Section title="Benefits">
        <p>Correct handling of RA/SA/W, semester tabs and transparent working. Skillsha is not affiliated with Anna University; your official grade sheet is final.</p>
      </Section>
    </ToolPageShell>
  );
}
