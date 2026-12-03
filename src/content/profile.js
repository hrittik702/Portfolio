export const profile = {
  name: "Hrittik Maurya",
  handle: "hrittik702",
  role: "Full-Stack Developer",
  headline: "Engineering end-to-end web systems, relational & document backends, and time-series ML.",
  shortIntro:
    "Full-stack developer building role-verified React portals, Express + SQL/NoSQL applications, and C++ algorithmic solutions—alongside ongoing deep-learning research on environmental time-series imputation.",
  location: "Gorakhpur · Uttar Pradesh, India",
  campus: "Rajkiya Engineering College, Ambedkar Nagar (AKTU)",
  coordinates: "26.7606° N, 83.3732° E · IST (UTC+05:30)",
  availability: "Open to Full-Stack SWE Internships & Engineering Roles",
  email: "mmhrittik@gmail.com",
  mailtoSubject: "Engineering opportunity for Hrittik Maurya",
  siteUrl: "https://portfolio-hrittik.vercel.app",
  motto: "Learning is never done without errors.",
  portrait: {
    src: "/Assets/profile.webp",
    alt: "Portrait of Hrittik Maurya",
    width: 640,
    height: 640,
  },
  legacyResumePdf: {
    href: "/Assets/Hrittik_Maurya_Resume.pdf",
    note: "Archived PDF edition (earlier frontend-focused draft). Use the structured web dossier above or Print-to-PDF for current full-stack project alignment until the updated PDF file is uploaded.",
  },
  socials: {
    github: {
      label: "GitHub",
      url: "https://github.com/hrittik702",
      handle: "@hrittik702",
    },
    linkedin: {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/hrittik-maurya/",
      handle: "in/hrittik-maurya",
    },
    leetcode: {
      label: "LeetCode",
      url: "https://leetcode.com/u/hrittik702/",
      handle: "u/hrittik702",
    },
    dsaRepo: {
      label: "LeetCode-DSA",
      url: "https://github.com/hrittik702/LeetCode-DSA",
      handle: "hrittik702/LeetCode-DSA",
    },
  },
  biography: [
    "I started by recreating web interfaces from scratch to understand layout precision and browser behavior. Building Shelfwise for campus library workflows pushed my focus behind the screen—from the HTML form a staff member submits to the Express middleware, session store, and MySQL constraints that keep inventory accurate.",
    "Across Connect-Karo, Shelfwise, and Stayly, I work across the full request lifecycle: designing role-aware React interfaces, structuring modular Express 5 routers, validating payloads with Joi, managing authentication via Firebase Auth and Passport.js, and choosing deliberately between relational schemas (MySQL) and document models (MongoDB & Firestore).",
    "I am pursuing a B.Tech in Information Technology at Rajkiya Engineering College, Ambedkar Nagar (2024–2028). Alongside full-stack development, I document C++ data-structure and algorithm solutions and contribute to ongoing machine-learning research studying CNN and Transformer architectures for air-pollution time-series imputation.",
  ],
  engineeringPillars: [
    {
      id: "01",
      title: "Full-Stack Web Systems",
      summary:
        "End-to-end delivery across React 19 SPAs and server-rendered Express 5 applications with role-based access, RESTful routing, and clean UI states.",
      proof: ["Connect-Karo", "Shelfwise", "Stayly"],
    },
    {
      id: "02",
      title: "Relational & Document Modeling",
      summary:
        "Deliberate schema design across MySQL (foreign keys, CHECK constraints, persistent session stores), MongoDB/Mongoose, and Cloud Firestore.",
      proof: ["MySQL schema.sql", "Mongoose 9", "Firestore RBAC"],
    },
    {
      id: "03",
      title: "C++ & Algorithmic Foundations",
      summary:
        "Structured problem decomposition across arrays, hash tables, heaps, sorting, recursion, and dynamic programming with written approach notes.",
      proof: ["LeetCode-DSA (C++)", "CPP-Programming"],
    },
    {
      id: "04",
      title: "Applied Time-Series ML Research",
      summary:
        "Investigating classical ML baselines, CNNs, and Transformer sequence models for reconstructing missing environmental sensor telemetry.",
      proof: ["Air-Pollution Imputation Study"],
    },
  ],
};
