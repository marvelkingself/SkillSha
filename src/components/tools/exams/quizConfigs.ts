import type { Difficulty, RawMcq } from "./types";

export type QuizQ = { id: number; category: string; difficulty: Difficulty; q: string; options: string[]; answer: number; explanation: string };
export type QuizId = "dca" | "tally";

export type QuizConfig = {
  id: QuizId;
  name: string;
  categories: string[];
  load: () => Promise<QuizQ[]>;
  accent: string; // tailwind gradient classes for the hero card
  icon: string;
};

const toQuiz = (bank: RawMcq[], offset = 0): QuizQ[] =>
  bank.map(([category, difficulty, q, options, answer, explanation], i) => ({ id: offset + i, category, difficulty, q, options: [...options], answer, explanation }));

/** ADCA categories reused in the DCA test, mapped to DCA syllabus names. */
const ADCA_TO_DCA: Record<string, string> = {
  "Computer Fundamentals": "Computer Fundamentals",
  "Computer Basics": "Computer Fundamentals",
  "Hardware & Software": "Computer Hardware",
  "Operating Systems": "Software & Operating Systems",
  "MS Word": "MS Word",
  "MS Excel": "MS Excel",
  "MS PowerPoint": "MS PowerPoint",
  "Internet & Networking": "Internet & Email",
  "Database Fundamentals": "Basic Database Concepts",
};

export const QUIZZES: Record<QuizId, QuizConfig> = {
  dca: {
    id: "dca",
    name: "DCA",
    categories: ["Computer Fundamentals", "Computer Hardware", "Software & Operating Systems", "MS Word", "MS Excel", "MS PowerPoint", "Internet & Email", "Networking Basics", "Computer Security", "Basic Database Concepts"],
    accent: "from-sky-500 to-indigo-600",
    icon: "computer",
    load: async () => {
      const [{ DCA_NEW }, { QUESTIONS }] = await Promise.all([import("./banks/dca"), import("../adca/questions")]);
      const own = toQuiz(DCA_NEW);
      const seen = new Set(own.map((q) => q.q.trim().toLowerCase()));
      const reused: QuizQ[] = [];
      for (const q of QUESTIONS) {
        const cat = ADCA_TO_DCA[q.category];
        const k = q.q.trim().toLowerCase();
        if (!cat || seen.has(k)) continue;
        seen.add(k);
        reused.push({ id: 10000 + q.id, category: cat, difficulty: q.difficulty, q: q.q, options: q.options, answer: q.answer, explanation: q.explanation });
      }
      return [...own, ...reused];
    },
  },
  tally: {
    id: "tally",
    name: "Tally Prime",
    categories: ["Tally Prime Fundamentals", "Company Creation", "Ledger Creation", "Groups and Ledgers", "Accounting Vouchers", "Inventory Management", "GST in Tally Prime", "Purchase and Sales Entries", "Banking", "Reports and Financial Statements"],
    accent: "from-emerald-500 to-teal-600",
    icon: "account_balance",
    load: async () => {
      const [{ TALLY_A }, { TALLY_B }] = await Promise.all([import("./banks/tally-a"), import("./banks/tally-b")]);
      return [...toQuiz(TALLY_A), ...toQuiz(TALLY_B, 1000)];
    },
  },
};
