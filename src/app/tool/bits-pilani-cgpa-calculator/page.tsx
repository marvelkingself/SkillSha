import Link from "next/link";
import ToolPageShell, { Section, GradeTable, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import GpaCalculator from "@/components/tools/gpa/GpaCalculator";
import { SCHEMES } from "@/lib/grading/schemes";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "bits-pilani-cgpa-calculator";
const TITLE = "BITS Pilani CGPA Calculator With BITS Pilani Grade Points";
const DESC = "Free BITS Pilani CGPA calculator for Pilani, Goa and Hyderabad campuses: enter units and letter grades (A to E) to get semester GPA, cumulative CGPA and the full weighted breakdown.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "BITS Pilani CGPA Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="BITS Pilani · Goa · Hyderabad" description={DESC}
      intro={<p>Use this <b>BITS Pilani CGPA calculator</b> to find your semester GPA (SGPA) and cumulative CGPA. BITS uses one set of academic regulations across its Pilani, K K Birla Goa and Hyderabad campuses, so the same grade points – A = 10 down to E = 2 – apply on all three. Enter each course’s units, choose your grade and see the weighted result instantly.</p>}
      tool={<GpaCalculator university="bits" mode="cgpa" storageKey="skillsha-bits-cgpa" subjectPlaceholder="Course e.g. CS F211" resultLabel="SGPA" />}
      faqs={[
        { q: "What are the BITS Pilani grade points?", a: "A = 10, A− = 9, B = 8, B− = 7, C = 6, C− = 5, D = 4 and E = 2. Non-letter reports such as NC (not cleared), I (incomplete) and W (withdrawn) carry no grade points and are not counted." },
        { q: "Does the E grade count in BITS CGPA?", a: "Yes. E is a valid letter grade worth 2 points and its units are included in the CGPA calculation, which is why it pulls the CGPA down more than leaving the course out would." },
        { q: "Are grading rules different on the Goa and Hyderabad campuses?", a: "No. All three campuses follow the same BITS academic regulations and letter-grade scale. Off-campus Work Integrated Learning programmes may use separate rules – check your programme handbook." },
        { q: "How do I calculate BITS CGPA?", a: "CGPA = Σ(units × grade points) ÷ Σ units over all graded courses taken so far. The calculator does this across multiple semester tabs." },
        { q: "Is BITS grading relative?", a: "Yes, instructors award letters relative to class performance, but once a letter is awarded its grade point is fixed, so the CGPA formula is the same for everyone." },
      ]}>
      <Section title="How to use the BITS Pilani CGPA calculator">
        <Steps items={["Enter each course number (e.g. MATH F111) and its units.", "Select the letter grade you received (A to E).", "Leave out courses reported as NC, I, W or audit – they do not carry grade points.", "Add semesters to see your cumulative CGPA and the working for each course."]} />
      </Section>
      <Section title="BITS Pilani grade points">
        <GradeTable grades={SCHEMES.bits[0].grades} />
        <Note>Grade points follow the BITS Pilani academic regulations (applicable to all campuses). The E grade is shown in red only because it is the lowest passing-band letter; it still counts in the CGPA.</Note>
      </Section>
      <Section title="BITS SGPA and CGPA formula">
        <Formula>SGPA = Σ (unitsᵢ × GPᵢ) ÷ Σ unitsᵢ</Formula>
        <Formula>CGPA = Σ all graded (unitsᵢ × GPᵢ) ÷ Σ all graded units</Formula>
      </Section>
      <Section title="Worked example">
        <p>A first-year semester: 3 units at A− (9) = 27, 4 units at B (8) = 32, 3 units at A (10) = 30, 3 units at C (6) = 18 and 1 unit at B− (7) = 7. That is 14 units and 114 points, so <b>SGPA = 114 ÷ 14 = 8.14</b>.</p>
        <p>Comparing offers after PS-II? The <Link href="/tool/salary-hike-calculator" className="text-brand-orange font-semibold hover:underline">Salary Hike Calculator</Link> shows what a raise is really worth, and the <Link href="/tool/gate-da-mock-test" className="text-brand-orange font-semibold hover:underline">GATE DA mock test</Link> helps if you are aiming for an M.Tech.</p>
      </Section>
      <Section title="Benefits">
        <p>Instant results, unit-weighted working, multiple semesters and editable grade points if a future regulation changes. Skillsha is not affiliated with BITS Pilani; the CGPA on ERP is the official record.</p>
      </Section>
    </ToolPageShell>
  );
}
