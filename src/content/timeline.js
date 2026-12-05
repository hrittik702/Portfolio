export const educationTimeline = [
  {
    id: "btech-it",
    degree: "Bachelor of Technology (B.Tech) — Information Technology",
    institution: "Rajkiya Engineering College, Ambedkar Nagar",
    affiliation: "Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow",
    period: "Sep 2024 – Sep 2028 (Expected)",
    metric: "7.68 CGPA",
    activities: [
      "Software Development Club (SDC)",
      "Entrepreneurship Cell (E-Cell REC ABN)",
      "Council of Students & Activities (CSA)",
      "Table Tennis",
    ],
    summary:
      "Focusing on full-stack software engineering, relational and document database systems, C++ data structures and algorithms, and undergraduate machine-learning research.",
  },
  {
    id: "senior-secondary",
    degree: "Senior Secondary (12th — Mathematics & Science)",
    institution: "St. Xavier's Public School, Gorakhpur, UP",
    period: "Jul 2021 – Mar 2023",
    metric: "88.4%",
    activities: ["Table Tennis", "Football"],
    summary:
      "Completed higher secondary coursework in Mathematics and Physical Sciences.",
  },
];

export const engineeringActivities = [
  {
    id: "ecell-platform",
    role: "Web Platform Development",
    organization: "E-Cell · Rajkiya Engineering College, Ambedkar Nagar",
    type: "Campus Engineering",
    summary:
      "Developed and maintained the E-Cell REC ABN web platform with React, Vite, Firebase Authentication, and role-based Firestore rules.",
    link: "https://github.com/hrittik702/ecell-recabn",
    live: "https://ecell-recabn.vercel.app",
  },
  {
    id: "sdc-community",
    role: "Member & Builder",
    organization: "Software Development Club (SDC) & CSA · REC Ambedkar Nagar",
    type: "Technical Community",
    summary:
      "Member of the campus Software Development Club and Council of Students & Activities.",
  },
  {
    id: "ml-research",
    role: "Undergraduate Research Contributor",
    organization: "Air-Pollution Time-Series Imputation Study",
    type: "Applied ML Research",
    summary:
      "Exploring ML baselines, CNNs, and Transformer architectures for reconstructing missing observations in environmental sensor time series.",
    internalRoute: "#research",
  },
];

export const dsaHighlights = {
  repository: "https://github.com/hrittik702/LeetCode-DSA",
  companionRepository: "https://github.com/hrittik702/CPP-Programming",
  language: "C++ (STL)",
  philosophy:
    "Rather than memorizing isolated tricks, each solved problem in LeetCode-DSA documents the problem statement, pattern classification, complexity reasoning, and clean C++ implementation.",
  domains: [
    {
      topic: "Arrays & Two-Pointer Scanning",
      examples: [
        "0001 — Two Sum",
        "0088 — Merge Sorted Array",
        "0066 — Plus One",
      ],
      focus: "In-place merging, index invariants, and boundary handling",
    },
    {
      topic: "Hash Tables & Bitwise Lookup",
      examples: ["0001 — Two Sum (O(n) Map)", "0136 — Single Number (XOR)"],
      focus: "Constant-space vs. O(1) amortized lookup trade-offs",
    },
    {
      topic: "Heaps (Priority Queues) & Sorting",
      examples: ["1464 — Maximum Product of Two Elements"],
      focus:
        "Top-K selection using std::priority_queue vs. full O(n log n) sort",
    },
    {
      topic: "Dynamic Programming, Recursion & Memoization",
      examples: [
        "0509 — Fibonacci Number",
        "0507 — Perfect Number",
        "0007 — Reverse Integer",
      ],
      focus:
        "Overlapping subproblems, state transitions, and integer overflow guards",
    },
  ],
};
