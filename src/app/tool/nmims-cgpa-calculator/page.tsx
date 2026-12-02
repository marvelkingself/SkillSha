import Link from "next/link";
import ToolPageShell, { Section, GradeTable, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import GpaCalculator from "@/components/tools/gpa/GpaCalculator";
import { SCHEMES } from "@/lib/grading/schemes";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "nmims-cgpa-calculator";
const TITLE = "NMIMS CGPA Calculator With NMIMS Grade Points";
const DESC = "Free NMIMS CGPA calculator with separate 10-point (engineering/technology) and 4-point (management/commerce) grade scales: get SGPA, CGPA, credits and a weighted breakdown.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "NMIMS CGPA Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="NMIMS · scheme selector" description={DESC}
      intro={<p>NMIMS schools do not all grade the same way, so this <b>NMIMS CGPA calculator</b> lets you pick the scale that matches your programme: a <b>10-point</b> scale used by technology schools such as MPSTME, or a <b>4-point</b> scale used by several management and commerce programmes. Enter credits and grades to get your SGPA and cumulative CGPA.</p>}
      tool={<GpaCalculator university="nmims" mode="cgpa" storageKey="skillsha-nmims-cgpa" subjectPlaceholder="Course name" />}
      faqs={[
        { q: "Which NMIMS grading scale should I choose?", a: "Engineering and technology programmes (for example MPSTME B.Tech) generally use a 10-point scale; many MBA, BBA and B.Com programmes use a 4-point scale. Your school’s academic rules or grade card shows which one applies." },
        { q: "How is NMIMS CGPA calculated?", a: "CGPA = Σ(credits × grade points) ÷ Σ credits across all courses so far. SGPA uses the same formula for one semester or trimester." },
        { q: "Are these NMIMS grade points official?", a: "They reflect scales commonly published in NMIMS school rules, but points and letter bands differ between schools, campuses and years. We could not verify one table for every programme, so every point value is editable." },
        { q: "Does NMIMS use trimesters?", a: "Some programmes run trimesters. Use each tab as a term – the maths is identical." },
        { q: "Can I convert NMIMS CGPA to percentage?", a: "Conversion rules vary by school; use only the formula printed on your grade card or provided by your school." },
      ]}>
      <Note>Grade points for NMIMS are <b>unverified</b> for individual schools. Choose the scale closest to your programme and edit any point that differs from your grade card.</Note>
      <Section title="How to use the NMIMS CGPA calculator">
        <Steps items={["Choose the 10-point or 4-point scale that your school uses.", "Enter each course and its credits.", "Select your letter grade – the matching grade point fills in automatically.", "Add semesters or trimesters to get the cumulative CGPA and full working."]} />
      </Section>
      <Section title="NMIMS 10-point scale (technology schools)">
        <GradeTable grades={SCHEMES.nmims[0].grades} />
      </Section>
      <Section title="NMIMS 4-point scale (management / commerce)">
        <GradeTable grades={SCHEMES.nmims[1].grades} />
      </Section>
      <Section title="Formula and example">
        <Formula>SGPA = Σ (Cᵢ × GPᵢ) ÷ Σ Cᵢ   |   CGPA = Σ all (Cᵢ × GPᵢ) ÷ Σ all Cᵢ</Formula>
        <p>4-point example: 3 credits at A (3.75) = 11.25, 3 credits at B+ (3.25) = 9.75 and 2 credits at A+ (4) = 8 give 29 points over 8 credits, so <b>SGPA = 3.63</b>. On the 10-point scale, 4 credits at A (8) + 3 credits at O (10) = 62 points over 7 credits, so <b>SGPA = 8.86</b>.</p>
        <p>Also see the general <Link href="/tool/sgpa-calculator" className="text-brand-orange font-semibold hover:underline">SGPA Calculator</Link> if your school uses a different letter set.</p>
      </Section>
      <Section title="Why it helps">
        <p>A scheme selector avoids the most common mistake – applying a 10-point table to a 4-point programme. Skillsha is not affiliated with SVKM’s NMIMS; your official grade card is final.</p>
      </Section>
    </ToolPageShell>
  );
}
