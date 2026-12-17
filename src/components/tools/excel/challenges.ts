// Pivot table practice challenges + result-based answer checker.
import { getDataset } from "./datasets";
import { AGG_LABEL, computePivot, fieldLabel, flatten, type PivotConfig } from "./pivot";

export type Difficulty = "easy" | "medium" | "hard";
export interface Challenge {
  id: string;
  dataset: string;
  difficulty: Difficulty;
  title: string;
  question: string;
  expected: PivotConfig;
  hint: string;
  solution: string[];
}

const c = (p: Partial<PivotConfig>): PivotConfig => ({ rows: [], columns: [], values: [], filters: [], groups: {}, ...p });

export const CHALLENGES: Challenge[] = [
  { id: "s1", dataset: "sales", difficulty: "easy", title: "Revenue by region", question: "Show total Revenue for each Region.",
    expected: c({ rows: ["Region"], values: [{ field: "Revenue", agg: "sum" }] }),
    hint: "One field in Rows, one numeric field in Values.", solution: ["Drag Region to Rows.", "Drag Revenue to Values (Sum)."] },
  { id: "s2", dataset: "sales", difficulty: "easy", title: "How many orders per product?", question: "Count the number of orders for each Product.",
    expected: c({ rows: ["Product"], values: [{ field: "Product", agg: "count" }] }),
    hint: "Counting rows uses the Count aggregation – any non-blank field works.", solution: ["Drag Product to Rows.", "Drag Product (or any field) to Values and set it to Count."] },
  { id: "e1", dataset: "employees", difficulty: "easy", title: "Average salary by department", question: "Show the average Salary in each Department.",
    expected: c({ rows: ["Department"], values: [{ field: "Salary", agg: "average" }] }),
    hint: "Numbers default to Sum – change the aggregation.", solution: ["Drag Department to Rows.", "Drag Salary to Values.", "Change Sum to Average."] },
  { id: "i1", dataset: "inventory", difficulty: "easy", title: "Stock per warehouse", question: "Show total Stock held in each Warehouse.",
    expected: c({ rows: ["Warehouse"], values: [{ field: "Stock", agg: "sum" }] }),
    hint: "Warehouse goes in Rows.", solution: ["Drag Warehouse to Rows.", "Drag Stock to Values (Sum)."] },
  { id: "t1", dataset: "students", difficulty: "easy", title: "Top score per subject", question: "Show the highest Score in each Subject.",
    expected: c({ rows: ["Subject"], values: [{ field: "Score", agg: "max" }] }),
    hint: "Highest = Max.", solution: ["Drag Subject to Rows.", "Drag Score to Values.", "Set aggregation to Max."] },
  { id: "s3", dataset: "sales", difficulty: "medium", title: "Region × Category matrix", question: "Show Revenue with Region down the side and Category across the top.",
    expected: c({ rows: ["Region"], columns: ["Category"], values: [{ field: "Revenue", agg: "sum" }] }),
    hint: "'Down the side' = Rows, 'across the top' = Columns.", solution: ["Region → Rows.", "Category → Columns.", "Revenue → Values (Sum)."] },
  { id: "s4", dataset: "sales", difficulty: "medium", title: "Quarterly revenue", question: "Show total Revenue by quarter of Order Date.",
    expected: c({ rows: ["Order Date"], values: [{ field: "Revenue", agg: "sum" }], groups: { "Order Date": "quarter" } }),
    hint: "Group the date field by Quarter (like Excel's Group → Quarters).", solution: ["Order Date → Rows.", "Set its grouping to Quarter.", "Revenue → Values (Sum)."] },
  { id: "s5", dataset: "sales", difficulty: "medium", title: "Electronics units by rep", question: "Show total Units sold by each Rep, for the Electronics category only.",
    expected: c({ rows: ["Rep"], values: [{ field: "Units", agg: "sum" }], filters: [{ field: "Category", include: ["Electronics"] }] }),
    hint: "Restrict the source rows with a Filter rather than adding Category to Rows.", solution: ["Rep → Rows.", "Units → Values (Sum).", "Category → Filters, tick only Electronics."] },
  { id: "e2", dataset: "employees", difficulty: "medium", title: "Headcount by location and level", question: "Count employees with Location in rows and Level in columns.",
    expected: c({ rows: ["Location"], columns: ["Level"], values: [{ field: "Employee", agg: "count" }] }),
    hint: "Count of a text field = headcount.", solution: ["Location → Rows.", "Level → Columns.", "Employee → Values, Count."] },
  { id: "t2", dataset: "students", difficulty: "medium", title: "Class averages in Term 1", question: "Show the average Score of each Class for Term 1 only.",
    expected: c({ rows: ["Class"], values: [{ field: "Score", agg: "average" }], filters: [{ field: "Term", include: ["Term 1"] }] }),
    hint: "Filter Term to Term 1, then use Average.", solution: ["Class → Rows.", "Score → Values, Average.", "Term → Filters, tick only Term 1."] },
  { id: "i2", dataset: "inventory", difficulty: "medium", title: "Reorder lines per category", question: "Count how many stock lines need reorder (Reorder = Yes) in each Category.",
    expected: c({ rows: ["Category"], values: [{ field: "SKU", agg: "count" }], filters: [{ field: "Reorder", include: ["Yes"] }] }),
    hint: "Count SKUs, filtered to Reorder = Yes.", solution: ["Category → Rows.", "SKU → Values, Count.", "Reorder → Filters, tick Yes only."] },
  { id: "s6", dataset: "sales", difficulty: "hard", title: "Monthly revenue by region", question: "Show Revenue by month of Order Date (rows) and Region (columns), excluding the Stationery category.",
    expected: c({ rows: ["Order Date"], columns: ["Region"], values: [{ field: "Revenue", agg: "sum" }], filters: [{ field: "Category", include: ["Electronics", "Furniture"] }], groups: { "Order Date": "month" } }),
    hint: "Group the date by Month and untick Stationery in a Category filter.", solution: ["Order Date → Rows, grouping Month.", "Region → Columns.", "Revenue → Values (Sum).", "Category → Filters, untick Stationery."] },
  { id: "e3", dataset: "employees", difficulty: "hard", title: "Salary range by experience band", question: "Show minimum and maximum Salary for Years of experience grouped in bands of 5.",
    expected: c({ rows: ["Years"], values: [{ field: "Salary", agg: "min" }, { field: "Salary", agg: "max" }], groups: { Years: { band: 5 } } }),
    hint: "Add Salary to Values twice with different aggregations; band Years by 5.", solution: ["Years → Rows, grouping 'Band of 5'.", "Salary → Values, set Min.", "Salary → Values again, set Max (in that order)."] },
  { id: "e4", dataset: "employees", difficulty: "hard", title: "Engineering & Finance payroll", question: "Show total Salary by Department (rows) and Level (columns) for Engineering and Finance in Bengaluru only.",
    expected: c({ rows: ["Department"], columns: ["Level"], values: [{ field: "Salary", agg: "sum" }], filters: [{ field: "Department", include: ["Engineering", "Finance"] }, { field: "Location", include: ["Bengaluru"] }] }),
    hint: "You need two filters. A field can be in Rows and Filters at the same time.", solution: ["Department → Rows; Level → Columns.", "Salary → Values (Sum).", "Department → Filters: Engineering, Finance.", "Location → Filters: Bengaluru."] },
  { id: "t3", dataset: "students", difficulty: "hard", title: "Student × subject grid", question: "Show each Student's average Score per Subject (Student in rows, Subject in columns), plus average Attendance as a second value.",
    expected: c({ rows: ["Student"], columns: ["Subject"], values: [{ field: "Score", agg: "average" }, { field: "Attendance", agg: "average" }] }),
    hint: "Two value fields, both Average – Score first.", solution: ["Student → Rows; Subject → Columns.", "Score → Values, Average.", "Attendance → Values, Average."] },
  { id: "i3", dataset: "inventory", difficulty: "hard", title: "Supplier spread", question: "Show total Stock by Supplier (rows) and Warehouse (columns) for the Storage and Networking categories.",
    expected: c({ rows: ["Supplier"], columns: ["Warehouse"], values: [{ field: "Stock", agg: "sum" }], filters: [{ field: "Category", include: ["Networking", "Storage"] }] }),
    hint: "Filter out Peripherals.", solution: ["Supplier → Rows; Warehouse → Columns.", "Stock → Values (Sum).", "Category → Filters, untick Peripherals."] },
];

