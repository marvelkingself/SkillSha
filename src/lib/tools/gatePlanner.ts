/**
 * GATE study planner.
 * Subjects follow the section headings of the official GATE syllabus for each paper (GATE 2026 syllabus,
 * organising institute IIT Guwahati). `size` is Skillsha's rough estimate of relative study effort,
 * NOT an official weightage. The only official weightage used is General Aptitude = 15 marks.
 */

export type Subject = { name: string; size: number };
export type PaperCode = "CS" | "DA" | "EC" | "EE" | "ME" | "CE";

const GA: Subject = { name: "General Aptitude", size: 4 };

export const SYLLABUS: Record<PaperCode, { name: string; subjects: Subject[] }> = {
  CS: {
    name: "Computer Science and Information Technology",
    subjects: [GA, { name: "Engineering Mathematics (Discrete Maths, Linear Algebra, Calculus, Probability)", size: 9 }, { name: "Digital Logic", size: 4 }, { name: "Computer Organization and Architecture", size: 6 }, { name: "Programming and Data Structures", size: 7 }, { name: "Algorithms", size: 7 }, { name: "Theory of Computation", size: 6 }, { name: "Compiler Design", size: 4 }, { name: "Operating System", size: 6 }, { name: "Databases", size: 5 }, { name: "Computer Networks", size: 6 }],
  },
  DA: {
    name: "Data Science and Artificial Intelligence",
    subjects: [GA, { name: "Probability and Statistics", size: 8 }, { name: "Linear Algebra", size: 6 }, { name: "Calculus and Optimization", size: 5 }, { name: "Programming, Data Structures and Algorithms", size: 7 }, { name: "Database Management and Warehousing", size: 5 }, { name: "Machine Learning", size: 8 }, { name: "Artificial Intelligence", size: 6 }],
  },
  EC: {
    name: "Electronics and Communication Engineering",
    subjects: [GA, { name: "Engineering Mathematics", size: 7 }, { name: "Networks, Signals and Systems", size: 8 }, { name: "Electronic Devices", size: 5 }, { name: "Analog Circuits", size: 7 }, { name: "Digital Circuits", size: 5 }, { name: "Control Systems", size: 5 }, { name: "Communications", size: 7 }, { name: "Electromagnetics", size: 6 }],
  },
  EE: {
    name: "Electrical Engineering",
    subjects: [GA, { name: "Engineering Mathematics", size: 7 }, { name: "Electric Circuits", size: 6 }, { name: "Electromagnetic Fields", size: 4 }, { name: "Signals and Systems", size: 5 }, { name: "Electrical Machines", size: 7 }, { name: "Power Systems", size: 7 }, { name: "Control Systems", size: 5 }, { name: "Electrical and Electronic Measurements", size: 4 }, { name: "Analog and Digital Electronics", size: 6 }, { name: "Power Electronics", size: 5 }],
  },
  ME: {
    name: "Mechanical Engineering",
    subjects: [GA, { name: "Engineering Mathematics", size: 7 }, { name: "Engineering Mechanics", size: 4 }, { name: "Mechanics of Materials", size: 6 }, { name: "Theory of Machines and Vibrations", size: 5 }, { name: "Machine Design", size: 4 }, { name: "Fluid Mechanics", size: 6 }, { name: "Heat Transfer", size: 5 }, { name: "Thermodynamics and Applications", size: 7 }, { name: "Engineering Materials", size: 2 }, { name: "Casting, Forming and Joining Processes", size: 4 }, { name: "Machining and Machine Tool Operations", size: 4 }, { name: "Metrology and Inspection", size: 2 }, { name: "Computer Integrated Manufacturing", size: 1 }, { name: "Production Planning, Inventory Control and Operations Research", size: 4 }],
  },
  CE: {
    name: "Civil Engineering",
    subjects: [GA, { name: "Engineering Mathematics", size: 7 }, { name: "Engineering Mechanics and Solid Mechanics", size: 6 }, { name: "Structural Analysis", size: 5 }, { name: "Construction Materials and Management", size: 3 }, { name: "Concrete Structures", size: 4 }, { name: "Steel Structures", size: 3 }, { name: "Geotechnical Engineering", size: 7 }, { name: "Fluid Mechanics, Hydraulics and Hydrology", size: 7 }, { name: "Irrigation", size: 2 }, { name: "Environmental Engineering", size: 6 }, { name: "Transportation Engineering", size: 6 }, { name: "Geomatics Engineering", size: 4 }],
  },
};

export type Level = "beginner" | "intermediate" | "advanced";
export type TaskKind = "learn" | "practice" | "revise" | "mock";
export type Task = { id: string; week: number; day: number; subject: string; kind: TaskKind; hours: number; title: string };
export type Week = { index: number; start: string; phase: "learning" | "revision"; tasks: Task[]; hours: number };

