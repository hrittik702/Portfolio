# Phase 1 — Executive Summary: Product Strategy & Experience Architecture

- **Phase:** Phase 1 (Requirements, Product Strategy & Experience Architecture — Planning Only)
- **Date:** 2026-12-03
- **Baseline Checkpoint:** `main` @ `4edf2b7` ([`docs/phases/phase-00/11-final-closure.md`](file:///home/hrittik702/Desktop/Portfolio/docs/phases/phase-00/11-final-closure.md))
- **Codebase Status:** Unmodified (`0` source, asset, dependency, or CSS changes made during Phase 1)

---

## 1. Purpose & Strategic Shift

Phase 1 translates the verified findings from [`docs/audit/`](file:///home/hrittik702/Desktop/Portfolio/docs/audit/00-executive-summary.md) and the clean baseline established in [`docs/phases/phase-00/`](file:///home/hrittik702/Desktop/Portfolio/docs/phases/phase-00/00-executive-summary.md) into a complete product, content, design, and technical specification for Hrittik Maurya's next-generation portfolio.

The portfolio evolves from a **single-page static summary** into a **prerendered hybrid multi-page engineering portfolio** that serves fast executive scanning on `/` while providing deep engineering case studies (`/projects/:slug`), structured ML/time-series research presentation (`/research/:slug`), C++/DSA problem-solving proof (`/about`), and an inline + downloadable résumé (`/resume`).

---

## 2. Approved Foundations vs. Proposed Decisions

### Locked Owner Requirements
- **Identity:** Full-Stack Developer (bridging React/Node/SQL-NoSQL web systems, C++ & DSA fundamentals, and ML/CNN/Transformer time-series research).
- **Architecture:** Hybrid multi-page website built on **React 19**, **Vite 8**, **Tailwind CSS v4**, and **build-time SSR prerendering**.
- **Experience & Theme:** Modern technical aesthetic with creative, purposeful advanced animations and mandatory **Light + Dark** themes.
- **Primary Audiences:** Technical recruiters, hiring managers, software engineers, open-source collaborators, and research collaborators.

### Key Architectural Proposals (Subject to Owner Approval)
1. **8-Route Sitemap:** `/`, `/projects`, `/projects/:slug`, `/research`, `/research/:slug`, `/about`, `/resume`, and prerendered `/404` (`dist/404.html`).
2. **Multi-Route SSR Build Pipeline:** Evolve [`prerender.js`](file:///home/hrittik702/Desktop/Portfolio/prerender.js) using `vite build --ssr` (`src/entry-server.jsx`), switch [`vite.config.js`](file:///home/hrittik702/Desktop/Portfolio/vite.config.js) from `base: "./"` to `base: "/"`, inject per-route SEO/Open Graph/JSON-LD metadata into `<head>`, and generate `sitemap.xml` + `robots.txt` automatically.
3. **Typed Structured Content Model:** Store projects, research studies, profile, toolkit, and timeline data in JSDoc-typed ES modules (`src/content/*.js`) validated at build time—enabling bespoke interactive architecture diagrams and strict publication-clearance gates without client-side Markdown parser overhead.
4. **Zero-FOUC Token Theme System:** Semantic CSS custom properties (`:root` + `[data-theme="dark"]`) paired with Tailwind v4 `@custom-variant dark` and a tiny synchronous `<head>` theme-init script (`< 350 B`) outside `#root` for flash-free SSR hydration.
5. **Minimal, High-Craft Motion Stack:** Native CSS keyframes, Web Animations API, and browser **View Transitions API** as the baseline, optionally paired with tree-shaken `Motion` (`LazyMotion` `domAnimation`, `~15 kB` gzip) for layout/exit orchestration—explicitly avoiding GSAP, Lenis scroll-hijacking, and heavy WebGL/Three.js bundles.
6. **Three Visual Concept Candidates:** *Concept A (Editorial Blueprint — Recommended)*, *Concept B (Precision Systems Lab)*, and *Concept C (Kinetic Monograph)* prepared for Phase 4 selection.

---

## 3. Phase 1 Document Map

| File | Scope |
| --- | --- |
| [`01-professional-identity.md`](file:///home/hrittik702/Desktop/Portfolio/docs/phases/phase-01/01-professional-identity.md) | Positioning, messaging hierarchy, copy frameworks, cross-platform consistency |
| [`02-product-requirements.md`](file:///home/hrittik702/Desktop/Portfolio/docs/phases/phase-01/02-product-requirements.md) | Product vision, functional requirements, anti-goals, technical debt mapping (`TD-01`–`TD-21`) |
| [`03-audience-and-user-journeys.md`](file:///home/hrittik702/Desktop/Portfolio/docs/phases/phase-01/03-audience-and-user-journeys.md) | 5 target personas, credibility triggers, entry points, Mermaid journey flows |
| [`04-feature-scope-and-priorities.md`](file:///home/hrittik702/Desktop/Portfolio/docs/phases/phase-01/04-feature-scope-and-priorities.md) | MoSCoW prioritization (`Must`, `Should`, `Could`, `Not planned`) separating core vs. creative scope |
| [`05-information-architecture.md`](file:///home/hrittik702/Desktop/Portfolio/docs/phases/phase-01/05-information-architecture.md) | Route specifications, Mermaid sitemap, homepage section blueprint |
| [`06-project-and-research-content-model.md`](file:///home/hrittik702/Desktop/Portfolio/docs/phases/phase-01/06-project-and-research-content-model.md) | Case-study & research schemas, storage evaluation, Nexora Labs & research disclosure gates |
| [`07-design-direction.md`](file:///home/hrittik702/Desktop/Portfolio/docs/phases/phase-01/07-design-direction.md) | Design principles and 3 distinct visual concepts for Phase 4 selection |
| [`08-theme-and-motion-requirements.md`](file:///home/hrittik702/Desktop/Portfolio/docs/phases/phase-01/08-theme-and-motion-requirements.md) | Light/dark token architecture, zero-FOUC SSR rules, 14 interaction specs, library evaluation |
| [`09-proposed-technical-architecture.md`](file:///home/hrittik702/Desktop/Portfolio/docs/phases/phase-01/09-proposed-technical-architecture.md) | Routing comparison, multi-route `prerender.js` design, module layout, Mermaid architecture diagram |
| [`10-non-functional-requirements.md`](file:///home/hrittik702/Desktop/Portfolio/docs/phases/phase-01/10-non-functional-requirements.md) | Bundle/asset budgets, Core Web Vitals targets, WCAG 2.2 AA, SEO, security, reproducibility |
| [`11-content-dependencies-and-owner-decisions.md`](file:///home/hrittik702/Desktop/Portfolio/docs/phases/phase-01/11-content-dependencies-and-owner-decisions.md) | Consolidated checklist of missing content, privacy choices, and technical approvals |
| [`12-revised-development-roadmap.md`](file:///home/hrittik702/Desktop/Portfolio/docs/phases/phase-01/12-revised-development-roadmap.md) | Sequenced Phases 0–7 roadmap with subphases, risks, deliverables, and gates |
| [`13-acceptance-criteria-and-phase-02-handoff.md`](file:///home/hrittik702/Desktop/Portfolio/docs/phases/phase-01/13-acceptance-criteria-and-phase-02-handoff.md) | Phase 1 completion check, Phase 2 entry gate, and immediate engineering handoff |
