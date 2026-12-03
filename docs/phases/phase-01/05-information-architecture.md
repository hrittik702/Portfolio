# 05 — Website Information Architecture & Homepage Blueprint

## 1. Hybrid Multi-Page Sitemap

```mermaid
flowchart TD
    Root["/ — Homepage (Concise Identity & Curated Highlights)"]

    Root --> Projects["/projects — Full-Stack & Engineering Catalog"]
    Root --> Research["/research — ML & Time-Series Research Overview"]
    Root --> About["/about — Engineering Story, C++/DSA & Timeline"]
    Root --> Resume["/resume — Inline Web Résumé & PDF Download"]

    Projects --> P1["/projects/connect-karo — Case Study"]
    Projects --> P2["/projects/shelfwise — Case Study"]
    Projects --> P3["/projects/stayly — Case Study"]
    Projects --> PN["/projects/:slug — Future Verified Builds (e.g. Nexora Labs)"]

    Research --> R1["/research/air-pollution-imputation — Ongoing Research Study"]
    Research --> RN["/research/:slug — Future Studies / Technical Explorations"]

    NotFound["/404 (dist/404.html) — Custom Recovery Page"] -.-> Root
    NotFound -.-> Projects
    NotFound -.-> Resume
```

### Evaluation of Additional Candidate Routes
- **Dedicated `/contact`:** *Rejected.* Global footer + header/hero CTAs + one-click email copy provide faster access from every page without an extra navigation hop.
- **Dedicated `/dsa` or `/skills`:** *Rejected.* Standalone skill pages encourage shallow icon walls; technical capabilities carry far stronger proof when embedded in `/` (summary), `/about` (C++ algorithmic approach & `LeetCode-DSA` highlights), and `/projects/:slug` (applied stack).
- **Dedicated `/blog`:** *Deferred.* Until 3+ standalone essays exist, technical write-ups live cleanly within `/research` or `/about` without risking an empty archive.

---

## 2. Route-by-Route Specifications

| Route | Primary Audience | Purpose & Required Content | Major Components | SEO & Rendering | Interactions, Loading & Error States |
| --- | --- | --- | --- | --- | --- |
| **`/`** | All personas (esp. Recruiters & Hiring Managers) | High-signal overview (< 5 scroll viewports): Identity, top 3 featured projects, core stack/DSA snapshot, selected research teaser, concise education/activity highlight, contact | `AppHeader`, `HeroSection`, `FeaturedProjects`, `CapabilitiesBento`, `ResearchSpotlight`, `TimelinePreview`, `ContactFooter` | Prerendered `dist/index.html`; `Person` + `WebSite` JSON-LD; canonical `/` | Theme toggle, card hover/focus previews, copy email, smooth route transitions. Zero initial loading spinners. |
| **`/projects`** | Hiring Managers, Engineers, OSS Collaborators | Complete verified project catalog with status badges, domain/stack filter pills, architecture summary tags, and repo/demo/case-study links | `PageHeader`, `ProjectFilterBar`, `ProjectGrid`, `ProjectArchiveTable` (optional compact list) | Prerendered `dist/projects/index.html`; `CollectionPage` metadata | Instant client-side filter pills (`All`, `Full-Stack`, `SQL`, `NoSQL`, `React`) with accessible empty-filter reset button; works unfiltered without JS. |
| **`/projects/:slug`** | Hiring Managers, Senior Engineers | Deep engineering case study: Problem, Motivation, Interactive Architecture Diagram, Stack, Key Decisions & Trade-offs, Challenges, Role, Verified Outcomes, Screenshots/Demo, Next/Prev links | `CaseStudyHero`, `MetaSidebar` (stack, role, status, links), `InteractiveArchitectureDiagram`, `DecisionMatrix`, `MediaGallery`, `AdjacentItemNav` | Prerendered per known slug (`dist/projects/<slug>/index.html`); `SoftwareSourceCode` JSON-LD; project-specific OG card | Interactive diagram node selection, image lightbox/zoom, code/schema tabs. Unknown `:slug` renders `NotFoundView` cleanly. |
| **`/research`** | Research Collaborators, Faculty, Engineers | Frames research themes (ML, CNNs, Transformers, environmental time-series imputation), active study cards with status pills (`Ongoing`), and methodology mindset | `PageHeader`, `ResearchFocusSummary`, `ResearchStudyCard`, `TechnicalNotesList` (optional) | Prerendered `dist/research/index.html`; academic/technical meta description | Clean card navigation; explicit status badges (`Ongoing — Unpublished`). |
| **`/research/:slug`** | Research Collaborators, Hiring Managers | Structured research breakdown respecting publication clearance: Objective, Problem (sensor missingness), Pipeline Architecture, Models (`ML`/`CNN`/`Transformer`), Metrics, Approved Findings, Limitations, Attribution | `ResearchHeader`, `DisclosureBanner`, `PipelineDiagram`, `MethodologySections`, `TeamAttributionCard` | Prerendered per approved study slug (`dist/research/<slug>/index.html`); `ScholarlyArticle` / `TechArticle` metadata (status-appropriate) | Interactive pipeline stage inspector (Data Ingestion → Masking → Model Imputation → Evaluation). Unknown `:slug` renders `NotFoundView`. |
| **`/about`** | Engineers, Collaborators, Hiring Managers | Extended biography, full-stack + C++/DSA engineering philosophy, curated `LeetCode-DSA` highlights, full toolkit matrix, education & campus club roles (`SDC`, `E-Cell`), resilient GitHub snapshot | `BioNarrative`, `DsaHighlightsPanel`, `ToolkitMatrix`, `EducationExperienceTimeline`, `GitHubSnapshot` | Prerendered `dist/about/index.html`; `ProfilePage` JSON-LD | Category tabs in Toolkit, guarded fallback if optional live GitHub stats fail to load. |
| **`/resume`** | Technical Recruiters, Hiring Managers | Scannable web-native résumé synchronized 1:1 with the downloadable PDF (`Download PDF` sticky action + browser `Print` stylesheet) | `ResumeActionToolbar` (`Download PDF`, `Print`, `Last Updated`), `WebResumeSheet` | Prerendered `dist/resume/index.html`; clean `@media print` rules hiding chrome | Direct PDF download verification; crisp single-column mobile & print rendering. |
| **`*` (`404`)** | Any visitor hitting a mistyped/legacy URL | Clear recovery path without dead-ending | `NotFoundState` with direct links to `/`, `/projects`, `/research`, `/resume` | Prerendered `dist/404.html` (auto-served by Vercel/Cloudflare/Netlify with HTTP `404`) + client `*` catch-all | Keyboard-focused primary `Return Home` CTA. |

