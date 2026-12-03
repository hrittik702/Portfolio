# 04 — Feature Scope and Prioritization

> **Release Rule:** Core portfolio release (`Must have` + `Should have`) is strictly decoupled from optional experimental enhancements (`Could have`). No optional creative effect is allowed to block core content, accessibility, or production deployment.

---

## 1. Core Portfolio Functionality (`Must have` & `Should have`)

| Feature | Priority | User Value | Technical Value | Complexity | Perf Impact | Dependencies | Maint. Cost | Target Phase |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Hybrid Multi-Page Routing (`/`, `/projects`, `/projects/:slug`, `/research`, `/research/:slug`, `/about`, `/resume`, `404`)** | **Must have** | Clean URLs for deep dives without bloating `/` | Modular page boundaries & route-level code splitting | Medium | Low (`~2–15 kB` router) | Router choice, `base: "/"` | Low | Phase 2 (`2B`) & Phase 5 |
| **Multi-Route Build-Time SSR Prerendering + Sitemap/Robots** | **Must have** | Instant initial render & shareable deep links | Eliminates SPA empty-root risk (`TD-11`) & powers SEO (`TD-09`) | Medium | Positive (faster FCP/LCP) | Route manifest | Low | Phase 2 (`2B`) |
| **Zero-FOUC Light & Dark Theme System** | **Must have** | Respects OS & user reading comfort | Unified semantic token architecture (`TD-20`) | Low–Medium | Negligible (`< 350 B` head script) | Semantic CSS tokens | Low | Phase 2 (`2C`) & Phase 4 (`4A`) |
| **Structured Project Case Studies (`/projects/:slug`)** | **Must have** | Proves real architecture & engineering depth to hiring managers | Reusable typed schema & component blocks | Medium | Low (lazy images) | Owner content & clean screenshots (`TD-06`) | Low | Phase 3 (`3B`) & Phase 5 (`5B`) |
| **Dedicated Research Presentation (`/research`, `/research/:slug`)** | **Must have** | Showcases ML/CNN/Transformer time-series work responsibly | Supports ongoing/unpublished disclosure levels | Medium | Low | Owner research clearance | Low | Phase 3 (`3C`) & Phase 5 (`5C`) |
| **Synchronized Web `/resume` + Updated PDF Download** | **Must have** | Instant recruiter scan + consistent offline PDF | Resolves P0 contradiction (`TD-01`) & `@media print` | Low | Zero | Updated owner PDF | Low | Phase 3 (`3C`) & Phase 5 (`5D`) |
| **Accessible Responsive App Shell (Sticky/Smart Nav + Mobile Drawer + Skip Link)** | **Must have** | Frictionless navigation across mobile, tablet & desktop | Fixes hydration CLS (`TD-08`) & skip-link (`TD-14`) | Low–Medium | Zero | Token system | Low | Phase 2 (`2C`) & Phase 5 (`5A`) |
| **Per-Route SEO, Open Graph Cards & JSON-LD** | **Must have** | Professional link previews on LinkedIn/GitHub/Slack | Automated `<head>` synthesis during SSR | Low | Zero | Canonical domain | Low | Phase 2 (`2B`) & Phase 6 (`6A`) |
| **One-Click Copy Email + Verified Social/Repo Links** | **Must have** | Eliminates `mailto:` client failure friction | Zero backend dependency or spam vector | Low | Negligible | Active LeetCode handle (`TD-13`) | Very Low | Phase 5 (`5A`/`5D`) |
| **Filterable Projects Index (`/projects` by Domain/Stack)** | **Should have** | Helps engineers inspect SQL vs NoSQL vs React builds | Demonstrates clean client state & animated layout transitions | Low–Medium | Low | Project tags schema | Low | Phase 5 (`5B`) |
| **C++ & DSA Problem-Solving Showcase (on `/` & `/about`)** | **Should have** | Substantiates algorithmic rigor beyond a bare link | Structured complexity/pattern cards linked to `LeetCode-DSA` | Low–Medium | Zero | Curated repo highlights | Low | Phase 3 (`3A`) & Phase 5 (`5D`) |
| **Resilient GitHub Activity / Engineering Snapshot** | **Should have** | Credible proof of consistent coding activity | Replaces fragile dark third-party SVGs (`TD-13`) with fallback/themed UI | Low–Medium | Positive (removes 3rd-party render lag) | Static/build-time snapshot or guarded fetch | Low | Phase 5 (`5D`) |
| **Automated Quality Gates (ESLint, `checkJs`, Vitest, Playwright, CI)** | **Should have** | Prevents broken links/layouts reaching visitors | Resolves `TD-17` & guarantees reproducible builds | Medium | Build-time only (`0 B` client) | Phase 2 foundation | Low | Phase 2 (`2A`) & Phase 6 (`6C`) |

