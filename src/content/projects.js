/**
 * Verified full-stack case studies and secondary repository archive.
 * All architectural facts, schemas, dependencies, and links are verified directly
 * against existing repository data and public GitHub repositories under @hrittik702.
 */
export const featuredProjects = [
  {
    slug: "connect-karo",
    index: "01",
    name: "Connect-Karo",
    category: "Role-Based Campus Networking",
    domainTag: "Cloud RBAC & Real-Time SPA",
    status: "Live Deployment",
    statusTone: "live",
    featured: true,
    tagline:
      "Multi-role academic networking portal connecting students, alumni mentors, and college administrators on React 19 and Firebase.",
    summary:
      "A role-aware campus networking platform where students discover verified alumni mentors, alumni share career opportunities, and college administrators manage member verification queues and institutional notices.",
    problem:
      "Student-alumni mentorship and campus notices often fragment across unverified chat groups and static spreadsheets, leaving students without trusted mentor discovery and administrators without institutional verification controls.",
    solution:
      "Engineered a unified React 19 + Vite 8 single-page portal backed by Firebase Authentication and Cloud Firestore, partitioning workflows across four distinct role surfaces—Root Admin, College Admin, Alumni, and Student—with real-time state synchronization.",
    individualContribution:
      "Repository owner and full-stack developer (@hrittik702/Connect-Karo) implementing the multi-role React 19 interface, Firebase v12 authentication/Firestore integration, and production Vercel deployment.",
    stack: [
      "React 19",
      "Vite 8",
      "Firebase Auth",
      "Cloud Firestore",
      "React Router v7",
      "Tailwind CSS",
    ],
    stackByLayer: {
      Frontend: ["React 19", "React Router v7", "Tailwind CSS", "Lucide Icons"],
      BackendAndAuth: ["Firebase Authentication", "Role-Gated Route Guards"],
      Database: ["Cloud Firestore (Real-Time Collections)"],
      Tooling: ["Vite 8", "React Compiler", "ESLint", "Vercel"],
    },
    links: {
      live: "https://connect-karo-xi.vercel.app/",
      repository: "https://github.com/hrittik702/Connect-Karo",
    },
    preview: {
      src: "/Assets/projects/connect-karo.webp",
      alt: "Connect-Karo landing view and alumni networking directory preview",
      width: 1200,
      height: 820,
      caption:
        "Connect-Karo portal overview featuring role-gated access and alumni directory preview.",
    },
    features: [
      {
        title: "Four-Tier Role Architecture",
        detail:
          "Dedicated consoles for Root Admin (institution onboarding), College Admin (member verification & notice broadcasts), Alumni (mentorship & job leads), and Students (verified directory search).",
      },
      {
        title: "Institutional Verification Queue",
        detail:
          "College administrators review and approve student and alumni registration requests before granting full directory visibility.",
      },
      {
        title: "Evaluator Role-Switch Sandbox",
        detail:
          "Built-in Developer & Evaluator Portal Access mode on the sign-in flow allowing technical reviewers to inspect role-specific dashboards immediately without institutional credentials.",
      },
      {
        title: "Real-Time Notice & Directory Sync",
        detail:
          "Firestore listeners propagate institutional announcements and updated alumni profile metadata across active client sessions.",
      },
    ],
    architecture: {
      summary:
        "Client-rendered React 19 SPA with role-partitioned route trees communicating directly with Firebase Authentication and Cloud Firestore collections.",
      nodes: [
        {
          id: "roles",
          label: "Role Portals",
          sublabel: "Student · Alumni · Admin",
          x: 90,
          y: 95,
          detail:
            "Four distinct user personas enter through role-aware views: Student directory explorer, Alumni mentorship console, College Admin verification desk, and Root Admin control tower.",
        },
        {
          id: "spa",
          label: "React 19 + Router v7",
          sublabel: "Role Guards & Sandbox",
          x: 330,
          y: 95,
          detail:
            "Client router enforces role-specific navigation boundaries and exposes an Evaluator Portal Access bypass so reviewers can test each persona safely.",
        },
        {
          id: "auth",
          label: "Firebase Auth",
          sublabel: "Identity & Session State",
          x: 570,
          y: 50,
          detail:
            "Manages user sign-in lifecycle and binds authenticated UIDs to institutional role records.",
        },
        {
          id: "firestore",
          label: "Cloud Firestore",
          sublabel: "Directories · Queues · Notices",
          x: 570,
          y: 145,
          detail:
            "Stores institution registries, pending verification requests, verified alumni profiles, mentorship links, and broadcast notices with real-time sync.",
        },
      ],
      edges: [
        { from: "roles", to: "spa", label: "UI Actions" },
        { from: "spa", to: "auth", label: "Verify Identity" },
        { from: "spa", to: "firestore", label: "Live Queries" },
        { from: "auth", to: "firestore", label: "UID Claims" },
      ],
    },
    decisions: [
      {
        decision: "Cloud Firestore + Firebase Auth over a custom REST server",
        rationale:
          "Accelerated real-time notice broadcasting and multi-role authentication without maintaining separate WebSocket infrastructure.",
        tradeOff:
          "Shifts authorization and query filtering responsibility to client route guards and Firestore document structure rather than SQL joins.",
      },
      {
        decision: "Evaluator Sandbox Access built into production Sign-In",
        rationale:
          "Multi-tenant institutional apps normally block external recruiters behind sign-up walls; sandbox role switching makes all four dashboards inspectable in one click.",
        tradeOff:
          "Requires clear separation between mock evaluator states and verified institutional records.",
      },
    ],
    challenges: [
      {
        challenge: "Coordinating four distinct user experiences without duplicating layout logic",
        resolution:
          "Structured shared navigation and directory primitives parameterized by active role context across Student, Alumni, College Admin, and Root Admin routes.",
      },
      {
        challenge: "Preventing unverified sign-ups from polluting campus directories",
        resolution:
          "Introduced an explicit verification queue workflow managed by College Admin accounts prior to surfacing member profiles in student searches.",
      },
    ],
    verifiedResults: [
      "Deployed live on Vercel with interactive multi-role evaluator access.",
      "Compiled with React 19, Vite 8, and React Compiler with ESLint validation configured.",
    ],
  },
  {
    slug: "shelfwise",
    index: "02",
    name: "Shelfwise",
    category: "Library Management System",
    domainTag: "Relational SQL & Express",
    status: "Source Verified",
    statusTone: "source",
    featured: true,
    tagline:
      "Relational library operations platform for tracking catalog inventory, member circulation, loans, and overdue fines on Express 5 and MySQL.",
    summary:
      "Built for Rajkiya Engineering College, Ambedkar Nagar library workflows—connecting staff authentication, book inventory, student/faculty memberships, loan issuance, and fine tracking to a constraint-enforced MySQL schema.",
    problem:
      "Manual or loosely validated library ledgers risk negative available-copy counts, orphaned loan records, and inconsistent overdue fine tracking across student and faculty borrowers.",
    solution:
      "Designed a 6-table normalized MySQL schema paired with modular Express 5 routers, Joi request validation, Passport.js + bcrypt staff authentication, MySQL-persisted sessions, and server-rendered EJS views.",
    individualContribution:
      "Sole author (@hrittik702/shelfwise-lms) responsible for relational MySQL schema design, Express 5 route architecture, session/auth security, and EJS staff interfaces.",
    stack: [
      "Node.js",
      "Express 5",
      "MySQL",
      "EJS",
      "Passport.js",
      "Joi",
      "bcrypt",
    ],
    stackByLayer: {
      Frontend: ["EJS + ejs-mate Layouts", "Server-Rendered Forms", "CSS"],
      BackendAndAuth: [
        "Node.js",
        "Express 5",
        "Passport Local + bcrypt",
        "Joi Validation",
        "method-override",
      ],
      Database: [
        "MySQL (mysql2 Connection Pool)",
        "express-mysql-session Store",
      ],
      Tooling: ["dotenv", "Prettier EJS", "Nodemon"],
    },
    links: {
      repository: "https://github.com/hrittik702/shelfwise-lms",
    },
    features: [
      {
        title: "Constraint-Safe Catalog Inventory",
        detail:
          "Tracks ISBN-13, category relations, total copies, and available copies guarded by SQL CHECK constraints preventing negative or over-returned stock.",
      },
      {
        title: "Student & Faculty Circulation Lifecycle",
        detail:
          "Supports distinct student/faculty member types, active/suspended account states, issue/due/return date tracking, and staff attribution per transaction.",
      },
      {
        title: "Dedicated Fine & Overdue Tracking",
        detail:
          "Separates fine calculation and settlement into a dedicated route and relational table linked directly to loan issue records.",
      },
      {
        title: "Persistent MySQL Staff Sessions",
        detail:
          "Uses express-mysql-session over the shared mysql2 pool with fail-fast SESSION_SECRET validation at server startup.",
      },
    ],
    architecture: {
      summary:
        "Server-rendered Express 5 MVC architecture backed by a 6-table relational MySQL database and persistent MySQL session store.",
      nodes: [
        {
          id: "views",
          label: "EJS Staff Views",
          sublabel: "ejs-mate + method-override",
          x: 90,
          y: 95,
          detail:
            "Server-rendered staff forms for catalog CRUD, member registration, book issuance/returns, and fine settlement using RESTful PUT/DELETE method overrides.",
        },
        {
          id: "routers",
          label: "Express 5 Routers",
          sublabel: "books · members · circulation · fine",
          x: 330,
          y: 95,
          detail:
            "Domain-partitioned routers (/routes/auth, /books, /members, /staff, /circulation, /fine) protected by requireAuth middleware and centralized ExpressError handling.",
        },
        {
          id: "security",
          label: "Auth & Joi Guard",
          sublabel: "Passport · bcrypt · MySQL Session",
          x: 570,
          y: 50,
          detail:
            "Authenticates staff credentials via bcrypt hashes, persists session cookies in MySQL, and validates request payloads with Joi schemas.",
        },
        {
          id: "mysql",
          label: "MySQL 6-Table Schema",
          sublabel: "staff · category · books · members · issue · fine",
          x: 570,
          y: 145,
          detail:
            "Enforces UNIQUE ISBN-13/email/phone keys, foreign keys across loans/fines, and CHECK (available_copies >= 0 AND available_copies <= total_copies).",
        },
      ],
      edges: [
        { from: "views", to: "routers", label: "HTTP + _method" },
        { from: "routers", to: "security", label: "Auth & Validate" },
        { from: "routers", to: "mysql", label: "SQL Pool Queries" },
        { from: "security", to: "mysql", label: "Session Store" },
      ],
    },
    decisions: [
      {
        decision: "Raw SQL (`mysql2` pool) + DDL CHECK constraints instead of an ORM",
        rationale:
          "Provided direct control over relational joins, foreign keys, and database-enforced copy-count invariants critical for circulation accuracy.",
        tradeOff:
          "Requires writing explicit parameterized SQL queries and schema migration scripts rather than automated ORM model sync.",
      },
      {
        decision: "Server-rendered EJS over a separate frontend SPA",
        rationale:
          "Kept form submissions, flash feedback, and authenticated staff sessions unified in one deployable Node.js process.",
        tradeOff:
          "Full-page form transitions rather than client-cached optimistic UI updates.",
      },
    ],
    challenges: [
      {
        challenge: "Guaranteeing book copy counts stay consistent across concurrent issue/return operations",
        resolution:
          "Combined application-level circulation checks with SQL CHECK constraints (`available_copies <= total_copies` and `>= 0`) and foreign-key integrity in `schema.sql`.",
      },
      {
        challenge: "Avoiding session loss on server restarts during development and deployment",
        resolution:
          "Replaced Express's default in-memory store with `express-mysql-session` backed by the `mysql2` connection pool and enforced `SESSION_SECRET` presence at boot.",
      },
    ],
    verifiedResults: [
      "Complete 6-table normalized relational schema (`schema.sql`) and seed dataset (`data.sql`) verified in public repository.",
      "6 modular Express 5 domain routers (`auth`, `books`, `members`, `staff`, `circulation`, `fine`) with Joi validation and bcrypt hashing.",
    ],
  },
  {
    slug: "stayly",
    index: "03",
    name: "Stayly",
    category: "Rental Listings Platform",
    domainTag: "Document MVC & Auth",
    status: "Source Verified",
    statusTone: "source",
    featured: true,
    tagline:
      "Full-stack property rental application with modular Express 5 routes for listings, user accounts, and validated guest reviews on MongoDB.",
    summary:
      "A server-rendered rental marketplace architected around separate Express routers for property listings, ratings/reviews, and Passport-authenticated user accounts persisted in MongoDB via Mongoose 9.",
    problem:
      "Property listing apps require clean relational linking between hosts, listings, and multi-user reviews while protecting mutating routes against unauthenticated requests and malformed form inputs.",
    solution:
      "Implemented a structured Express 5 + Mongoose 9 MVC application pairing `ejs-mate` templates with server-side `Joi` schema validation, `passport-local-mongoose` authentication, and centralized async error handling.",
    individualContribution:
      "Individual full-stack implementation (@hrittik702/Stayly) covering Mongoose models, Joi validation schemas, Passport authentication, RESTful Express routers, and EJS views.",
    stack: [
      "Express 5",
      "MongoDB",
      "Mongoose 9",
      "EJS",
      "Passport.js",
      "Joi",
      "Bootstrap 5",
    ],
    stackByLayer: {
      Frontend: ["EJS + ejs-mate", "Bootstrap 5", "Flash Notifications"],
      BackendAndAuth: [
        "Express 5",
        "Passport + passport-local-mongoose",
        "Joi Schema Validation",
        "wrapAsync + ExpressError",
      ],
      Database: ["MongoDB", "Mongoose 9 Models (Listing, Review, User)"],
      Tooling: ["method-override", "cookie-parser", "express-session"],
    },
    links: {
      repository: "https://github.com/hrittik702/Stayly",
    },
    features: [
      {
        title: "Resource-Separated RESTful Routing",
        detail:
          "Dedicated Express routers for listings (`/routes/listing.js`), nested reviews (`/routes/review.js`), and user authentication (`/routes/user.js`) supporting PUT and DELETE via method-override.",
      },
      {
        title: "Dual-Stage Joi + Mongoose Validation",
        detail:
          "Validates incoming listing payloads (`price >= 0`, required location/country) and review ratings (`0–5` bounds) via Joi before hitting Mongoose persistence.",
      },
      {
        title: "Passport User Accounts & Sessions",
        detail:
          "Integrates `passport-local-mongoose` for salted credential storage alongside `httpOnly` 7-day session cookies and `connect-flash` user feedback.",
      },
      {
        title: "Centralized Async Error Boundary",
        detail:
          "Uses a higher-order `wrapAsync` utility and custom `ExpressError` class to eliminate unhandled promise rejections across async database routes.",
      },
    ],
    architecture: {
      summary:
        "Classic Express 5 MVC pipeline connecting server-rendered EJS/Bootstrap views to MongoDB document collections through Joi validation and Passport session middleware.",
      nodes: [
        {
          id: "client",
          label: "EJS + Bootstrap UI",
          sublabel: "Listings · Reviews · Auth Forms",
          x: 90,
          y: 95,
          detail:
            "Server-rendered templates using ejs-mate layouts and connect-flash banners for listing browsing, host creation/editing, and guest review submission.",
        },
        {
          id: "mvc",
          label: "Express 5 Routers",
          sublabel: "listing · review · user",
          x: 330,
          y: 95,
          detail:
            "Modular routers handle RESTful CRUD endpoints with method-override and forward async errors cleanly via wrapAsync to ExpressError.",
        },
        {
          id: "middleware",
          label: "Joi & Passport Auth",
          sublabel: "Schema Bounds + httpOnly Session",
          x: 570,
          y: 50,
          detail:
            "Enforces listingSchema and reviewSchema constraints on requests and manages authenticated user sessions via passport-local-mongoose.",
        },
        {
          id: "mongo",
          label: "MongoDB + Mongoose 9",
          sublabel: "Listing · Review · User Models",
          x: 570,
          y: 145,
          detail:
            "Document store modeling property metadata, referenced guest reviews, and authenticated account records.",
        },
      ],
      edges: [
        { from: "client", to: "mvc", label: "REST Routes" },
        { from: "mvc", to: "middleware", label: "Validate & Auth" },
        { from: "mvc", to: "mongo", label: "Mongoose Queries" },
        { from: "middleware", to: "mongo", label: "User Serialization" },
      ],
    },
    decisions: [
      {
        decision: "MongoDB + Mongoose document references for Listings & Reviews",
        rationale:
          "Allowed flexible iteration on listing attributes while linking one-to-many guest review documents cleanly.",
        tradeOff:
          "Requires explicit cascading cleanup logic when deleting parent listing documents.",
      },
      {
        decision: "Pre-persistence Joi validation alongside Mongoose schemas",
        rationale:
          "Catches invalid form payloads (`price < 0`, out-of-range ratings, missing fields) at the HTTP boundary with clear user-facing error status codes.",
        tradeOff:
          "Maintains validation rules in both `schema.js` (Joi) and Mongoose model definitions.",
      },
    ],
    challenges: [
      {
        challenge: "Preventing unhandled async database errors from crashing the Express process",
        resolution:
          "Standardized async route handlers behind `wrapAsync` and centralized error rendering through `ExpressError` middleware.",
      },
      {
        challenge: "Supporting RESTful PUT and DELETE semantics from standard HTML forms",
        resolution:
          "Configured `method-override` (`_method`) across listing and review mutation routes while preserving clean resource URLs.",
      },
    ],
    verifiedResults: [
      "Modular MVC structure (`models/`, `routes/`, `views/`, `utils/`, `schema.js`) verified in public GitHub repository.",
      "Implements Passport authentication, httpOnly session cookies, and Joi server-side schema validation.",
    ],
  },
];

