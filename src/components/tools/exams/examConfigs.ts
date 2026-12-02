import type { AnswerKey, ExamQuestion } from "./types";

export type ExamId = "nimcet" | "cuet-mca" | "gate-da";

export type ExamConfig = {
  id: ExamId;
  name: string;
  minutes: number;
  /** Ordered sections with the number of questions to draw from each category. */
  sections: { name: string; count: number }[];
  /** Optional shorter variants the candidate can pick on the setup screen. */
  variants?: { label: string; scale: number; minutes: number }[];
  markingText: string[];
  shuffleWithinSection: boolean;
  load: () => Promise<{ questions: ExamQuestion[]; keys: AnswerKey[] }>;
};

export type Response = number | number[] | string | null;

/** Marks for one response. Unanswered always scores 0. */
export function scoreOne(examId: ExamId, q: ExamQuestion, key: AnswerKey, r: Response): { marks: number; verdict: "correct" | "incorrect" | "partial" | "skipped" } {
  const empty = r === null || (Array.isArray(r) && r.length === 0) || (typeof r === "string" && r.trim() === "");
  if (empty) return { marks: 0, verdict: "skipped" };
  if (examId === "gate-da") {
    if (key.type === "mcq") return r === key.answer ? { marks: q.marks, verdict: "correct" } : { marks: -q.marks / 3, verdict: "incorrect" };
    if (key.type === "msq") {
      const a = [...(key.answer as number[])].sort().join(",");
      const g = [...(r as number[])].sort().join(",");
      return a === g ? { marks: q.marks, verdict: "correct" } : { marks: 0, verdict: "incorrect" }; // no negative / no partial credit
    }
    const v = Number(String(r).trim());
    const [lo, hi] = key.answer as [number, number];
    return Number.isFinite(v) && v >= lo && v <= hi ? { marks: q.marks, verdict: "correct" } : { marks: 0, verdict: "incorrect" };
  }
  // NIMCET / CUET practice configuration: +4 / −1
  return r === key.answer ? { marks: 4, verdict: "correct" } : { marks: -1, verdict: "incorrect" };
}

export const EXAMS: Record<ExamId, ExamConfig> = {
  nimcet: {
    id: "nimcet",
    name: "NIMCET",
    minutes: 120,
    sections: [
      { name: "Mathematics", count: 50 },
      { name: "Analytical Ability & Logical Reasoning", count: 40 },
      { name: "Computer Awareness", count: 10 },
      { name: "General English", count: 20 },
    ],
    variants: [{ label: "Half mock – 60 questions, 60 min", scale: 0.5, minutes: 60 }],
    markingText: [
      "Practice configuration: +4 for a correct answer, −1 for a wrong answer, 0 if unanswered.",
      "The official NIMCET paper weights sections differently and its pattern can change each year – check the current NIMCET information brochure.",
    ],
    shuffleWithinSection: true,
    load: async () => {
      const [{ NIMCET_A }, { NIMCET_B }, { fromMcq }] = await Promise.all([import("./banks/nimcet-a"), import("./banks/nimcet-b"), import("./types")]);
      return fromMcq([...NIMCET_A, ...NIMCET_B], 4);
    },
  },
  "cuet-mca": {
    id: "cuet-mca",
    name: "CUET PG MCA",
    minutes: 90,
    sections: [
      { name: "Mathematics", count: 20 },
      { name: "Logical Reasoning", count: 12 },
      { name: "Analytical Ability", count: 10 },
      { name: "Computer Fundamentals", count: 13 },
      { name: "Programming Basics", count: 10 },
      { name: "Data Structures", count: 10 },
    ],
    markingText: [
      "Practice configuration: 75 questions, +4 for a correct answer, −1 for a wrong answer, 0 if unanswered.",
      "Always confirm the latest CUET PG MCA (subject code) pattern in the official NTA information bulletin.",
    ],
    shuffleWithinSection: true,
    load: async () => {
      const [{ CUET_MCA }, { fromMcq }] = await Promise.all([import("./banks/cuet-mca"), import("./types")]);
      return fromMcq(CUET_MCA, 4);
    },
  },
  "gate-da": {
    id: "gate-da",
    name: "GATE DA",
    minutes: 180,
    sections: [
      { name: "General Aptitude", count: 10 },
      { name: "Probability and Statistics", count: 8 },
      { name: "Linear Algebra", count: 8 },
      { name: "Calculus and Optimization", count: 7 },
      { name: "Programming and Data Structures", count: 8 },
      { name: "Database Management and Warehousing", count: 8 },
      { name: "Machine Learning", count: 9 },
      { name: "Artificial Intelligence", count: 7 },
    ],
    variants: [
      { label: "Quick mock – about 33 questions, 90 min", scale: 0.5, minutes: 90 },
      { label: "Sprint – about 16 questions, 45 min", scale: 0.25, minutes: 45 },
    ],
    markingText: [
      "65 questions, 100 marks: 1-mark and 2-mark questions as in GATE.",
      "MCQ: wrong answer costs 1/3 mark (1-mark questions) or 2/3 mark (2-mark questions).",
      "MSQ and NAT: no negative marking and no partial credit – an MSQ is correct only if you select exactly the right options.",
      "This is practice scoring only; it is not a GATE score or rank.",
    ],
    shuffleWithinSection: false,
    load: async () => {
      const [{ GATE_DA }, { fromGate }] = await Promise.all([import("./banks/gate-da"), import("./types")]);
      return fromGate(GATE_DA);
    },
  },
};
