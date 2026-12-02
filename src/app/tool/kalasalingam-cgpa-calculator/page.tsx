import Link from "next/link";
import ToolPageShell, { Section, GradeTable, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import GpaCalculator from "@/components/tools/gpa/GpaCalculator";
import { SCHEMES } from "@/lib/grading/schemes";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "kalasalingam-cgpa-calculator";
const TITLE = "Kalasalingam CGPA Calculator With Kalasalingam Grade Points";
const DESC = "Free Kalasalingam (KARE) CGPA calculator: add semesters, courses, credits and grades to get each SGPA and your overall CGPA using KARE 10-point grade points.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Kalasalingam CGPA Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="KARE · 10-point scale" description={DESC}
      intro={<p>Calculate your Kalasalingam Academy of Research and Education SGPA for each semester and your cumulative CGPA. Add your courses with credits and letter grades. The calculator applies KARE’s 10-point grade points and shows the full working.</p>}
      tool={<GpaCalculator university="kalasalingam" mode="cgpa" storageKey="skillsha-kare-cgpa" subjectPlaceholder="Course code" resultLabel="SGPA" />}
      faqs={[
        { q: "How is Kalasalingam CGPA calculated?", a: "CGPA = Σ(credits × grade points) ÷ Σ credits across all courses from every completed semester. SGPA uses the same formula for a single semester." },
        { q: "What are the KARE grade points?", a: "In most KARE regulations: O = 10, A+ = 9, A = 8, B+ = 7, B = 6, C = 5, and U (reappear) or AB = 0. Some newer regulations label grades O, A, B, C, D, E with the same 10 → 5 points. Choose the scale that matches your grade card." },
        { q: "Does KARE use relative grading?", a: "Yes. KARE uses relative grading for many larger theory courses and absolute grading for smaller cohorts. The letter you receive may therefore depend on class performance, but each letter’s grade point is fixed." },
        { q: "Do U grades affect my CGPA?", a: "A U or AB grade carries 0 points. While it is pending, the course’s credits count in the total and pull the average down. Once you clear the course, update the grade." },
        { q: "How do I convert my KARE CGPA to percentage?", a: "Use the conversion rule stated on your KARE grade card or transcript. We have not built in a KARE-specific conversion because we could not verify an official formula." },
      ]}>
      <Section title="How to use the Kalasalingam CGPA calculator">
        <Steps items={[
          "Choose the grading scale that matches your grade card (O/A+/A/B+/B/C or O/A/B/C/D/E).",
          "For semester 1, add each course with its credits and the letter grade you received.",
          "Click “Add semester” for every further semester you have completed.",
          "Read each semester’s SGPA and the overall CGPA, and open the breakdown to check the maths.",
        ]} />
      </Section>
      <Section title="Kalasalingam (KARE) grade points">
        <GradeTable grades={SCHEMES.kalasalingam[0].grades} />
        <p>Alternate letter set seen in some newer regulations:</p>
        <GradeTable grades={SCHEMES.kalasalingam[1].grades} />
        <Note>Grade-to-mark ranges vary because KARE uses relative grading for many courses, so they are not shown. If your grade card shows different points, click <b>View / edit grade points</b> in the calculator to adjust them.</Note>
      </Section>
      <Section title="Kalasalingam SGPA and CGPA formula">
        <Formula>SGPA = Σ (Cᵢ × GPᵢ) ÷ Σ Cᵢ   |   CGPA = Σ all (Cᵢ × GPᵢ) ÷ Σ all Cᵢ</Formula>
        <p><b>Example:</b> Semester 1 has 20 credits and 168 weighted points (SGPA 8.40). Semester 2 has 22 credits and 176 weighted points (SGPA 8.00). CGPA = (168 + 176) ÷ (20 + 22) = 344 ÷ 42 = <b>8.19</b>. That is not the simple average of 8.40 and 8.00, because semester 2 has more credits.</p>
      </Section>
      <Section title="Disclaimer">
        <p>This is an independent Skillsha tool and is not affiliated with Kalasalingam Academy of Research and Education. Your official CGPA is the one on your KARE grade card. Looking for placement-ready skills? See Skillsha’s <Link href="/courses" className="text-brand-orange font-semibold hover:underline">courses</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
