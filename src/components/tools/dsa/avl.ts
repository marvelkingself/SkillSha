// Pure, immutable AVL tree with step recording. Every step stores a full tree
// snapshot, so rotations shown in the UI are real structural changes.

export type AvlNode = { key: number; h: number; left: AvlNode | null; right: AvlNode | null };
export type AvlStepKind = "visit" | "insert" | "found" | "notfound" | "delete" | "heights" | "imbalance" | "rotate" | "done";
export type AvlStep = { kind: AvlStepKind; tree: AvlNode | null; hl: number[]; msg: string; rotation?: "LL" | "RR" | "LR" | "RL" };
export type AvlResult = { steps: AvlStep[]; tree: AvlNode | null };

type Wrap = (sub: AvlNode | null) => AvlNode | null;

export const height = (n: AvlNode | null) => (n ? n.h : 0);
export const balance = (n: AvlNode | null) => (n ? height(n.left) - height(n.right) : 0);
const mk = (key: number, left: AvlNode | null, right: AvlNode | null): AvlNode => ({ key, left, right, h: 1 + Math.max(height(left), height(right)) });
/** Copy with a new child but keep the (possibly stale) stored height – used for mid-descent snapshots. */
const stale = (n: AvlNode, left: AvlNode | null, right: AvlNode | null): AvlNode => ({ key: n.key, h: n.h, left, right });

function rotR(y: AvlNode): AvlNode {
  const x = y.left!;
  return mk(x.key, x.left, mk(y.key, x.right, y.right));
}
function rotL(x: AvlNode): AvlNode {
  const y = x.right!;
  return mk(y.key, mk(x.key, x.left, y.left), y.right);
}

function rebalance(n: AvlNode, wrap: Wrap, steps: AvlStep[]): AvlNode {
  steps.push({ kind: "heights", tree: wrap(n), hl: [n.key], msg: `Update height of ${n.key}: h = 1 + max(${height(n.left)}, ${height(n.right)}) = ${n.h}. Balance factor = ${height(n.left)} − ${height(n.right)} = ${balance(n)}.` });
  const bf = balance(n);
  if (bf >= -1 && bf <= 1) return n;
  let rot: "LL" | "RR" | "LR" | "RL";
  let out: AvlNode;
  const hl: number[] = [n.key];
  if (bf > 1) {
    const c = n.left!;
    hl.push(c.key);
    if (balance(c) >= 0) { rot = "LL"; out = rotR(n); }
    else {
      rot = "LR"; hl.push(c.right!.key);
      steps.push({ kind: "imbalance", tree: wrap(n), hl, msg: `Node ${n.key} is unbalanced (BF = ${bf}). Left child ${c.key} is right-heavy (BF = ${balance(c)}): Left-Right case.` , rotation: rot});
      const mid = mk(n.key, rotL(c), n.right);
      steps.push({ kind: "rotate", tree: wrap(mid), hl, msg: `LR step 1: left-rotate ${c.key}, so ${c.right!.key} moves up.`, rotation: rot });
      out = rotR(mid);
      steps.push({ kind: "rotate", tree: wrap(out), hl, msg: `LR step 2: right-rotate ${n.key}. ${out.key} is the new subtree root.`, rotation: rot });
      return out;
    }
  } else {
    const c = n.right!;
    hl.push(c.key);
    if (balance(c) <= 0) { rot = "RR"; out = rotL(n); }
    else {
      rot = "RL"; hl.push(c.left!.key);
      steps.push({ kind: "imbalance", tree: wrap(n), hl, msg: `Node ${n.key} is unbalanced (BF = ${bf}). Right child ${c.key} is left-heavy (BF = ${balance(c)}): Right-Left case.`, rotation: rot });
      const mid = mk(n.key, n.left, rotR(c));
      steps.push({ kind: "rotate", tree: wrap(mid), hl, msg: `RL step 1: right-rotate ${c.key}, so ${c.left!.key} moves up.`, rotation: rot });
      out = rotL(mid);
      steps.push({ kind: "rotate", tree: wrap(out), hl, msg: `RL step 2: left-rotate ${n.key}. ${out.key} is the new subtree root.`, rotation: rot });
      return out;
    }
  }
  steps.push({ kind: "imbalance", tree: wrap(n), hl, msg: `Node ${n.key} is unbalanced (BF = ${bf}). ${rot === "LL" ? "Left child is left-heavy or even: Left-Left case." : "Right child is right-heavy or even: Right-Right case."}`, rotation: rot });
  steps.push({ kind: "rotate", tree: wrap(out), hl, msg: `${rot}: single ${rot === "LL" ? "right" : "left"} rotation at ${n.key}. ${out.key} is the new subtree root.`, rotation: rot });
  return out;
}