export const additionalRepositories = [
  {
    name: "E-Cell REC ABN Portal",
    category: "Campus Organization Platform",
    stack: ["React", "Vite", "Firebase", "Firestore RBAC", "Tailwind CSS"],
    summary:
      "Web portal and role-based operations platform built for the Entrepreneurship Cell at Rajkiya Engineering College, Ambedkar Nagar.",
    repository: "https://github.com/hrittik702/ecell-recabn",
    live: "https://ecell-recabn.vercel.app",
  },
  {
    name: "LeetCode-DSA",
    category: "C++ Algorithms & Write-Ups",
    stack: ["C++", "Arrays", "Hash Tables", "Heaps", "DP & Memoization"],
    summary:
      "Structured repository of C++ data-structure and algorithm solutions paired with problem statements and approach explanations.",
    repository: "https://github.com/hrittik702/LeetCode-DSA",
  },
  {
    name: "Tintly",
    category: "Open-Source Developer Utility",
    stack: ["JavaScript", "HTML5", "CSS3", "Color Spaces (RGB/HEX/HSL)"],
    summary:
      "Lightweight color scheme generator supporting instant toggling across RGB, HEX, and HSL color representations.",
    repository: "https://github.com/hrittik702/Tintly",
  },
];

export function getProjectBySlug(slug) {
  return featuredProjects.find((project) => project.slug === slug) || null;
}
