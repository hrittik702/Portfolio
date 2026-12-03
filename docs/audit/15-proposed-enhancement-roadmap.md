# 15 — Proposed Enhancement Roadmap

> **Status:** Proposal only — **do not execute without explicit owner approval.**
>
> Sequenced to eliminate immediate credibility, repository, and defect blockers before investing in structural expansion or visual redesign.

---

## Roadmap Overview

```mermaid
flowchart LR
    P0["Phase 0: Git & Repo Stabilization"] --> P1["Phase 1: Branding, Résumé & Content Alignment"]
    P1 --> P2["Phase 2: Architecture, CSS & Bug Fixes"]
    P2 --> P3["Phase 3: Case Studies, Experience & Research"]
    P2 --> P4["Phase 4: Performance, A11y & SEO Hardening"]
    P3 --> P5["Phase 5: Testing, CI/CD & Production Deployment"]
    P4 --> P5
```

---

## Phase 0 — Repository Stabilization & Critical Cleanup
- **Objective:** Eliminate the uncommitted mid-migration risk and strip `12.4 MB` of dead legacy media before any further work.
- **Dependencies:** None.
- **Scope:**
  - Verify whether any legacy images in root `Assets/` or `hero-bg - reverse.jpg` are still needed externally; archive externally or delete from repo.
  - Clean stale entries in [`.gitignore`](file:///home/hrittik702/Desktop/Portfolio/.gitignore) and remove obsolete [`.vscode/settings.json`](file:///home/hrittik702/Desktop/Portfolio/.vscode/settings.json) Live Server setting (or update for Vite).
  - Verify `npm run build` produces a clean `dist/` and commit the current baseline rewrite cleanly onto `main` (or a stabilization branch).
- **Deliverables:** Clean working tree (`git status` clean), single `public/Assets/` asset root, baseline commit history.
- **Acceptance Criteria:**
  - Zero unreferenced media files in the repository.
  - Fresh `git clone` + `npm ci` + `npm run build` succeeds identically with zero untracked build/source drift.

---

## Phase 1 — Résumé Alignment & Credibility Fixes (Highest Recruiting ROI)
- **Objective:** Ensure every claim, résumé file, skill pill, and external link tells a unified, verifiable story.
- **Dependencies:** Phase 0; owner-provided updated résumé PDF and active LeetCode handle confirmation.
- **Scope:**
  - Replace [`public/Assets/Hrittik_Maurya_Resume.pdf`](file:///home/hrittik702/Desktop/Portfolio/public/Assets/Hrittik_Maurya_Resume.pdf) with an updated full-stack résumé covering `Connect-Karo`, `Shelfwise`, `Stayly`, React/Node/Express/MySQL/MongoDB/Firebase, and redacted direct mobile phone number for public web hosting.
  - Reconcile [`src/Toolkit.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Toolkit.jsx) with [`projects.js`](file:///home/hrittik702/Desktop/Portfolio/projects.js) (include `Firebase`, `Firestore`, `EJS`; validate or contextualize `Docker` and `Bootstrap`).
  - Verify active URLs for LeetCode (`hrittik702` vs `hrittik_india`), GitHub repos, LinkedIn, and `connect-karo-xi.vercel.app`.
  - Clarify Education metadata (`CGPA 7.68 / 10`, `AKTU` affiliation, `Expected 2028`) and broaden location framing for remote/India-wide opportunities.
- **Deliverables:** Synchronized PDF résumé, accurate toolkit list, verified profile links.
- **Acceptance Criteria:**
  - 100% alignment between Hero, About, Toolkit, Projects, and downloaded PDF résumé.
  - All external profile/project URLs return HTTP `200`.

---

## Phase 2 — Architecture, Styling Refactor & Defect Resolution
- **Objective:** Resolve confirmed UI/CSS/hydration defects and choose the long-term frontend architecture.
- **Dependencies:** Phase 0 + Owner approval on architectural direction (keep React for rich interactive pages vs. simplify to minimal-JS static site).
- **Scope:**
  - Refactor [`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx) into single-responsibility modules and move structured content (`projects`, `skills`, `education`, `profile`) into `src/data/`.
  - Untangle [`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css): either standardize on layered Tailwind v4 + semantic CSS tokens OR remove unused Tailwind dependencies and maintain a single deduplicated, tokenized stylesheet.
  - Fix confirmed bugs: `.entered` opacity dip flicker, mobile nav post-hydration layout collapse, unified responsive breakpoints (`768px` / `48rem`), `h1` mobile min sizing (`<= 375px` safe), `footer .label` token color, dead `.timeline-dot` removal, `ErrorBoundary` + `<StrictMode>` (if keeping React), and hardened [`prerender.js`](file:///home/hrittik702/Desktop/Portfolio/prerender.js).
- **Deliverables:** Clean modular `src/` layout, refactored CSS token system, zero known visual/animation regressions.
- **Acceptance Criteria:**
  - Zero duplicate/dead CSS rules or Tailwind cascade conflicts.
  - Mobile (`375px`), tablet (`768px`), and desktop (`1440px`) layouts render with `0px` horizontal overflow and zero hydration warnings in headless browser verification.

---

## Phase 3 — Project Case Studies, Experience, DSA & Research Content
- **Objective:** Transform static project cards into compelling proof of full-stack and algorithmic engineering skill.
- **Dependencies:** Phase 1 & Phase 2.
- **Scope:**
  - Capture clean, authentic screenshots (and optional short demo recordings) for `Connect-Karo` (replacing `"The future of"` / fake FAANG profiles), `Shelfwise`, and `Stayly`.
  - Build structured **Case Study views/modals** per project detailing problem, architecture/data schema, engineering trade-offs, challenges, individual role, and current status.
  - Add an **Experience & Club Engineering** section (`SDC`, `E-Cell REC ABN` concrete contributions), a **C++ & DSA Highlights** showcase (problem breakdowns/patterns from `LeetCode-DSA`), and a **Learning & Research Notes** section.
  - Add copy-to-clipboard email action alongside `mailto:` (and optional verified contact form if desired).
  - Optional: theme toggle (`light` / `dark`) built cleanly on refactored CSS tokens.
- **Deliverables:** Complete content sections, authentic project visuals, detailed engineering case studies.
- **Acceptance Criteria:**
  - Every featured project documents problem, stack, architecture, challenges, and visual evidence.
  - Portfolio clearly communicates full-stack engineering, C++/DSA rigor, experience, and continuous learning.

---

## Phase 4 — Performance, Accessibility, SEO & Security Hardening
- **Objective:** Bring runtime speed, discoverability, WCAG compliance, and edge security to production engineering standards.
- **Dependencies:** Phase 2 & Phase 3.
- **Scope:**
  - **Performance:** Replace `193,922 B` `linux-original.svg` (`< 2 KB`), replace unreadable `30px` wordmark SVGs with clean icons, move portrait `<link rel="preload">` into `<head>`, add explicit `width`/`height` on all images, and add resilient fallback/matching theme for GitHub activity widgets.
  - **Accessibility:** Update skip link to `<main id="main-content">` with focus padding, raise mobile `.menu-toggle` border contrast (`>= 3:1`), clarify external `↗` links for screen readers, verify keyboard + screen-reader flow.
  - **SEO:** Add Open Graph (`og:*`), Twitter Card tags, `og-image` social card, `<link rel="canonical">`, `robots.txt`, `sitemap.xml`, `Person` JSON-LD, and PNG/Apple touch favicons.
  - **Security:** Add `vercel.json` (or host config) with `CSP`, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, and static asset `Cache-Control` headers.
- **Deliverables:** Audited Lighthouse/Core Web Vitals report, verified WCAG AA compliance, rich social link previews.
- **Acceptance Criteria:**
  - Measured Lighthouse Performance, Accessibility, Best Practices, and SEO scores verified `>= 95` in headless Chromium.
  - Zero console errors, zero hydration mismatches, and `CLS < 0.05` across desktop and mobile.

---

## Phase 5 — Testing, CI/CD, Production Deployment & Maintenance
- **Objective:** Establish reproducible quality gates so future edits never break builds, links, or accessibility.
- **Dependencies:** Phase 2 & Phase 4.
- **Scope:**
  - Add ESLint, Prettier, TypeScript `checkJs` (or `.tsx`), and automated Vitest/Playwright smoke tests (mobile menu keyboard navigation, no horizontal overflow, no broken images/links, prerender HTML assertion).
  - Configure `.nvmrc` / `package.json` `"engines"` and GitHub Actions workflow running lint, typecheck, build, and automated checks on every commit/PR.
  - Document architecture, data authoring workflow (`src/data/`), and deployment steps in `README.md`.
  - Deploy cleanly from `main` to Vercel (or chosen host) and verify live URL, headers, social cards, and downloads.
- **Deliverables:** Passing CI pipeline, `README.md`, verified production deployment.
- **Acceptance Criteria:**
  - CI passes green on `main`; production URL passes end-to-end link, header, and Core Web Vitals checks.
