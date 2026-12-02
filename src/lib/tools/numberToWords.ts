/**
 * Number → English words for the Indian (lakh/crore) and international
 * (million/billion) systems, plus rupee/paise and cheque wording.
 * Works on the digit string so large values never lose precision.
 */

export const MAX_INT_DIGITS = 15;

const ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
const DIGIT = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];

function twoDigits(n: number): string {
  if (n < 20) return ONES[n];
  return TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "");
}

function threeDigits(n: number): string {
  const h = Math.floor(n / 100);
  const r = n % 100;
  return [h ? ONES[h] + " Hundred" : "", r ? twoDigits(r) : ""].filter(Boolean).join(" ");
}

/** Indian grouping: 3 digits, then pairs – Thousand, Lakh, Crore, Arab, Kharab, Neel. */
export function indianWords(intStr: string): string {
  const s = intStr.replace(/^0+/, "");
  if (!s) return "Zero";
  const parts: string[] = [];
  const last3 = Number(s.slice(-3));
  let rest = s.slice(0, -3);
  const units = ["Thousand", "Lakh", "Crore", "Arab", "Kharab", "Neel"];
  const groups: number[] = [];
  while (rest.length) {
    groups.push(Number(rest.slice(-2)));
    rest = rest.slice(0, -2);
  }
  for (let i = groups.length - 1; i >= 0; i--) if (groups[i]) parts.push(`${twoDigits(groups[i])} ${units[i]}`);
  if (last3) parts.push(threeDigits(last3));
  return parts.join(" ");
}

/** International grouping: Thousand, Million, Billion, Trillion. */
export function internationalWords(intStr: string): string {
  const s = intStr.replace(/^0+/, "");
  if (!s) return "Zero";
  const units = ["", "Thousand", "Million", "Billion", "Trillion"];
  const groups: number[] = [];
  let rest = s;
  while (rest.length) {
    groups.push(Number(rest.slice(-3)));
    rest = rest.slice(0, -3);
  }
  const parts: string[] = [];
  for (let i = groups.length - 1; i >= 0; i--) if (groups[i]) parts.push(threeDigits(groups[i]) + (units[i] ? " " + units[i] : ""));
  return parts.join(" ");
}

export type Parsed = { ok: true; negative: boolean; int: string; frac: string } | { ok: false; error: string };

export function parseNumber(raw: string): Parsed {
  const t = raw.trim().replace(/[,\s_]/g, "");
  if (!t) return { ok: false, error: "Enter a number." };
  const m = /^([-+])?(\d*)(?:\.(\d*))?$/.exec(t);
  if (!m || (!m[2] && !m[3])) return { ok: false, error: "Use digits only, with an optional minus sign and one decimal point (e.g. -1250000.75)." };
  const int = (m[2] || "0").replace(/^0+(?=\d)/, "");
  if (int.length > MAX_INT_DIGITS) return { ok: false, error: `Whole-number part is limited to ${MAX_INT_DIGITS} digits (up to 999 trillion / 99 neel 99 kharab…).` };
  const frac = m[3] || "";
  if (frac.length > 10) return { ok: false, error: "Up to 10 decimal places are supported." };
  const isZero = /^0*$/.test(int) && /^0*$/.test(frac);
  return { ok: true, negative: m[1] === "-" && !isZero, int, frac };
}

export type System = "indian" | "international";

/** Plain wording: decimals read digit by digit ("Point Seven Five"). */
export function toWords(raw: string, system: System): { ok: true; words: string } | { ok: false; error: string } {
  const p = parseNumber(raw);
  if (!p.ok) return p;
  let w = system === "indian" ? indianWords(p.int) : internationalWords(p.int);
  if (p.frac) w += " Point " + p.frac.split("").map((d) => DIGIT[Number(d)]).join(" ");
  return { ok: true, words: (p.negative ? "Minus " : "") + w };
}

/** Rupees and paise. Paise are rounded to 2 decimals (half-up); 99.995 → 100 rupees. */
export function toRupees(raw: string, opts: { cheque?: boolean; system?: System } = {}): { ok: true; words: string; rupees: string; paise: number } | { ok: false; error: string } {
  const p = parseNumber(raw);
  if (!p.ok) return p;
  if (opts.cheque && p.negative) return { ok: false, error: "Cheque and invoice amounts cannot be negative." };
  let rupees = BigInt(p.int || "0");
  const f = (p.frac + "000").slice(0, 3);
  let paise = Math.floor(Number(f) / 10) + (Number(f[2]) >= 5 ? 1 : 0);
  if (paise === 100) { paise = 0; rupees += BigInt(1); }
  const rs = rupees.toString();
  if (rs.length > MAX_INT_DIGITS) return { ok: false, error: `Amount is limited to ${MAX_INT_DIGITS} digits.` };
  const sys = opts.system ?? "indian";
  const conv = sys === "indian" ? indianWords : internationalWords;
  const rWords = conv(rs);
  const pWords = paise ? twoDigits(paise) : "";
  let words: string;
  if (opts.cheque) {
    words = `Rupees ${rWords}${pWords ? ` and ${pWords} Paise` : ""} Only`;
  } else if (rs === "0" && pWords) {
    words = `${pWords} Paise`;
  } else {
    words = `${rWords} ${rs === "1" ? "Rupee" : "Rupees"}${pWords ? ` and ${pWords} Paise` : ""}`;
  }
  return { ok: true, words: (p.negative ? "Minus " : "") + words, rupees: rs, paise };
}

/** Digit grouping for display: 12,50,000 (Indian) or 1,250,000 (international). */
export function groupDigits(intStr: string, system: System): string {
  const s = intStr.replace(/^0+(?=\d)/, "");
  if (system === "international") return s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  if (s.length <= 3) return s;
  const last3 = s.slice(-3);
  return s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + last3;
}