---

## 3. Homepage (`/`) Section Blueprint

Designed to stay disciplined (**6 focused content bands** between Header and Footer—never an endless wall of disconnected widgets):

| Order & Section | Communication Objective | Content Requirements | Interaction Requirements | Visual Priority | Responsive & Accessibility Rules |
| --- | --- | --- | --- | --- | --- |
| **0. Global Header (`<header>`)** | Persistent orientation & 1-click recruiter access | Brand mark (`hm.`), links (`Projects`, `Research`, `About`, `Résumé`), Theme Toggle, optional `⌘K` trigger | Active `aria-current="page"`, accessible mobile drawer (`Escape` + outside-click close, zero hydration shift) | High (persistent utility) | Skip link (`Skip to main content`) precedes header and targets `<main id="main-content">`; touch targets `>= 44x44px` on mobile. |
| **1. Hero & Introduction** | Establish Full-Stack identity, credibility & primary paths within 5 seconds | Eyebrow (role + availability), `<h1>` headline, 1-sentence engineering summary, `Explore Case Studies` + `View Résumé` CTAs, portrait (`profile.webp`) or subtle technical visual + GitHub/LinkedIn/LeetCode links | Choreographed CSS/WAAPI entrance (never starting at `opacity: 0` for LCP text/image); subtle interactive background/accent on desktop | **P0 (Primary focal point)** | 2-column desktop (`>= 768px`), single-column mobile (`320px+`) with safe `h1` fluid sizing (`clamp(2.4rem, 7vw, 5.5rem)`). |
| **2. Featured Projects (`3` Cards)** | Prove end-to-end full-stack execution across SQL, NoSQL & cloud stacks | Curated top 3 verified builds (`Connect-Karo`, `Shelfwise`, `Stayly`), problem one-liner, architecture tags, authentic preview visual, links to `/projects/:slug`, `Live Demo`, `Source` | Card elevation/spotlight micro-interaction; link to `/projects` (`View all projects →`) | **P0 (Primary proof)** | Featured asymmetric or balanced grid (`1` col mobile, `2–3` col desktop); explicit `width`/`height` on previews; clear `aria-label` per project link. |
| **3. Technical Capabilities & C++/DSA Strip** | Connect web stack breadth with algorithmic fundamentals | Concise 4-pillar bento (`Frontend Systems`, `Backend & APIs`, `SQL & Document Databases`, `C++ & Algorithms` with `LeetCode-DSA` link) — replaces long raw icon lists on `/` | Interactive pillar hover/focus highlighting related projects; link to full breakdown on `/about` | **P1 (Secondary proof)** | `1` col mobile, `2x2` tablet/desktop bento; decorative icons `aria-hidden="true"`, high-contrast borders (`>= 3:1`). |
| **4. Selected Research Spotlight** | Differentiate Hrittik via applied ML/deep-learning research | Concise spotlight card for ongoing *Air Pollution Time-Series Imputation* (`ML`, `CNNs`, `Transformers`), status badge (`Ongoing Research`), 2-sentence problem/method summary, link to `/research/:slug` | Subtle static/interactive signal preview; clear link to `/research` | **P1 (Differentiator)** | Compact horizontal split on desktop, stacked card on mobile; honest status labeling. |
| **5. Education & Campus Leadership Snapshot** | Anchor academic standing (`REC Ambedkar Nagar / AKTU`, `2028`) & current focus | Degree, expected graduation, verified CGPA (`/ 10`), `SDC` & `E-Cell` involvement teaser, link to `/about` & `/resume` | Minimal clean timeline/stat row | **P2 (Contextual)** | Semantic `<dl>` or `<ol>` timeline (no dead `.timeline-dot` divs); concise 2-item max on `/`. |
| **6. Contact CTA & Global Footer (`<footer>`)** | Convert visitor interest into direct outreach | Availability statement, `Copy Email` button (`mmhrittik@gmail.com` + `aria-live="polite"` toast), `mailto:` CTA, `/resume` PDF link, GitHub/LinkedIn/LeetCode links, colophon | Instant clipboard copy with keyboard & screen-reader confirmation | **P1 (Conversion)** | High-contrast surface in both Light & Dark themes; external links clearly marked (`↗` `aria-hidden="true"`). |
