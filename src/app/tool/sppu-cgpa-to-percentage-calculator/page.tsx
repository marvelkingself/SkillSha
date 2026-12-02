import ConverterPage from "@/components/tools/converter/ConverterPage";
import { Section } from "@/components/tools/shared/ToolPageShell";
import { SPPU_2019_BANDS } from "@/lib/tools/cgpaConversions";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "sppu-cgpa-to-percentage-calculator";
const TITLE = "SPPU CGPA to Percentage Calculator";
const DESC = "Convert SPPU (Pune University) CGPA to percentage using the official 2019-pattern grade-band formula from Circular 332/2020, or older-pattern rules, with full working.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "SPPU CGPA to Percentage Calculator by Skillsha");

export default function Page() {
  return (
    <ConverterPage uni="sppu" slug={SLUG} title={TITLE} description={DESC} badge="SPPU · 2019 & older patterns" name="SPPU" fullName="Savitribai Phule Pune University" example="8.2"
      intro={<p>Savitribai Phule Pune University does not use one flat multiplier for the 2019 pattern – the percentage depends on which <b>grade band</b> your CGPA falls in. Enter your CGPA, choose your pattern and get the equivalent percentage with every step shown.</p>}
      extra={
        <Section title="SPPU 2019 pattern grade-band equations (Circular 332/2020)">
          <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
            <table className="w-full text-left text-[14px]">
              <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-3 px-4">Final grade</th><th className="py-3 px-4">CGPA range</th><th className="py-3 px-4">Percentage</th></tr></thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
                {SPPU_2019_BANDS.map((b) => (
                  <tr key={b.grade}><td className="py-2.5 px-4 font-bold text-brand-orange">{b.grade}</td><td className="py-2.5 px-4">{b.min} – {b.max === 10 ? "10" : `< ${b.max}`}</td><td className="py-2.5 px-4 font-mono text-[13px]">{b.text}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>The equations join up at the band edges, so the percentage rises smoothly with CGPA. In the A band the equation simplifies to (CGPA − 0.75) × 10, which is why that formula is often quoted on its own.</p>
        </Section>
      }
      faqs={[
        { q: "What is the formula to convert SPPU CGPA to percentage?", a: "For the 2019 pattern, SPPU Circular 332/2020 gives a different linear equation for each final grade: O (≥9.5) 20×CGPA−100, A+ (8.25–9.5) 12×CGPA−25, A (6.75–8.25) 10×CGPA−7.5, B+ (5.75–6.75) 5×CGPA+26.25, B and C (4.75–5.75) 10×CGPA−2.5, and D (4–4.75) 6.6×CGPA+13.6." },
        { q: "What is 8.2 CGPA in percentage in SPPU?", a: "Under the 2019 pattern, 8.2 falls in the A band, so the percentage is 10 × 8.2 − 7.5 = 74.5%." },
        { q: "Is SPPU CGPA multiplied by 10 or 8.8?", a: "Neither is the official 2019-pattern rule. SPPU uses grade-band equations. Simple multipliers such as ×10 or ×8.8 circulate online but should only be used if your grade card or institution states them." },
        { q: "Which formula applies to older SPPU patterns?", a: "For the 2015 and earlier credit patterns, (CGPA − 0.75) × 10 is commonly cited. We could not confirm it from an official circular, so it is marked unverified in the calculator." },
        { q: "Is this calculator official?", a: "No. It is a free Skillsha tool. The percentage certified by SPPU on your marksheet or transcript is final." },
      ]}
    />
  );
}
