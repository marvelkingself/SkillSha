import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import PivotPractice from "@/components/tools/excel/PivotPractice";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "excel-pivot-table-practice";
const TITLE = "Excel Pivot Table Practice: Build Pivots, Get Checked";
const DESC = "Free Excel pivot table practice online: drag fields into Rows, Columns, Values and Filters on realistic sales, employee, student and inventory data, then get 16 graded challenges checked instantly with hints and solutions.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Excel Pivot Table Practice tool by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";
const th = "py-2.5 px-4";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Excel · Data analysis practice" description={DESC}
      intro={<p><b>A pivot table summarises a list of records by grouping them into categories (Rows and Columns) and calculating numbers for each group (Values), optionally limited by Filters.</b> Practise exactly that below: pick a challenge, drag fields into the four areas like Excel&apos;s PivotTable Fields pane, and press <i>Check answer</i>. Your pivot is compared cell-by-cell with the correct result, and you get told what&apos;s wrong – wrong aggregation, a missing filter, or swapped rows and columns.</p>}
      tool={<PivotPractice />}
      faqs={[
        { q: "What is a pivot table in Excel?", a: "A pivot table is an interactive summary of a data range. You choose fields for Rows and Columns (the categories), Values (the numbers to calculate, such as Sum or Count) and Filters, and Excel groups and totals the source rows for you without formulas." },
        { q: "How do I practise pivot tables without Excel?", a: "Use this page: it reproduces the PivotTable Fields pane with drag-and-drop (or tap-to-assign on mobile), realistic datasets, and 16 graded challenges from easy to hard. Everything runs in your browser and your progress is saved locally." },
        { q: "What is the difference between Rows and Columns in a pivot table?", a: "Both group data by category. Rows list the groups down the left side; Columns spread them across the top, creating a cross-tab. Swapping them gives the same numbers in a transposed layout." },
        { q: "What is the difference between Values and Filters?", a: "Values are the calculated numbers inside the table (e.g. Sum of Revenue). Filters decide which source rows are included at all (e.g. only the Electronics category) without adding a row or column for that field." },
        { q: "Why does my pivot table show Count instead of Sum?", a: "Excel defaults to Count when a value field contains text or blanks. Make sure the column is numeric, then use Value Field Settings → Summarize value field by → Sum." },
        { q: "How do I group dates by month or quarter in a pivot table?", a: "Right-click any date in the pivot → Group → choose Months, Quarters and/or Years. Newer Excel versions often group dates automatically. In this practice tool, use the grouping dropdown on a date field in Rows or Columns." },
        { q: "Are grand totals of averages the average of the subtotals?", a: "No. Excel computes the grand total average from all underlying rows, not by averaging the group averages. The two differ when groups have different sizes – this tool follows Excel's behaviour." },
        { q: "Is my score saved?", a: "Yes, solved challenges and the number of checks are stored in your browser's localStorage on this device. Use Reset score to start again." },
      ]}>
      <Note>Practice datasets are fictional and generated deterministically, so every learner sees the same numbers. Steps refer to Excel for Microsoft 365; Excel 2016–2021 and Google Sheets pivot tables work in the same way with slightly different menus.</Note>

      <Section title="What is a pivot table?">
        <p>A pivot table turns a long list – say 48 sales orders – into a compact summary such as &quot;revenue per region&quot; in a few clicks. It doesn&apos;t change the source data; it reads it and aggregates it. Because you can &quot;pivot&quot; (rearrange) fields at any time, it&apos;s the fastest way to answer business questions like which product sells most, which department costs most, or which warehouse needs restocking.</p>
        <Formula>Pivot = GROUP source rows BY (Rows × Columns) → AGGREGATE Values, after applying Filters</Formula>
      </Section>

      <Section title="How to create a pivot table in Excel">
        <Steps items={[
          "Make sure your data is a clean table: one header row, one record per row, no blank rows or merged cells (Ctrl+T converts it to an Excel Table).",
          "Click any cell in the data, then go to Insert → PivotTable → From Table/Range.",
          "Choose New Worksheet and press OK. The PivotTable Fields pane opens on the right.",
          "Drag a category field (e.g. Region) into Rows, and a numeric field (e.g. Revenue) into Values.",
          "Optionally drag another category into Columns for a cross-tab, and fields into Filters to restrict the data.",
          "Click the value field → Value Field Settings to change Sum to Count, Average, Min or Max, and set Number Format.",
          "When the source data changes, right-click the pivot → Refresh (or Data → Refresh All).",
        ]} />
      </Section>

      <Section title="Rows vs Columns vs Values vs Filters">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-[14px] text-left">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className={th}>Area</th><th className={th}>What it does</th><th className={th}>Typical field</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              <tr><td className={th}><b>Rows</b></td><td className={th}>One line per unique value, down the left</td><td className={th}>Region, Department, Product</td></tr>
              <tr><td className={th}><b>Columns</b></td><td className={th}>One column per unique value, across the top</td><td className={th}>Quarter, Category, Level</td></tr>
              <tr><td className={th}><b>Values</b></td><td className={th}>The number calculated for each Row × Column cell</td><td className={th}>Sum of Revenue, Count of Employee</td></tr>
              <tr><td className={th}><b>Filters</b></td><td className={th}>Includes/excludes source rows; no extra row or column</td><td className={th}>Year, Category = Electronics</td></tr>
            </tbody>
          </table>
        </div>
        <p>Rule of thumb: if the question says &quot;for each X&quot;, X goes in Rows (or Columns); if it says &quot;only for Y&quot;, Y goes in Filters; the measure you are asked about (&quot;total revenue&quot;, &quot;number of orders&quot;) goes in Values.</p>
      </Section>

      <Section title="Aggregation functions explained">
        <ul className="list-disc pl-5 space-y-1">
          <li><b>Sum</b> – adds the numbers (total revenue, total stock).</li>
          <li><b>Count</b> – counts non-blank entries, so it works on text too (number of orders, headcount).</li>
          <li><b>Average</b> – arithmetic mean of the underlying rows (average salary, average score).</li>
          <li><b>Min / Max</b> – smallest / largest value (lowest stock, top score).</li>
        </ul>
        <p>You can add the same field to Values twice – e.g. Min and Max of Salary – to show a range side by side.</p>
      </Section>

      <Section title="Common pivot table mistakes">
        <ul className="list-disc pl-5 space-y-1">
          <li><b>Wrong aggregation</b> – leaving Sum when the question asks for an average or a count.</li>
          <li><b>Putting a filter field in Rows</b> – it splits the table instead of restricting it.</li>
          <li><b>Swapping Rows and Columns</b> – the numbers are right but the layout doesn&apos;t match the report.</li>
          <li><b>Numbers stored as text</b> – Excel then defaults to Count; convert the column first.</li>
          <li><b>Forgetting to Refresh</b> after editing source data, or a source range that doesn&apos;t include new rows (use an Excel Table).</li>
          <li><b>Averaging averages</b> – a grand-total average is calculated from all rows, not from subtotals.</li>
        </ul>
      </Section>

      <Section title="Business examples">
        <ul className="list-disc pl-5 space-y-1">
          <li><b>Sales:</b> revenue by Region × Quarter to spot seasonal trends; units by Rep filtered to one category.</li>
          <li><b>HR:</b> headcount by Location × Level; average salary by Department; salary bands by years of experience.</li>
          <li><b>Education:</b> class average per subject, filtered to one term; each student&apos;s scores in a grid.</li>
          <li><b>Operations:</b> stock by Warehouse × Supplier; number of SKUs needing reorder per category.</li>
        </ul>
      </Section>

      <Section title="Related tools">
        <p>Keep building data skills with the <Link href="/tool" className={a}>Skillsha tools directory</Link>, check your grades with the <Link href="/tool/cgpa-calculator" className={a}>CGPA calculator</Link>, or convert them with the <Link href="/tool/cgpa-to-percentage-calculator" className={a}>CGPA to percentage converter</Link>.</p>
      </Section>

      <Sources reviewed="December 2026" items={[
        { label: "Microsoft Support – Create a PivotTable to analyze worksheet data", href: "https://support.microsoft.com/en-us/office/create-a-pivottable-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576" },
        { label: "Microsoft Support – Use the Field List to arrange fields in a PivotTable", href: "https://support.microsoft.com/en-us/office/use-the-field-list-to-arrange-fields-in-a-pivottable-43980e05-a585-4fcd-bd91-80160adfebec" },
        { label: "Microsoft Support – Group or ungroup data in a PivotTable", href: "https://support.microsoft.com/en-us/office/group-or-ungroup-data-in-a-pivottable-c9d1ddd0-6580-47d1-82bc-c84a5a340725" },
      ]} />
    </ToolPageShell>
  );
}
