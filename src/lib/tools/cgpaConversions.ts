/**
 * CGPA → percentage conversion schemes.
 * Every formula carries a source note and a `verified` flag so the UI can
 * disclose anything that is commonly cited but not confirmed from an
 * official university document.
 */

export type ConversionScheme = {
  id: string;
  label: string;
  /** Human readable formula, e.g. "(CGPA − 0.75) × 10" */
  formula: string;
  source: string;
  verified: boolean;
  /** Returns the raw percentage plus the exact working shown to the user. */
  convert: (cgpa: number) => { percent: number; working: string; band?: string };
};

const r2 = (n: number) => Math.round(n * 100) / 100;
const fmt = (n: number) => (Number.isInteger(n) ? String(n) : String(r2(n)));

const multiply = (k: number): ConversionScheme["convert"] => (c) => ({
  percent: c * k,
  working: `${fmt(c)} × ${k} = ${fmt(c * k)}`,
});

const minusThenTimes = (m: number, k: number): ConversionScheme["convert"] => (c) => ({
  percent: (c - m) * k,
  working: `(${fmt(c)} − ${m}) × ${k} = ${fmt(c - m)} × ${k} = ${fmt((c - m) * k)}`,
});

/** SPPU CBCS 2019 pattern, Circular No. 332/2020 – piecewise by final grade band. */
export const SPPU_2019_BANDS: { grade: string; min: number; max: number; a: number; b: number; text: string }[] = [
  { grade: "O", min: 9.5, max: 10, a: 20, b: -100, text: "20 × CGPA − 100" },
  { grade: "A+", min: 8.25, max: 9.5, a: 12, b: -25, text: "12 × CGPA − 25" },
  { grade: "A", min: 6.75, max: 8.25, a: 10, b: -7.5, text: "10 × CGPA − 7.5" },
  { grade: "B+", min: 5.75, max: 6.75, a: 5, b: 26.25, text: "5 × CGPA + 26.25" },
  { grade: "B", min: 5.25, max: 5.75, a: 10, b: -2.5, text: "10 × CGPA − 2.5" },
  { grade: "C", min: 4.75, max: 5.25, a: 10, b: -2.5, text: "10 × CGPA − 2.5" },
  { grade: "D", min: 4.0, max: 4.75, a: 6.6, b: 13.6, text: "6.6 × CGPA + 13.6" },
];

export function sppu2019(c: number) {
  if (c < 4) return { percent: NaN, working: "CGPA below 4.00 is not a pass band under the 2019 pattern.", band: "F" };
  const band = SPPU_2019_BANDS.find((b) => c >= b.min && (c < b.max || (b.max === 10 && c <= 10)))!;
  const p = band.a * c + band.b;
  const sign = band.b < 0 ? "−" : "+";
  return {
    percent: p,
    band: band.grade,
    working: `Grade band ${band.grade} (${band.min} ≤ CGPA ${band.max === 10 ? "≤" : "<"} ${band.max}) → ${band.a} × ${fmt(c)} ${sign} ${Math.abs(band.b)} = ${fmt(p)}`,
  };
}

export type ConverterKey = "sppu" | "dbatu" | "ktu" | "vtu" | "gtu" | "aktu" | "ipu" | "klu" | "mjpru" | "mu" | "du" | "srm" | "jntuh";

export const INSTITUTION_NAMES: Record<ConverterKey, string> = {
  sppu: "SPPU (Pune University)", dbatu: "DBATU", ktu: "KTU (Kerala)", vtu: "VTU", gtu: "GTU", aktu: "AKTU", ipu: "GGSIPU (IP University)",
  klu: "KL University", mjpru: "MJPRU", mu: "University of Mumbai", du: "University of Delhi", srm: "SRMIST (SRM)", jntuh: "JNTUH",
};

