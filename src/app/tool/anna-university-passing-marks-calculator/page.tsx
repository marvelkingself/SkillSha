import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import AnnaPassCalculator from "@/components/tools/anna/AnnaPassCalculator";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "anna-university-passing-marks-calculator";
const TITLE = "Anna University Passing Marks Calculator";
const DESC = "Find the minimum end-semester marks you need to pass at Anna University. R2021 (40/60) and R2017 (20/80) presets with the 45% end-semester and 50% overall rules, all editable.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Anna University Passing Marks Calculator by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Anna University · R2021 & R2017" description={DESC}
      intro={<p>Enter your internal marks to see the <b>minimum end-semester marks</b> you need to pass an Anna University course. Presets cover Regulation 2021 and 2017 theory and lab courses, and every value can be edited to match your syllabus.</p>}
      tool={<AnnaPassCalculator />}
      faqs={[
        { q: "What are the passing marks in Anna University R2021?", a: "For a theory course (40 internal + 60 end-semester), you need at least 45% of the end-semester marks (27/60) and at least 50% overall (50/100)." },
        { q: "Is there a minimum for internal marks?", a: "Under R2021 there is no separate pass mark for internals, but low internals mean you need more in the end-semester exam to reach 50% overall." },
        { q: "How many marks do I need in the end-semester exam if I have 28 internal?", a: "Under R2021 theory: the overall rule needs 50 − 28 = 22, and the end-semester rule needs 27. You need the higher of the two, so 27 out of 60." },
        { q: "What was the R2017 split?", a: "R2017 theory courses are commonly cited as 20 internal + 80 end-semester, with the same 45% end-semester and 50% overall rules. Confirm with your regulation document." },
        { q: "Do arrear attempts follow different rules?", a: "Rules for later attempts can differ (for example, provisions based only on end-semester marks). This calculator covers the regular rule. Check your regulation for arrear cases." },
      ]}>
      <Section title="How to use the calculator">
        <Steps items={[
          "Choose your regulation (R2021, R2017 or Custom) and the course type.",
          "Enter your internal assessment marks.",
          "Check the maximum marks and minimum percentages. Edit them if your syllabus differs.",
          "Read the minimum end-semester marks you need and which rule decides it.",
        ]} />
      </Section>
      <Section title="Anna University pass rule and formula">
        <p>To pass, you must meet <b>both</b> conditions: (1) end-semester marks ≥ the minimum % of the end-semester maximum, and (2) internal + end-semester ≥ the overall minimum %.</p>
        <Formula>Required end-sem = max( extMin% × ExtMax ,  totalMin% × (IntMax + ExtMax) − Internal )</Formula>
        <p>The result is rounded up to whole marks. If it is more than the end-semester maximum, a pass is not possible in this attempt with the current internals.</p>
      </Section>
      <Section title="Worked examples (R2021 theory, 40/60)">
        <ul className="list-disc pl-5 space-y-2">
          <li>Internal 28 → external minimum 27, overall needs 22 → <b>27/60</b> needed.</li>
          <li>Internal 15 → external minimum 27, overall needs 35 → <b>35/60</b> needed (the overall rule decides).</li>
          <li>Internal 38 → overall needs 12, but the external minimum of 27 still applies → <b>27/60</b>.</li>
        </ul>
        <Note>Presets for lab and integrated courses are based on commonly cited weightages and are not confirmed from an official document. They are editable. Anna University regulation documents and your college are the final authority.</Note>
      </Section>
    </ToolPageShell>
  );
}