export type PlannerInput = {
  paper: PaperCode;
  examDate: string; // yyyy-mm-dd
  startDate: string; // yyyy-mm-dd
  hoursPerDay: number;
  daysPerWeek: number;
  level: Level;
  completed: string[];
  weak: string[];
  mocksPerWeek: number; // during revision phase
  revisionShare: number; // 0.1–0.35 fraction of weeks for final revision
};

export type Plan = {
  weeks: Week[];
  warnings: string[];
  totalHours: number;
  perSubject: Record<string, number>;
  scaled: number; // < 1 when the syllabus had to be compressed
};

/** Base study hours per unit of `size` for a beginner. */
const HOURS_PER_UNIT = 14;
const LEVEL_FACTOR: Record<Level, number> = { beginner: 1, intermediate: 0.7, advanced: 0.45 };
const MOCK_HOURS = 4; // 3-hour paper + analysis

const DAY = 86400000;
const iso = (d: Date) => d.toISOString().slice(0, 10);

/**
 * Builds the plan. All time is handled in whole half-hour units internally so that no day and no week
 * is ever given more time than the student said they have (except a full mock, which needs one sitting).
 */
export function buildPlan(inp: PlannerInput): Plan {
  const warnings: string[] = [];
  const start = new Date(inp.startDate + "T00:00:00Z");
  const exam = new Date(inp.examDate + "T00:00:00Z");
  const days = Math.floor((exam.getTime() - start.getTime()) / DAY);
  if (!(days >= 7)) throw new Error("The exam date must be at least a week after the start date.");
  if (!(inp.hoursPerDay >= 0.5 && inp.hoursPerDay <= 14)) throw new Error("Hours per day must be between 0.5 and 14.");
  if (!(Number.isInteger(inp.daysPerWeek) && inp.daysPerWeek >= 1 && inp.daysPerWeek <= 7)) throw new Error("Days per week must be between 1 and 7.");
  if (inp.hoursPerDay > 10) warnings.push("More than 10 hours a day is hard to sustain for months. Consider a lower daily target with one rest day.");
  if (inp.daysPerWeek === 7) warnings.push("Studying 7 days a week leaves no buffer. A weekly rest or catch-up day usually helps you stay consistent.");

  const dayU = Math.floor(inp.hoursPerDay * 2); // half-hour units per study day
  const weekU = dayU * inp.daysPerWeek;
  const mockU = MOCK_HOURS * 2;
  const nWeeks = Math.floor(days / 7);
  const revWeeks = nWeeks >= 4 ? Math.max(1, Math.round(nWeeks * inp.revisionShare)) : nWeeks >= 2 ? 1 : 0;
  const learnWeeks = nWeeks - revWeeks;
  const canMock = weekU >= mockU * 2;
  if (inp.hoursPerDay < 3 && canMock) warnings.push("A full GATE mock takes 3 hours in one sitting, so mock days are longer than your usual daily limit.");
  if (!canMock) warnings.push(`With ${weekU / 2} hours a week there is no room for full 3-hour mocks; use sectional tests instead and add full mocks when you can.`);
  const mockInLearning = (w: number) => canMock && learnWeeks >= 3 && w >= Math.floor(learnWeeks * 0.66) && (learnWeeks - 1 - w) % 2 === 0;

  const subjects = SYLLABUS[inp.paper].subjects;
  const need = subjects.map((s) => {
    let h = s.size * HOURS_PER_UNIT * LEVEL_FACTOR[inp.level];
    if (inp.completed.includes(s.name)) h *= 0.3; // quick refresh only
    if (inp.weak.includes(s.name)) h *= 1.4;
    return { name: s.name, u: h * 2 };
  });
  // Learning weeks: 70% new learning, 20% practice questions, 10% spaced revision (after any mock).
  const split = (avail: number) => { const learn = Math.floor(avail * 0.7); const prac = Math.floor(avail * 0.2); return { learn, prac, rev: avail - learn - prac }; };
  let learnCap = 0;
  for (let w = 0; w < learnWeeks; w++) learnCap += split(weekU - (mockInLearning(w) ? mockU : 0)).learn;
  const needTotal = need.reduce((a, b) => a + b.u, 0);
  let scaled = 1;
  if (learnWeeks > 0 && needTotal > learnCap) {
    scaled = learnCap / needTotal;
    warnings.push(`At ${weekU / 2} hours a week the full syllabus needs about ${Math.ceil(needTotal / (weekU * 0.7))} weeks of learning, but you have ${learnWeeks}. Study time per subject has been compressed to ${Math.round(scaled * 100)}% – add hours if you can, or prioritise high-yield topics.`);
  }
  if (learnWeeks === 0) warnings.push("There is not enough time for a learning phase – the plan is revision and mock tests only.");

  const rank = (n: string) => (inp.weak.includes(n) ? 0 : inp.completed.includes(n) ? 2 : 1);
  const order = [...need].sort((a, b) => rank(a.name) - rank(b.name));
  const queue = order.map((x) => ({ name: x.name, left: Math.max(1, Math.floor(x.u * scaled)) }));

  const perSubject: Record<string, number> = {};
  const weeks: Week[] = [];
  const finished: string[] = [];
  type Raw = { subject: string; kind: TaskKind; u: number; title: string };

  for (let w = 0; w < nWeeks; w++) {
    const raw: Raw[] = [];
    if (w < learnWeeks) {
      const mock = mockInLearning(w);
      if (mock) raw.push({ subject: "Full mock", kind: "mock", u: mockU, title: "Full-length mock test (3 hours) + analysis" });
      const { learn, prac, rev } = split(weekU - (mock ? mockU : 0));
      let cap = learn;
      const studied: string[] = [];
      while (cap > 0 && queue.length) {
        const q = queue[0];
        const u = Math.min(q.left, cap);
        raw.push({ subject: q.name, kind: "learn", u, title: `Study ${q.name}` });
        studied.push(q.name);
        q.left -= u; cap -= u;
        if (q.left <= 0) { finished.push(q.name); queue.shift(); }
      }
      const pracSubj = studied[0] ?? finished[finished.length - 1] ?? "General Aptitude";
      if (prac + cap > 0) raw.push({ subject: pracSubj, kind: "practice", u: prac + cap, title: `Practice questions – ${pracSubj} (topic test and previous GATE papers)` });
      const revSubj = finished.length ? finished[(w * 3) % finished.length] : pracSubj;
      if (rev > 0) raw.push({ subject: revSubj, kind: "revise", u: rev, title: `Spaced revision – ${revSubj} (short notes and formula sheet)` });
    } else {
      const mocks = canMock ? Math.max(1, Math.min(inp.mocksPerWeek, Math.floor((weekU * 0.6) / mockU))) : 0;
      for (let m = 0; m < mocks; m++) raw.push({ subject: "Full mock", kind: "mock", u: mockU, title: `Full-length mock test ${m + 1} + error analysis` });
      const left = weekU - mocks * mockU;
      const pool = order.map((x) => x.name);
      const k = Math.max(1, Math.min(pool.length, Math.ceil(pool.length / Math.max(1, revWeeks)), Math.floor(left / 2) || 1));
      const offset = ((w - learnWeeks) * k) % pool.length;
      const subs = Array.from({ length: k }, (_, i) => pool[(offset + i) % pool.length]);
      subs.forEach((n, i) => {
        const u = Math.floor(left / k) + (i < left % k ? 1 : 0);
        if (u > 0) raw.push({ subject: n, kind: "revise", u, title: `Revise ${n} – notes, formulas and questions you got wrong` });
      });
    }

    // Place tasks into study days without exceeding the daily limit (a mock takes one fresh day).
    const used = Array(inp.daysPerWeek).fill(0) as number[];
    const tasks: Task[] = [];
    let n = 0;
    const push = (t: Raw, d: number, u: number) => {
      tasks.push({ id: `w${w}-${n++}`, week: w, day: d, subject: t.subject, kind: t.kind, hours: u / 2, title: t.title });
      perSubject[t.subject] = (perSubject[t.subject] || 0) + u / 2;
      used[d] += u;
    };
    for (const t of raw) {
      if (t.kind === "mock") {
        let d = used.findIndex((x) => x === 0);
        if (d < 0) d = used.indexOf(Math.min(...used));
        push(t, d, t.u);
        continue;
      }
      let u = t.u;
      for (let d = 0; d < inp.daysPerWeek && u > 0; d++) {
        const free = dayU - used[d];
        if (free <= 0) continue;
        const take = Math.min(free, u);
        push(t, d, take);
        u -= take;
      }
      if (u > 0) push(t, used.indexOf(Math.min(...used)), u); // only reachable when a mock overflowed a short day
    }
    tasks.sort((a, b) => a.day - b.day);
    weeks.push({ index: w, start: iso(new Date(start.getTime() + w * 7 * DAY)), phase: w < learnWeeks ? "learning" : "revision", tasks, hours: tasks.reduce((a, b) => a + b.hours, 0) });
  }
  if (queue.length) warnings.push(`Not fully covered before revision: ${queue.map((q) => q.name).join(", ")}.`);
  return { weeks, warnings, totalHours: weeks.reduce((a, b) => a + b.hours, 0), perSubject, scaled };
}
