/**
 * Internal-assessment presets for KTU (CIE) and VTU (CIE).
 * `verified: false` presets are shown with an "unverified" chip and every
 * weight remains editable.
 */

export type Comp =
  | { kind: "simple"; name: string; weight: number; max: number; obtained: string }
  | { kind: "tests"; name: string; weight: number; max: number; rule: "average" | "best2"; scores: string[] };

export type Preset = {
  id: string;
  label: string;
  cieMax: number;
  minCie?: number; // minimum CIE to be eligible, in marks
  verified: boolean;
  source: string;
  notes: string;
  comps: Comp[];
};

export const INTERNAL_PRESETS: Record<"ktu" | "vtu", Preset[]> = {
  ktu: [
    {
      id: "ktu-2019-theory", label: "2019 Scheme – Theory (CIE 50)", cieMax: 50, verified: true,
      source: "KTU B.Tech 2019 regulations / curriculum: CIE 50 = Attendance 10 + Continuous Assessment (assignment / course project) 15 + Internal Tests 25.",
      notes: "No separate minimum for CIE in 2019 theory; to pass you need ≥ 40% in the ESE and ≥ 50% aggregate (use the KTU Passing Marks Calculator).",
      comps: [
        { kind: "simple", name: "Attendance", weight: 10, max: 100, obtained: "" },
        { kind: "simple", name: "Continuous assessment (assignment / project)", weight: 15, max: 15, obtained: "" },
        { kind: "tests", name: "Internal series tests", weight: 25, max: 50, rule: "average", scores: ["", ""] },
      ],
    },
    {
      id: "ktu-2019-lab", label: "2019 Scheme – Lab / Practical (CIE 75)", cieMax: 75, verified: true,
      source: "KTU 2019 curriculum practical courses: Attendance 15 + Continuous Evaluation 30 + Internal Test 30.",
      notes: "Practical ESE is 75; check your course syllabus for any variation.",
      comps: [
        { kind: "simple", name: "Attendance", weight: 15, max: 100, obtained: "" },
        { kind: "simple", name: "Continuous evaluation (record, viva, lab work)", weight: 30, max: 30, obtained: "" },
        { kind: "simple", name: "Internal practical test", weight: 30, max: 30, obtained: "" },
      ],
    },
    {
      id: "ktu-2024-theory", label: "2024 Scheme – Theory (CIE 40)", cieMax: 40, verified: false,
      source: "Reported for KTU 2024 scheme theory courses: Attendance 5 + Assignment / micro-project 15 + Internal examinations 20. Confirm with your course syllabus.",
      notes: "The 2024 scheme changed weightings and some courses differ – edit the weights to match your syllabus.",
      comps: [
        { kind: "simple", name: "Attendance", weight: 5, max: 100, obtained: "" },
        { kind: "simple", name: "Assignment / micro-project", weight: 15, max: 15, obtained: "" },
        { kind: "tests", name: "Internal examinations", weight: 20, max: 40, rule: "average", scores: ["", ""] },
      ],
    },
  ],
  vtu: [
    {
      id: "vtu-2022-theory", label: "2022 Scheme – Theory (CIE 50, min 20)", cieMax: 50, minCie: 20, verified: true,
      source: "VTU 2022 scheme regulations: CIE 50 = Internal Assessment tests (scaled to 25) + other components such as assignments/quizzes (scaled to 25); minimum 40% (20/50) in CIE.",
      notes: "Some integrated (IPCC) and lab courses have a different split – choose Custom or edit the weights.",
      comps: [
        { kind: "tests", name: "IA tests", weight: 25, max: 25, rule: "average", scores: ["", ""] },
        { kind: "simple", name: "Assignments / quizzes / other CCE", weight: 25, max: 25, obtained: "" },
      ],
    },
    {
      id: "vtu-2021-theory", label: "2021 Scheme – Theory (CIE 50, min 20)", cieMax: 50, minCie: 20, verified: false,
      source: "VTU 2021 scheme: CIE 50 with three IA tests and assignments; minimum 40% in CIE. The exact scaling (e.g. average of three tests out of 30 + assignments 20) varies by course – verify with your scheme document.",
      notes: "Defaults: three tests averaged to 30 + assignments/quizzes 20. Edit if your course differs.",
      comps: [
        { kind: "tests", name: "IA tests", weight: 30, max: 30, rule: "average", scores: ["", "", ""] },
        { kind: "simple", name: "Assignments / quizzes", weight: 20, max: 20, obtained: "" },
      ],
    },
    {
      id: "vtu-2018-theory", label: "2015 / 2017 / 2018 CBCS – Theory (CIE 40, min 16)", cieMax: 40, minCie: 16, verified: true,
      source: "VTU CBCS schemes: CIE 40 = average of the best two of three IA tests (out of 30) + assignments 10; minimum 40% (16/40).",
      notes: "Best two of three tests are averaged.",
      comps: [
        { kind: "tests", name: "IA tests (best 2 of 3)", weight: 30, max: 30, rule: "best2", scores: ["", "", ""] },
        { kind: "simple", name: "Assignments", weight: 10, max: 10, obtained: "" },
      ],
    },
  ],
};

export function compScore(c: Comp): { filled: boolean; value: number; error?: string; working: string } {
  const num = (s: string) => (s.trim() === "" ? NaN : Number(s));
  if (c.kind === "simple") {
    const o = num(c.obtained);
    if (Number.isNaN(o)) return { filled: false, value: 0, working: "—" };
    if (o < 0 || o > c.max) return { filled: false, value: 0, error: `Enter 0–${c.max}`, working: "—" };
    const v = (o / c.max) * c.weight;
    return { filled: true, value: v, working: `${o}/${c.max} × ${c.weight} = ${round2(v)}` };
  }
  const vals = c.scores.map(num);
  if (vals.some((x) => !Number.isNaN(x) && (x < 0 || x > c.max))) return { filled: false, value: 0, error: `Each test 0–${c.max}`, working: "—" };
  const got = vals.filter((x) => !Number.isNaN(x));
  if (!got.length) return { filled: false, value: 0, working: "—" };
  const used = c.rule === "best2" ? [...got].sort((a, b) => b - a).slice(0, 2) : got;
  const avg = used.reduce((a, b) => a + b, 0) / used.length;
  const v = (avg / c.max) * c.weight;
  const complete = got.length === c.scores.length;
  return { filled: complete, value: v, working: `${c.rule === "best2" ? "best of " : "avg of "}${used.join(", ")} = ${round2(avg)}/${c.max} × ${c.weight} = ${round2(v)}${complete ? "" : " (partial)"}` };
}

export const round2 = (n: number) => Math.round(n * 100) / 100;
