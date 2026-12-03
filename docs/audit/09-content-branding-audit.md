# 09 — Content and Professional Branding Audit

---

## 1. Multi-Audience Positioning Assessment

| Reader Persona | Current Impression | Key Gaps / Friction |
| --- | --- | --- |
| **Technical Recruiter** | Clean visual scan; clear target role (`Full-stack developer`), location, résumé link, and email | **Major trust break when opening the résumé PDF:** résumé claims *Frontend Development* with UI clones only and omits all 3 featured projects and full-stack stack |
| **Hiring Manager** | Promising student builder moving beyond tutorials (`Shelfwise` MySQL workflow story) | No internship/freelance/team engineering proof, no club contribution details (`SDC`/`E-Cell`), and unclear CGPA scale (`7.68` out of `10`?) or current academic year |
| **Senior Software Engineer** | Appreciates restraint and absence of buzzword clutter | 2-sentence project blurbs show *what* tools were used (`React`, `Express`, `MySQL`) but zero *how* or *why* (schema design, auth, trade-offs, testing, deployment) |
| **Open-Source Maintainer** | Sees GitHub & `LeetCode-DSA` links | No highlighted PRs, open-source contributions, technical write-ups, or code quality signals (tests/CI/docs missing in this portfolio repo itself) |
| **Potential Collaborator** | Approachable, honest motto (*"Learning is never done without errors."*) | No clear technical focus areas, upcoming project ideas, or active engineering interests beyond coursework |

---

## 2. Critical Content & Branding Findings

### 2.1 Website vs. Résumé Contradiction (Critical Credibility Issue)
Inspecting [`public/Assets/Hrittik_Maurya_Resume.pdf`](file:///home/hrittik702/Desktop/Portfolio/public/Assets/Hrittik_Maurya_Resume.pdf) reveals a direct conflict with [`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx), [`src/Toolkit.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Toolkit.jsx), and [`projects.js`](file:///home/hrittik702/Desktop/Portfolio/projects.js):

| Dimension | Portfolio Website | Attached Résumé PDF (`Hrittik_Maurya_Resume.pdf`) |
| --- | --- | --- |
| **Target Role / Focus** | *Full-stack developer* | *3rd-year IT student ... focus is on Frontend Development* |
| **Projects Mentioned** | `Connect-Karo`, `Shelfwise`, `Stayly` | `Spotify UI Clone`, `Google Homepage Clone`, `Google Antigravity Clone` |
| **Skills Listed** | C++, JS, HTML5, CSS3, React, Tailwind CSS, Bootstrap, Node.js, Express.js, Mongoose, MySQL, MongoDB, Git, GitHub, Linux, Docker | HTML, CSS, Javascript, Git, Github, Linux, C++, Bootstrap |
| **University Details** | Rajkiya Engineering College, Ambedkar Nagar (`Sep 2024 - Sep 2028`, `7.68 CGPA`) | Adds `Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow` |

A recruiter who clicks **"Download résumé"** from the Hero or Footer receives an outdated document highlighting UI clones instead of the full-stack projects showcased on the page.

### 2.2 Toolkit vs. Project Stack Mismatch
- [`projects.js`](file:///home/hrittik702/Desktop/Portfolio/projects.js) explicitly highlights **Firebase Auth**, **Firestore**, and **EJS** across all three featured projects—none of which appear in [`src/Toolkit.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Toolkit.jsx).
- Conversely, [`src/Toolkit.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Toolkit.jsx#L40) lists **Docker**, which is not mentioned in any project description, the About bio, or the résumé—appearing unsupported without context or repository proof.

### 2.3 Weak Proof of C++, DSA, Software Engineering & Research
- **C++ & DSA Claims:** [`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L58-L64) states *"Alongside my web projects, I write up C++ solutions and explain how I arrived at them"* linking to `LeetCode-DSA`, plus `LeetCode ↗` in the footer. There are no featured problem write-ups, topics covered (trees, graphs, DP), complexity analysis examples, or milestone context—leaving a core engineering strength nearly invisible.
- **Software Engineering & Architecture:** Copy describes user flows (*"students finding mentors, librarians tracking loans, and hosts listing homes"*) well, **but** omits backend/engineering specifics (auth/session model, SQL vs NoSQL schema choices, REST/MVC structure, error handling, validation, or deployment).
- **Leadership & Experience:** Education lists `Software Development Club (SDC)`, `E-Cell REC ABN`, and `Council of Students & Activities (CSA)` with zero context on actual responsibilities, events organized, or software shipped.
- **Research & Learning Journey:** Absent from the site beyond the single motto quote. No technical notes, learning log, or research exploration is surfaced.

### 2.4 Copy & Positioning Nuances
- **Geographic Narrowing:** [`index.html`](file:///home/hrittik702/Desktop/Portfolio/index.html#L11) (`"full-stack developer in Gorakhpur"`) and [`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L7) (`"Gorakhpur, India"`) anchor location strictly to Gorakhpur while studying in Ambedkar Nagar and seeking internships/full-stack roles—without stating openness to remote or relocation across India.
- **Education Ambiguity:** `7.68 CGPA` omits the scale (`/ 10`), and `Sep 2024 - Sep 2028` alongside the résumé's *"3rd-year"* claim (given current date December 2026, a Sep 2024 intake is in 2nd/3rd year depending on semester calendar) benefits from explicit graduation expectation (`Expected 2028`) and university affiliation (`AKTU`).
- **Contact Friction:** Only `mailto:` is offered; desktop users with webmail defaults (or mobile browsers without configured mail apps) cannot copy `mmhrittik@gmail.com` in one click.
