export type Grade = { grade: string; points: number; range?: string; label?: string; fail?: boolean };

export type GradeScheme = {
  id: string;
  name: string;
  description: string;
  grades: Grade[];
};

export type UniversityKey = "ktu" | "manipal" | "vit" | "nirma" | "gitam" | "kiit" | "kalasalingam" | "aktu" | "sastra" | "sathyabama" | "ipu" | "klu" | "jiit" | "bits" | "nmims" | "cu" | "lpu" | "anna-r2021";

export const SCHEMES: Record<UniversityKey, GradeScheme[]> = {
  ktu: [
    {
      id: "ktu-2019",
      name: "KTU 2019 Scheme (B.Tech)",
      description: "APJ Abdul Kalam Technological University 10-point scale with half-point steps.",
      grades: [
        { grade: "S", points: 10, range: "≥ 90%", label: "Outstanding" },
        { grade: "A+", points: 9, range: "85 – < 90%", label: "Excellent" },
        { grade: "A", points: 8.5, range: "80 – < 85%", label: "Very Good" },
        { grade: "B+", points: 8, range: "75 – < 80%", label: "Good" },
        { grade: "B", points: 7.5, range: "70 – < 75%", label: "Above Average" },
        { grade: "C+", points: 7, range: "65 – < 70%", label: "Average" },
        { grade: "C", points: 6.5, range: "60 – < 65%", label: "Satisfactory" },
        { grade: "D", points: 6, range: "55 – < 60%", label: "Marginal" },
        { grade: "P", points: 5.5, range: "50 – < 55%", label: "Pass" },
        { grade: "F", points: 0, range: "< 50%", label: "Fail", fail: true },
        { grade: "FE", points: 0, label: "Failed – not eligible (attendance)", fail: true },
        { grade: "I", points: 0, label: "Incomplete", fail: true },
        { grade: "Ab", points: 0, label: "Absent", fail: true },
      ],
    },
  ],
  manipal: [
    {
      id: "mit-manipal",
      name: "MIT Manipal (MAHE) – 10-point",
      description: "Manipal Institute of Technology letter grades. Letters may be relative (class mean & σ), points are fixed.",
      grades: [
        { grade: "A+", points: 10, label: "Outstanding" },
        { grade: "A", points: 9, label: "Excellent" },
        { grade: "B", points: 8, label: "Very Good" },
        { grade: "C", points: 7, label: "Good" },
        { grade: "D", points: 6, label: "Fair" },
        { grade: "E", points: 5, label: "Pass (minimum)" },
        { grade: "F", points: 0, label: "Fail", fail: true },
        { grade: "I", points: 0, label: "Incomplete", fail: true },
        { grade: "DT", points: 0, label: "Detained", fail: true },
      ],
    },
  ],
  vit: [
    {
      id: "vit-ffcs",
      name: "VIT FFCS – 10-point",
      description: "Vellore Institute of Technology grading under the Fully Flexible Credit System.",
      grades: [
        { grade: "S", points: 10, label: "Superior" },
        { grade: "A", points: 9, label: "Excellent" },
        { grade: "B", points: 8, label: "Very Good" },
        { grade: "C", points: 7, label: "Good" },
        { grade: "D", points: 6, label: "Average" },
        { grade: "E", points: 5, label: "Pass" },
        { grade: "F", points: 0, label: "Fail", fail: true },
        { grade: "N", points: 0, label: "Insufficient attendance / component fail", fail: true },
      ],
    },
  ],
  nirma: [
    {
      id: "nirma-it-cbcs",
      name: "Nirma Institute of Technology (CBCS)",
      description: "Nirma University absolute grading on a 10-point scale.",
      grades: [
        { grade: "O", points: 10, range: "≥ 91%", label: "Outstanding" },
        { grade: "A+", points: 9, range: "81 – 90%", label: "Excellent" },
        { grade: "A", points: 8, range: "71 – 80%", label: "Very Good" },
        { grade: "B+", points: 7, range: "61 – 70%", label: "Good" },
        { grade: "B", points: 6, range: "51 – 60%", label: "Above Average" },
        { grade: "C", points: 5, range: "46 – 50%", label: "Average" },
        { grade: "P", points: 4, range: "40 – 45%", label: "Pass" },
        { grade: "F", points: 0, range: "< 40%", label: "Fail", fail: true },
        { grade: "Ab", points: 0, label: "Absent", fail: true },
      ],
    },
  ],
  gitam: [
    {
      id: "gitam-10",
      name: "GITAM – 10-point",
      description: "GITAM (Deemed to be University) letter grades; absolute or relative grading depending on course.",
      grades: [
        { grade: "O", points: 10, range: "≥ 90%", label: "Outstanding" },
        { grade: "A+", points: 9, range: "80 – 89%", label: "Excellent" },
        { grade: "A", points: 8, range: "70 – 79%", label: "Very Good" },
        { grade: "B+", points: 7, range: "60 – 69%", label: "Good" },
        { grade: "B", points: 6, range: "50 – 59%", label: "Above Average" },
        { grade: "C", points: 5, range: "45 – 49%", label: "Average" },
        { grade: "P", points: 4, range: "40 – 44%", label: "Pass" },
        { grade: "F", points: 0, range: "< 40%", label: "Fail", fail: true },
      ],
    },
  ],
  kiit: [
    {
      id: "kiit-10",
      name: "KIIT – 10-point",
      description: "KIIT Deemed to be University absolute grading.",
      grades: [
        { grade: "O", points: 10, range: "90 – 100", label: "Outstanding" },
        { grade: "E", points: 9, range: "80 – 89", label: "Excellent" },
        { grade: "A", points: 8, range: "70 – 79", label: "Very Good" },
        { grade: "B", points: 7, range: "60 – 69", label: "Good" },
        { grade: "C", points: 6, range: "50 – 59", label: "Average" },
        { grade: "D", points: 5, range: "40 – 49", label: "Below Average" },
        { grade: "F", points: 0, range: "< 40", label: "Fail", fail: true },
      ],
    },
  ],
  kalasalingam: [
    {
      id: "kare-10",
      name: "KARE – 10-point (O, A+, A, B+, B, C)",
      description: "Kalasalingam Academy of Research and Education 10-point letter grades used in most UG/PG regulations.",
      grades: [
        { grade: "O", points: 10, label: "Outstanding" },
        { grade: "A+", points: 9, label: "Excellent" },
        { grade: "A", points: 8, label: "Very Good" },
        { grade: "B+", points: 7, label: "Good" },
        { grade: "B", points: 6, label: "Above Average" },
        { grade: "C", points: 5, label: "Pass" },
        { grade: "U", points: 0, label: "Reappear (fail)", fail: true },
        { grade: "AB", points: 0, label: "Absent", fail: true },
      ],
    },
    {
      id: "kare-2025",
      name: "KARE – alternate scale (O, A, B, C, D, E)",
      description: "Letter set seen in some newer KARE regulations. Grade points are the same 10 → 5 ladder.",
      grades: [
        { grade: "O", points: 10, label: "Outstanding" },
        { grade: "A", points: 9, label: "Excellent" },
        { grade: "B", points: 8, label: "Very Good" },
        { grade: "C", points: 7, label: "Good" },
        { grade: "D", points: 6, label: "Average" },
        { grade: "E", points: 5, label: "Pass" },
        { grade: "F", points: 0, label: "Fail", fail: true },
      ],
    },
  ],
  aktu: [
    {
      id: "aktu-10",
      name: "AKTU – 10-point (O to F)",
      description: "Dr. A.P.J. Abdul Kalam Technical University 10-point grading used for B.Tech and other programmes.",
      grades: [
        { grade: "O", points: 10, range: "90 – 100", label: "Outstanding" },
        { grade: "A+", points: 9, range: "80 – 89", label: "Excellent" },
        { grade: "A", points: 8, range: "70 – 79", label: "Very Good" },
        { grade: "B+", points: 7, range: "60 – 69", label: "Good" },
        { grade: "B", points: 6, range: "50 – 59", label: "Above Average" },
        { grade: "C", points: 5, range: "45 – 49", label: "Average" },
        { grade: "P", points: 4, range: "40 – 44", label: "Pass" },
        { grade: "F", points: 0, range: "< 40", label: "Fail (carry over)", fail: true },
      ],
    },
  ],
  sastra: [
    {
      id: "sastra-0",
      name: "SASTRA – fail grades = 0 points",
      description: "SASTRA Deemed University 10-point scale; F/E counted as 0.",
      grades: [
        { grade: "S", points: 10, label: "Exemplary" },
        { grade: "A+", points: 9, label: "Outstanding" },
        { grade: "A", points: 8, label: "Excellent" },
        { grade: "B", points: 7, label: "Very Good" },
        { grade: "C", points: 6, label: "Good" },
        { grade: "D", points: 5, label: "Pass" },
        { grade: "F", points: 0, label: "Fail", fail: true },
        { grade: "E", points: 0, label: "Exposure / absent for end exam", fail: true },
      ],
    },
    {
      id: "sastra-2",
      name: "SASTRA – fail grades = 2 points",
      description: "Same scale with F/E weighted at 2 points, as stated in some SASTRA regulation documents.",
      grades: [
        { grade: "S", points: 10, label: "Exemplary" },
        { grade: "A+", points: 9, label: "Outstanding" },
        { grade: "A", points: 8, label: "Excellent" },
        { grade: "B", points: 7, label: "Very Good" },
        { grade: "C", points: 6, label: "Good" },
        { grade: "D", points: 5, label: "Pass" },
        { grade: "F", points: 2, label: "Fail", fail: true },
        { grade: "E", points: 2, label: "Exposure / absent for end exam", fail: true },
      ],
    },
  ],
  sathyabama: [
    {
      id: "sist-r2019",
      name: "Sathyabama – Regulations 2019",
      description: "Sathyabama Institute of Science and Technology 10-point scale (R2019).",
      grades: [
        { grade: "A++", points: 10, range: "90 – 100", label: "Outstanding" },
        { grade: "A+", points: 9, range: "80 – 89", label: "Excellent" },
        { grade: "B++", points: 8, range: "70 – 79", label: "Very Good" },
        { grade: "B+", points: 7, range: "60 – 69", label: "Good" },
        { grade: "C", points: 6, range: "50 – 59", label: "Average / Pass" },
        { grade: "RA", points: 0, range: "< 50", label: "Reappear", fail: true },
        { grade: "AAA", points: 0, label: "Absent", fail: true },
        { grade: "W", points: 0, label: "Withdrawal", fail: true },
      ],
    },
  ],
  ipu: [
    {
      id: "ipu-ord11",
      name: "GGSIPU – 10-point (Ordinance 11)",
      description: "Guru Gobind Singh Indraprastha University grading for semester-system programmes.",
      grades: [
        { grade: "O", points: 10, range: "90 – 100", label: "Outstanding" },
        { grade: "A+", points: 9, range: "75 – 89", label: "Excellent" },
        { grade: "A", points: 8, range: "65 – 74", label: "Very Good" },
        { grade: "B+", points: 7, range: "55 – 64", label: "Good" },
        { grade: "B", points: 6, range: "50 – 54", label: "Above Average" },
        { grade: "C", points: 5, range: "45 – 49", label: "Average" },
        { grade: "P", points: 4, range: "40 – 44", label: "Pass" },
        { grade: "F", points: 0, range: "< 40", label: "Fail", fail: true },
      ],
    },
  ],
  klu: [
    {
      id: "klef-10",
      name: "KL University (KLEF) – 10-point",
      description: "Koneru Lakshmaiah Education Foundation letter grades; some courses use relative grading.",
      grades: [
        { grade: "O", points: 10, range: "90 – 100", label: "Outstanding" },
        { grade: "A+", points: 9, range: "80 – 89", label: "Excellent" },
        { grade: "A", points: 8, range: "70 – 79", label: "Very Good" },
        { grade: "B+", points: 7, range: "60 – 69", label: "Good" },
        { grade: "B", points: 6, range: "50 – 59", label: "Above Average" },
        { grade: "C", points: 5, range: "46 – 49", label: "Average" },
        { grade: "P", points: 4, range: "40 – 45", label: "Pass" },
        { grade: "F", points: 0, range: "< 40", label: "Fail", fail: true },
        { grade: "AB", points: 0, label: "Absent", fail: true },
        { grade: "DT", points: 0, label: "Detained", fail: true },
      ],
    },
  ],
  jiit: [
    {
      id: "jiit-10",
      name: "JIIT – 10-point (A+ to F)",
      description: "Jaypee Institute of Information Technology letter grades (relative grading decides the letter; points are fixed).",
      grades: [
        { grade: "A+", points: 10, label: "Outstanding" },
        { grade: "A", points: 9, label: "Excellent" },
        { grade: "B+", points: 8, label: "Very Good" },
        { grade: "B", points: 7, label: "Good" },
        { grade: "C+", points: 6, label: "Average" },
        { grade: "C", points: 5, label: "Below Average" },
        { grade: "D", points: 4, label: "Marginal / Pass" },
        { grade: "F", points: 0, label: "Fail", fail: true },
      ],
    },
  ],
  bits: [
    {
      id: "bits-10",
      name: "BITS Pilani – all campuses (Pilani, Goa, Hyderabad)",
      description: "BITS academic regulations: letter grades A to E carry points; E (2) counts in CGPA. NC, I, W and audit grades are not graded and are excluded.",
      grades: [
        { grade: "A", points: 10, label: "Excellent" },
        { grade: "A-", points: 9, label: "Very Good" },
        { grade: "B", points: 8, label: "Good" },
        { grade: "B-", points: 7, label: "Above Average" },
        { grade: "C", points: 6, label: "Average" },
        { grade: "C-", points: 5, label: "Below Average" },
        { grade: "D", points: 4, label: "Poor" },
        { grade: "E", points: 2, label: "Exposure (counts in CGPA)", fail: true },
      ],
    },
  ],
  nmims: [
    {
      id: "nmims-10",
      name: "NMIMS – 10-point (engineering / technology schools)",
      description: "Used by MPSTME and other NMIMS technology programmes. Confirm against your school's academic rules.",
      grades: [
        { grade: "O", points: 10, label: "Outstanding" },
        { grade: "A+", points: 9, label: "Excellent" },
        { grade: "A", points: 8, label: "Very Good" },
        { grade: "B+", points: 7, label: "Good" },
        { grade: "B", points: 6, label: "Above Average" },
        { grade: "C", points: 5, label: "Average" },
        { grade: "P", points: 4, label: "Pass" },
        { grade: "F", points: 0, label: "Fail", fail: true },
      ],
    },
    {
      id: "nmims-4",
      name: "NMIMS – 4-point (management / commerce schools)",
      description: "4-point letter scale used in several NMIMS management and commerce programmes. Confirm against your school's academic rules.",
      grades: [
        { grade: "A+", points: 4, label: "Outstanding" },
        { grade: "A", points: 3.75, label: "Excellent" },
        { grade: "A-", points: 3.5, label: "Very Good" },
        { grade: "B+", points: 3.25, label: "Good" },
        { grade: "B", points: 3, label: "Above Average" },
        { grade: "B-", points: 2.75, label: "Average" },
        { grade: "C+", points: 2.5, label: "Satisfactory" },
        { grade: "C", points: 2.25, label: "Pass" },
        { grade: "C-", points: 2, label: "Marginal pass" },
        { grade: "D", points: 1.5, label: "Low pass" },
        { grade: "F", points: 0, label: "Fail", fail: true },
      ],
    },
  ],
  cu: [
    {
      id: "cu-10",
      name: "Chandigarh University – 10-point (O to F)",
      description: "Chandigarh University letter grades for UG/PG programmes under its CBCS academic regulations.",
      grades: [
        { grade: "O", points: 10, label: "Outstanding" },
        { grade: "A+", points: 9, label: "Excellent" },
        { grade: "A", points: 8, label: "Very Good" },
        { grade: "B+", points: 7, label: "Good" },
        { grade: "B", points: 6, label: "Above Average" },
        { grade: "C", points: 5, label: "Average" },
        { grade: "P", points: 4, label: "Pass" },
        { grade: "F", points: 0, label: "Fail", fail: true },
        { grade: "AB", points: 0, label: "Absent", fail: true },
      ],
    },
  ],
  lpu: [
    {
      id: "lpu-10",
      name: "LPU – 10-point (O to F)",
      description: "Lovely Professional University letter grades (relative grading decides the letter; points are fixed).",
      grades: [
        { grade: "O", points: 10, label: "Outstanding" },
        { grade: "A+", points: 9, label: "Excellent" },
        { grade: "A", points: 8, label: "Very Good" },
        { grade: "B+", points: 7, label: "Good" },
        { grade: "B", points: 6, label: "Above Average" },
        { grade: "C", points: 5, label: "Average" },
        { grade: "D", points: 4, label: "Pass" },
        { grade: "E", points: 0, label: "Re-appear", fail: true },
        { grade: "F", points: 0, label: "Fail", fail: true },
        { grade: "G", points: 0, label: "Backlog / absent", fail: true },
      ],
    },
  ],
  "anna-r2021": [
    {
      id: "anna-r2021",
      name: "Anna University – Regulations 2021 (UG/PG)",
      description: "R2021 only. RA, SA, W and U are not counted in GPA/CGPA until the course is cleared. Do not use for R2017 or R2013.",
      grades: [
        { grade: "O", points: 10, range: "91 – 100", label: "Outstanding" },
        { grade: "A+", points: 9, range: "81 – 90", label: "Excellent" },
        { grade: "A", points: 8, range: "71 – 80", label: "Very Good" },
        { grade: "B+", points: 7, range: "61 – 70", label: "Good" },
        { grade: "B", points: 6, range: "51 – 60", label: "Average" },
        { grade: "C", points: 5, range: "50", label: "Satisfactory" },
        { grade: "RA", points: 0, range: "< 50", label: "Re-appearance", fail: true },
        { grade: "SA", points: 0, label: "Shortage of attendance", fail: true },
        { grade: "W", points: 0, label: "Withdrawal", fail: true },
      ],
    },
  ],
};

export type CourseRow = { credits: number; points: number };

/** Credit-weighted average: Σ(Cᵢ × Gᵢ) / ΣCᵢ. Returns 0 when no credits. */
export function computeGPA(rows: CourseRow[]) {
  let credits = 0;
  let weighted = 0;
  for (const r of rows) {
    if (!(r.credits > 0)) continue;
    credits += r.credits;
    weighted += r.credits * r.points;
  }
  return { credits, weighted, gpa: credits > 0 ? weighted / credits : 0 };
}

/** CGPA across semesters = Σ all weighted points / Σ all credits. */
export function computeCGPA(semesters: CourseRow[][]) {
  return computeGPA(semesters.flat());
}
