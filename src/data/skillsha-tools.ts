export type SkillshaTool = {
  slug: string;
  title: string;
  short: string;
  description: string;
  category: "University Calculators" | "Developer Tools" | "Student Tools";
  icon: string; // material symbol name
  accent: string; // tailwind text color class
};

export const TOOL_BASE = "https://skillsha.com/tool";

export const SKILLSHA_TOOLS: SkillshaTool[] = [
  {
    slug: "ktu-sgpa-calculator",
    title: "KTU SGPA Calculator With KTU Grade Points",
    short: "KTU SGPA Calculator",
    description: "Calculate APJ Abdul Kalam Technological University SGPA using the 2019 scheme half-point grades (S, A+, A, B+…).",
    category: "University Calculators",
    icon: "school",
    accent: "text-blue-600",
  },
  {
    slug: "manipal-gpa-calculator",
    title: "Manipal (MAHE) GPA Calculator With MIT Manipal Grade Points",
    short: "Manipal GPA Calculator",
    description: "Work out your MIT Manipal GPA with A+ to E grade points and see the full credit-weighted breakdown.",
    category: "University Calculators",
    icon: "account_balance",
    accent: "text-orange-600",
  },
  {
    slug: "vit-cgpa-calculator",
    title: "VIT CGPA Calculator With VIT Grade Points",
    short: "VIT CGPA Calculator",
    description: "Semester-wise GPA and overall CGPA for VIT students using S, A, B, C, D, E, F, N grades.",
    category: "University Calculators",
    icon: "workspace_premium",
    accent: "text-indigo-600",
  },
  {
    slug: "nirma-university-cgpa-calculator",
    title: "Nirma University CGPA Calculator With Nirma University Grade Points",
    short: "Nirma CGPA Calculator",
    description: "Compute Nirma University SGPA and CGPA with the O, A+, A, B+, B, C, P grading scale.",
    category: "University Calculators",
    icon: "domain",
    accent: "text-emerald-600",
  },
  {
    slug: "gitam-cgpa-calculator",
    title: "GITAM CGPA Calculator With GITAM Grade Points",
    short: "GITAM CGPA Calculator",
    description: "Track GITAM SGPA per semester and cumulative CGPA using GITAM's 10-point grade points.",
    category: "University Calculators",
    icon: "apartment",
    accent: "text-rose-600",
  },
  {
    slug: "kiit-cgpa-calculator",
    title: "KIIT SGPA and CGPA Calculator With KIIT Grade Points",
    short: "KIIT SGPA & CGPA Calculator",
    description: "Calculate KIIT SGPA and CGPA with O, E, A, B, C, D, F grade points and credit index breakdown.",
    category: "University Calculators",
    icon: "location_city",
    accent: "text-teal-600",
  },
  {
    slug: "sql-online-compiler",
    title: "SQL Online Compiler: Write and Run SQL on a Sample Database",
    short: "SQL Online Compiler",
    description: "Write and run SQL in your browser on a sample Students, Courses, Employees & Departments database.",
    category: "Developer Tools",
    icon: "database",
    accent: "text-violet-600",
  },
  {
    slug: "kl-university-attendance-calculator",
    title: "KL University Attendance Calculator",
    short: "KL University Attendance Calculator",
    description: "Check KL University attendance %, classes needed for 75%, and how many classes you can safely skip.",
    category: "Student Tools",
    icon: "event_available",
    accent: "text-amber-600",
  },
];

export const toolUrl = (slug: string) => `${TOOL_BASE}/${slug}`;
