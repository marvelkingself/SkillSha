import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import HeapVisualizer from "@/components/tools/dsa/HeapVisualizer";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "heap-visualizer";
const TITLE = "Heap Visualizer: Bubble Up, Sift Down and Heapify";
const DESC = "Free interactive heap visualizer: min-heap and max-heap insert (bubble up), extract root (sift down), heapify at an index and O(n) build-heap, step by step with a synced tree and array view.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Heap Visualizer by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";
const th = "py-2.5 px-4 font-bold";
const td = "py-2 px-4";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Data structures · Interactive" description={DESC} appCategory="EducationalApplication"
      intro={<p><b>A binary heap is a complete binary tree stored in an array, where every parent is ≤ its children (min-heap) or ≥ them (max-heap).</b> Insert a value and watch it bubble up, extract the root and watch the last element sift down, or build a heap from any array in O(n). Every comparison and swap below comes from the real algorithm, shown on the tree and the array at the same time.</p>}
      tool={<HeapVisualizer />}
      faqs={[
        { q: "What is a heap in data structures?", a: "A heap is a complete binary tree that satisfies the heap property: in a min-heap every parent is less than or equal to its children, so the minimum is at the root; in a max-heap every parent is greater than or equal to its children, so the maximum is at the root. It is usually stored in an array with no pointers." },
        { q: "How do you find the parent and children of index i in a heap array?", a: "With 0-based indexing, the parent of i is ⌊(i − 1) / 2⌋, the left child is 2i + 1 and the right child is 2i + 2. With 1-based indexing they are ⌊i / 2⌋, 2i and 2i + 1." },
        { q: "What is the time complexity of heap insert and delete?", a: "Both are O(log n), because bubble up and sift down move along a single root-to-leaf path and a complete tree with n nodes has height ⌊log₂ n⌋. Reading the root (peek) is O(1)." },
        { q: "Why is build-heap O(n) and not O(n log n)?", a: "Bottom-up heapify starts at the last internal node and sifts each node down. Most nodes are near the bottom and can only move a short distance: about n/4 nodes move at most 1 level, n/8 at most 2 levels, and so on. The sum n·Σ h/2^(h+1) converges to O(n)." },
        { q: "What is the difference between heapify and build-heap?", a: "Heapify (sift down) fixes one node whose subtrees are already heaps. Build-heap calls heapify on every internal node from index ⌊n/2⌋ − 1 down to 0, turning an arbitrary array into a heap." },
        { q: "Is a heap the same as a binary search tree?", a: "No. A BST keeps left < node < right, so an in-order walk is sorted and any key can be searched in O(log n) when balanced. A heap only orders parents against children, so you can find the min or max in O(1) but searching for an arbitrary key takes O(n)." },
        { q: "Where are heaps used?", a: "Priority queues, heap sort, Dijkstra's and Prim's algorithms, scheduling, finding the k largest or smallest elements, and median maintenance with two heaps." },
        { q: "Can a heap contain duplicate values?", a: "Yes. The heap property uses ≤ or ≥, so equal keys are allowed. This visualizer accepts duplicates and stops swapping when a child equals its parent." },
      ]}>
      <Section title="What is a heap?">
        <p>A <b>binary heap</b> is a <b>complete</b> binary tree: every level is full except possibly the last, which fills from left to right. Because of this shape the tree fits perfectly in an array with no gaps, and moving between parent and child is just arithmetic on the index.</p>
        <Formula>parent(i) = ⌊(i − 1) / 2⌋ &nbsp;·&nbsp; left(i) = 2i + 1 &nbsp;·&nbsp; right(i) = 2i + 2 &nbsp;(0-based)</Formula>
        <p>The <b>heap property</b> is what makes it useful. In a <b>min-heap</b> each parent ≤ its children, so the smallest key is always <code>a[0]</code>. In a <b>max-heap</b> each parent ≥ its children, so the largest key is at the root. Siblings have no order between them.</p>
      </Section>

      <Section title="How to use the heap visualizer">
        <Steps items={[
          "Choose Min-heap or Max-heap. Switching rebuilds the current heap in the new order so you can compare.",
          "Type a value and press Insert to watch it bubble up from the last slot.",
          "Press Extract min/max to remove the root and watch the last element sift down.",
          "Enter an array and press Build to see bottom-up heapify, or enter an index and press Heapify to sift down just that node.",
          "Use Play/Pause, Prev/Next, the speed selector and the slider to move through each compare and swap. The parent–child panel shows i, 2i+1 and 2i+2 for the highlighted node.",
        ]} />
      </Section>

      <Section title="Heap operations explained">
        <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Insert (bubble up / sift up)</h3>
        <p>Place the new key at index n (the next free slot) so the tree stays complete. Compare it with its parent; if it should be higher (smaller in a min-heap, larger in a max-heap), swap and repeat. Stop when the parent is in order or the key reaches the root.</p>
        <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Extract root (delete min / delete max)</h3>
        <p>Save the root, move the last element to index 0 and shrink the heap. Then sift down: compare the node with its children, pick the better child (smaller for min, larger for max), and swap if that child should be above it. Repeat until the node is in order or becomes a leaf.</p>
        <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Build heap (bottom-up heapify)</h3>
        <p>Leaves are already one-element heaps, so start at the last internal node <code>⌊n/2⌋ − 1</code> and sift down every node back to index 0. Try <code>9, 4, 7, 1, 8, 2, 3</code> in min mode to see it.</p>
        <p><b>Worked example (min-heap insert 3 into [5, 8, 6, 10, 9]):</b> 3 goes to index 5. Its parent is ⌊4/2⌋ = 2 (value 6); 3 &lt; 6, swap → [5, 8, 3, 10, 9, 6]. New parent is index 0 (value 5); 3 &lt; 5, swap → [3, 8, 5, 10, 9, 6]. 3 is the new root.</p>
      </Section>

      <Section title="Time and space complexity">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-left text-[14px]">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className={th}>Operation</th><th className={th}>Time</th><th className={th}>Why</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              <tr><td className={td}>Peek min/max</td><td className={td}>O(1)</td><td className={td}>It is a[0]</td></tr>
              <tr><td className={td}>Insert</td><td className={td}>O(log n)</td><td className={td}>One path upward, height ⌊log₂ n⌋</td></tr>
              <tr><td className={td}>Extract root</td><td className={td}>O(log n)</td><td className={td}>One path downward</td></tr>
              <tr><td className={td}>Heapify at index</td><td className={td}>O(log n)</td><td className={td}>Sift down from that node</td></tr>
              <tr><td className={td}>Build heap</td><td className={td}>O(n)</td><td className={td}>Most nodes sit near the leaves</td></tr>
              <tr><td className={td}>Search arbitrary key</td><td className={td}>O(n)</td><td className={td}>No left/right ordering</td></tr>
              <tr><td className={td}>Heap sort</td><td className={td}>O(n log n)</td><td className={td}>Build + n extracts, in place</td></tr>
            </tbody>
          </table>
        </div>
        <p>Space is O(n) for the array and O(1) extra for the iterative versions used here.</p>
      </Section>

      <Section title="Min-heap vs max-heap vs BST">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-left text-[14px]">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className={th}></th><th className={th}>Min-heap</th><th className={th}>Max-heap</th><th className={th}>Balanced BST</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              <tr><td className={td}>Root holds</td><td className={td}>Smallest</td><td className={td}>Largest</td><td className={td}>Any (median-ish)</td></tr>
              <tr><td className={td}>Find min / max</td><td className={td}>O(1) / O(n)</td><td className={td}>O(n) / O(1)</td><td className={td}>O(log n) both</td></tr>
              <tr><td className={td}>Sorted traversal</td><td className={td}>No</td><td className={td}>No</td><td className={td}>Yes (in-order)</td></tr>
              <tr><td className={td}>Storage</td><td className={td}>Array</td><td className={td}>Array</td><td className={td}>Linked nodes</td></tr>
              <tr><td className={td}>Typical use</td><td className={td}>Dijkstra, schedulers</td><td className={td}>Heap sort, top-k</td><td className={td}>Ordered maps, range queries</td></tr>
            </tbody>
          </table>
        </div>
        <p>For a self-balancing search tree, see the <Link href="/tool/avl-tree-visualizer" className={a}>AVL tree visualizer</Link>.</p>
      </Section>

      <Section title="Common mistakes">
        <ul className="list-disc pl-5 space-y-2">
          <li><b>Mixing 0-based and 1-based formulas.</b> Using 2i and 2i+1 on a 0-based array skips index 0 and breaks the tree.</li>
          <li><b>Swapping with the wrong child in sift down.</b> You must swap with the <i>smaller</i> child in a min-heap (larger in a max-heap), otherwise the other child ends up above a smaller value.</li>
          <li><b>Starting build-heap at index 0 or at n − 1.</b> Bottom-up heapify must go from ⌊n/2⌋ − 1 down to 0 so that each node&apos;s subtrees are already heaps.</li>
          <li><b>Thinking a heap array is sorted.</b> Only the root is guaranteed; [1, 5, 2] is a valid min-heap.</li>
          <li><b>Forgetting the size check.</b> A node at i has a right child only if 2i + 2 &lt; n.</li>
        </ul>
      </Section>

      <Note>This tool caps the heap at 31 elements (5 levels) so the tree stays readable on screen. The algorithms are the standard array-based binary heap from CLRS; nothing is sent to a server.</Note>

      <Section title="Related tools">
        <p>Watch rotations in the <Link href="/tool/avl-tree-visualizer" className={a}>AVL tree visualizer</Link>, trace merge sort and quick sort calls in the <Link href="/tool/recursion-tree-visualizer" className={a}>recursion tree visualizer</Link>, or practise for exams with the <Link href="/tool/gate-cse-mock-test" className={a}>GATE CSE mock test</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[
        { label: "Cormen, Leiserson, Rivest, Stein – Introduction to Algorithms, Chapter 6: Heapsort (MIT Press)", href: "https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/" },
        { label: "MIT OpenCourseWare 6.006 – Lecture 8: Binary Heaps", href: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-8-binary-heaps/" },
        { label: "Python documentation – heapq (heap queue algorithm)", href: "https://docs.python.org/3/library/heapq.html" },
      ]} />
    </ToolPageShell>
  );
}
