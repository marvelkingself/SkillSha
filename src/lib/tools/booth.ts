/**
 * Booth's multiplication algorithm (radix-2) on two's complement registers.
 * This performs the real register operations – every row in the table is produced
 * by the computation itself.
 */

export type BoothRow = {
  /** Iteration number (0 = initial values). */
  step: number;
  A: string;
  Q: string;
  q1: 0 | 1;
  /** Human readable operation that produced this row. */
  op: string;
  /** "init" | "add" | "sub" | "shift" */
  kind: "init" | "add" | "sub" | "shift";
  /** Q0 Q-1 pair that was inspected (for add/sub/none decisions). */
  pair?: string;
};

export type BoothResult = {
  n: number;
  /** Width of A and M. Equals n, or n + 1 when the multiplicand is the most negative n-bit value. */
  aw: number;
  M: string;
  negM: string;
  rows: BoothRow[];
  productBits: string;
  product: number;
  expected: number;
  extended: boolean;
};

export const range = (n: number) => ({ min: -(2 ** (n - 1)), max: 2 ** (n - 1) - 1 });

/** Two's complement bit string of v in w bits (v must fit). */
export function toBin(v: number, w: number): string {
  const m = 2 ** w;
  return (((v % m) + m) % m).toString(2).padStart(w, "0");
}

/** Signed value of a two's complement bit string. */
export function fromBin(bits: string): number {
  const u = parseInt(bits, 2);
  return bits[0] === "1" ? u - 2 ** bits.length : u;
}

export function validate(m: number, q: number, n: number): string | null {
  if (!Number.isInteger(n) || n < 2 || n > 16) return "Bit width must be a whole number from 2 to 16.";
  if (!Number.isInteger(m) || !Number.isInteger(q)) return "Both inputs must be whole numbers (integers).";
  const { min, max } = range(n);
  if (m < min || m > max) return `Multiplicand ${m} does not fit in ${n}-bit two's complement (range ${min} to ${max}).`;
  if (q < min || q > max) return `Multiplier ${q} does not fit in ${n}-bit two's complement (range ${min} to ${max}).`;
  return null;
}

export function booth(m: number, q: number, n: number): BoothResult {
  const err = validate(m, q, n);
  if (err) throw new Error(err);
  // −M is not representable when M is the most negative value, so A and M get one guard bit.
  const extended = m === range(n).min;
  const aw = extended ? n + 1 : n;
  const modA = 2 ** aw, modQ = 2 ** n;
  const M = ((m % modA) + modA) % modA;
  const negM = ((-m % modA) + modA) % modA;
  let A = 0;
  let Q = ((q % modQ) + modQ) % modQ;
  let q1: 0 | 1 = 0;
  const bA = () => A.toString(2).padStart(aw, "0");
  const bQ = () => Q.toString(2).padStart(n, "0");
  const rows: BoothRow[] = [{ step: 0, A: bA(), Q: bQ(), q1, op: "Initialise: A = 0, Q = multiplier, Q₋₁ = 0", kind: "init" }];
  for (let i = 1; i <= n; i++) {
    const q0 = (Q & 1) as 0 | 1;
    const pair = `${q0}${q1}`;
    if (q0 === 1 && q1 === 0) {
      A = (A + negM) % modA;
      rows.push({ step: i, A: bA(), Q: bQ(), q1, op: "Q₀Q₋₁ = 10 → A = A − M", kind: "sub", pair });
    } else if (q0 === 0 && q1 === 1) {
      A = (A + M) % modA;
      rows.push({ step: i, A: bA(), Q: bQ(), q1, op: "Q₀Q₋₁ = 01 → A = A + M", kind: "add", pair });
    }
    // Arithmetic right shift of the combined register A,Q,Q₋₁ (sign bit of A is copied).
    q1 = q0;
    Q = Math.floor(Q / 2) + (A & 1) * 2 ** (n - 1);
    const sign = A >= modA / 2 ? modA / 2 : 0;
    A = Math.floor(A / 2) + sign;
    rows.push({
      step: i, A: bA(), Q: bQ(), q1,
      op: pair === "00" || pair === "11" ? `Q₀Q₋₁ = ${pair} → no add/subtract; arithmetic shift right` : "Arithmetic shift right (A, Q, Q₋₁)",
      kind: "shift", pair,
    });
  }
  const productBits = bA() + bQ();
  return { n, aw, M: toBin(m, aw), negM: toBin(-m, aw), rows, productBits, product: fromBin(productBits), expected: m * q, extended };
}
