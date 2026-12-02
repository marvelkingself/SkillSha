import type { Question } from "./types";
import { BANK_A } from "./bank-a";
import { BANK_B } from "./bank-b";
import { BANK_C } from "./bank-c";

export const QUESTIONS: Question[] = [...BANK_A, ...BANK_B, ...BANK_C].map(([category, difficulty, q, options, answer, explanation], i) => ({
  id: i + 1,
  category,
  difficulty,
  q,
  options: [...options],
  answer,
  explanation,
}));
