import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import RecursionVisualizer from "@/components/tools/dsa/RecursionVisualizer";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "recursion-tree-visualizer";
const TITLE = "Recursion Tree Visualizer: Watch Recursion Unfold";
const DESC = "Free recursion tree visualizer: step through factorial, Fibonacci, binary search, merge sort, quick sort, Tower of Hanoi, sum of N and fast power, with every call, return value, base case and the live call stack.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Recursion Tree Visualizer by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";
const th = "py-2.5 px-4 font-bold";
const td = "py-2 px-4";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Algorithms · Interactive" description={DESC}
      intro={<p><b>A recursion tree shows every call a recursive function makes: each node is one call, its children are the calls it makes, and the value it returns is passed back to its parent.</b> Pick one of 8 classic algorithms, press Play, and watch calls get pushed onto the call stack, hit the base case and return in the exact order a computer runs them.</p>}
      tool={<RecursionVisualizer />}
      faqs={[
        { q: "What is a recursion tree?", a: "A recursion tree is a diagram of all the calls made by a recursive function. The root is the first call, each node's children are the recursive calls it makes, and leaves are base cases. It is used to understand execution order and to count the total work, for example to solve recurrences like T(n) = 2T(n/2) + n." },
        { q: "What is a base case in recursion?", a: "The base case is the condition under which the function returns without calling itself, such as n ≤ 1 for factorial. Without a reachable base case the recursion never stops and eventually causes a stack overflow." },
        { q: "How does the call stack work during recursion?", a: "Each call pushes a frame holding its arguments and local variables onto the stack. The function at the top runs; when it returns, its frame is popped and its return value goes to the caller below it. The maximum stack depth equals the height of the recursion tree." },
        { q: "Why is naive recursive Fibonacci so slow?", a: "fib(n) calls fib(n−1) and fib(n−2), which recompute the same subproblems again and again. The tree has about φⁿ nodes (φ ≈ 1.618), so the time is exponential. Memoization or a loop reduces it to O(n)." },
        { q: "How do you find time complexity from a recursion tree?", a: "Add up the work done at each level. For merge sort each of the log₂ n levels does O(n) merging, so T(n) = O(n log n). For naive Fibonacci the number of nodes roughly doubles per level, giving O(2ⁿ)." },
        { q: "What is the difference between recursion depth and number of calls?", a: "Depth is the longest root-to-leaf path and determines stack memory. The number of calls is the total number of nodes and determines time. Fibonacci(8) has depth 8 but 67 calls." },
        { q: "Why are inputs limited in this visualizer?", a: "Recursion trees grow quickly. Fibonacci is capped at n = 8, Tower of Hanoi at 5 disks and sorting at 12 numbers, and every run stops at 200 calls, so the tree stays readable in a browser." },
        { q: "Can I run my own recursive code here?", a: "Not in this tool. It uses 8 built-in, instrumented algorithms so the call order, arguments and return values are always accurate and safe to run. To experiment with your own JavaScript, use an online JavaScript compiler." },
      ]}>
      <Section title="What is recursion?">
        <p><b>Recursion</b> is when a function solves a problem by calling itself on smaller versions of the same problem. Every correct recursive function has two parts: a <b>base case</b> that returns directly, and a <b>recursive case</b> that moves towards the base case.</p>
        <Formula>fact(n) = 1 if n ≤ 1 &nbsp;&nbsp;else&nbsp;&nbsp; n × fact(n − 1)</Formula>
        <p>Calling fact(4) pushes fact(4), fact(3), fact(2) and fact(1) onto the stack. fact(1) is the base case and returns 1, then each frame multiplies and returns: 2, 6 and finally 24. The visualizer shows exactly this push–return order.</p>
      </Section>

      <Section title="How to use the recursion tree visualizer">
        <Steps items={[
          "Choose an algorithm and enter its input (limits are shown on each field).",
          "Press Visualize. The full tree appears faded, then lights up as calls happen.",
          "Press Play, or use Prev/Next to step one event at a time. Blue nodes are on the call stack, green nodes are base cases that have returned, and purple nodes are other returned calls.",
          "Watch the Call stack panel: the top entry is the function currently running.",
          "Click any node with children to collapse or expand its subtree, and hover a node to see its full arguments and return value.",
        ]} />
      </Section>

      <Section title="The 8 built-in algorithms">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-left text-[14px]">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className={th}>Algorithm</th><th className={th}>Recurrence</th><th className={th}>Time</th><th className={th}>Tree shape</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              <tr><td className={td}>Factorial</td><td className={td}>T(n) = T(n−1) + O(1)</td><td className={td}>O(n)</td><td className={td}>Single chain</td></tr>
              <tr><td className={td}>Sum of 1..N</td><td className={td}>T(n) = T(n−1) + O(1)</td><td className={td}>O(n)</td><td className={td}>Single chain</td></tr>
              <tr><td className={td}>Fibonacci (naive)</td><td className={td}>T(n) = T(n−1) + T(n−2) + O(1)</td><td className={td}>O(φⁿ)</td><td className={td}>Lopsided binary tree with repeats</td></tr>
              <tr><td className={td}>Binary search</td><td className={td}>T(n) = T(n/2) + O(1)</td><td className={td}>O(log n)</td><td className={td}>Single chain, halving range</td></tr>
              <tr><td className={td}>Merge sort</td><td className={td}>T(n) = 2T(n/2) + O(n)</td><td className={td}>O(n log n)</td><td className={td}>Balanced binary tree</td></tr>
              <tr><td className={td}>Quick sort</td><td className={td}>T(n) = T(k) + T(n−k−1) + O(n)</td><td className={td}>O(n log n) avg, O(n²) worst</td><td className={td}>Depends on pivots</td></tr>
              <tr><td className={td}>Tower of Hanoi</td><td className={td}>T(n) = 2T(n−1) + O(1)</td><td className={td}>O(2ⁿ)</td><td className={td}>Perfect binary tree</td></tr>
              <tr><td className={td}>Power (fast exponent)</td><td className={td}>T(n) = T(n/2) + O(1)</td><td className={td}>O(log n)</td><td className={td}>Single chain</td></tr>
            </tbody>
          </table>
        </div>
        <p>Try quick sort on an already sorted list such as <code>1, 2, 3, 4, 5, 6, 7, 8</code>: with the last element as pivot, the tree becomes a chain, which is the O(n²) worst case.</p>
      </Section>

      <Section title="Recursion vs iteration">
        <ul className="list-disc pl-5 space-y-2">
          <li><b>Recursion</b> is natural for trees, divide and conquer and backtracking, and often makes code shorter. It uses O(depth) stack memory.</li>
          <li><b>Iteration</b> (loops) avoids call overhead and stack overflow and is usually faster for simple linear problems such as factorial or sum.</li>
          <li><b>Tail recursion</b> (the recursive call is the last action) can be turned into a loop by some compilers, but JavaScript engines and Python do not reliably do this.</li>
          <li><b>Memoization</b> caches results of repeated calls; it turns naive Fibonacci from exponential into linear time.</li>
        </ul>
      </Section>

      <Section title="Common recursion mistakes">
        <ul className="list-disc pl-5 space-y-2">
          <li><b>Missing or unreachable base case</b>, for example fib(n) without handling n = 0, which recurses into negative numbers forever.</li>
          <li><b>Not moving towards the base case</b>, such as calling f(n) instead of f(n − 1).</li>
          <li><b>Ignoring the return value</b> of the recursive call, so the result never reaches the top.</li>
          <li><b>Recomputing overlapping subproblems</b> (naive Fibonacci) when memoization or dynamic programming is needed.</li>
          <li><b>Off-by-one errors in ranges</b>, such as using mid instead of mid − 1 in binary search, which can loop forever on two elements.</li>
        </ul>
      </Section>

      <Note>The tree is produced by running real, instrumented JavaScript versions of each algorithm and recording every call and return in order. Inputs are capped and every run stops at 200 calls. Nothing is sent to a server.</Note>

      <Section title="Related tools">
        <p>See data structures change step by step in the <Link href="/tool/heap-visualizer" className={a}>heap visualizer</Link> and the <Link href="/tool/avl-tree-visualizer" className={a}>AVL tree visualizer</Link>, or prepare for exams with the <Link href="/tool/gate-cse-mock-test" className={a}>GATE CSE mock test</Link> and the <Link href="/tool/gate-study-planner" className={a}>GATE study planner</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[
        { label: "Cormen, Leiserson, Rivest, Stein – Introduction to Algorithms, §4.4 The recursion-tree method (MIT Press)", href: "https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/" },
        { label: "MIT OpenCourseWare 6.006 – Lecture 3: Sorting (merge sort and recurrences)", href: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-3-sorting/" },
        { label: "MDN Web Docs – Recursion (glossary)", href: "https://developer.mozilla.org/en-US/docs/Glossary/Recursion" },
      ]} />
    </ToolPageShell>
  );
}
