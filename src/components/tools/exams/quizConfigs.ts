import type { Difficulty, RawMcq } from "./types";

export type QuizQ = { id: number; category: string; difficulty: Difficulty; q: string; options: string[]; answer: number; explanation: string };
export type QuizId = "dca" | "tally" | "ssc" | "prompt";

export type QuizConfig = {
  id: QuizId;
  name: string;
  categories: string[];
  load: () => Promise<QuizQ[]>;
  accent: string; // tailwind gradient classes for the hero card
  icon: string;
  /** Optional one-click presets that set the difficulty level. */
  presets?: { label: string; desc: string; level: "all" | Difficulty }[];
  presetLabel?: string;
  /** Optional study advice per category, shown for weak topics after the quiz. */
  recommend?: Record<string, string>;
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
  ssc: {
    id: "ssc",
    name: "SSC Computer Awareness",
    categories: ["Computer Fundamentals", "Hardware and Software", "Operating Systems", "MS Office", "Internet and Networking", "Cybersecurity Basics", "Computer Abbreviations", "Input and Output Devices", "Memory and Storage"],
    accent: "from-orange-500 to-rose-600",
    icon: "quiz",
    presetLabel: "Preparing for",
    presets: [
      { label: "SSC MTS", desc: "Basic level questions", level: "easy" },
      { label: "SSC CHSL", desc: "Moderate level questions", level: "medium" },
      { label: "SSC CGL", desc: "Mixed, including the hardest questions", level: "all" },
    ],
    recommend: {
      "Computer Fundamentals": "Revise computer generations, number systems (binary, octal, hex) and the basic parts of a computer.",
      "Hardware and Software": "Make a list of system vs application vs utility software, with two examples of each.",
      "Operating Systems": "Revise OS functions, types of OS (batch, real-time, multitasking) and common Windows/Linux terms.",
      "MS Office": "Practise keyboard shortcuts and the main features of Word, Excel (formulas, cell references) and PowerPoint.",
      "Internet and Networking": "Revise network types (LAN/MAN/WAN), devices (router, switch, hub), protocols and URL/IP basics.",
      "Cybersecurity Basics": "Learn the difference between virus, worm, trojan, phishing and ransomware, and how firewalls and encryption help.",
      "Computer Abbreviations": "Make flash cards of common abbreviations (CPU, ALU, URL, HTTP, DNS, BIOS, ROM etc.) and revise them daily.",
      "Input and Output Devices": "Group devices as input, output or both, and remember examples such as MICR, OMR, plotter and touchscreen.",
      "Memory and Storage": "Revise the memory hierarchy, RAM vs ROM types, and storage units from bit to petabyte.",
    },
    load: async () => {
      const [{ SSC_A }, { SSC_B }] = await Promise.all([import("./banks/ssc-a"), import("./banks/ssc-b")]);
      return [...toQuiz(SSC_A), ...toQuiz(SSC_B, 1000)];
    },
  },
  prompt: {
    id: "prompt",
    name: "Prompt Engineering",
    categories: ["Prompt Fundamentals", "Role Prompting", "Context and Instructions", "Few-Shot Prompting", "Chain-of-Thought", "Output Formatting", "Structured Prompts", "Prompt Optimization", "AI Hallucinations", "Prompt Evaluation", "Real-World Scenarios"],
    accent: "from-violet-500 to-fuchsia-600",
    icon: "psychology",
    recommend: {
      "Prompt Fundamentals": "Practise writing prompts that state the task, the audience and the expected output in the first two sentences.",
      "Role Prompting": "Try the same task with and without a role, and notice when a role adds useful constraints and when it adds nothing.",
      "Context and Instructions": "Separate context from instructions with headings or delimiters, and put must-follow rules in a clear list.",
      "Few-Shot Prompting": "Build prompts with 2–5 varied, balanced examples and check how changing their order or labels changes the output.",
      "Chain-of-Thought": "For multi-step problems, ask for working before the final answer, then verify the answer independently – reasoning text can still be wrong.",
      "Output Formatting": "Specify the exact format (JSON keys, table columns, length limits) and include a small example of the target output.",
      "Structured Prompts": "Use a reusable template: role, task, context, constraints, output format, examples.",
      "Prompt Optimization": "Change one thing at a time and compare outputs on the same set of test inputs.",
      "AI Hallucinations": "Ground answers in supplied sources, ask the model to say when it does not know, and check facts and citations yourself.",
      "Prompt Evaluation": "Write a small test set and a scoring rubric before you start tweaking prompts.",
      "Real-World Scenarios": "Take a task from your own work, write a prompt for it, and refine it against three realistic inputs.",
    },
    load: async () => {
      const [{ PROMPT_A }, { PROMPT_B }] = await Promise.all([import("./banks/prompt-a"), import("./banks/prompt-b")]);
      return [...toQuiz(PROMPT_A), ...toQuiz(PROMPT_B, 1000)];
    },
  },
};
