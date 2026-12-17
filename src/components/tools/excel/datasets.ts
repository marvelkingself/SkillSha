// Deterministic practice datasets for the Excel pivot table practice tool.
export type FieldType = "text" | "number" | "date";
export type Cell = string | number;
export type DataRow = Record<string, Cell>;
export interface FieldDef { name: string; type: FieldType }
export interface Dataset { id: string; name: string; description: string; fields: FieldDef[]; rows: DataRow[] }

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = <T,>(r: () => number, arr: readonly T[]) => arr[Math.floor(r() * arr.length)];
const int = (r: () => number, min: number, max: number) => min + Math.floor(r() * (max - min + 1));
const pad = (n: number) => String(n).padStart(2, "0");

function sales(): Dataset {
  const r = rng(101);
  const regions = ["North", "South", "East", "West"];
  const reps: Record<string, string[]> = { North: ["Asha", "Ravi"], South: ["Meera", "Karan"], East: ["Sana", "Dev"], West: ["Neha", "Arjun"] };
  const products = [
    { p: "Laptop", c: "Electronics", price: 650 }, { p: "Monitor", c: "Electronics", price: 180 },
    { p: "Desk", c: "Furniture", price: 220 }, { p: "Chair", c: "Furniture", price: 95 },
    { p: "Notebook", c: "Stationery", price: 4 }, { p: "Pen Pack", c: "Stationery", price: 6 },
  ];
  const rows: DataRow[] = [];
  for (let i = 0; i < 48; i++) {
    const region = regions[i % 4];
    const pr = products[(i * 5 + int(r, 0, 5)) % 6];
    const units = pr.c === "Stationery" ? int(r, 20, 120) : int(r, 1, 15);
    const month = (i % 12) + 1;
    rows.push({
      "Order Date": `2026-${pad(month)}-${pad(int(r, 1, 28))}`,
      Region: region, Rep: pick(r, reps[region]), Product: pr.p, Category: pr.c,
      Units: units, Revenue: units * pr.price,
    });
  }
  rows.sort((a, b) => String(a["Order Date"]).localeCompare(String(b["Order Date"])));
  return {
    id: "sales", name: "Sales", description: "48 orders across 4 regions in 2026",
    fields: [{ name: "Order Date", type: "date" }, { name: "Region", type: "text" }, { name: "Rep", type: "text" }, { name: "Product", type: "text" }, { name: "Category", type: "text" }, { name: "Units", type: "number" }, { name: "Revenue", type: "number" }],
    rows,
  };
}

function employees(): Dataset {
  const r = rng(202);
  const first = ["Aarav", "Diya", "Ishan", "Kavya", "Rohan", "Priya", "Vikram", "Ananya", "Kabir", "Zoya", "Aditya", "Riya", "Nikhil", "Tara", "Farhan", "Pooja", "Siddharth", "Leela", "Omar", "Nisha"];
  const depts = ["Sales", "Engineering", "HR", "Finance", "Marketing"];
  const base: Record<string, number> = { Sales: 42000, Engineering: 70000, HR: 40000, Finance: 55000, Marketing: 48000 };
  const locs = ["Mumbai", "Bengaluru", "Delhi"];
  const levels = ["Junior", "Mid", "Senior"];
  const rows: DataRow[] = [];
  for (let i = 0; i < 40; i++) {
    const dept = depts[i % 5];
    const lvl = levels[int(r, 0, 2)];
    const years = lvl === "Junior" ? int(r, 0, 3) : lvl === "Mid" ? int(r, 3, 7) : int(r, 7, 15);
    rows.push({
      Employee: `${first[i % 20]} ${String.fromCharCode(65 + Math.floor(i / 20) + (i % 7))}.`,
      Department: dept, Location: pick(r, locs), Level: lvl,
      "Join Date": `${2025 - years}-${pad(int(r, 1, 12))}-${pad(int(r, 1, 28))}`,
      Years: years,
      Salary: Math.round((base[dept] * (1 + years * 0.06) + int(r, 0, 8000)) / 100) * 100,
    });
  }
  return {
    id: "employees", name: "Employee", description: "40 employees across 5 departments",
    fields: [{ name: "Employee", type: "text" }, { name: "Department", type: "text" }, { name: "Location", type: "text" }, { name: "Level", type: "text" }, { name: "Join Date", type: "date" }, { name: "Years", type: "number" }, { name: "Salary", type: "number" }],
    rows,
  };
}

function students(): Dataset {
  const r = rng(303);
  const names = ["Aman", "Bela", "Chirag", "Divya", "Esha", "Faiz", "Gauri", "Harsh", "Ira", "Jay", "Kiran", "Lavanya"];
  const subjects = ["Maths", "Science", "English", "History"];
  const rows: DataRow[] = [];
  names.forEach((n, i) => {
    const cls = i % 2 === 0 ? "10-A" : "10-B";
    subjects.forEach((s) => {
      const term = "Term 1";
      rows.push({ Student: n, Class: cls, Subject: s, Term: term, Score: int(r, 38, 99), Attendance: int(r, 70, 100) });
    });
  });
  // add Term 2 for maths & science to make filters meaningful
  names.forEach((n, i) => {
    ["Maths", "Science"].forEach((s) => rows.push({ Student: n, Class: i % 2 === 0 ? "10-A" : "10-B", Subject: s, Term: "Term 2", Score: int(r, 40, 100), Attendance: int(r, 70, 100) }));
  });
  return {
    id: "students", name: "Student performance", description: "72 subject scores for 12 students, 2 terms",
    fields: [{ name: "Student", type: "text" }, { name: "Class", type: "text" }, { name: "Subject", type: "text" }, { name: "Term", type: "text" }, { name: "Score", type: "number" }, { name: "Attendance", type: "number" }],
    rows,
  };
}

function inventory(): Dataset {
  const r = rng(404);
  const items = [
    ["Router", "Networking"], ["Switch", "Networking"], ["Cable 2m", "Networking"],
    ["Keyboard", "Peripherals"], ["Mouse", "Peripherals"], ["Webcam", "Peripherals"],
    ["SSD 1TB", "Storage"], ["HDD 2TB", "Storage"], ["USB Drive", "Storage"],
  ];
  const whs = ["Pune", "Chennai", "Kolkata", "Jaipur"];
  const suppliers = ["Apex", "Nova", "Zenith"];
  const rows: DataRow[] = [];
  let k = 0;
  for (const wh of whs) {
    for (const [p, c] of items) {
      k++;
      const stock = int(r, 0, 140);
      rows.push({ SKU: `SKU-${100 + k}`, Product: p, Category: c, Warehouse: wh, Supplier: pick(r, suppliers), Stock: stock, "Unit Cost": int(r, 3, 90) * 10, Reorder: stock < 25 ? "Yes" : "No" });
    }
  }
  return {
    id: "inventory", name: "Product inventory", description: "36 stock lines in 4 warehouses",
    fields: [{ name: "SKU", type: "text" }, { name: "Product", type: "text" }, { name: "Category", type: "text" }, { name: "Warehouse", type: "text" }, { name: "Supplier", type: "text" }, { name: "Stock", type: "number" }, { name: "Unit Cost", type: "number" }, { name: "Reorder", type: "text" }],
    rows,
  };
}

export const DATASETS: Dataset[] = [sales(), employees(), students(), inventory()];
export const getDataset = (id: string) => DATASETS.find((d) => d.id === id) ?? DATASETS[0];
