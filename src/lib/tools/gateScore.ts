/**
 * GATE score and multi-session normalisation formulas as published in the GATE information brochure.
 *
 *   GATE Score  S = Sq + (St − Sq) × (M − Mq) / (Mt − Mq)
 *     M  = marks obtained (normalised marks for multi-session papers), out of 100
 *     Mq = qualifying marks for general category candidates in the paper
 *     Mt = mean marks of the top 0.1% of candidates (or top 10 if fewer than 10,000 candidates appeared)
 *     Sq = 350, St = 900
 *
 *   Normalised marks of candidate j in session i
 *     M̂ij = (M̄tg − Mgq) / (M̄ti − Miq) × (Mij − Miq) + Mgq
 */

export const SQ = 350;
export const ST = 900;

export type Category = "gen" | "obc" | "sc";
export const CATEGORY_LABEL: Record<Category, string> = {
  gen: "General",
  obc: "OBC-NCL / EWS",
  sc: "SC / ST / PwD",
};

/** Qualifying marks (out of 100) announced with the GATE results. */
export type QualifyingSet = Record<Category, number>;

export type PaperInfo = { code: string; name: string; multiSession?: boolean };

export const PAPERS: PaperInfo[] = [
  { code: "CS", name: "Computer Science and Information Technology", multiSession: true },
  { code: "DA", name: "Data Science and Artificial Intelligence" },
  { code: "EC", name: "Electronics and Communication Engineering" },
  { code: "EE", name: "Electrical Engineering" },
  { code: "ME", name: "Mechanical Engineering" },
  { code: "CE", name: "Civil Engineering", multiSession: true },
  { code: "OTHER", name: "Other paper (enter parameters manually)" },
];

/**
 * Qualifying marks published with the GATE 2025 results (organising institute: IIT Roorkee).
 * Only papers where we have the published figures are listed – anything else must be entered by hand.
 */
export const QUALIFYING: Record<string, Record<string, QualifyingSet>> = {
  "2025": {
    CS: { gen: 29.2, obc: 26.2, sc: 19.4 },
    DA: { gen: 29.0, obc: 26.1, sc: 19.3 },
    EC: { gen: 25.0, obc: 22.5, sc: 16.6 },
    EE: { gen: 25.0, obc: 22.5, sc: 16.6 },
    ME: { gen: 35.8, obc: 32.2, sc: 23.8 },
    CE: { gen: 29.2, obc: 26.2, sc: 19.4 },
  },
};

export function gateScore(M: number, Mq: number, Mt: number): number {
  if (!(Mt > Mq)) throw new Error("Mt (mean of the top 0.1%) must be greater than the qualifying mark Mq.");
  return SQ + ((ST - SQ) * (M - Mq)) / (Mt - Mq);
}

/** GATE scores are reported out of 1000; the formula value is clipped to 0–1000 for display. */
export const clipScore = (s: number) => Math.max(0, Math.min(1000, s));

export function normalise(Mij: number, Mti: number, Miq: number, Mtg: number, Mgq: number): number {
  if (!(Mti > Miq)) throw new Error("Session top-0.1% mean must be greater than the session's mean + SD.");
  return ((Mtg - Mgq) / (Mti - Miq)) * (Mij - Miq) + Mgq;
}

/** Category qualifying marks derived from the general cut-off (90% and 2/3 of it, truncated to one decimal – this reproduces the published 2025 figures). */
export function categoryFromGeneral(gen: number): QualifyingSet {
  const t = (x: number) => Math.floor(x * 10 + 1e-9) / 10;
  return { gen, obc: t(gen * 0.9), sc: t((gen * 2) / 3) };
}
