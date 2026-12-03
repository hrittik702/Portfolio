// Add a project object here to publish another card. Order sets the display order.
// A preview and demo are optional. The first card gets the wide layout.
export const projects = [
  {
    name: "Connect-Karo",
    category: "Campus networking",
    description:
      "A portal where students can find alumni mentors and colleges can verify members. React handles the role-specific interfaces, while Firebase manages sign-in and shared records.",
    stack: ["React", "Firebase Auth", "Firestore", "Tailwind CSS"],
    repository: "https://github.com/hrittik702/Connect-Karo",
    demo: "https://connect-karo-xi.vercel.app/",
    preview: "Assets/projects/connect-karo.webp",
    alt: "Connect-Karo landing page with a preview of its alumni directory",
  },
  {
    name: "Shelfwise",
    category: "Library management",
    description:
      "A library system for tracking books, members, loans and fines. Express routes connect staff workflows to MySQL records and server-rendered EJS views.",
    stack: ["Node.js", "Express", "MySQL", "EJS"],
    repository: "https://github.com/hrittik702/shelfwise-lms",
  },
  {
    name: "Stayly",
    category: "Rental listings",
    description:
      "A rental app with separate routes for listings, reviews and accounts. EJS renders the pages, while Mongoose connects the Express server to MongoDB.",
    stack: ["Express", "MongoDB", "Mongoose", "EJS"],
    repository: "https://github.com/hrittik702/Stayly",
  },
];
