import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import AvlVisualizer from "@/components/tools/dsa/AvlVisualizer";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "avl-tree-visualizer";
const TITLE = "AVL Tree Visualizer: See Every Rotation as the Tree Rebalances";
const DESC = "Free interactive AVL tree visualizer: insert, delete and search step by step, with height and balance factor on every node and real LL, RR, LR and RL rotations, plus in-order, pre-order and post-order traversals.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "AVL Tree Visualizer by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";
const th = "py-2.5 px-4 font-bold";
const td = "py-2 px-4";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Data structures · Interactive" description={DESC}
      intro={<p><b>An AVL tree is a self-balancing binary search tree in which the heights of every node&apos;s left and right subtrees differ by at most 1.</b> When an insert or delete breaks that rule, the tree fixes itself with one or two rotations (LL, RR, LR or RL). Insert keys below and step through each visit, height update, imbalance and rotation. Every snapshot is the real tree structure.</p>}
      tool={<AvlVisualizer />}
      faqs={[
        { q: "What is an AVL tree?", a: "An AVL tree, named after Adelson-Velsky and Landis (1962), is a binary search tree that keeps itself balanced: for every node, the height of the left subtree and the height of the right subtree differ by at most one. This guarantees O(log n) search, insert and delete." },
        { q: "What is the balance factor in an AVL tree?", a: "Balance factor = height(left subtree) − height(right subtree). In a valid AVL tree every node has a balance factor of −1, 0 or +1. A value of +2 or −2 means the node is unbalanced and must be rotated." },
        { q: "What are LL, RR, LR and RL rotations?", a: "They are named after the path from the unbalanced node to the inserted (or heavier) grandchild. LL (left-left) is fixed by one right rotation, RR (right-right) by one left rotation, LR (left-right) by a left rotation on the child followed by a right rotation on the node, and RL (right-left) by a right rotation on the child followed by a left rotation on the node." },
        { q: "How many rotations does an AVL insert need?", a: "At most one single or one double rotation. After it, the subtree returns to its height before the insert, so no ancestor above it can be unbalanced." },
        { q: "How many rotations can an AVL delete need?", a: "A delete can need a rotation at every level on the way back to the root, so up to O(log n) rotations, because a rotation after a delete can shrink the subtree height and unbalance an ancestor." },
        { q: "What is the maximum height of an AVL tree with n nodes?", a: "About 1.44 log₂(n + 2). The minimum number of nodes for height h follows N(h) = N(h−1) + N(h−2) + 1, a Fibonacci-like recurrence, which gives that bound." },
        { q: "AVL tree vs red-black tree: which is better?", a: "AVL trees are more strictly balanced, so lookups are slightly faster. Red-black trees allow more imbalance (height up to 2 log₂ n) but need fewer rotations on updates, which is why many standard libraries use them for ordered maps." },
        { q: "How does deleting a node with two children work?", a: "Replace the node's key with its in-order successor (the smallest key in its right subtree), then delete that successor from the right subtree. Heights are updated and rotations applied on the way back up." },
      ]}>
      <Section title="What is an AVL tree?">
        <p>An <b>AVL tree</b> is a <Link href="#bst" className={a}>binary search tree</Link> with an extra rule: every node stores its <b>height</b>, and for every node the left and right subtree heights differ by at most 1. Because the tree can never become a long chain, its height stays O(log n), so every operation stays fast.</p>
        <Formula>height(node) = 1 + max(height(left), height(right)), height(null) = 0<br />balance factor (bf) = height(left) − height(right) ∈ {"{"}−1, 0, +1{"}"}</Formula>
        <p id="bst">The BST rule still holds: everything in a node&apos;s left subtree is smaller and everything in its right subtree is larger, so an in-order traversal is always sorted.</p>
      </Section>

      <Section title="How to use the AVL tree visualizer">
        <Steps items={[
          "Type a whole number and press Insert, Delete or Search. Or insert a whole sequence at once.",
          "Watch each step: the visited node is blue, a newly inserted or found node is green, an unbalanced node is red, and nodes involved in a rotation are amber.",
          "Read h (height) and bf (balance factor) under every node. Ancestor heights are updated on the way back up the recursion, exactly as in real code.",
          "Use Play/Pause, Prev/Next and the speed control to move through the steps, and the traversal buttons to see in-order, pre-order and post-order.",
          "Try 30, 20, 10 (LL), 10, 20, 30 (RR), 30, 10, 20 (LR) and 10, 30, 20 (RL) on an empty tree to see all four cases.",
        ]} />
      </Section>

      <Section title="The four rotation cases">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-left text-[14px]">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className={th}>Case</th><th className={th}>Detected when</th><th className={th}>Fix</th><th className={th}>Try inserting</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              <tr><td className={td}>LL</td><td className={td}>bf(node) = +2, bf(left) ≥ 0</td><td className={td}>Right rotate node</td><td className={td}>30, 20, 10</td></tr>
              <tr><td className={td}>RR</td><td className={td}>bf(node) = −2, bf(right) ≤ 0</td><td className={td}>Left rotate node</td><td className={td}>10, 20, 30</td></tr>
              <tr><td className={td}>LR</td><td className={td}>bf(node) = +2, bf(left) &lt; 0</td><td className={td}>Left rotate left child, then right rotate node</td><td className={td}>30, 10, 20</td></tr>
              <tr><td className={td}>RL</td><td className={td}>bf(node) = −2, bf(right) &gt; 0</td><td className={td}>Right rotate right child, then left rotate node</td><td className={td}>10, 30, 20</td></tr>
            </tbody>
          </table>
        </div>
        <p><b>Right rotation at y:</b> its left child x becomes the subtree root, y becomes x&apos;s right child, and x&apos;s old right subtree becomes y&apos;s left subtree. A left rotation is the mirror image. Each rotation changes only three links, so it costs O(1), and it keeps the in-order sequence unchanged.</p>
      </Section>

      <Section title="Insert, delete and search">
        <p><b>Insert:</b> walk down as in a BST and add a leaf. On the way back up, recompute each ancestor&apos;s height and balance factor; at the first node with |bf| = 2, apply the matching rotation.</p>
        <p><b>Delete:</b> find the node. A leaf is removed; a node with one child is replaced by that child; a node with two children takes its in-order successor&apos;s key, and the successor is deleted instead. Then update heights and rebalance every unbalanced ancestor on the way to the root.</p>
        <p><b>Search:</b> compare with the current node and go left or right. No changes are made, and the number of comparisons is at most the tree height.</p>
      </Section>

      <Section title="Time complexity">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-left text-[14px]">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className={th}>Operation</th><th className={th}>AVL tree</th><th className={th}>Plain BST (worst)</th><th className={th}>Rotations</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              <tr><td className={td}>Search</td><td className={td}>O(log n)</td><td className={td}>O(n)</td><td className={td}>0</td></tr>
              <tr><td className={td}>Insert</td><td className={td}>O(log n)</td><td className={td}>O(n)</td><td className={td}>≤ 1 single or double</td></tr>
              <tr><td className={td}>Delete</td><td className={td}>O(log n)</td><td className={td}>O(n)</td><td className={td}>Up to O(log n)</td></tr>
              <tr><td className={td}>Traversal</td><td className={td}>O(n)</td><td className={td}>O(n)</td><td className={td}>0</td></tr>
            </tbody>
          </table>
        </div>
        <p>Inserting 1, 2, 3, …, n into a plain BST builds a chain of height n. The same keys in an AVL tree give a height of about log₂ n. Try inserting 10, 20, 30, 40, 50, 60, 70 to see it.</p>
      </Section>

      <Section title="AVL vs red-black tree vs heap">
        <ul className="list-disc pl-5 space-y-2">
          <li><b>AVL tree:</b> strict balance (|bf| ≤ 1), height ≈ 1.44 log₂ n, fastest lookups, more rotations on updates.</li>
          <li><b>Red-black tree:</b> looser balance, height ≤ 2 log₂ n, at most 2 rotations per insert and 3 per delete. Used in C++ std::map and Java TreeMap.</li>
          <li><b>Binary heap:</b> not a search tree at all; it only keeps the min or max at the root. See the <Link href="/tool/heap-visualizer" className={a}>heap visualizer</Link>.</li>
        </ul>
      </Section>

      <Section title="Common mistakes">
        <ul className="list-disc pl-5 space-y-2">
          <li><b>Updating heights in the wrong order.</b> After a rotation, update the lower node (the old root) first, then the new root.</li>
          <li><b>Choosing LL when it is LR.</b> Look at the child&apos;s balance factor, not only the node&apos;s. A left-heavy node with a right-heavy left child needs a double rotation.</li>
          <li><b>Stopping after one rotation on delete.</b> Unlike insert, a delete may need rotations at several ancestors.</li>
          <li><b>Counting height from 0 vs 1 inconsistently.</b> This tool uses height(leaf) = 1 and height(null) = 0; some textbooks use 0 and −1. Balance factors are the same either way.</li>
          <li><b>Mixing up the sign of the balance factor.</b> Here bf = left − right; some sources use right − left.</li>
        </ul>
      </Section>

      <Note>The visualizer holds up to 40 unique integer keys so the tree fits on screen. Duplicate keys are rejected, as in most textbook AVL implementations. Everything runs in your browser.</Note>

      <Section title="Related tools">
        <p>Compare with the <Link href="/tool/heap-visualizer" className={a}>heap visualizer</Link>, see how recursive calls build up in the <Link href="/tool/recursion-tree-visualizer" className={a}>recursion tree visualizer</Link>, or test yourself with the <Link href="/tool/gate-cse-mock-test" className={a}>GATE CSE mock test</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[
        { label: "Wikipedia – AVL tree (history, rotations and complexity, citing Adelson-Velsky & Landis, 1962)", href: "https://en.wikipedia.org/wiki/AVL_tree" },
        { label: "MIT OpenCourseWare 6.006 – Lecture 7: Binary Trees, Part 2: AVL", href: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-7-binary-trees-part-2-avl/" },
        { label: "Knuth – The Art of Computer Programming, Vol. 3, §6.2.3 Balanced Trees", href: "https://www-cs-faculty.stanford.edu/~knuth/taocp.html" },
      ]} />
    </ToolPageShell>
  );
}
