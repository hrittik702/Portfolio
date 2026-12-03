# 12 — Revised Development Roadmap (Phases 0–7)

> **Reconciliation Note:** Supersedes the initial single-page roadmap in [`docs/audit/15-proposed-enhancement-roadmap.md`](file:///home/hrittik702/Desktop/Portfolio/docs/audit/15-proposed-enhancement-roadmap.md) to reflect the owner-approved **hybrid multi-page architecture**, **dedicated research system**, **mandatory Light/Dark themes**, and **advanced purposeful motion**—retaining the 8-phase structure (`Phase 0` through `Phase 7`). **Proposal only — do not execute future phases without approval.**

```mermaid
flowchart LR
    P0["Phase 0: Stabilization (Completed)"] --> P1["Phase 1: Strategy & Architecture (Current)"]
    P1 --> P2["Phase 2: Technical Foundation"]
    P2 --> P3["Phase 3: Content & IA Authoring"]
    P2 --> P4["Phase 4: Visual & Motion Design System"]
    P3 --> P5["Phase 5: Multi-Page Implementation"]
    P4 --> P5
    P5 --> P6["Phase 6: Optimization & QA"]
    P6 --> P7["Phase 7: Production Release"]
```

---

## Phase 0 — Repository Stabilization & Baseline *(Completed)*
- **Status:** Closed at `4edf2b7` ([`docs/phases/phase-00/11-final-closure.md`](file:///home/hrittik702/Desktop/Portfolio/docs/phases/phase-00/11-final-closure.md)). Clean 4-commit local history, `-12.09 MB` legacy assets archived/removed, reproducible `HEAD` snapshot build verified.

---

## Phase 1 — Requirements, Product Strategy & Experience Architecture *(Current Phase)*
- **Objective:** Lock product vision, positioning, multi-page IA, content schemas, visual/motion direction, budgets, and technical debt mapping before touching code.
- **Deliverables:** `14` planning documents in `docs/phases/phase-01/`.
- **Owner Approval Gate to Exit:** Decisions `D-01`–`D-03` (`11-content-dependencies-and-owner-decisions.md`) + approval to commit Phase 1 docs and begin Phase 2.

---

## Phase 2 — Technical Foundation (Subphases `2A`–`2C`)
- **Objective:** Upgrade the single-page build into a type-checked, multi-route SSR-prerendered, dual-theme application shell without redesigning visual aesthetics yet.
- **Scope & Subphases:**
  - **`2A` — Code Quality & CSS Scoping Plumbing:** Add ESLint, Prettier, `jsconfig.json` (`tsc --checkJs --noEmit`), `.nvmrc` / `package.json` `"engines"`, `<StrictMode>`, route `ErrorBoundary` (`TD-17`), and scope Tailwind v4 `@source` in `src/` to eliminate `docs/` CSS leakage (`TD-21`).
  - **`2B` — Multi-Route Router & SSR Prerender Engine:** Switch `vite.config.js` to `base: "/"` and normalize `/Assets/...` (`TD-19`); integrate approved router (`wouter` or `react-router`); replace `vite.createServer` in `prerender.js` with `vite build --ssr src/entry-server.jsx`, per-route `<head>`/OG/canonical/JSON-LD/preload injection (`TD-09`, `TD-11`, `TD-15`), `dist/404.html`, `sitemap.xml`, and `robots.txt`.
  - **`2C` — Zero-FOUC Theme Engine & Accessible Shell Skeleton:** Implement `<head>` theme boot script + `ThemeProvider` (`light`/`dark`/`system`), fix mobile header hydration CLS (`TD-08`) and skip-link target `#main-content` (`TD-14`), and scaffold placeholder route views (`/`, `/projects`, `/projects/:slug`, `/research`, `/research/:slug`, `/about`, `/resume`, `404`).
- **Dependencies:** Phase 1 sign-off + Decisions `D-01` (router), `D-02` (motion lib), `D-03` (domain).
- **Deliverables:** Multi-route prerendering build, theme infrastructure, lint/typecheck scripts, route skeletons.
- **Acceptance Criteria:** `npm run lint`, `npm run typecheck`, and `npm run build` pass with `0` errors; every static route produces valid `dist/<route>/index.html` + `dist/404.html` + `sitemap.xml`; zero `docs/` Tailwind classes leak into CSS; zero theme flash on load.
- **Technical Risks:** Hydration mismatch if theme UI depends on `window` during render (mitigated via CSS `[data-theme]` icon toggling).
- **Owner Approval Requirement:** Review Phase 2 foundation checkpoint before Phase 3/4.

---

## Phase 3 — Content & Information Architecture (Subphases `3A`–`3C`)
- **Objective:** Populate verified, schema-validated engineering, research, DSA, and résumé data across the new content layer.
- **Scope & Subphases:**
  - **`3A` — Schema Validation & Core Profile Data:** Create `src/content/` modules + `scripts/validate-content.js`; sync `toolkit.js` (`TD-10`), verified LeetCode/social links (`TD-13`), education/club roles (`TD-16`), and curated `LeetCode-DSA` highlights.
  - **`3B` — Project Case-Study Authoring & Visual Assets:** Author full `Connect-Karo`, `Shelfwise`, and `Stayly` case studies (plus `Nexora Labs` if verified/approved); process clean WebP screenshots (`<= 120 kB`, explicit dimensions, `TD-06`) and structured architecture node/edge definitions.
  - **`3C` — Research Study & Synchronized Résumé:** Author disclosure-cleared Air Pollution Time-Series Imputation study (`ML`/`CNN`/`Transformer`) and integrate updated Full-Stack PDF + web `/resume` data (`TD-01`, `TD-18`).
- **Dependencies:** Phase 2 (`2A`–`2B`) + Owner Content Inputs `C-01`–`C-12`.
- **Deliverables:** Validated `src/content/*` datasets, optimized `public/Assets/` screenshots & résumé PDF.
- **Acceptance Criteria:** `validate-content.js` passes `100%` schema, link-format, image-existence, and disclosure-flag checks; `/resume` and PDF match `100%`.
- **Technical Risks:** Content bottlenecks on screenshots or research clearance (mitigated by `status` and `disclosureLevel` schema flags allowing safe progressive publishing).
- **Owner Approval Requirement:** Explicit factual & confidentiality sign-off on all project, résumé, and research copy.

---

## Phase 4 — Visual Design System & Motion Primitives (Subphases `4A`–`4C`)
- **Objective:** Translate the selected visual concept from [`07-design-direction.md`](file:///home/hrittik702/Desktop/Portfolio/docs/phases/phase-01/07-design-direction.md) into tokenized Light/Dark styles, reusable UI primitives, and accessible motion building blocks.
- **Scope & Subphases:**
  - **`4A` — Token System & Typography:** Implement semantic Light/Dark tokens (`tokens.css` + Tailwind v4 `@theme`), remove legacy duplicate/unlayered CSS (`TD-07`), configure subsetted WOFF2 or calibrated font stack (`TD-20`), and enforce WCAG 2.2 AA contrast in both modes.
  - **`4B` — Core UI & Diagram Primitives:** Build `SurfaceCard`, `Button`, `Badge`, `FilterPill`, `SectionHeading`, `CopyEmailButton`, crisp `<= 5 kB` toolkit icons (replacing `193.9 kB` `linux-original.svg`, `TD-04`), and theme-adaptive SVG diagram primitives.
  - **`4C` — Motion & View-Transition Primitives:** Build `RevealOnScroll` (fixing backward flash `TD-05`), `ViewTransitionLink`, card spotlight wrapper (`pointer: fine`), and `prefers-reduced-motion` hooks/fallbacks.
- **Dependencies:** Phase 2 + Owner Decision `D-04` (selected visual concept).
- **Deliverables:** Tokenized stylesheet, component library under `src/components/`, optimized icon set.
- **Acceptance Criteria:** Compiled CSS `<= 12 kB` gzip; all token pairs pass WCAG 2.2 AA contrast mathematically; every icon `<= 5 kB`; reduced-motion mode verified static.
- **Technical Risks:** Over-animating surfaces hurting INP (mitigated by restricting continuous transitions to `transform`/`opacity`).
- **Owner Approval Requirement:** Visual & theme sign-off on core primitives before full page assembly.

---

## Phase 5 — Portfolio Implementation (Subphases `5A`–`5D`)
- **Objective:** Assemble all 8 routes, interactive diagrams, and creative enhancements atop Phase 3 content and Phase 4 design primitives.
- **Scope & Subphases:**
  - **`5A` — Global Chrome & Homepage (`/`):** Header, mobile drawer, Hero, Featured Projects, Capabilities/DSA bento, Research spotlight, Timeline teaser, Contact footer with copy-email toast.
  - **`5B` — Projects Catalog (`/projects`) & Case Studies (`/projects/:slug`):** Filterable grid, interactive system architecture diagrams, trade-off tables, media gallery, adjacent project nav.
  - **`5C` — Research Experience (`/research`, `/research/:slug`):** Research overview, interactive ML/CNN/Transformer imputation pipeline inspector, methodology & attribution blocks.
  - **`5D` — `/about`, `/resume`, `404` & Non-Blocking Creative Extras:** Extended bio, C++/DSA showcase, resilient GitHub activity snapshot (`TD-13`), print-styled `/resume`, `404` view, plus optional lazy-loaded `⌘K` Command Palette / 2D signal canvas (`Could have`).
- **Dependencies:** Phases 3 & 4.
- **Deliverables:** Complete multi-page portfolio application.
- **Acceptance Criteria:** All routes prerender cleanly and function with and without JS; mobile (`320px+`), tablet (`768px`), and desktop (`1440px`) render with `0px` horizontal overflow.
- **Technical Risks:** Initial JS bundle creeping past `95 kB` gzip (mitigated by `React.lazy` splitting on secondary interactive views).
- **Owner Approval Requirement:** Full interactive walkthrough review across Light/Dark themes.

---

## Phase 6 — Optimization & Quality Assurance (Subphases `6A`–`6C`)
- **Objective:** Prove non-functional compliance across performance, accessibility, responsiveness, and automated testing.
- **Scope & Subphases:**
  - **`6A` — Performance & SEO Audit:** Bundle/chunk trimming, image `srcset`/preload tuning, Open Graph preview card generation (`1200x630`), JSON-LD & sitemap validation.
  - **`6B` — WCAG 2.2 AA & Cross-Device Verification:** Keyboard tab-order audit, `2.4.11` sticky-header focus check, `2.5.8` target sizes, `200%` text zoom, reduced-motion & no-JS checks, live browser Core Web Vitals / Lighthouse verification.
  - **`6C` — Automated Test Suite & CI:** Vitest unit/content/SSR tests, Playwright E2E smoke + axe accessibility checks, and `.github/workflows/ci.yml` (`TD-11`, `TD-17`).
- **Dependencies:** Phase 5 (+ browser runtime access locally or in CI).
- **Deliverables:** Passing test suite, CI workflow, verified Lighthouse/CWV audit report, updated `README.md`.
- **Acceptance Criteria:** Budgets in `10-non-functional-requirements.md` met (`JS <= 95 kB` gzip, `CSS <= 12 kB` gzip, `CLS <= 0.02`, Lighthouse `>= 95` Perf / `100` A11y, Best Practices, SEO); CI green.
- **Technical Risks:** Sandbox browser limitations (mitigated by running Playwright/Lighthouse in GitHub Actions CI and/or owner local browser).
- **Owner Approval Requirement:** Release-readiness sign-off on QA report.

---

## Phase 7 — Production Release & Post-Launch Governance (Subphases `7A`–`7B`)
- **Objective:** Deploy safely with production security/caching headers and verify live discoverability.
- **Scope & Subphases:**
  - **`7A` — Hosting & Security Configuration:** Add `vercel.json` specifying `npm run build`, immutable `/assets/*` caching, revalidation headers for HTML/PDF, and `CSP` / `X-Content-Type-Options` / `Referrer-Policy` / `X-Frame-Options` / `Permissions-Policy` (`TD-11`, `TD-18`); deploy staging preview.
  - **`7B` — Production Cutover & Verification:** Push approved `main` to `origin/main`, verify live URLs, HTTP `404` status on unknown paths, LinkedIn/GitHub Open Graph card previews, PDF download, and search console `sitemap.xml` readiness.
- **Dependencies:** Phase 6 sign-off + explicit owner push/deploy authorization.
- **Deliverables:** Live production deployment, verified security/social report, maintenance runbook for adding future projects/research papers.
- **Acceptance Criteria:** All production routes return `200` (`404` on invalid paths), `A` rating security headers, rich social cards verified, zero broken external/internal links.
- **Owner Approval Requirement:** Explicit authorization before `git push` and production deployment.
