export type Difficulty = "easy" | "medium" | "hard";

/** Compact MCQ: [category, difficulty, question, options(4), correctIndex 0-3, explanation] */
export type RawMcq = [string, Difficulty, string, [string, string, string, string], number, string];

/** GATE-style item supporting MCQ / MSQ / NAT with per-question marks. */
export type RawGateQ =
  | { c: string; d: Difficulty; t: "mcq"; m: 1 | 2; q: string; o: [string, string, string, string]; a: number; e: string }
  | { c: string; d: Difficulty; t: "msq"; m: 1 | 2; q: string; o: [string, string, string, string]; a: number[]; e: string }
  | { c: string; d: Difficulty; t: "nat"; m: 1 | 2; q: string; a: [number, number]; e: string };

/** Normalised question used by the exam engines. */
export type ExamQuestion = {
  id: number;
  category: string;
  difficulty: Difficulty;
  type: "mcq" | "msq" | "nat";
  marks: number;
  q: string;
  options: string[];
};

/** Answer key kept separately from the displayed question. */
export type AnswerKey = {
  type: "mcq" | "msq" | "nat";
  answer: number | number[] | [number, number];
  explanation: string;
};

export function fromMcq(bank: RawMcq[], marks = 1): { questions: ExamQuestion[]; keys: AnswerKey[] } {
  const questions: ExamQuestion[] = [];
  const keys: AnswerKey[] = [];
  bank.forEach(([category, difficulty, q, options, answer, explanation], id) => {
    questions.push({ id, category, difficulty, type: "mcq", marks, q, options: [...options] });
    keys.push({ type: "mcq", answer, explanation });
  });
  return { questions, keys };
}

export function fromGate(bank: RawGateQ[]): { questions: ExamQuestion[]; keys: AnswerKey[] } {
  const questions: ExamQuestion[] = [];
  const keys: AnswerKey[] = [];
  bank.forEach((it, id) => {
    questions.push({ id, category: it.c, difficulty: it.d, type: it.t, marks: it.m, q: it.q, options: it.t === "nat" ? [] : [...it.o] });
    keys.push({ type: it.t, answer: it.a, explanation: it.e });
  });
  return { questions, keys };
}