function ins(n: AvlNode | null, k: number, wrap: Wrap, steps: AvlStep[]): AvlNode {
  if (!n) {
    const leaf = mk(k, null, null);
    steps.push({ kind: "insert", tree: wrap(leaf), hl: [k], msg: `Empty spot found. Insert ${k} as a new leaf (height 1).` });
    return leaf;
  }
  steps.push({ kind: "visit", tree: wrap(n), hl: [n.key], msg: `Visit ${n.key}: ${k} ${k < n.key ? "<" : ">"} ${n.key}, go ${k < n.key ? "left" : "right"}.` });
  let next: AvlNode;
  if (k < n.key) { const L = ins(n.left, k, (s) => wrap(stale(n, s, n.right)), steps); next = mk(n.key, L, n.right); }
  else { const R = ins(n.right, k, (s) => wrap(stale(n, n.left, s)), steps); next = mk(n.key, n.left, R); }
  return rebalance(next, wrap, steps);
}

export function avlInsert(root: AvlNode | null, k: number): AvlResult {
  if (avlHas(root, k)) return { steps: [{ kind: "done", tree: root, hl: [k], msg: `${k} is already in the tree. AVL trees here store unique keys.` }], tree: root };
  const steps: AvlStep[] = [];
  const tree = ins(root, k, (s) => s, steps);
  steps.push({ kind: "done", tree, hl: [k], msg: `Insert ${k} complete. Tree height = ${height(tree)}.` });
  return { steps, tree };
}

function del(n: AvlNode | null, k: number, wrap: Wrap, steps: AvlStep[]): AvlNode | null {
  if (!n) return null;
  if (k !== n.key) {
    steps.push({ kind: "visit", tree: wrap(n), hl: [n.key], msg: `Visit ${n.key}: ${k} ${k < n.key ? "<" : ">"} ${n.key}, go ${k < n.key ? "left" : "right"}.` });
    let next: AvlNode;
    if (k < n.key) next = mk(n.key, del(n.left, k, (s) => wrap(stale(n, s, n.right)), steps), n.right);
    else next = mk(n.key, n.left, del(n.right, k, (s) => wrap(stale(n, n.left, s)), steps));
    return rebalance(next, wrap, steps);
  }
  steps.push({ kind: "found", tree: wrap(n), hl: [n.key], msg: `Found ${k}.` });
  if (!n.left || !n.right) {
    const child = n.left ?? n.right;
    steps.push({ kind: "delete", tree: wrap(child), hl: child ? [child.key] : [], msg: child ? `${k} has one child, so ${child.key} takes its place.` : `${k} is a leaf, so simply remove it.` });
    return child;
  }
  let s = n.right;
  while (s.left) s = s.left;
  const succ = s.key;
  const replaced = stale(n, n.left, n.right);
  replaced.key = succ;
  steps.push({ kind: "delete", tree: wrap(replaced), hl: [succ], msg: `${k} has two children. Copy its in-order successor ${succ} (smallest key in the right subtree) into this node, then delete ${succ} from the right subtree.` });
  const R = del(n.right, succ, (x) => wrap({ key: succ, h: n.h, left: n.left, right: x }), steps);
  return rebalance(mk(succ, n.left, R), wrap, steps);
}

