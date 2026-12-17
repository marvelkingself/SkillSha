// Instrumented recursive algorithms. Each call/return is recorded in true
// execution order so the UI can replay the recursion tree and call stack.

export type RecEvent = { type: "call" | "return"; id: number };
export type RecNode = { id: number; parent: number | null; label: string; depth: number; base: boolean; ret?: string; children: number[]; note?: string };
export type RecTrace = { nodes: RecNode[]; events: RecEvent[]; result: string; truncated: boolean; output: string[] };

export const NODE_LIMIT = 200;

class LimitError extends Error {}

class Tracer {
  nodes: RecNode[] = [];
  events: RecEvent[] = [];
  stack: number[] = [];
  output: string[] = [];
  call(label: string): number {
    if (this.nodes.length >= NODE_LIMIT) throw new LimitError();
    const parent = this.stack.length ? this.stack[this.stack.length - 1] : null;
    const id = this.nodes.length;
    this.nodes.push({ id, parent, label, depth: this.stack.length, base: false, children: [] });
    if (parent !== null) this.nodes[parent].children.push(id);
    this.stack.push(id);
    this.events.push({ type: "call", id });
    return id;
  }
  ret<T>(id: number, value: T, show: (v: T) => string, base = false, note?: string): T {
    const n = this.nodes[id];
    n.ret = show(value);
    n.base = base;
    if (note) n.note = note;
    this.stack.pop();
    this.events.push({ type: "return", id });
    return value;
  }
}

const arr = (a: number[]) => `[${a.join(", ")}]`;
const num = (v: number) => String(v);

export type AlgoId = "factorial" | "fibonacci" | "binarySearch" | "mergeSort" | "quickSort" | "hanoi" | "sum" | "power";

export type AlgoDef = {
  id: AlgoId;
  name: string;
  inputs: { key: string; label: string; kind: "int" | "list"; min?: number; max?: number; maxLen?: number; def: string }[];
  code: string;
  complexity: string;
};

export const ALGOS: AlgoDef[] = [
  { id: "factorial", name: "Factorial", inputs: [{ key: "n", label: "n (0–12)", kind: "int", min: 0, max: 12, def: "5" }], complexity: "O(n) time, O(n) stack", code: "fact(n):\n  if n <= 1: return 1      # base case\n  return n * fact(n - 1)" },
  { id: "fibonacci", name: "Fibonacci (naive)", inputs: [{ key: "n", label: "n (0–8)", kind: "int", min: 0, max: 8, def: "5" }], complexity: "O(2ⁿ) time, O(n) stack", code: "fib(n):\n  if n < 2: return n       # base case\n  return fib(n-1) + fib(n-2)" },
  { id: "binarySearch", name: "Binary search", inputs: [{ key: "list", label: "Sorted list (≤ 32 numbers)", kind: "list", maxLen: 32, def: "2, 5, 8, 12, 16, 23, 38, 56, 72, 91" }, { key: "t", label: "Target", kind: "int", min: -1e9, max: 1e9, def: "23" }], complexity: "O(log n) time, O(log n) stack", code: "bs(a, t, lo, hi):\n  if lo > hi: return -1    # base: not found\n  mid = (lo + hi) // 2\n  if a[mid] == t: return mid  # base: found\n  if a[mid] < t: return bs(a, t, mid+1, hi)\n  return bs(a, t, lo, mid-1)" },
  { id: "mergeSort", name: "Merge sort", inputs: [{ key: "list", label: "List (≤ 12 numbers)", kind: "list", maxLen: 12, def: "38, 27, 43, 3, 9, 82, 10" }], complexity: "O(n log n) time, O(n) extra space", code: "msort(a):\n  if len(a) <= 1: return a  # base case\n  m = len(a) // 2\n  return merge(msort(a[:m]), msort(a[m:]))" },
  { id: "quickSort", name: "Quick sort (Lomuto)", inputs: [{ key: "list", label: "List (≤ 12 numbers)", kind: "list", maxLen: 12, def: "10, 80, 30, 90, 40, 50, 70" }], complexity: "O(n log n) average, O(n²) worst", code: "qsort(a, lo, hi):\n  if lo >= hi: return       # base case\n  p = partition(a, lo, hi)  # pivot = a[hi]\n  qsort(a, lo, p - 1)\n  qsort(a, p + 1, hi)" },
  { id: "hanoi", name: "Tower of Hanoi", inputs: [{ key: "n", label: "Disks (1–5)", kind: "int", min: 1, max: 5, def: "3" }], complexity: "O(2ⁿ) moves, O(n) stack", code: "hanoi(n, src, dst, via):\n  if n == 0: return          # base case\n  hanoi(n-1, src, via, dst)\n  move disk n src → dst\n  hanoi(n-1, via, dst, src)" },
  { id: "sum", name: "Sum of 1..N", inputs: [{ key: "n", label: "N (0–30)", kind: "int", min: 0, max: 30, def: "5" }], complexity: "O(n) time, O(n) stack", code: "sum(n):\n  if n == 0: return 0       # base case\n  return n + sum(n - 1)" },
  { id: "power", name: "Power (fast exponent)", inputs: [{ key: "x", label: "Base x (−10–10)", kind: "int", min: -10, max: 10, def: "2" }, { key: "n", label: "Exponent n (0–1000)", kind: "int", min: 0, max: 1000, def: "10" }], complexity: "O(log n) time, O(log n) stack", code: "pow(x, n):\n  if n == 0: return 1       # base case\n  h = pow(x, n // 2)\n  return h*h if n even else h*h*x" },
];

