// Pure binary-heap algorithms that record every comparison and swap as a step.
// No React here so the logic can be unit-tested in Node.

export type HeapMode = "min" | "max";
export type HeapStepKind = "start" | "compare" | "swap" | "place" | "remove" | "done";

export type HeapStep = {
  kind: HeapStepKind;
  arr: number[];
  i?: number;
  j?: number;
  msg: string;
};

export type HeapResult = { steps: HeapStep[]; result: number[]; removed?: number };

export const parent = (i: number) => Math.floor((i - 1) / 2);
export const left = (i: number) => 2 * i + 1;
export const right = (i: number) => 2 * i + 2;

/** true if a should be above b in the heap */
export const better = (a: number, b: number, mode: HeapMode) => (mode === "min" ? a < b : a > b);

export function isHeap(arr: number[], mode: HeapMode): boolean {
  for (let i = 1; i < arr.length; i++) if (better(arr[i], arr[parent(i)], mode)) return false;
  return true;
}

function swap(a: number[], i: number, j: number) {
  const t = a[i];
  a[i] = a[j];
  a[j] = t;
}

function siftUp(a: number[], start: number, mode: HeapMode, steps: HeapStep[]) {
  let i = start;
  const rel = mode === "min" ? "<" : ">";
  while (i > 0) {
    const p = parent(i);
    steps.push({ kind: "compare", arr: [...a], i, j: p, msg: `Compare child a[${i}]=${a[i]} with parent a[${p}]=${a[p]} (parent of i is ⌊(i−1)/2⌋ = ${p}).` });
    if (better(a[i], a[p], mode)) {
      swap(a, i, p);
      steps.push({ kind: "swap", arr: [...a], i: p, j: i, msg: `${a[p]} ${rel} ${a[i]}, so swap: ${a[p]} bubbles up to index ${p}.` });
      i = p;
    } else {
      steps.push({ kind: "place", arr: [...a], i, msg: `a[${i}]=${a[i]} is not ${rel} its parent ${a[p]}. Heap property restored.` });
      return;
    }
  }
  steps.push({ kind: "place", arr: [...a], i: 0, msg: `Reached the root (index 0). Stop.` });
}

function siftDown(a: number[], start: number, n: number, mode: HeapMode, steps: HeapStep[]) {
  let i = start;
  const word = mode === "min" ? "smaller" : "larger";
  for (;;) {
    const l = left(i), r = right(i);
    if (l >= n) {
      steps.push({ kind: "place", arr: [...a], i, msg: `Index ${i} has no children (2i+1 = ${l} ≥ size ${n}). It is a leaf, so stop.` });
      return;
    }
    let best = l;
    if (r < n) {
      steps.push({ kind: "compare", arr: [...a], i: l, j: r, msg: `Compare the children of index ${i}: a[${l}]=${a[l]} and a[${r}]=${a[r]}.` });
      if (better(a[r], a[l], mode)) best = r;
    }
    steps.push({ kind: "compare", arr: [...a], i, j: best, msg: `Compare a[${i}]=${a[i]} with its ${r < n ? word + " " : "only "}child a[${best}]=${a[best]}.` });
    if (better(a[best], a[i], mode)) {
      swap(a, i, best);
      steps.push({ kind: "swap", arr: [...a], i, j: best, msg: `Swap: ${a[best]} sinks to index ${best}, ${a[i]} rises to index ${i}.` });
      i = best;
    } else {
      steps.push({ kind: "place", arr: [...a], i, msg: `a[${i}]=${a[i]} already satisfies the heap property with its children. Stop.` });
      return;
    }
  }
}

export function heapInsert(arr: number[], v: number, mode: HeapMode): HeapResult {
  const a = [...arr, v];
  const steps: HeapStep[] = [{ kind: "start", arr: [...a], i: a.length - 1, msg: `Insert ${v} at the next free slot, index ${a.length - 1}, then bubble up.` }];
  siftUp(a, a.length - 1, mode, steps);
  steps.push({ kind: "done", arr: [...a], msg: `Insert ${v} complete. Size is now ${a.length}.` });
  return { steps, result: a };
}

export function heapExtract(arr: number[], mode: HeapMode): HeapResult {
  if (arr.length === 0) return { steps: [{ kind: "done", arr: [], msg: "Heap is empty – nothing to extract." }], result: [] };
  const a = [...arr];
  const root = a[0];
  const steps: HeapStep[] = [{ kind: "remove", arr: [...a], i: 0, msg: `Extract the ${mode} element ${root} from the root.` }];
  const last = a.pop()!;
  if (a.length > 0) {
    a[0] = last;
    steps.push({ kind: "swap", arr: [...a], i: 0, msg: `Move the last element ${last} to the root, then sift it down.` });
    siftDown(a, 0, a.length, mode, steps);
  }
  steps.push({ kind: "done", arr: [...a], msg: `Extracted ${root}. Size is now ${a.length}.` });
  return { steps, result: a, removed: root };
}

export function heapBuild(input: number[], mode: HeapMode): HeapResult {
  const a = [...input];
  const steps: HeapStep[] = [{ kind: "start", arr: [...a], msg: `Build a ${mode}-heap bottom-up. Start at the last internal node ⌊n/2⌋−1 = ${Math.floor(a.length / 2) - 1} and sift each node down.` }];
  for (let i = Math.floor(a.length / 2) - 1; i >= 0; i--) {
    steps.push({ kind: "start", arr: [...a], i, msg: `Heapify at index ${i} (value ${a[i]}).` });
    siftDown(a, i, a.length, mode, steps);
  }
  steps.push({ kind: "done", arr: [...a], msg: `Build-heap complete in O(n). The array is now a valid ${mode}-heap.` });
  return { steps, result: a };
}

export function heapifyAt(arr: number[], idx: number, mode: HeapMode): HeapResult {
  const a = [...arr];
  if (idx < 0 || idx >= a.length) return { steps: [{ kind: "done", arr: a, msg: `Index ${idx} is out of range.` }], result: a };
  const steps: HeapStep[] = [{ kind: "start", arr: [...a], i: idx, msg: `Heapify (sift down) at index ${idx}, value ${a[idx]}.` }];
  siftDown(a, idx, a.length, mode, steps);
  steps.push({ kind: "done", arr: [...a], msg: `Heapify at index ${idx} complete.` });
  return { steps, result: a };
}