export function avlDelete(root: AvlNode | null, k: number): AvlResult {
  if (!avlHas(root, k)) return { steps: [{ kind: "notfound", tree: root, hl: [], msg: `${k} is not in the tree – nothing to delete.` }], tree: root };
  const steps: AvlStep[] = [];
  const tree = del(root, k, (s) => s, steps);
  steps.push({ kind: "done", tree, hl: [], msg: `Delete ${k} complete. Tree height = ${height(tree)}.` });
  return { steps, tree };
}

export function avlSearch(root: AvlNode | null, k: number): AvlResult {
  const steps: AvlStep[] = [];
  let n = root, cmp = 0;
  while (n) {
    cmp++;
    if (k === n.key) { steps.push({ kind: "found", tree: root, hl: [n.key], msg: `Found ${k} after ${cmp} comparison${cmp > 1 ? "s" : ""}.` }); return { steps, tree: root }; }
    steps.push({ kind: "visit", tree: root, hl: [n.key], msg: `Compare with ${n.key}: ${k} ${k < n.key ? "<" : ">"} ${n.key}, go ${k < n.key ? "left" : "right"}.` });
    n = k < n.key ? n.left : n.right;
  }
  steps.push({ kind: "notfound", tree: root, hl: [], msg: `Reached a null link: ${k} is not in the tree (${cmp} comparisons).` });
  return { steps, tree: root };
}

export function avlHas(n: AvlNode | null, k: number): boolean {
  while (n) { if (n.key === k) return true; n = k < n.key ? n.left : n.right; }
  return false;
}

export function inorder(n: AvlNode | null, out: number[] = []): number[] { if (n) { inorder(n.left, out); out.push(n.key); inorder(n.right, out); } return out; }
export function preorder(n: AvlNode | null, out: number[] = []): number[] { if (n) { out.push(n.key); preorder(n.left, out); preorder(n.right, out); } return out; }
export function postorder(n: AvlNode | null, out: number[] = []): number[] { if (n) { postorder(n.left, out); postorder(n.right, out); out.push(n.key); } return out; }

/** Validates stored heights, |BF| ≤ 1 and BST ordering. */
export function isValidAvl(n: AvlNode | null, lo = -Infinity, hi = Infinity): boolean {
  if (!n) return true;
  if (n.key <= lo || n.key >= hi) return false;
  if (n.h !== 1 + Math.max(height(n.left), height(n.right))) return false;
  if (Math.abs(balance(n)) > 1) return false;
  return isValidAvl(n.left, lo, n.key) && isValidAvl(n.right, n.key, hi);
}

export type LaidOut = { id: string; key: number; x: number; y: number; h: number; bf: number; px?: number; py?: number };
/**
 * In-order layout: x = in-order rank, y = depth. Node id is its root path, so a key that
 * appears twice for a moment (successor copy during delete) still renders correctly.
 */
export function layoutAvl(root: AvlNode | null): { nodes: LaidOut[]; width: number; depth: number } {
  const nodes: LaidOut[] = [];
  let rank = 0, depth = 0;
  const walk = (n: AvlNode | null, d: number, id: string): void => {
    if (!n) return;
    const me: LaidOut = { id, key: n.key, x: 0, y: d, h: n.h, bf: height(n.left) - height(n.right) };
    walk(n.left, d + 1, id + "L");
    me.x = rank++;
    nodes.push(me);
    depth = Math.max(depth, d);
    walk(n.right, d + 1, id + "R");
  };
  walk(root, 0, "r");
  const byId = new Map<string, LaidOut>(nodes.map((n) => [n.id, n] as [string, LaidOut]));
  for (const n of nodes) {
    if (n.id === "r") continue;
    const p = byId.get(n.id.slice(0, -1))!;
    n.px = p.x;
    n.py = p.y;
  }
  return { nodes, width: rank, depth };
}
