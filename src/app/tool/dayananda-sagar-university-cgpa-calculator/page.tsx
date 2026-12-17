import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, GradeTable, Sources } from "@/components/tools/shared/ToolPageShell";
import MultiSemCgpa from "@/components/tools/gpa/MultiSemCgpa";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "dayananda-sagar-university-cgpa-calculator";
const TITLE = "Dayananda Sagar University CGPA Calculator With Dayananda Sagar University Grade Points";
const DESC = "Dayananda Sagar University (DSU) CGPA calculator: enter credits and grades (O to F) per semester for SGPA and CGPA, grade distribution, semester summary and manual grade points.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Dayananda Sagar University CGPA Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Dayananda Sagar University (DSU) · Bengaluru" description={DESC} appCategory="EducationalApplication"
      intro={<p><b>DSU SGPA = Σ(credits × grade points) ÷ Σ credits; CGPA uses every semester.</b> The 10-point scale commonly reported for Dayananda Sagar University is O = 10, A+ = 9, A = 8, B+ = 7, B = 6, C = 5, P = 4 and F = 0. Skillsha could not verify it from DSU&apos;s official regulations, so it is labelled <i>as reported</i>. This page is for Dayananda Sagar <b>University</b>, not Dayananda Sagar College of Engineering (DSCE, VTU/autonomous), which has its own rules.</p>}
      tool={<MultiSemCgpa preset="dsu" uniName="Dayananda Sagar University" />}
      faqs={[
        { q: "How is CGPA calculated at Dayananda Sagar University?", a: "Multiply each course's credits by the grade point, sum across all semesters and divide by total credits. SGPA applies the same formula to one semester." },
        { q: "What are the DSU grade points?", a: "As reported: O 10, A+ 9, A 8, B+ 7, B 6, C 5, P 4, F 0. Skillsha did not verify these with official DSU regulations; your grade card prevails." },
        { q: "Is DSU the same as DSCE?", a: "No. Dayananda Sagar University (DSU) and Dayananda Sagar College of Engineering (DSCE) are different institutions with different regulations. Do not use one's grading rules for the other." },
        { q: "Can I convert DSU CGPA to percentage here?", a: "No – no official DSU conversion formula could be verified, so none is applied." },
        { q: "What if my programme uses a different scale?", a: "Switch to Grade points or Custom scale and enter the values from your grade card." },
        { q: "Worked example?", a: "4 credits O (10), 3 credits A (8), 3 credits B+ (7), 2 credits A+ (9): (40 + 24 + 21 + 18) ÷ 12 = 103 ÷ 12 = 8.58." },
      ]}>
      <Note>Grade points are <b>as reported</b>, not verified against official DSU regulations. Programmes and batches may differ.</Note>
      <Section title="How do I use the DSU CGPA calculator?">
        <Steps items={["Keep the DSU scale or choose Grade points / Custom scale.", "Enter credits and grades for each course; add or remove rows and semesters.", "Read SGPA per semester, overall CGPA, total credits and grade distribution.", "Copy or reset."]} />
      </Section>
      <Section title="Dayananda Sagar University grade points (as reported)">
        <GradeTable grades={[{ grade: "O", points: 10 }, { grade: "A+", points: 9 }, { grade: "A", points: 8 }, { grade: "B+", points: 7 }, { grade: "B", points: 6 }, { grade: "C", points: 5 }, { grade: "P", points: 4 }, { grade: "F", points: 0 }]} />
      </Section>
      <Section title="SGPA and CGPA formulas">
        <Formula>SGPA = Σ(Cᵢ × GPᵢ) ÷ Σ Cᵢ (one semester) · CGPA = same over all semesters</Formula>
        <p>(4×10 + 3×8 + 3×7 + 2×9) ÷ 12 = 103 ÷ 12 = <b>8.58</b>.</p>
      </Section>
      <Section title="Related tools">
        <p>See the general <Link href="/tool/cgpa-calculator" className={a}>CGPA calculator</Link> or the <Link href="/tool/thapar-cgpa-calculator" className={a}>Thapar (TIET) CGPA calculator</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[{ label: "Dayananda Sagar University – official website", href: "https://www.dsu.edu.in/" }]} />
    </ToolPageShell>
  );
}
