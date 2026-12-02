import ToolPageShell, { Section, GradeTable, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import GpaCalculator from "@/components/tools/gpa/GpaCalculator";
import { SCHEMES } from "@/lib/grading/schemes";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "sathyabama-cgpa-calculator";
const TITLE = "Sathyabama CGPA Calculator With Sathyabama Grade Points";
const DESC = "Free Sathyabama CGPA calculator using Regulations 2019 grade points (A++ = 10 to C = 6). Add semesters and courses to get each GPA and your overall CGPA, with RA grades handled correctly.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Sathyabama CGPA Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Sathyabama · Regulations 2019" description={DESC}
      intro={<p>Calculate your Sathyabama Institute of Science and Technology GPA for each semester and your cumulative CGPA. The calculator uses the Regulations 2019 scale: <b>A++ = 10, A+ = 9, B++ = 8, B+ = 7, C = 6</b>. You can leave RA, AAA and W grades out of the calculation, as the regulations do.</p>}
      tool={<GpaCalculator university="sathyabama" mode="cgpa" storageKey="skillsha-sathyabama-cgpa" subjectPlaceholder="Course code" resultLabel="GPA" allowExcludeFailed />}
      faqs={[
        { q: "How is Sathyabama CGPA calculated?", a: "CGPA = Σ(credits × grade points) ÷ Σ credits over all successfully completed courses in every semester. GPA uses the same formula for one semester." },
        { q: "What are the Sathyabama grade points?", a: "Under Regulations 2019: A++ = 10 (90–100), A+ = 9 (80–89), B++ = 8 (70–79), B+ = 7 (60–69), C = 6 (50–59). RA (reappear), AAA (absent) and W (withdrawal) carry no grade points." },
        { q: "Are RA grades included in Sathyabama CGPA?", a: "Under Regulations 2019, RA, AAA and W grades are excluded from GPA/CGPA until the course is cleared. Turn on “Exclude failed (0-point) credits” in the calculator to follow this rule." },
        { q: "What CGPA gives First Class with Distinction at Sathyabama?", a: "As per R2019: CGPA ≥ 9.0 is First Class – Exemplary, 7.5 to below 9.0 is First Class with Distinction, 6.0 to below 7.5 is First Class, and 5.0 to below 6.0 is Second Class. Additional conditions, such as no arrears, may apply." },
        { q: "Is this calculator official?", a: "No. It is an independent Skillsha tool. Your official CGPA is the one on your Sathyabama grade sheet." },
      ]}>
      <Section title="How to use the Sathyabama CGPA calculator">
        <Steps items={[
          "Keep the Regulations 2019 scale, or edit the grade points if your batch uses different values.",
          "Enter each course code, its credits and the grade from your result.",
          "Turn on “Exclude failed (0-point) credits” so RA/AAA/W subjects don’t count, as R2019 specifies.",
          "Add a semester for each term and read your GPAs, CGPA and the full breakdown.",
        ]} />
      </Section>
      <Section title="Sathyabama grade points (Regulations 2019)">
        <GradeTable grades={SCHEMES.sathyabama[0].grades} />
        <Note>Older regulations or some programmes may use different letter names. Click <b>View / edit grade points</b> in the calculator to match your grade sheet.</Note>
      </Section>
      <Section title="Formula">
        <Formula>GPA / CGPA = Σ (Cᵢ × GPᵢ) ÷ Σ Cᵢ   (cleared courses only)</Formula>
      </Section>
      <Section title="Worked example">
        <p>Courses: 4 credits at A+ (9) = 36, 3 credits at A++ (10) = 30, 3 credits at B++ (8) = 24, 2 credits at B+ (7) = 14, and 3 credits at RA (excluded). Counted credits = 12 and points = 104, so <b>GPA = 104 ÷ 12 = 8.67</b>.</p>
      </Section>
    </ToolPageShell>
  );
}
