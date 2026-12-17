import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, GradeTable, Sources } from "@/components/tools/shared/ToolPageShell";
import MultiSemCgpa from "@/components/tools/gpa/MultiSemCgpa";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "thapar-cgpa-calculator";
const TITLE = "Thapar (TIET) CGPA Calculator With Thapar Grade Points";
const DESC = "Thapar (TIET) CGPA calculator: enter credits and letter grades (A+ to F) for each semester to get SGPA and CGPA with credit points, grade distribution and a manual grade-point mode.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Thapar TIET CGPA Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Thapar Institute of Engineering & Technology · Patiala" description={DESC} appCategory="EducationalApplication"
      intro={<p><b>Thapar SGPA = Σ(credits × grade points) ÷ Σ credits for one semester; CGPA applies the same formula across all semesters.</b> The TIET grade points commonly reported are A+ = 10, A = 10, A− = 9, B = 8, B− = 7, C = 6, C− = 5, E = 2 and F = 0. Skillsha could not confirm them from TIET&apos;s official regulations, so they are labelled <i>as reported</i>; switch to manual grade points if your grade card differs.</p>}
      tool={<MultiSemCgpa preset="tiet" uniName="Thapar (TIET)" />}
      faqs={[
        { q: "How is CGPA calculated at Thapar (TIET)?", a: "Multiply each course's credits by its grade point, add these credit points across all semesters, and divide by the total credits. SGPA does the same for a single semester." },
        { q: "What are the Thapar grade points?", a: "As reported: A+ 10, A 10, A− 9, B 8, B− 7, C 6, C− 5, E 2, F 0. Skillsha did not verify these against the official TIET regulations; check your grade card." },
        { q: "What is the difference between SGPA and CGPA at TIET?", a: "SGPA covers one semester; CGPA is the credit-weighted average of all semesters completed so far." },
        { q: "Does every TIET programme and batch use the same grading?", a: "Not necessarily. Programmes and academic years can differ. Use manual grade points or a custom scale for any variation." },
        { q: "Can I convert my Thapar CGPA to percentage here?", a: "No. Skillsha could not verify an official TIET conversion rule, so no percentage is shown. Ask the TIET academic office if you need an official equivalence." },
        { q: "Worked example?", a: "Semester with 4 credits A (10), 4 credits B (8), 3 credits A− (9), 3 credits C (6): (40 + 32 + 27 + 18) ÷ 14 = 117 ÷ 14 = 8.36." },
      ]}>
      <Note>Grade points are <b>as reported</b>, not verified against official TIET regulations. No CGPA-to-percentage formula is applied because none could be verified.</Note>
      <Section title="How do I use the Thapar CGPA calculator?">
        <Steps items={["Keep the Thapar (TIET) scale or switch to Grade points / Custom scale.", "Enter each course's credits and letter grade.", "Add semesters to build your CGPA.", "Open the breakdown, then copy or reset."]} />
      </Section>
      <Section title="Thapar (TIET) grade points (as reported)">
        <GradeTable grades={[{ grade: "A+", points: 10 }, { grade: "A", points: 10 }, { grade: "A−", points: 9 }, { grade: "B", points: 8 }, { grade: "B−", points: 7 }, { grade: "C", points: 6 }, { grade: "C−", points: 5 }, { grade: "E", points: 2 }, { grade: "F", points: 0 }]} />
      </Section>
      <Section title="Formula and worked example">
        <Formula>CGPA = Σ(Cᵢ × GPᵢ) ÷ Σ Cᵢ</Formula>
        <p>(4×10 + 4×8 + 3×9 + 3×6) ÷ 14 = 117 ÷ 14 = <b>8.36</b>.</p>
      </Section>
      <Section title="Related tools">
        <p>Try the general <Link href="/tool/cgpa-calculator" className={a}>CGPA calculator</Link> or the <Link href="/tool/cgpa-to-percentage-calculator" className={a}>CGPA to percentage converter</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[{ label: "Thapar Institute of Engineering & Technology – official website", href: "https://www.thapar.edu/" }]} />
    </ToolPageShell>
  );
}