export const CONVERSIONS: Record<ConverterKey, ConversionScheme[]> = {
  sppu: [
    { id: "sppu-2019", label: "2019 Pattern (CBCS) – grade-band formula", formula: "Piecewise by final grade (O, A+, A, B+, B, C, D)", source: "SPPU Circular No. 332/2020 (Ref. CBS/690, 3 Nov 2020)", verified: true, convert: sppu2019 },
    { id: "sppu-2015", label: "2015 / older credit patterns", formula: "(CGPA − 0.75) × 10", source: "Commonly cited for pre-2019 SPPU engineering patterns – not confirmed from an official circular", verified: false, convert: minusThenTimes(0.75, 10) },
    { id: "sppu-x10", label: "Simple multiplier (CGPA × 10)", formula: "CGPA × 10", source: "Use only if your grade card or institution states it", verified: false, convert: multiply(10) },
  ],
  dbatu: [
    { id: "dbatu-statutory", label: "DBATU rules – (CGPA − 0.5) × 10", formula: "(CGPA − 0.5) × 10", source: "DBATU First Rules & Regulations (grading clause)", verified: true, convert: minusThenTimes(0.5, 10) },
    { id: "dbatu-absolute", label: "Absolute grading schemes – CGPA × 10", formula: "CGPA × 10", source: "DBATU academic council documents for absolute-grading batches", verified: true, convert: multiply(10) },
  ],
  ktu: [
    { id: "ktu-2019-current", label: "2019 Scheme – current (U.O. 1584/2023)", formula: "CGPA × 10", source: "KTU U.O. No. 1584/2023 amending Regulation R6.21 (Academic Council, 9 June 2023)", verified: true, convert: multiply(10) },
    { id: "ktu-2019-original", label: "2019 Scheme – original R6.21 (before mid-2023)", formula: "10 × CGPA − 2.5", source: "KTU 2019 B.Tech Regulation R6.21 (superseded in 2023)", verified: true, convert: (c) => ({ percent: 10 * c - 2.5, working: `10 × ${fmt(c)} − 2.5 = ${fmt(10 * c - 2.5)}` }) },
    { id: "ktu-2015", label: "2015 Scheme", formula: "10 × CGPA − 2.5", source: "Commonly cited for the 2015 scheme – not confirmed from an official order", verified: false, convert: (c) => ({ percent: 10 * c - 2.5, working: `10 × ${fmt(c)} − 2.5 = ${fmt(10 * c - 2.5)}` }) },
  ],
  vtu: [
    { id: "vtu-2021", label: "2021 / 2022 Schemes onwards", formula: "CGPA × 10", source: "VTU 2021 & 2022 scheme regulations as reported by universities and colleges – verify on your grade card", verified: false, convert: multiply(10) },
    { id: "vtu-2018", label: "2015 / 2017 / 2018 Schemes (CBCS)", formula: "(CGPA − 0.75) × 10", source: "VTU notification on CGPA-to-percentage equivalence (CBCS schemes)", verified: true, convert: minusThenTimes(0.75, 10) },
  ],
  gtu: [
    { id: "gtu-official", label: "GTU rule – (CGPA − 0.5) × 10 (all programmes)", formula: "(CGPA − 0.5) × 10", source: "GTU academic circular on CPI/CGPA-to-percentage equivalence (ref. GTU/Academic/2013/4903)", verified: true, convert: minusThenTimes(0.5, 10) },
  ],
  aktu: [
    { id: "aktu-075", label: "B.Tech Ordinance 2018-19 (AICTE model curriculum) – (CGPA − 0.75) × 10", formula: "(CGPA − 0.75) × 10", source: "AKTU B.Tech Ordinance effective from session 2018-19, Clause 15 (illustration: (8.66 − 0.75) × 10 = 79.1%)", verified: true, convert: minusThenTimes(0.75, 10) },
    { id: "aktu-x10", label: "Direct multiplier – CGPA × 10 (only if printed on your grade card)", formula: "CGPA × 10", source: "Not found in the 2018-19 ordinance – use only if your own grade card or a later AKTU notice states it", verified: false, convert: multiply(10) },
  ],
  srm: [
    { id: "srm-2007", label: "UG 2007 regulations onwards – CGPA × 10", formula: "CGPA × 10", source: "Commonly cited for SRMIST regulations from 2007 onwards. SRMIST publishes a separate conversion document for each regulation – confirm yours on the official page", verified: false, convert: multiply(10) },
  ],
  jntuh: [
    { id: "jntuh-r22", label: "R22 B.Tech – (CGPA − 0.5) × 10", formula: "(CGPA − 0.5) × 10", source: "Reported for JNTUH R22 academic regulations – the official clause was not verified by Skillsha; confirm with your college or the R22 regulation book", verified: false, convert: minusThenTimes(0.5, 10) },
  ],
  ipu: [
    { id: "ipu-x10", label: "Ordinance 11 – CGPA × 10", formula: "CGPA × 10", source: "GGSIPU Ordinance 11 (as reported by secondary sources)", verified: false, convert: multiply(10) },
  ],
  klu: [
    { id: "klu-075", label: "(CGPA − 0.75) × 10", formula: "(CGPA − 0.75) × 10", source: "Commonly cited for KL University – not confirmed from an official KLEF document", verified: false, convert: minusThenTimes(0.75, 10) },
  ],
  mjpru: [
    { id: "mjpru-x10", label: "CGPA × 10 (default)", formula: "CGPA × 10", source: "No official MJPRU conversion circular could be located – check your marksheet or ask your college", verified: false, convert: multiply(10) },
    { id: "mjpru-x95", label: "CGPA × 9.5 (UGC-style)", formula: "CGPA × 9.5", source: "UGC-CBCS style multiplier used by many state universities – not confirmed for MJPRU", verified: false, convert: multiply(9.5) },
  ],
  mu: [
    { id: "mu-10pt", label: "10-point CGPI (2016-17 onwards, CBCS/NEP)", formula: "7.25 × CGPI + 11", source: "University of Mumbai circular on 10-point grading and CGPI-to-percentage equivalence (applicable to CBCS programmes from 2016-17)", verified: true, convert: (c) => ({ percent: 7.25 * c + 11, working: `7.25 × ${fmt(c)} + 11 = ${fmt(7.25 * c)} + 11 = ${fmt(7.25 * c + 11)}` }) },
  ],
  du: [
    { id: "du-95", label: "CBCS / LOCF / NEP-UGCF – CGPA × 9.5", formula: "CGPA × 9.5", source: "University of Delhi CBCS grading ordinance (UGC CBCS guideline: percentage = CGPA × 9.5)", verified: true, convert: multiply(9.5) },
  ],
};

export type ConvertResult =
  | { ok: true; percent: number; working: string; band?: string; clamped: boolean }
  | { ok: false; error: string };

export function validateCgpa(raw: string, max = 10): { ok: true; value: number } | { ok: false; error: string } {
  const t = raw.trim();
  if (!t) return { ok: false, error: "Enter your CGPA." };
  if (!/^\d+(\.\d+)?$/.test(t)) return { ok: false, error: "CGPA must be a number like 7.85." };
  const v = Number(t);
  if (v <= 0) return { ok: false, error: "CGPA must be greater than 0." };
  if (v > max) return { ok: false, error: `CGPA cannot be more than ${max}.` };
  return { ok: true, value: v };
}

export function convertCgpa(scheme: ConversionScheme, cgpa: number): ConvertResult {
  const r = scheme.convert(cgpa);
  if (!Number.isFinite(r.percent)) return { ok: false, error: r.working };
  const clamped = r.percent < 0 || r.percent > 100;
  return { ok: true, percent: r2(Math.min(100, Math.max(0, r.percent))), working: r.working, band: r.band, clamped };
}
