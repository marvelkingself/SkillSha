import Link from "next/link";
import ToolPageShell, { Section, GradeTable, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import GpaCalculator from "@/components/tools/gpa/GpaCalculator";
import { SCHEMES } from "@/lib/grading/schemes";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "lpu-cgpa-calculator";
const TITLE = "LPU CGPA Calculator With LPU Grade Points";
const DESC = "Free LPU CGPA calculator for Lovely Professional University: enter credits and O to F grades to get term GPA (TGPA/SGPA), cumulative CGPA, completed credits and weighted grade points.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "LPU CGPA Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Lovely Professional University" description={DESC}
      intro={<p>The <b>LPU CGPA calculator</b> turns your Lovely Professional University letter grades into a term GPA (LPU UMS calls it TGPA) and a cumulative CGPA. Grade points run from O = 10 to D = 4, with E, F and G counting as 0, and every course’s credits × grade points is shown so you can check the result.</p>}
      tool={<GpaCalculator university="lpu" mode="cgpa" storageKey="skillsha-lpu-cgpa" subjectPlaceholder="Course e.g. CSE101" resultLabel="TGPA" semesterLabel="Term" />}
      faqs={[
        { q: "What are LPU grade points?", a: "O = 10, A+ = 9, A = 8, B+ = 7, B = 6, C = 5, D = 4; E (re-appear), F (fail) and G (backlog/absent) are 0." },
        { q: "What is TGPA in LPU?", a: "TGPA is the term grade point average – LPU’s name for semester GPA (SGPA). It uses Σ(credits × grade points) ÷ Σ credits for one term." },
        { q: "How is LPU CGPA calculated?", a: "CGPA applies the same weighted formula to every course across all terms. Courses with more credits have more influence." },
        { q: "Do failed courses count in LPU CGPA?", a: "A failed course carries 0 points until it is cleared; after clearing, the new grade is used according to LPU rules. You can model either case by changing the grade." },
        { q: "How do I convert LPU CGPA to percentage?", a: "LPU transcripts state the applicable conversion; CGPA × 10 is a commonly used approximation but not guaranteed. Use the figure on your official documents." },
      ]}>
      <Section title="How to use the LPU CGPA calculator">
        <Steps items={["Add each course code and its credits from LPU UMS.", "Select the grade you received.", "Use “Add term” for every term to get your CGPA.", "Review completed credits and the full breakdown below the result."]} />
      </Section>
      <Section title="LPU grade points">
        <GradeTable grades={SCHEMES.lpu[0].grades} />
        <Note>This table follows LPU’s published grading system as widely reproduced; it may vary for specific programmes or years. Edit any point in the calculator to match your UMS result.</Note>
      </Section>
      <Section title="LPU TGPA and CGPA formula">
        <Formula>TGPA = Σ (Cᵢ × GPᵢ) ÷ Σ Cᵢ   |   CGPA = Σ all (Cᵢ × GPᵢ) ÷ Σ all Cᵢ</Formula>
      </Section>
      <Section title="Worked example">
        <p>Term courses: 4 credits at A (8) = 32, 3 credits at A+ (9) = 27, 4 credits at B+ (7) = 28, 2 credits at O (10) = 20 and 3 credits at B (6) = 18. Total 16 credits, 125 points → <b>TGPA = 7.81</b>.</p>
        <p>Also useful: the <Link href="/tool/lpu-attendance-calculator" className="text-brand-orange font-semibold hover:underline">LPU Attendance Calculator</Link> and the general <Link href="/tool/sgpa-calculator" className="text-brand-orange font-semibold hover:underline">SGPA Calculator</Link>.</p>
      </Section>
      <Section title="Benefits">
        <p>Plan your target CGPA before results, check UMS figures and see which course matters most. Skillsha is independent of LPU; UMS is the official record.</p>
      </Section>
    </ToolPageShell>
  );
}
