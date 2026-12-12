import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, GradeTable, Sources } from "@/components/tools/shared/ToolPageShell";
import MultiSemCgpa from "@/components/tools/gpa/MultiSemCgpa";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "sppu-sgpa-calculator";
const TITLE = "SPPU SGPA Calculator With SPPU Grade Points";
const DESC = "SPPU SGPA calculator: enter course credits and grades (O to F, 2019 pattern) to get your semester SGPA, credit points and grade distribution, and add semesters for CGPA. Manual grade points for other patterns.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "SPPU SGPA Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Savitribai Phule Pune University" description={DESC}
      intro={<p><b>SPPU SGPA = Σ(course credits × grade points) ÷ Σ credits for one semester; CGPA uses all semesters.</b> For the 2019 pattern the reported grade points are O = 10 (80–100), A+ = 9 (70–79), A = 8 (60–69), B+ = 7 (55–59), B = 6 (50–54), C = 5 (45–49), P = 4 (40–44) and F = 0. Enter your grades and credits below; the pattern used is shown beside your result.</p>}
      tool={<MultiSemCgpa preset="sppu-2019" uniName="SPPU" />}
      faqs={[
        { q: "How is SPPU SGPA calculated?", a: "Multiply each course's credits by its grade point, add these credit points, and divide by the total credits of the semester. Example: (4×9 + 4×8 + 3×10 + 3×7 + 1×10) ÷ 15 = 129 ÷ 15 = 8.60." },
        { q: "What are the SPPU 2019 pattern grade points?", a: "As reported: O 10 (80–100%), A+ 9 (70–79%), A 8 (60–69%), B+ 7 (55–59%), B 6 (50–54%), C 5 (45–49%), P 4 (40–44%), F 0 (below 40%). Skillsha did not confirm this from the official SPPU document; check your grade card." },
        { q: "What is the difference between SGPA and CGPA?", a: "SGPA is for one semester. CGPA is the credit-weighted average across all semesters completed. Add more semesters in the calculator to get CGPA." },
        { q: "Does SPPU use the same grade points for all programmes?", a: "Not necessarily. Different patterns (2015, 2019, NEP 2020/2024) and faculties can use different scales. If yours differs, switch to Grade points or Custom scale." },
        { q: "How do I convert SPPU SGPA or CGPA to percentage?", a: "Use the SPPU CGPA to percentage calculator, which applies SPPU's 2019 pattern conversion circular. This page does not show a percentage." },
      ]}>
      <Note>The 2019-pattern grade table is shown as reported and was not confirmed from the official SPPU document by Skillsha. Other patterns and programmes may use different mappings – choose Grade points or Custom scale for those. Your grade card prevails.</Note>
      <Section title="How do I use the SPPU SGPA calculator?">
        <Steps items={["Keep 'SPPU 2019 pattern' or switch to Grade points / Custom scale for NEP or older patterns.", "Enter every course's credits and grade for the semester – credits differ between theory, practical and term work.", "Read the SGPA, total credits, credit points and grade distribution.", "Add more semesters to get your CGPA.", "Open Breakdown for the full working, then copy or reset."]} />
      </Section>
      <Section title="SPPU 2019 pattern grade points (as reported)">
        <GradeTable grades={[{ grade: "O", points: 10, range: "80–100" }, { grade: "A+", points: 9, range: "70–79" }, { grade: "A", points: 8, range: "60–69" }, { grade: "B+", points: 7, range: "55–59" }, { grade: "B", points: 6, range: "50–54" }, { grade: "C", points: 5, range: "45–49" }, { grade: "P", points: 4, range: "40–44" }, { grade: "F", points: 0, range: "Below 40" }]} />
      </Section>
      <Section title="Formulas">
        <Formula>Credit points = credits × grade point</Formula>
        <Formula>SGPA = Σ credit points ÷ Σ credits</Formula>
        <Formula>CGPA = Σ(all credit points) ÷ Σ(all credits)</Formula>
      </Section>
      <Section title="Worked example">
        <p>4 cr A+ (36) + 4 cr A (32) + 3 cr O (30) + 3 cr B+ (21) + 1 cr O lab (10) = 129 credit points over 15 credits → SGPA = <b>8.60</b>.</p>
      </Section>
      <Section title="Related tools">
        <p>Convert to percentage with the <Link href="/tool/sppu-cgpa-to-percentage-calculator" className={a}>SPPU CGPA to percentage calculator</Link>, check passing with the <Link href="/tool/sppu-passing-marks-calculator" className={a}>SPPU In-Sem and End-Sem passing marks calculator</Link>, or estimate grace with the <Link href="/tool/sppu-grace-marks-calculator" className={a}>SPPU grace marks calculator</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[{ label: "Savitribai Phule Pune University – official website (examination and evaluation rules)", href: "https://www.unipune.ac.in/" }]} />
    </ToolPageShell>
  );
}