---

## 2. Creative & Interactive Experiences (`Should have` vs. `Could have`)

| Interaction / Feature | Priority | User & Brand Value | Complexity | Perf Impact | Dependencies | Target Phase |
| --- | --- | --- | --- | --- | --- | --- |
| **Interactive SVG System & Research Architecture Diagrams** | **Should have** | Lets engineers inspect data flow (e.g., Request → Express → MySQL, or Sensor → CNN/Transformer Imputation) interactively | Medium | Very Low (inline SVG + CSS/state) | Case-study/research architecture specs | Phase 5 (`5B`–`5C`) |
| **View Transitions API Route & Theme Morphing** | **Should have** | Seamless spatial continuity across pages & theme switches | Low–Medium | Negligible (native browser API + instant fallback) | Router integration | Phase 4 (`4C`) & Phase 5 (`5A`) |
| **Choreographed Hero Typography & Scroll-Safe Section Reveals** | **Should have** | Polished first impression without hiding LCP content (`TD-05`) | Low–Medium | Negligible (`transform`/`opacity`) | Motion primitives | Phase 4 (`4C`) & Phase 5 (`5A`) |
| **Keyboard Command Palette (`⌘K` / `Ctrl+K`)** | **Could have** | Delightful power-user navigation (jump to routes, copy email, switch theme, open GitHub) | Medium | Low if lazy-loaded (`<= 6 kB` chunk on trigger) | Route & action registry | Phase 5 (`5D` — non-blocking) |
| **Interactive 2D Canvas Hero / Research Signal Visualization** | **Could have** | Memorable creative-technical signature (e.g., interactive time-series imputation curve) | Medium | Low–Moderate (must pause offscreen & honor reduced motion) | `requestAnimationFrame` + visibility observer | Phase 5 (`5A`/`5C` — non-blocking) |
| **Subtle Pointer/Card Spotlight Micro-Interactions** | **Could have** | Tactile depth on desktop cards | Low | Very Low (`CSS --x/--y` on `pointer: fine` only) | Token surfaces | Phase 5 (`5B` — non-blocking) |

---

## 3. Explicitly `Not planned` (Out of Scope)

| Excluded Item | Reason for Exclusion |
| --- | --- |
| **Full 3D WebGL / Three.js / React Three Fiber Scenes** | Adds `~150+ kB` gzipped JS (`> 2x` current entire app), hurts mobile TBT/battery, and offers lower engineering signal than interactive SVG/2D canvas diagrams. |
| **Smooth-Scroll Hijacking (`Lenis` / custom scrollbars)** | Degrades native trackpad/mobile scrolling, accessibility, and find-in-page behavior (previously removed from `HEAD`). |
| **Headless CMS, Database, or Auth Backend** | Content volume (`3–6` projects, `1–2` research studies) is developer-authored in Git; CMS adds latency, credentials, and maintenance failure modes without benefit. |
| **Standalone `/blog` or `/contact` Routes (Initial Release)** | No multi-article archive exists yet (technical notes fit `/research` or `/about`), and a separate `/contact` page adds unnecessary click friction over persistent footer/command actions. |
| **Server-Backed Contact Form (Unless Owner Requests Third-Party Endpoint)** | Copy-email + `mailto:` + LinkedIn eliminates spam, CAPTCHA blocks, and cold-start failures; optional static endpoint remains deferred unless explicitly requested. |
