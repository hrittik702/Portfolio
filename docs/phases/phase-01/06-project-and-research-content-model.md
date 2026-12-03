# 06 — Project and Research Content Model

> **Integrity Rule:** Schemas below are specifications for Phase 3 authoring—**not** implemented in Phase 1. No project metrics, Nexora Labs details, or unpublished research outcomes may be populated without explicit owner verification.

---

## 1. Content Storage Evaluation: Static JS vs. JSON vs. Markdown

| Model | Advantages | Trade-offs | Fit for This Portfolio |
| --- | --- | --- | --- |
| **1. JSDoc-Typed Static JS Modules (`src/content/*.js`) — Recommended** | Zero parser dependencies (`0 B` client runtime); native ES imports in both Vite client & `prerender.js`; supports structured architecture graphs, decision matrices, and `tsc --checkJs` + build-time schema validation | Long prose requires template literals or array paragraphs | **Best fit** for `3–8` structured engineering case studies and `1–3` research studies where interactive diagrams and structured metadata matter more than long essays. |
| **2. Pure JSON (`src/content/*.json`)** | Strict serializability; easy external tooling | No comments, awkward multi-line strings, verbose escaping | Good for machine snapshots (e.g., optional cached GitHub metadata), weaker for case-study authoring. |
| **3. Markdown / MDX (`src/content/*.md`)** | Comfortable for long-form blog prose | Requires build-time Unified/Remark/MDX plugins (`new devDependencies`); harder to enforce structured fields (trade-off matrices, diagram nodes) without MDX complexity | **Defer** unless a long-form `/writing` blog is added in a future release. |

---

## 2. Reusable Project Case-Study Schema (Design Specification)

```js
/**
 * @typedef {Object} ProjectCaseStudy
 * @property {string} slug                  // URL slug, e.g. "connect-karo"
 * @property {string} title                 // Display title
 * @property {string} category              // e.g. "Campus Networking Platform"
 * @property {string} tagline               // 1-sentence card summary (<= 160 chars)
 * @property {'live'|'source-only'|'in-progress'|'archived'} status
 * @property {boolean} featured             // Explicit flag replacing fragile :first-child CSS
 * @property {number} order                 // Deterministic display order
 * @property {string} role                  // Solo developer vs specific team contribution
 * @property {string} timeframe             // Verified date/semester (owner input)
 * @property {string} problemStatement      // Real user/operational problem
 * @property {string} motivation            // Why this project was built
 * @property {string} proposedSolution      // Architectural & product solution overview
 * @property {Object} stack                 // Grouped: { frontend, backend, database, auth, tools }
 * @property {Object} architecture          // { summary, nodes[], edges[], dataModelNotes[] }
 * @property {Array<{title: string, detail: string}>} features
 * @property {Array<{decision: string, rationale: string, tradeOff: string}>} engineeringDecisions
 * @property {Array<{challenge: string, resolution: string}>} technicalChallenges
 * @property {string[]} verifiedResults     // Strictly verified facts/outcomes (optional; [] if none)
 * @property {string[]} futureImprovements  // Honest engineering next steps
 * @property {Array<{src: string, alt: string, width: number, height: number, caption: string, theme?: 'light'|'dark'|'any'}>} media
 * @property {{live?: string, repository: string, demoVideo?: string}} links
 */
```

### Initial Project Inventory Plan
1. **Verified Starter Inventory (Migrate from [`projects.js`](file:///home/hrittik702/Desktop/Portfolio/projects.js)):**
   - `connect-karo` (*Connect-Karo* — React, Firebase Auth, Firestore, Tailwind CSS) -> Needs clean screenshot re-capture (`TD-06`) and case-study details.
   - `shelfwise` (*Shelfwise* — Node.js, Express, MySQL, EJS) -> Needs real UI screenshots/ER schema diagram and deployment/walkthrough status.
   - `stayly` (*Stayly* — Express, MongoDB, Mongoose, EJS) -> Needs real UI screenshots/MVC route diagram and deployment/walkthrough status.
2. **Candidate Expansion — `Nexora Labs` (Gated on Owner Verification):**
   - Currently **zero references** to *Nexora Labs* exist in the repository.
   - **Inclusion Gate:** Include under `/projects` (or Experience, if an organization/venture rather than a single codebase) **only after** owner confirms: *(a)* exact nature & current status, *(b)* problem & target users, *(c)* verified tech stack & architecture, *(d)* Hrittik's individual ownership/role, and *(e)* public repository/live URL and approved screenshots.
3. **Algorithmic Repository (`LeetCode-DSA`):**
   - Present primarily in the dedicated **C++ & Algorithmic Problem-Solving** showcase on `/` and `/about` rather than disguising a solution repository as a web product card.

---

## 3. Dedicated Research Presentation Schema & Governance

Designed specifically to represent ongoing **air pollution time-series data-imputation research** (`Machine Learning`, `CNNs`, `Transformers`) without risking premature disclosure or academic misrepresentation:

```js
/**
 * @typedef {Object} ResearchStudy
 * @property {string} slug                  // e.g. "air-pollution-timeseries-imputation"
 * @property {string} title                 // Approved working title
 * @property {'ongoing'|'under-review'|'preprint'|'published'} status
 * @property {'overview-only'|'methodology-approved'|'public-results'} disclosureLevel
 * @property {string} domain                // e.g. "Environmental Time-Series & Deep Learning"
 * @property {string} researchObjective     // High-level goal
 * @property {string} problemStatement      // e.g. Sensor dropouts, burst/random missingness in air-quality telemetry
 * @property {string} background            // Why naive interpolation fails on non-stationary pollutant series
 * @property {Object} methodology           // { preprocessing[], modelFamilies: ['ML Baselines', 'CNNs', 'Transformers'], pipelineSteps[] }
 * @property {Object} architectureDiagram   // High-level approved conceptual pipeline (nodes/edges)
 * @property {Array<{name: string, scope: string, isPublic: boolean}>} datasets
 * @property {Array<{metric: string, purpose: string}>} evaluationMetrics // e.g. MAE, RMSE, R² definitions (values omitted unless public-results)
 * @property {string[]} verifiedFindings    // Empty [] while disclosureLevel !== 'public-results' unless explicitly cleared
 * @property {string[]} limitations         // Honest technical constraints & assumptions
 * @property {Object} contributions         // { individualRole: string, collaborationContext: string, acknowledgments?: string }
 * @property {Array<{citation: string, url?: string}>} publications // Empty [] until published/preprinted
 */
```

### Mandatory Pre-Publication Clearance Rules
Before any `/research/:slug` text is committed in Phase 3, explicit owner sign-off is required on:
1. **Team & Faculty Attribution:** Whether co-authors, faculty advisors, or lab/institution names at REC Ambedkar Nagar (or partner institutions) should be named or kept generic.
2. **Dataset Provenance:** Whether specific monitoring station datasets (e.g., public CPCB feeds vs. restricted datasets) may be named.
3. **Quantitative Results Lock:** Keep `verifiedFindings` qualitative/methodological (`disclosureLevel: 'methodology-approved'`) and omit unpublished benchmark numbers, loss curves, or novel hyperparameter configurations that could jeopardize future peer-reviewed submission.
4. **Code Repository Visibility:** Do not link a research repository unless confirmed public and cleared by all collaborators.
