# 11 — Content Dependencies and Consolidated Owner Checklist

> **Non-Fabrication Rule:** None of the items below may be guessed, invented, or published without explicit owner input. Items are grouped by the phase they unblock.

---

## 1. Technical Architecture Approvals (Required Before Phase 2 Starts)

- [ ] **D-01 — Router Selection:** Approve **`wouter` (`~2.1 kB` gzip)** *(Recommended)* vs. **`react-router` v7 (`~15–20 kB` gzip)** vs. **zero-dependency custom History router**.
- [ ] **D-02 — Animation Library Scope:** Approve **Native CSS + WAAPI + View Transitions API** alone vs. adding **`motion` (`LazyMotion` `domAnimation`, `~15 kB` gzip)** for filter-grid FLIP layouts and modal exit transitions.
- [ ] **D-03 — Canonical Production Domain:** Confirm primary URL (e.g., `https://portfolio-hrittik.vercel.app` or a custom domain) for `<link rel="canonical">`, Open Graph URLs, and `sitemap.xml`.
- [ ] **D-04 — Visual Concept Selection (Required Before Phase 4):** Select **Concept A: Editorial Blueprint** *(Recommended)*, **Concept B: Precision Systems Lab**, **Concept C: Kinetic Signal Monograph**, or a specific hybrid (`07-design-direction.md`).

---

## 2. Identity, Résumé, Privacy & Profile Checklist (Required Before Phase 3)

- [ ] **C-01 — Updated Full-Stack Résumé PDF (`TD-01`):** Provide updated 1-page PDF reflecting Full-Stack Developer identity, `Connect-Karo`, `Shelfwise`, `Stayly` (plus any approved additions), current full-stack toolkit, and education.
- [ ] **C-02 — Public PII & Contact Preferences (`TD-18`):**
  - Confirm whether to **redact your mobile phone number** from both the web `/resume` page and public PDF (keeping `mmhrittik@gmail.com` + LinkedIn).
  - Confirm geographic/availability wording (e.g., *"Gorakhpur / Uttar Pradesh, India · Open to Remote & India-wide Full-Stack Internships & Roles"*).
  - Confirm whether `Copy Email` + `mailto:` + LinkedIn is sufficient or if a static form endpoint (e.g., Web3Forms/Formspree) is desired.
- [ ] **C-03 — Verified Social & Coding Handles (`TD-13`):**
  - Confirm active **LeetCode URL**: `https://leetcode.com/u/hrittik702/` vs. `https://leetcode.com/u/hrittik_india/`.
  - Confirm any additional public profiles (X/Twitter, Google Scholar/ORCID if applicable, or keep strictly GitHub + LinkedIn + LeetCode).
- [ ] **C-04 — Biography, Education & Experience Details (`TD-16`):**
  - Confirm exact CGPA display (`7.68 / 10.0` + current semester) and university display (`Rajkiya Engineering College, Ambedkar Nagar — Affiliated to AKTU, Lucknow`, `2024–2028`).
  - Provide 1–3 bullet points each on concrete roles, projects, or events in **Software Development Club (SDC)**, **E-Cell REC ABN**, and **CSA** (or state if membership-only).
  - Share any internships, freelance work, hackathons, or open-source PRs to feature (or confirm campus/personal projects + research are the sole experience items).
  - Share 3–5 favorite problem categories or representative C++ write-ups from `hrittik702/LeetCode-DSA` to highlight on `/` and `/about`.
- [ ] **C-05 — Technology Toolkit Verification (`TD-10`):**
  - Approve adding `Firebase Auth`, `Firestore`, and `EJS` (used in current projects).
  - Confirm whether **`Docker`** and **`Bootstrap`** should remain (and where Docker was used) or be removed.
  - Confirm whether research tools (`Python`, `PyTorch` / `TensorFlow`, `Scikit-learn`, `NumPy` / `Pandas`) should appear in a dedicated *ML & Research* toolkit group.

---

## 3. Project Case-Study Content Intake (Required Before Phase 3B)

For each of **`Connect-Karo`**, **`Shelfwise`**, and **`Stayly`**:
- [ ] **C-06 — Scope & Role:** Solo project or team project? (If team: team size and your exact ownership.) Timeframe/semester built?
- [ ] **C-07 — Engineering Depth:**
  - Key architectural structure (e.g., Firestore collections & role verification flow for *Connect-Karo*; MySQL tables/relations & fine calculation logic for *Shelfwise*; Mongoose schemas, auth/session middleware & route structure for *Stayly*).
  - 1–2 real technical challenges encountered and how you solved them.
  - Key engineering decisions/trade-offs (e.g., why Firebase vs Express/SQL; why EJS server rendering vs SPA).
- [ ] **C-08 — Visuals & Live Links (`TD-06`):**
  - Clean replacement screenshot(s) for *Connect-Karo* (complete hero text + authentic non-FAANG sample directory/workflow screens).
  - 1–3 real screenshots (or short screen-recorded demo clip) for *Shelfwise* and *Stayly*.
  - Confirm whether *Shelfwise* or *Stayly* have live URLs or remain `Source Code + Case Study` only.
- [ ] **C-09 — Candidate Addition (`Nexora Labs` & Any Other Projects):**
  - Confirm what **Nexora Labs** is (product, team venture, client platform, or lab project), its current status, tech stack, repository/live URL, your individual role, and whether it is cleared for public portfolio case-study inclusion.

---

## 4. Research Publication & Confidentiality Clearance (Required Before Phase 3C)

For the **Air Pollution Time-Series Data-Imputation Research**:
- [ ] **C-10 — Approved Title & Status:** Working public title and exact status label (`Ongoing Undergraduate Research`, `Manuscript in Preparation`, etc.).
- [ ] **C-11 — Disclosure Level:** Confirm whether `/research/:slug` should present **`overview-only`** or **`methodology-approved`** (problem formulation, missingness types, high-level ML / CNN / Transformer comparison pipeline, and metric definitions like MAE/RMSE **without** unpublished quantitative results tables).
- [ ] **C-12 — Datasets, Team & Advisor Attribution:**
  - Confirm whether specific dataset names (e.g., CPCB / public air-quality stations) may be named publicly.
  - Confirm your exact individual contribution vs. team scope, and whether co-researchers or faculty advisors should be named or kept anonymized until publication.
  - Confirm that no proprietary code or restricted dataset samples are linked.