export type AlgoInput = Record<string, number | number[]>;

export function runAlgo(id: AlgoId, input: AlgoInput): RecTrace {
  const t = new Tracer();
  let result = "";
  let truncated = false;
  try {
    switch (id) {
      case "factorial": {
        const f = (n: number): number => {
          const c = t.call(`fact(${n})`);
          if (n <= 1) return t.ret(c, 1, num, true);
          return t.ret(c, n * f(n - 1), num);
        };
        result = String(f(input.n as number));
        break;
      }
      case "fibonacci": {
        const f = (n: number): number => {
          const c = t.call(`fib(${n})`);
          if (n < 2) return t.ret(c, n, num, true);
          const a = f(n - 1);
          const b = f(n - 2);
          return t.ret(c, a + b, num);
        };
        result = String(f(input.n as number));
        break;
      }
      case "sum": {
        const f = (n: number): number => {
          const c = t.call(`sum(${n})`);
          if (n === 0) return t.ret(c, 0, num, true);
          return t.ret(c, n + f(n - 1), num);
        };
        result = String(f(input.n as number));
        break;
      }
      case "power": {
        const x = input.x as number;
        const f = (n: number): number => {
          const c = t.call(`pow(${x}, ${n})`);
          if (n === 0) return t.ret(c, 1, num, true);
          const h = f(Math.floor(n / 2));
          return t.ret(c, n % 2 === 0 ? h * h : h * h * x, num, false, n % 2 === 0 ? "even: h·h" : "odd: h·h·x");
        };
        const v = f(input.n as number);
        result = Number.isFinite(v) ? String(v) : "overflow (∞)";
        break;
      }
      case "binarySearch": {
        const a = [...(input.list as number[])].sort((p, q) => p - q);
        const target = input.t as number;
        const f = (lo: number, hi: number): number => {
          const c = t.call(`bs(lo=${lo}, hi=${hi})`);
          if (lo > hi) return t.ret(c, -1, num, true, "lo > hi: not found");
          const mid = Math.floor((lo + hi) / 2);
          if (a[mid] === target) return t.ret(c, mid, num, true, `a[${mid}] = ${target}`);
          if (a[mid] < target) return t.ret(c, f(mid + 1, hi), num, false, `a[${mid}]=${a[mid]} < ${target}`);
          return t.ret(c, f(lo, mid - 1), num, false, `a[${mid}]=${a[mid]} > ${target}`);
        };
        const r = f(0, a.length - 1);
        result = r === -1 ? `-1 (not found) in ${arr(a)}` : `index ${r} in ${arr(a)}`;
        break;
      }
      case "mergeSort": {
        const f = (a: number[]): number[] => {
          const c = t.call(`msort(${arr(a)})`);
          if (a.length <= 1) return t.ret(c, a, arr, true);
          const m = Math.floor(a.length / 2);
          const L = f(a.slice(0, m));
          const R = f(a.slice(m));
          const out: number[] = [];
          let i = 0, j = 0;
          while (i < L.length && j < R.length) out.push(L[i] <= R[j] ? L[i++] : R[j++]);
          while (i < L.length) out.push(L[i++]);
          while (j < R.length) out.push(R[j++]);
          return t.ret(c, out, arr, false, `merge ${arr(L)} + ${arr(R)}`);
        };
        result = arr(f(input.list as number[]));
        break;
      }
      case "quickSort": {
        const a = [...(input.list as number[])];
        const f = (lo: number, hi: number): void => {
          const c = t.call(`qsort(${lo}, ${hi}) ${arr(a.slice(Math.max(lo, 0), hi + 1))}`);
          if (lo >= hi) { t.ret(c, null, () => "—", true, "≤ 1 element"); return; }
          const pivot = a[hi];
          let i = lo;
          for (let j = lo; j < hi; j++) if (a[j] < pivot) { [a[i], a[j]] = [a[j], a[i]]; i++; }
          [a[i], a[hi]] = [a[hi], a[i]];
          f(lo, i - 1);
          f(i + 1, hi);
          t.ret(c, null, () => arr(a.slice(lo, hi + 1)), false, `pivot ${pivot} → index ${i}`);
        };
        f(0, a.length - 1);
        result = arr(a);
        break;
      }
      case "hanoi": {
        let moves = 0;
        const f = (n: number, s: string, d: string, v: string): void => {
          const c = t.call(`hanoi(${n}, ${s}→${d})`);
          if (n === 0) { t.ret(c, null, () => "—", true); return; }
          f(n - 1, s, v, d);
          moves++;
          t.output.push(`Move ${moves}: disk ${n} ${s} → ${d}`);
          f(n - 1, v, d, s);
          t.ret(c, null, () => `moved disk ${n}`, false, `disk ${n}: ${s} → ${d}`);
        };
        f(input.n as number, "A", "C", "B");
        result = `${moves} moves`;
        break;
      }
    }
  } catch (e) {
    if (!(e instanceof LimitError)) throw e;
    truncated = true;
    result = `Stopped at the ${NODE_LIMIT}-call limit`;
  }
  return { nodes: t.nodes, events: t.events, result, truncated, output: t.output };
}

/** State after replaying the first `upto` events (inclusive count). */
export function replay(trace: RecTrace, upto: number) {
  const status = new Map<number, "active" | "done">();
  const stack: number[] = [];
  for (let k = 0; k < upto && k < trace.events.length; k++) {
    const e = trace.events[k];
    if (e.type === "call") { status.set(e.id, "active"); stack.push(e.id); }
    else { status.set(e.id, "done"); stack.pop(); }
  }
  return { status, stack };
}
