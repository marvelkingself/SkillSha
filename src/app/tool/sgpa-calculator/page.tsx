import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import SgpaCalculator from "@/components/tools/gpa/SgpaCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "sgpa-calculator";
const TITLE = "SGPA Calculator: Your Semester GPA from Credits and Grades";
const DESC = "Free online SGPA calculator for any university: enter subject credits and pick grades on a customisable scale or type grade points directly to get your semester GPA with the full formula.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Online SGPA Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Works for any university" description={DESC}
      intro={<p>Not every university uses the same grades, so this <b>SGPA calculator</b> lets you choose. In <b>grade mode</b>, pick a common 10-point or 4-point letter scale and customise any letter or point. In <b>manual mode</b>, simply type the grade point for each subject. Either way you get the semester GPA, total credits, total credit points and the exact working.</p>}
      tool={<SgpaCalculator />}
      faqs={[
        { q: "What is SGPA?", a: "SGPA (Semester Grade Point Average) is the credit-weighted average of the grade points you earned in one semester: SGPA = Σ(credits × grade points) ÷ Σ credits." },
        { q: "How do I calculate SGPA from credits and grades?", a: "Multiply each subject’s credits by its grade point, add these products, then divide by the total credits. For example (4×9 + 3×8 + 3×10) ÷ 10 = 9.0." },
        { q: "What is the difference between SGPA and CGPA?", a: "SGPA is for a single semester; CGPA is the weighted average over all semesters so far." },
        { q: "My university uses different grade letters – can I still use this?", a: "Yes. Click “Customise scale” to rename letters and change points, or switch to manual mode and type grade points directly." },
        { q: "Should failed subjects be included?", a: "It depends on your university. Many include a 0-point fail until it is cleared; others exclude it. Remove the row if your university excludes it." },
      ]}>
      <Section title="How to use the SGPA calculator">
        <Steps items={["Choose “Select grades” (with a scale) or “Enter grade points”.", "Type each subject name (optional) and its credits.", "Pick the grade or enter the grade point.", "Read your SGPA, total credits and the line-by-line breakdown on the right; use “Load sample” to see an example."]} />
      </Section>
      <Section title="SGPA formula">
        <Formula>SGPA = Σ (Cᵢ × GPᵢ) ÷ Σ Cᵢ</Formula>
        <p>Cᵢ is the credit value of subject i and GPᵢ is the grade point earned in it. Because the average is weighted by credits, a 4-credit subject moves your SGPA twice as much as a 2-credit subject.</p>
      </Section>
      <Section title="Sample calculation">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-[14px] text-left">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-2.5 px-4">Subject</th><th className="py-2.5 px-4">Credits</th><th className="py-2.5 px-4">Grade (points)</th><th className="py-2.5 px-4">Credits × points</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              {[["Mathematics", 4, "A+ (9)", 36], ["Physics", 3, "A (8)", 24], ["Programming", 4, "O (10)", 40], ["English", 2, "B+ (7)", 14], ["Physics Lab", 1, "O (10)", 10]].map((r) => (
                <tr key={r[0] as string}>{r.map((c, i) => <td key={i} className="py-2 px-4">{c}</td>)}</tr>
              ))}
              <tr className="font-bold"><td className="py-2 px-4">Total</td><td className="py-2 px-4">14</td><td className="py-2 px-4" /><td className="py-2 px-4">124</td></tr>
            </tbody>
          </table>
        </div>
        <p><b>SGPA = 124 ÷ 14 = 8.86</b></p>
        <Note>Grade scales differ between universities. For university-specific tables use our dedicated calculators, such as the <Link href="/tool/anna-university-gpa-calculator" className="text-brand-orange font-semibold hover:underline">Anna University GPA Calculator</Link>, <Link href="/tool/lpu-cgpa-calculator" className="text-brand-orange font-semibold hover:underline">LPU CGPA Calculator</Link> or <Link href="/tool/bits-pilani-cgpa-calculator" className="text-brand-orange font-semibold hover:underline">BITS Pilani CGPA Calculator</Link>.</Note>
      </Section>
      <Section title="Benefits">
        <p>Two input modes, an editable scale, instant validation and a printable breakdown – with nothing uploaded or stored on our servers.</p>
      </Section>
    </ToolPageShell>
  );
}
