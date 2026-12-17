// Pure pivot table engine (no React). Mirrors Excel PivotTable semantics.
import type { DataRow, Dataset } from "./datasets";

export type Agg = "sum" | "count" | "average" | "min" | "max";
export const AGGS: Agg[] = ["sum", "count", "average", "min", "max"];
export const AGG_LABEL: Record<Agg, string> = { sum: "Sum", count: "Count", average: "Average", min: "Min", max: "Max" };
export type Grouping = "month" | "quarter" | "year" | { band: number };
export interface ValueField { field: string; agg: Agg }
export interface FilterField { field: string; include: string[] | null } // null = all
export interface PivotConfig {
  rows: string[];
  columns: string[];
  values: ValueField[];
  filters: FilterField[];
  groups?: Record<string, Grouping>;
}
export interface PivotResult {
  rowKeys: string[][];
  colKeys: string[][];
  valueLabels: string[];
  /** cells[rowKey][colKey][valueIndex] */
  cells: Map<string, Map<string, (number | null)[]>>;
  rowTotals: Map<string, (number | null)[]>;
  colTotals: Map<string, (number | null)[]>;
  grand: (number | null)[];
  sourceCount: number;
}

export const emptyConfig = (): PivotConfig => ({ rows: [], columns: [], values: [], filters: [], groups: {} });
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const SEP = "\u241F";

/** Returns [label, sortKey] for a field value under optional grouping. */
export function groupValue(v: unknown, g?: Grouping): [string, string | number] {
  if (v === undefined || v === null || v === "") return ["(blank)", "\uffff"];
  if (g && typeof g === "object") {
    const n = Number(v);
    if (!Number.isFinite(n)) return [String(v), String(v)];
    const start = Math.floor(n / g.band) * g.band;
    return [`${start}–${start + g.band - 1}`, start];
  }
  if (g) {
    const s = String(v);
    const m = /^(\d{4})-(\d{2})/.exec(s);
    if (!m) return [s, s];
    const mon = Number(m[2]);
    if (g === "year") return [m[1], Number(m[1])];
    if (g === "month") return [MONTHS[mon - 1], mon];
    return [`Q${Math.ceil(mon / 3)}`, Math.ceil(mon / 3)];
  }
  return [String(v), typeof v === "number" ? v : String(v)];
}

export function fieldLabel(field: string, g?: Grouping) {
  if (!g) return field;
  if (typeof g === "object") return `${field} (by ${g.band})`;
  return `${field} (${g[0].toUpperCase()}${g.slice(1)})`;
}

export function aggregate(nums: unknown[], agg: Agg): number | null {
  if (agg === "count") return nums.filter((x) => x !== "" && x !== null && x !== undefined).length;
  const n = nums.map(Number).filter((x) => Number.isFinite(x));
  if (!n.length) return null;
  switch (agg) {
    case "sum": return n.reduce((a, b) => a + b, 0);
    case "average": return n.reduce((a, b) => a + b, 0) / n.length;
    case "min": return Math.min(...n);
    case "max": return Math.max(...n);
  }
}

export function applyFilters(rows: DataRow[], filters: FilterField[]) {
  return rows.filter((r) => filters.every((f) => f.include === null || f.include.includes(String(r[f.field]))));
}

function cmp(a: string | number, b: string | number) {
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true });
}

export function computePivot(data: DataRow[], cfg: PivotConfig): PivotResult {
  const rows = applyFilters(data, cfg.filters);
  const g = cfg.groups ?? {};
  const keyOf = (r: DataRow, fields: string[]) => fields.map((f) => groupValue(r[f], g[f]));
  const rowMap = new Map<string, { k: string[]; s: (string | number)[] }>();
  const colMap = new Map<string, { k: string[]; s: (string | number)[] }>();
  const buckets = new Map<string, DataRow[]>();
  const push = (key: string, r: DataRow) => { const b = buckets.get(key); if (b) b.push(r); else buckets.set(key, [r]); };
  for (const r of rows) {
    const rk = keyOf(r, cfg.rows), ck = keyOf(r, cfg.columns);
    const rs = rk.map((x) => x[0]).join(SEP), cs = ck.map((x) => x[0]).join(SEP);
    if (!rowMap.has(rs)) rowMap.set(rs, { k: rk.map((x) => x[0]), s: rk.map((x) => x[1]) });
    if (!colMap.has(cs)) colMap.set(cs, { k: ck.map((x) => x[0]), s: ck.map((x) => x[1]) });
    push(`c${rs}\u0000${cs}`, r); push(`r${rs}`, r); push(`k${cs}`, r);
  }
  const sortKeys = (m: Map<string, { k: string[]; s: (string | number)[] }>) =>
    [...m.values()].sort((a, b) => { for (let i = 0; i < a.s.length; i++) { const c = cmp(a.s[i], b.s[i]); if (c) return c; } return 0; }).map((x) => x.k);
  const rowKeys = sortKeys(rowMap), colKeys = sortKeys(colMap);
  const calc = (rs: DataRow[] | undefined) => cfg.values.map((v) => (rs && rs.length ? aggregate(rs.map((r) => r[v.field]), v.agg) : null));
  const cells = new Map<string, Map<string, (number | null)[]>>();
  const rowTotals = new Map<string, (number | null)[]>();
  const colTotals = new Map<string, (number | null)[]>();
  for (const rk of rowKeys) {
    const rs = rk.join(SEP);
    const m = new Map<string, (number | null)[]>();
    for (const ck of colKeys) { const cs = ck.join(SEP); const b = buckets.get(`c${rs}\u0000${cs}`); if (b) m.set(cs, calc(b)); }
    cells.set(rs, m);
    rowTotals.set(rs, calc(buckets.get(`r${rs}`)));
  }
  for (const ck of colKeys) { const cs = ck.join(SEP); colTotals.set(cs, calc(buckets.get(`k${cs}`))); }
  return {
    rowKeys, colKeys, cells, rowTotals, colTotals,
    valueLabels: cfg.values.map((v) => `${AGG_LABEL[v.agg]} of ${v.field}`),
    grand: calc(rows), sourceCount: rows.length,
  };
}

/** Flatten a result into "row|col|valueIdx" -> number for comparison. */
export function flatten(res: PivotResult, transpose = false): Map<string, number | null> {
  const out = new Map<string, number | null>();
  for (const rk of res.rowKeys) {
    const rs = rk.join(SEP);
    const m = res.cells.get(rs)!;
    for (const [cs, vals] of m) vals.forEach((v, i) => out.set(transpose ? `${cs}|${rs}|${i}` : `${rs}|${cs}|${i}`, v));
  }
  return out;
}

export function formatNum(n: number | null | undefined, agg?: Agg) {
  if (n === null || n === undefined) return "";
  if (agg === "count") return n.toLocaleString("en-IN");
  return Number.isInteger(n) ? n.toLocaleString("en-IN") : n.toLocaleString("en-IN", { maximumFractionDigits: 2, minimumFractionDigits: 2 });
}

export function distinctValues(ds: Dataset, field: string) {
  return [...new Set(ds.rows.map((r) => String(r[field])))].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}
