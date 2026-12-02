export type Difficulty = "easy" | "medium" | "hard";
/** [category, difficulty, question, options(4), correctIndex, explanation] */
export type RawQ = [string, Difficulty, string, [string, string, string, string], number, string];

export type Question = {
  id: number;
  category: string;
  difficulty: Difficulty;
  q: string;
  options: string[];
  answer: number;
  explanation: string;
};

export const ADCA_CATEGORIES = [
  "Computer Fundamentals",
  "Hardware & Software",
  "Operating Systems",
  "Computer Basics",
  "MS Word",
  "MS Excel",
  "MS PowerPoint",
  "Internet & Networking",
  "Tally & Accounting",
  "Database Fundamentals",
  "Basic Programming",
] as const;
