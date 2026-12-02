import Link from "next/link";
import ToolPageShell, { Section, GradeTable, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import GpaCalculator from "@/components/tools/gpa/GpaCalculator";
import { SCHEMES } from "@/lib/grading/schemes";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "ipu-cgpa-calculator";
const TITLE = "IPU CGPA Calculator: GGSIPU SGPA and CGPA";
const DESC = "Free IPU CGPA calculator for GGSIPU students: enter subjects, credits and grades (O, A+, A, B+, B, C, P, F) to get semester SGPA, cumulative CGPA and the percentage equivalent.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "GGSIPU (IPU) CGPA Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="GGSIPU · Ordinance 11" description={DESC}
      intro={<p>Calculate your <b>Guru Gobind Singh Indraprastha University</b> SGPA for each semester and your overall CGPA. The calculator uses the 10-point grade points of GGSIPU’s semester-system ordinance (O = 10 to P = 4) and shows credits, weighted points and the percentage equivalent.</p>}
      tool={<GpaCalculator university="ipu" mode="cgpa" storageKey="skillsha-ipu-cgpa" subjectPlaceholder="Paper code e.g. ETCS-301" resultLabel="SGPA" />}
      faqs={[
        { q: "How is IPU SGPA calculated?", a: "SGPA = Σ(credits × grade points) ÷ Σ credits for all papers in the semester. CGPA uses the same formula across every semester." },
        { q: "What are the GGSIPU grade points?", a: "O = 10 (90–100), A+ = 9 (75–89), A = 8 (65–74), B+ = 7 (55–64), B = 6 (50–54), C = 5 (45–49), P = 4 (40–44), F = 0 (below 40)." },
        { q: "How do I convert IPU CGPA to percentage?", a: "Under GGSIPU’s semester-system ordinance, Percentage = CGPA × 10, as reported by secondary sources. For example, 7.5 CGPA ≈ 75%. Check your transcript to confirm." },
        { q: "Do grading rules differ across IPU programmes?", a: "Some programmes and older batches (for example, marks-based schemes before the CBCS grading system) may follow different rules. Edit the grade points in the calculator to match your scheme if needed." },
        { q: "Is this an official GGSIPU tool?", a: "No. It is an independent Skillsha calculator. Your official result on the GGSIPU portal is final." },
      ]}>
      <Section title="How to use the IPU CGPA calculator">
        <Steps items={[
          "Enter each paper code or name, its credits and your grade.",
          "Add papers until every subject in the semester is listed, including practicals.",
          "Click “Add semester” for each further semester to get your cumulative CGPA.",
          "Open the breakdown to see credits × grade points for every paper.",
        ]} />
      </Section>
      <Section title="GGSIPU grade points">
        <GradeTable grades={SCHEMES.ipu[0].grades} />
        <Note>This table is reported from GGSIPU Ordinance 11 by secondary sources. Check it against your own grade sheet and edit the points in the calculator if they differ.</Note>
      </Section>
      <Section title="IPU SGPA, CGPA and percentage formulas">
        <Formula>SGPA = Σ (Cᵢ × Gᵢ) ÷ Σ Cᵢ   |   CGPA = Σ all (Cᵢ × Gᵢ) ÷ Σ all Cᵢ</Formula>
        <Formula>Percentage ≈ CGPA × 10</Formula>
      </Section>
      <Section title="Worked example">
        <p>Papers: 4 credits at A+ (9) = 36, 4 credits at A (8) = 32, 3 credits at O (10) = 30, 1 credit at B+ (7) = 7, and 2 credits at A (8) = 16. Total = 14 credits and 121 points, so <b>SGPA = 8.64</b>, about 86.4% using CGPA × 10.</p>
        <p>Also useful: the <Link href="/tool/marks-percentage-calculator" className="text-brand-orange font-semibold hover:underline">Marks Percentage Calculator</Link> and the <Link href="/tool/fake-offer-letter-checker" className="text-brand-orange font-semibold hover:underline">Fake Offer Letter Checker</Link> for placement season.</p>
      </Section>
    </ToolPageShell>
  );
}
