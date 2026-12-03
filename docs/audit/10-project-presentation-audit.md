# 10 — Project Presentation Audit

---

## 1. Per-Project Completeness Matrix

Evaluated directly against [`projects.js`](file:///home/hrittik702/Desktop/Portfolio/projects.js), [`src/Projects.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Projects.jsx), and visual inspection of [`public/Assets/projects/connect-karo.webp`](file:///home/hrittik702/Desktop/Portfolio/public/Assets/projects/connect-karo.webp):

| Criterion | Connect-Karo | Shelfwise | Stayly |
| --- | --- | --- | --- |
| **Problem statement** | **Implied** (students finding alumni mentors; verification) | **Implied** (tracking books, loans, fines) | **Implied** (rental listings, reviews, accounts) |
| **Project objective** | **Partial** (role-specific campus portal) | **Partial** (staff library management) | **Partial** (rental platform) |
| **Proposed solution** | **Minimal** (2 sentences) | **Minimal** (2 sentences) | **Minimal** (2 sentences) |
| **Technology stack** | **Listed** (`React`, `Firebase Auth`, `Firestore`, `Tailwind CSS`) | **Listed** (`Node.js`, `Express`, `MySQL`, `EJS`) | **Listed** (`Express`, `MongoDB`, `Mongoose`, `EJS`) |
| **Architecture** | **Missing** (no data model, security rules, or role flow) | **Missing** (no ER schema, transaction flow, or MVC breakdown) | **Missing** (no auth/session, Mongoose schemas, or REST route design) |
| **Technical challenges** | **Missing** | **Missing** | **Missing** |
| **Key features** | **Minimal** (alumni search, college verification) | **Minimal** (books, members, loans, fines) | **Minimal** (listings, reviews, accounts) |
| **Individual contribution** | **Unclear** (solo vs team project unstated) | **Unclear** | **Unclear** |
| **Screenshots / demos** | **Present but flawed** (`connect-karo.webp`) | **Missing** | **Missing** |
| **GitHub repository** | **Linked** (`hrittik702/Connect-Karo`) | **Linked** (`hrittik702/shelfwise-lms`) | **Linked** (`hrittik702/Stayly`) |
| **Live deployment** | **Linked** (`connect-karo-xi.vercel.app/`, reachability unverified) | **Missing** | **Missing** |
| **Results & impact** | **Missing** (no usage, performance, or learning outcomes) | **Missing** | **Missing** |
| **Current project status** | **Missing** (active, archived, MVP?) | **Missing** | **Missing** |

---

## 2. Specific Visual & Structural Observations

### 2.1 `Connect-Karo` Preview Quality (`public/Assets/projects/connect-karo.webp`)
Visually inspecting `connect-karo.webp` (`1200x820` WebP) reveals two notable credibility issues:
1. **Mid-Animation Headline Capture:** The hero heading reads **"The future of"** without completing the sentence, making the landing screen look broken or cut off in a static screenshot.
2. **Mockup Placeholder Data Inside Screenshot:** The embedded `dashboard.connect-karo.edu` preview shows generic Western template profiles (`"Sarah Jenkins — Class of 2018 — Senior SWE @ Google"`, `"Rahul Mehta — Class of 2019 — PM @ Meta"`, `"Emily Chen — Class of 2021 — Founder @ Stealth"`) and `"Connect with 1,204 alumni from your college"`. For hiring managers reviewing a campus project from India, placeholder FAANG mock cards reduce perceived authenticity compared to screenshots of real working alumni/admin screens.

### 2.2 Card Hierarchy & Asymmetric Presentation
- By styling `.project-card:first-child` in light sage (`#e5eccf`) across both columns with a `4.5rem` title and preview image while keeping `Shelfwise` and `Stayly` on dark cards (`#203b31`) with text only, the layout signals that only `Connect-Karo` is a complete, deployable application.
- Yet `Shelfwise` (relational SQL + Express) and `Stayly` (MongoDB/Mongoose + Express) are arguably stronger demonstrations of full-stack backend fundamentals! Without screenshots, ER diagrams, or live demos (or short walkthrough clips), senior engineers have to click off-site into GitHub repos to verify whether real engineering depth exists.

### 2.3 Legacy Clone Transition (`HEAD` vs. Working Tree)
- `HEAD` (`83becc3`) listed `Spotify Clone`, `Google Antigravity`, and `Portfolio` (still echoed in the outdated PDF résumé). Moving to `Connect-Karo`, `Shelfwise`, and `Stayly` is a **major positive strategic shift** away from UI clones toward database-backed full-stack applications—now requiring matching case-study depth and résumé updates to complete the transition.

---

## 3. Opportunities for Detailed Project Case Studies (Analysis Only)

Without implementing them yet, each project naturally supports a structured engineering case study (via dedicated route or expandable modal/drawer):
- **Connect-Karo:** Role-based access architecture (Student vs Alumni vs College Admin), Firestore data model & security rules, verification workflow, and authentication edge cases.
- **Shelfwise:** Relational MySQL schema (books, copies, members, loan transactions, overdue fine calculation), SQL constraints/joins vs ORM trade-offs, and server-rendered EJS workflow architecture.
- **Stayly:** MVC routing split (`listings`, `reviews`, `users`), Mongoose schema relationships and validation, authentication/authorization middleware, and error handling.
- **Optional 4th Technical Entry (DSA / Systems / Research):** Highlighting structured C++ algorithmic problem-solving (`LeetCode-DSA`) or a technical engineering breakdown.
