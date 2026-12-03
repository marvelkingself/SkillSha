import type { RawGateQ } from "../types";

export const GATE_CSE_B: RawGateQ[] = [
  // ---------------- Algorithms ----------------
  {
    c: "Algorithms", d: "medium", t: "mcq", m: 1,
    q: "The solution of the recurrence T(n) = 2T(n/2) + n log n, with T(1) = 1, is:",
    o: ["Θ(n log n)", "Θ(n log² n)", "Θ(n²)", "Θ(n log log n)"],
    a: 1,
    e: "a = 2, b = 2, n^(log_b a) = n. f(n) = n log n = Θ(n log^1 n), so by the extended Master theorem T(n) = Θ(n log² n).",
  },
  {
    c: "Algorithms", d: "easy", t: "nat", m: 1,
    q: "The maximum number of edges in a simple undirected graph with 10 vertices is ______ (integer).",
    a: [45, 45],
    e: "Maximum edges = n(n−1)/2 = 10·9/2 = 45.",
  },
  {
    c: "Algorithms", d: "medium", t: "mcq", m: 2,
    q: "Dijkstra's algorithm is implemented with a binary min-heap on a connected graph with V vertices and E edges. Its worst-case running time is:",
    o: ["O(V²)", "O(E + V log V)", "O((V + E) log V)", "O(VE)"],
    a: 2,
    e: "V extract-min operations and up to E decrease-key operations, each O(log V), give O((V + E) log V). O(E + V log V) requires a Fibonacci heap.",
  },
  {
    c: "Algorithms", d: "medium", t: "nat", m: 2,
    q: "The length of the longest common subsequence of the strings \"ABCBDAB\" and \"BDCABA\" is ______ (integer).",
    a: [4, 4],
    e: "The DP table gives LCS length 4, e.g. \"BCBA\" or \"BDAB\". No common subsequence of length 5 exists.",
  },
  {
    c: "Algorithms", d: "medium", t: "msq", m: 2,
    q: "Which of the following statements about greedy and shortest-path graph algorithms is/are TRUE?",
    o: [
      "Kruskal's algorithm is a greedy algorithm that always produces a minimum spanning tree.",
      "Dijkstra's algorithm may give incorrect shortest-path distances when some edge weights are negative.",
      "The Bellman-Ford algorithm can detect a negative-weight cycle reachable from the source.",
      "BFS always computes shortest paths in a graph with arbitrary positive edge weights.",
    ],
    a: [0, 1, 2],
    e: "Kruskal is greedy and correct (cut property). Dijkstra assumes non-negative weights. Bellman-Ford detects negative cycles with an extra relaxation pass. BFS gives shortest paths only when all edges have equal weight.",
  },
  {
    c: "Algorithms", d: "hard", t: "nat", m: 2,
    q: "Characters a, b, c, d, e, f have frequencies 5, 9, 12, 13, 16, 45. Using Huffman coding, the total number of bits needed to encode a message with exactly these frequencies (sum of frequency × code length) is ______ (integer).",
    a: [224, 224],
    e: "Merges: 5+9=14, 12+13=25, 14+16=30, 25+30=55, 45+55=100. The total cost is the sum of the internal nodes: 14+25+30+55+100 = 224.",
  },

  // ---------------- Theory of Computation ----------------
  {
    c: "Theory of Computation", d: "easy", t: "mcq", m: 1,
    q: "The minimum number of states in a DFA over {0,1} that accepts exactly the strings whose number of 1s is divisible by 3 is:",
    o: ["3", "2", "4", "6"],
    a: 0,
    e: "Track (number of 1s) mod 3. That gives 3 states, which are pairwise distinguishable, so 3 is the minimum.",
  },
  {
    c: "Theory of Computation", d: "easy", t: "msq", m: 1,
    q: "Which of the following languages over {a,b} is/are regular?",
    o: [
      "{ aⁿbⁿ | n ≥ 0 }",
      "{ w | w contains an even number of a's }",
      "{ aⁿ | n is prime }",
      "{ aᵐbⁿ | m, n ≥ 0 }",
    ],
    a: [1, 3],
    e: "Even number of a's needs a 2-state DFA. a*b* is regular. aⁿbⁿ and a^prime are not regular (pumping lemma).",
  },
  {
    c: "Theory of Computation", d: "medium", t: "nat", m: 2,
    q: "Binary strings over {0,1} are read most-significant bit first. Leading zeros are allowed, and the empty string has value 0. The minimum number of states in a DFA that accepts exactly the strings whose value is divisible by 5 is ______ (integer).",
    a: [5, 5],
    e: "The states are the remainders 0 to 4, with transition r → (2r + bit) mod 5. All 5 remainders are pairwise distinguishable, so 5 states are needed.",
  },
  {
    c: "Theory of Computation", d: "medium", t: "mcq", m: 2,
    q: "Which of the following problems is decidable?",
    o: [
      "Whether a Turing machine halts on the empty input",
      "Whether two context-free grammars generate the same language",
      "Whether a context-free grammar is ambiguous",
      "Whether the language of a context-free grammar is empty",
    ],
    a: 3,
    e: "CFG emptiness is decidable: mark the generating variables and check whether the start symbol is generating. The other three problems are undecidable.",
  },
  {
    c: "Theory of Computation", d: "medium", t: "msq", m: 2,
    q: "The class of context-free languages is closed under which of the following operations?",
    o: ["Union", "Intersection", "Complementation", "Kleene star"],
    a: [0, 3],
    e: "CFLs are closed under union and star (grammar constructions). They are not closed under intersection: aⁿbⁿcᵐ ∩ aᵐbⁿcⁿ = aⁿbⁿcⁿ. So they are not closed under complement either.",
  },

  // ---------------- Compiler Design ----------------
  {
    c: "Compiler Design", d: "easy", t: "mcq", m: 1,
    q: "Which of the following parsers recognises the largest class of grammars?",
    o: ["LL(1)", "SLR(1)", "LALR(1)", "Canonical LR(1)"],
    a: 3,
    e: "LL(1) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1) in terms of grammars handled, so canonical LR(1) is the most powerful.",
  },
  {
    c: "Compiler Design", d: "easy", t: "nat", m: 1,
    q: "The number of tokens in the C statement\nint x = a+++b;\nis ______ (integer).",
    a: [8, 8],
    e: "Maximal munch gives: int, x, =, a, ++, +, b, ; — 8 tokens.",
  },
  {
    c: "Compiler Design", d: "medium", t: "mcq", m: 2,
    q: "Consider the grammar:\nS → A B\nA → a A | ε\nB → b B | c\nFOLLOW(A) is:",
    o: ["{ b, c }", "{ $ }", "{ a, b, c }", "{ b, c, $ }"],
    a: 0,
    e: "A is followed by B in S → AB, so FOLLOW(A) ⊇ FIRST(B) = {b, c}. B is never nullable, and A → aA adds only FOLLOW(A) to itself, so FOLLOW(A) = {b, c}.",
  },
  {
    c: "Compiler Design", d: "medium", t: "nat", m: 2,
    q: "Consider the syntax-directed definition:\nE → E1 + T   { E.val = E1.val * T.val }\nE → T        { E.val = T.val }\nT → T1 * F   { T.val = T1.val + F.val }\nT → F        { T.val = F.val }\nF → num      { F.val = num.value }\nThe value of E.val at the root for the input 2 + 3 * 4 is ______ (integer).",
    a: [14, 14],
    e: "* binds tighter in the grammar, so the parse is 2 + (3 * 4). T.val = 3 + 4 = 7, then E.val = 2 * 7 = 14.",
  },

  // ---------------- Operating Systems ----------------
  {
    c: "Operating Systems", d: "easy", t: "mcq", m: 1,
    q: "A system uses 32-bit virtual addresses and 4 KB pages with a single-level page table. The number of entries in the page table is:",
    o: ["2¹²", "2²⁰", "2³²", "2¹⁶"],
    a: 1,
    e: "Offset = 12 bits (4 KB), so the page number has 32 − 12 = 20 bits, giving 2²⁰ entries.",
  },
  {
    c: "Operating Systems", d: "easy", t: "mcq", m: 1,
    q: "A counting semaphore S is initialised to 10. Then 6 P (wait) operations and 4 V (signal) operations are performed on it, in some order, with no process ever blocking. The final value of S is:",
    o: ["8", "6", "10", "4"],
    a: 0,
    e: "Final value = 10 − 6 + 4 = 8.",
  },
  {
    c: "Operating Systems", d: "medium", t: "nat", m: 2,
    q: "Four processes have (arrival time, burst time) in ms: P1 (0, 8), P2 (1, 4), P3 (2, 9), P4 (3, 5). Using preemptive Shortest Remaining Time First scheduling, the average waiting time is ______ ms (rounded to 1 decimal place).",
    a: [6.4, 6.6],
    e: "Gantt chart: P1 0–1, P2 1–5, P4 5–10, P1 10–17, P3 17–26. Waits: P1 = 9, P2 = 0, P3 = 15, P4 = 2. Sum = 26, average = 6.5 ms.",
  },
  {
    c: "Operating Systems", d: "medium", t: "mcq", m: 2,
    q: "With 3 initially empty frames and LRU page replacement, how many page faults occur for the reference string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2?",
    o: ["8", "10", "9", "11"],
    a: 2,
    e: "Faults occur at 7, 0, 1, 2, 3, 4, 2, 3, 0. The hits are 0, 0, 3, 2. Total = 9 faults.",
  },
  {
    c: "Operating Systems", d: "medium", t: "msq", m: 2,
    q: "Which of the following statements about deadlock is/are TRUE?",
    o: [
      "Every unsafe state is a deadlocked state.",
      "The Banker's algorithm is a deadlock-avoidance technique.",
      "In a resource-allocation graph where every resource has a single instance, a cycle implies deadlock.",
      "No preemption is one of the necessary conditions for deadlock.",
    ],
    a: [1, 2, 3],
    e: "An unsafe state may lead to deadlock but is not necessarily deadlocked. Banker's algorithm avoids deadlock. With single-instance resources, a cycle is both necessary and sufficient for deadlock. No preemption is one of the four Coffman conditions.",
  },

  // ---------------- Databases ----------------
  {
    c: "Databases", d: "easy", t: "mcq", m: 1,
    q: "Relation R(A, B, C) has the functional dependencies A → B and B → C, and atomic attribute values. The highest normal form R satisfies is:",
    o: ["1NF", "2NF", "3NF", "BCNF"],
    a: 1,
    e: "The key is A, which is a single attribute, so there is no partial dependency and R is in 2NF. A → B → C is a transitive dependency of the non-prime C on the key, so R is not in 3NF.",
  },
  {
    c: "Databases", d: "easy", t: "nat", m: 1,
    q: "Relation R(A, B, C, D) has A as its only candidate key. The number of superkeys of R is ______ (integer).",
    a: [8, 8],
    e: "Every superkey must contain A. Each of B, C, D is optional, so there are 2³ = 8 superkeys.",
  },
  {
    c: "Databases", d: "hard", t: "mcq", m: 2,
    q: "Consider the schedule S: r1(X), r2(X), w1(X), w2(X), commit1, commit2. Which of the following is TRUE?",
    o: [
      "S is conflict serializable, equivalent to T1 → T2",
      "S is conflict serializable, equivalent to T2 → T1",
      "S is not conflict serializable but is view serializable",
      "S is neither conflict serializable nor view serializable",
    ],
    a: 3,
    e: "r1(X)–w2(X) gives T1→T2, and r2(X)–w1(X) gives T2→T1, so there is a cycle. For view serializability, both transactions read the initial X in S. In either serial order one of them would read the other's write, so S is not view serializable either (it has no blind writes).",
  },
  {
    c: "Databases", d: "medium", t: "nat", m: 2,
    q: "A B+ tree internal node must fit in a 1024-byte disk block. A search key is 10 bytes and a block pointer is 6 bytes. The maximum number of child pointers in an internal node is ______ (integer).",
    a: [64, 64],
    e: "With p pointers and p − 1 keys: 6p + 10(p − 1) ≤ 1024, so 16p ≤ 1034 and p ≤ 64.6. Therefore p = 64.",
  },

  // ---------------- Computer Networks ----------------
  {
    c: "Computer Networks", d: "easy", t: "mcq", m: 1,
    q: "The number of usable host addresses in an IPv4 subnet with prefix /26 is:",
    o: ["64", "30", "62", "126"],
    a: 2,
    e: "There are 32 − 26 = 6 host bits, so 2⁶ = 64 addresses. Subtracting the network and broadcast addresses leaves 62 usable hosts.",
  },
  {
    c: "Computer Networks", d: "easy", t: "msq", m: 1,
    q: "Which of the following statements is/are TRUE?",
    o: [
      "TCP is a connection-oriented protocol.",
      "TCP establishes a connection using a three-way handshake.",
      "UDP guarantees in-order delivery of datagrams.",
      "The minimum TCP header size is 20 bytes.",
    ],
    a: [0, 1, 3],
    e: "TCP is connection-oriented, uses SYN / SYN-ACK / ACK to connect, and has a 20-byte minimum header. UDP provides no ordering or reliability guarantees.",
  },
  {
    c: "Computer Networks", d: "medium", t: "nat", m: 2,
    q: "A 1 Mbps link has a one-way propagation delay of 20 ms. Frames are 1000 bytes, and ACK size and processing delays are negligible. The minimum sender window size (in frames) needed for 100% link utilisation in a sliding-window protocol is ______ (integer).",
    a: [6, 6],
    e: "Tt = 8000 bits / 10⁶ bps = 8 ms. The cycle time is Tt + 2Tp = 8 + 40 = 48 ms, so the window = 48 / 8 = 6 frames.",
  },
];
