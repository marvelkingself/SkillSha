/**
 * Company eligibility criteria for the MIT Manipal placement eligibility checker.
 *
 * IMPORTANT: MIT Manipal does not publish company-wise cut-offs publicly. Every entry below is
 * INDICATIVE – a starting point for practice that users can edit on the page. Real eligibility is
 * decided by the company's job notification and the Placement Office (Office of Student Affairs / PRC).
 *
 * To update: edit this array. Set `verified: true` and fill `source` ONLY when the criteria come from an
 * official notification you can link to.
 */

export const MIT_BRANCHES = [
  "Computer Science and Engineering",
  "Information Technology",
  "Computer and Communication Engineering",
  "CSE (Artificial Intelligence and Machine Learning)",
  "Data Science and Engineering",
  "Electronics and Communication Engineering",
  "Electrical and Electronics Engineering",
  "Electronics and Instrumentation Engineering",
  "Mechanical Engineering",
  "Mechatronics",
  "Industrial and Production Engineering",
  "Automobile Engineering",
  "Aeronautical Engineering",
  "Civil Engineering",
  "Chemical Engineering",
  "Biotechnology",
  "Biomedical Engineering",
] as const;

export type Branch = (typeof MIT_BRANCHES)[number];

const CS_GROUP: Branch[] = ["Computer Science and Engineering", "Information Technology", "Computer and Communication Engineering", "CSE (Artificial Intelligence and Machine Learning)", "Data Science and Engineering"];
const CIRCUIT: Branch[] = [...CS_GROUP, "Electronics and Communication Engineering", "Electrical and Electronics Engineering", "Electronics and Instrumentation Engineering"];
const MECH_GROUP: Branch[] = ["Mechanical Engineering", "Mechatronics", "Industrial and Production Engineering", "Automobile Engineering", "Aeronautical Engineering"];

export type CompanyRule = {
  id: string;
  name: string;
  type: string; // role family
  minCgpa: number; // on a 10-point scale
  maxActiveBacklogs: number;
  /** "allowed" | "not-allowed" | "case-by-case" for students who had backlogs that are now cleared. */
  backlogHistory: "allowed" | "not-allowed" | "case-by-case";
  branches: Branch[] | "all";
  /** Graduation years accepted; empty = whatever batch is being placed. */
  gradYears?: number[];
  verified: boolean;
  source?: string;
  note?: string;
  custom?: boolean;
};

/** Indicative profiles grouped by recruiter type. Names describe the role family, not a specific employer. */
export const COMPANIES: CompanyRule[] = [
  { id: "it-services-mass", name: "IT services – mass hiring", type: "Software / IT services", minCgpa: 6.0, maxActiveBacklogs: 1, backlogHistory: "allowed", branches: "all", verified: false, note: "Mass recruiters often accept all branches with a modest cut-off." },
  { id: "it-services-digital", name: "IT services – digital / premium roles", type: "Software / IT services", minCgpa: 7.0, maxActiveBacklogs: 0, backlogHistory: "allowed", branches: "all", verified: false },
  { id: "product-sde", name: "Product company – software engineer", type: "Software product", minCgpa: 7.5, maxActiveBacklogs: 0, backlogHistory: "case-by-case", branches: CS_GROUP, verified: false, note: "Often opened to circuit branches too – check the notification." },
  { id: "product-sde-circuit", name: "Product company – SDE (circuit branches)", type: "Software product", minCgpa: 8.0, maxActiveBacklogs: 0, backlogHistory: "not-allowed", branches: CIRCUIT, verified: false },
  { id: "fintech-analyst", name: "Banking / fintech – technology analyst", type: "Finance & technology", minCgpa: 7.0, maxActiveBacklogs: 0, backlogHistory: "case-by-case", branches: "all", verified: false },
  { id: "consulting-analyst", name: "Consulting / analytics – business analyst", type: "Consulting & analytics", minCgpa: 7.5, maxActiveBacklogs: 0, backlogHistory: "not-allowed", branches: "all", verified: false },
  { id: "semiconductor", name: "Semiconductor / VLSI – design engineer", type: "Core electronics", minCgpa: 7.5, maxActiveBacklogs: 0, backlogHistory: "case-by-case", branches: ["Electronics and Communication Engineering", "Electrical and Electronics Engineering", "Electronics and Instrumentation Engineering", "Computer and Communication Engineering"], verified: false },
  { id: "power-electrical", name: "Power & electrical equipment – graduate engineer", type: "Core electrical", minCgpa: 6.5, maxActiveBacklogs: 0, backlogHistory: "allowed", branches: ["Electrical and Electronics Engineering", "Electronics and Instrumentation Engineering", "Mechatronics"], verified: false },
  { id: "auto-oem", name: "Automotive OEM – graduate engineer trainee", type: "Core mechanical", minCgpa: 7.0, maxActiveBacklogs: 0, backlogHistory: "case-by-case", branches: [...MECH_GROUP, "Electrical and Electronics Engineering"], verified: false },
  { id: "manufacturing-get", name: "Manufacturing / engineering – GET", type: "Core mechanical", minCgpa: 6.5, maxActiveBacklogs: 0, backlogHistory: "allowed", branches: [...MECH_GROUP, "Chemical Engineering"], verified: false },
  { id: "construction", name: "Infrastructure / construction – site engineer", type: "Core civil", minCgpa: 6.0, maxActiveBacklogs: 1, backlogHistory: "allowed", branches: ["Civil Engineering"], verified: false },
  { id: "process-chemical", name: "Process / chemicals – process engineer", type: "Core chemical", minCgpa: 6.5, maxActiveBacklogs: 0, backlogHistory: "allowed", branches: ["Chemical Engineering", "Biotechnology"], verified: false },
  { id: "healthtech", name: "Healthcare / medical devices – R&D engineer", type: "Biotech & medical", minCgpa: 7.0, maxActiveBacklogs: 0, backlogHistory: "case-by-case", branches: ["Biomedical Engineering", "Biotechnology", "Electronics and Instrumentation Engineering", "Electronics and Communication Engineering"], verified: false },
  { id: "data-ml", name: "Data science / ML – associate", type: "Data & AI", minCgpa: 8.0, maxActiveBacklogs: 0, backlogHistory: "not-allowed", branches: [...CS_GROUP, "Electronics and Communication Engineering"], verified: false },
];