export interface CheckResult { correct: boolean; messages: string[]; matched: number; total: number }

const gKey = (cfg: PivotConfig, f: string) => fieldLabel(f, cfg.groups?.[f]);

export function checkAnswer(ch: Challenge, user: PivotConfig): CheckResult {
  const ds = getDataset(ch.dataset);
  const exp = computePivot(ds.rows, ch.expected);
  const got = computePivot(ds.rows, user);
  const ef = flatten(exp), uf = flatten(got);
  let matched = 0;
  for (const [k, v] of ef) { const u = uf.get(k); if (u !== undefined && (u === v || (u !== null && v !== null && Math.abs(u - v) < 1e-6))) matched++; }
  const sameShape = ef.size === uf.size && exp.valueLabels.length === got.valueLabels.length;
  if (sameShape && matched === ef.size && ef.size > 0) return { correct: true, messages: ["Correct! Every cell matches the expected pivot."], matched, total: ef.size };

  const msgs: string[] = [];
  if (!user.values.length) msgs.push("Your pivot has no Values – drag a field into Values to calculate something.");
  // swapped rows/columns
  const tf = flatten(got, true);
  if (user.rows.length && user.columns.length && tf.size === ef.size && [...ef].every(([k, v]) => { const u = tf.get(k); return u !== undefined && (u === v || (u !== null && v !== null && Math.abs(u - v) < 1e-6)); }))
    msgs.push("Rows and Columns are swapped – the numbers are right, but the layout is transposed.");
  else {
    const er = ch.expected.rows.map((f) => gKey(ch.expected, f)), ur = user.rows.map((f) => gKey(user, f));
    const ec = ch.expected.columns.map((f) => gKey(ch.expected, f)), uc = user.columns.map((f) => gKey(user, f));
    for (const f of er) if (!ur.includes(f)) msgs.push(uc.includes(f) ? `${f} should be in Rows, not Columns.` : user.rows.includes(f.split(" (")[0]) ? `${f.split(" (")[0]} in Rows needs different grouping (${f}).` : `Rows is missing a field the question asks for (hint: ${f}).`);
    for (const f of ec) if (!uc.includes(f) && !ur.includes(f)) msgs.push(`Columns is missing a field the question asks for (hint: ${f}).`);
    for (const f of ur) if (!er.includes(f) && !ec.includes(f) && !er.some((x) => x.startsWith(f.split(" (")[0]))) msgs.push(`${f} in Rows isn't needed – it splits the data more than asked.`);
    for (const f of uc) if (!ec.includes(f) && !er.includes(f)) msgs.push(`${f} in Columns isn't needed.`);
  }
  ch.expected.values.forEach((ev, i) => {
    const uv = user.values[i];
    if (!uv) msgs.push(`Missing value #${i + 1}: ${AGG_LABEL[ev.agg]} of ${ev.field}.`);
    else if (uv.agg !== ev.agg && (uv.field === ev.field || ev.agg === "count")) msgs.push(`Wrong aggregation for value #${i + 1}: you used ${AGG_LABEL[uv.agg]}, the question needs ${AGG_LABEL[ev.agg]}.`);
    else if (uv.field !== ev.field && ev.agg !== "count") msgs.push(`Value #${i + 1} uses ${uv.field}; the question is about ${ev.field}.`);
  });
  if (user.values.length > ch.expected.values.length) msgs.push(`You have ${user.values.length} value fields; only ${ch.expected.values.length} needed.`);
  if (got.sourceCount !== exp.sourceCount) {
    const fs = ch.expected.filters.map((f) => f.field);
    msgs.push(got.sourceCount > exp.sourceCount
      ? `Your pivot uses ${got.sourceCount} source rows but should use ${exp.sourceCount} – a filter is missing or too loose${fs.length ? ` (check ${fs.join(", ")})` : ""}.`
      : `Your pivot uses only ${got.sourceCount} source rows; expected ${exp.sourceCount} – a filter is excluding too much.`);
  }
  if (!msgs.length) msgs.push("Close, but some cells don't match. Compare the question wording with your layout and aggregations.");
  return { correct: false, messages: msgs, matched, total: ef.size };
}
