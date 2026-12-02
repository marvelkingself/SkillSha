import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, type Faq } from "@/components/tools/shared/ToolPageShell";
import CgpaToPercentConverter from "@/components/tools/converter/CgpaToPercentConverter";
import { CONVERSIONS, convertCgpa, type ConverterKey } from "@/lib/tools/cgpaConversions";
import type { ReactNode } from "react";

/** Server-rendered page body shared by the four CGPA â†’ % converters. */
export default function ConverterPage({ uni, slug, title, description, badge, name, fullName, example, intro, faqs, extra, warning, unit = "CGPA" }: {
  uni: ConverterKey; slug: string; title: string; description: string; badge: string; name: string; fullName: string; example: string;
  intro: ReactNode; faqs: Faq[]; extra?: ReactNode; warning?: ReactNode; unit?: string;
}) {
  const schemes = CONVERSIONS[uni];
  const ex = Number(example);
  return (
    <ToolPageShell slug={slug} title={title} badge={badge} description={description} faqs={faqs} intro={intro}
      tool={<CgpaToPercentConverter university={uni} name={name} example={example} unit={unit} />}>
      {warning && <Note>{warning}</Note>}
      <Section title={`How to convert ${name} ${unit} to percentage`}>
        <Steps items={[
          `Find your ${unit} on the ${name} consolidated grade card or latest semester result.`,
          "Select the scheme / regulation that applies to your batch (year of admission).",
          `Enter the ${unit}. The percentage, the formula used and the full working appear instantly.`,
          "If your grade card prints a different conversion rule, pick â€œCustom formulaâ€ and enter it â€“ the grade card always wins.",
        ]} />
      </Section>

      <Section title={`${name} ${unit} to percentage formulas by scheme`}>
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-left text-[14px]">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-3 px-4">Scheme</th><th className="py-3 px-4">Formula</th><th className="py-3 px-4">{`CGPA ${example} â†’`}</th><th className="py-3 px-4">Source status</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              {schemes.map((s) => {
                const r = convertCgpa(s, ex);
                return (
                  <tr key={s.id}>
                    <td className="py-2.5 px-4 font-semibold">{s.label}</td>
                    <td className="py-2.5 px-4 font-mono text-[13px]">{s.formula}</td>
                    <td className="py-2.5 px-4 font-bold text-brand-orange">{r.ok ? `${r.percent.toFixed(2)}%` : "â€”"}</td>
                    <td className="py-2.5 px-4 text-[13px]">{s.verified ? "Official" : "Unverified"} â€“ {s.source}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>

      {extra}

      <Section title="Worked example">
        {schemes.slice(0, 2).map((s) => {
          const r = s.convert(ex);
          return <Formula key={s.id}>{s.label}: {r.working} â†’ {Math.max(0, Math.min(100, Math.round(r.percent * 100) / 100))}%</Formula>;
        })}
        <p>The same {unit} can give different percentages under different schemes, which is why choosing the right regulation matters when you fill job, GATE, CAT or higher-studies forms.</p>
      </Section>

      <Section title="Important disclaimer">
        <p>This converter is an independent Skillsha tool and is not affiliated with {fullName}. Formulas marked â€œunverifiedâ€ are widely cited but we could not confirm them from an official university document. Always check the conversion printed on your grade card or ask your college examination cell before using the figure officially.</p>
        <p>Planning your next step after graduation? Explore Skillshaâ€™s <Link href="/courses" className="text-brand-orange font-semibold hover:underline">job-ready IT courses</Link> or practise in our <Link href="/tool/sql-online-compiler" className="text-brand-orange font-semibold hover:underline">SQL online compiler</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
