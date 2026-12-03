# 02 — Product Vision, Requirements & Technical Debt Integration

## 1. Product Vision

Build a **fast, accessible, prerendered full-stack engineering portfolio** that proves technical capability in two ways simultaneously:
1. **Through its content:** Verifiable full-stack case studies, relational/document architecture breakdowns, C++ problem-solving rigor, and transparent ML/time-series research documentation.
2. **Through the artifact itself:** Instant static HTML delivery, zero-flash dual theming, disciplined bundle budgets, WCAG 2.2 AA accessibility, and purposeful interactive systems that feel engineered rather than templated.

### Explicit Anti-Goals
- **No unverified or fabricated claims:** Zero invented metrics, fake user testimonials, placeholder FAANG mock profiles in screenshots (`TD-06`), or arbitrary skill percentage bars.
- **No scroll-hijacking or decorative bloat:** No Lenis/momentum scroll overrides, no opaque loading splash screens blocking content, and no WebGL scenes that degrade mobile battery or responsiveness.
- **No premature backend infrastructure:** No CMS, database, or user authentication unless a future requirement explicitly demands server state.

---

## 2. Functional Requirements Summary

| ID | Domain | Requirement | Source / Status |
| --- | --- | --- | --- |
| **FR-01** | Architecture | Hybrid multi-page app (`/`, `/projects`, `/projects/:slug`, `/research`, `/research/:slug`, `/about`, `/resume`, `/404`) with shared layout shell | Approved Direction |
| **FR-02** | Rendering | Build-time SSR prerendering generating complete HTML + route-specific `<head>` metadata for every public route | Approved Direction |
| **FR-03** | Identity | Consistent Full-Stack Developer positioning across Hero, About, Toolkit, `/resume`, and downloadable PDF | Approved Direction |
| **FR-04** | Projects | Structured case-study pages supporting problem, architecture diagram, stack, decisions/trade-offs, challenges, role, links, and status | Section 8 |
| **FR-05** | Research | Dedicated research index & study template supporting ongoing/unpublished ML, CNN, and Transformer air-pollution imputation work with disclosure gates | Section 9 |
| **FR-06** | Theme | Mandatory Light and Dark themes with `prefers-color-scheme` detection, manual toggle, `localStorage` persistence, and zero SSR/hydration flash | Approved Direction |
| **FR-07** | Motion | Modular entrance, route, card, and diagram interactions using hardware-accelerated primitives with full `prefers-reduced-motion` support | Approved Direction |
| **FR-08** | Navigation | Accessible desktop & mobile navigation with active route state, keyboard focus management, skip-to-main link, and fast recruiter paths to Projects & Résumé | Sections 5–7 |
| **FR-09** | Contact | Low-friction contact actions (one-click copy email with confirmation + `mailto:` + verified social links) without broken forms | Audit `03`, `09` |
| **FR-10** | SEO | Per-route `<title>`, description, canonical URL, Open Graph/Twitter preview cards, JSON-LD `Person`/`SoftwareSourceCode` schema, `sitemap.xml`, and `robots.txt` | Section 6, `TD-09` |

---

## 3. Integration of Existing Technical Debt (`TD-01`–`TD-21`)

Cross-referencing [`docs/audit/13-technical-debt-risk-register.md`](file:///home/hrittik702/Desktop/Portfolio/docs/audit/13-technical-debt-risk-register.md) (`TD-02` and `TD-03` were closed in Phase 0):

| Debt ID | Issue Summary | Target Phase | Resolution & Acceptance Criterion |
| --- | --- | --- | --- |
| **TD-01** | Outdated Frontend/UI-clone résumé PDF | **Phase 3 (`3C`) & Phase 5 (`5D`)** | Updated full-stack PDF placed in `public/Assets/` matching `/resume` and featured projects 100%. |
| **TD-04** | `193,922 B` `linux-original.svg` (`712` paths) | **Phase 4 (`4B`)** | Replaced with optimized vector icon `<= 5 kB` raw; total toolkit icon set `< 55 kB`. |
| **TD-05** | `.entered` scroll-reveal backward opacity dip (`1 -> 0.45`) | **Phase 4 (`4C`) & Phase 5 (`5A`)** | Replaced by modular reveal primitive; above-the-fold elements never hide or flicker on intersection. |
| **TD-06** | `connect-karo.webp` mid-animation headline/fake profiles; missing `Shelfwise`/`Stayly` visuals | **Phase 3 (`3B`) & Phase 5 (`5B`)** | Authentic UI captures (`<= 120 kB` WebP) and architecture diagrams supplied for all featured projects. |
| **TD-07** | Unlayered CSS overriding Tailwind `@layer utilities` + 7 duplicate blocks + dead selectors | **Phase 2 (`2A`) & Phase 4 (`4A`)** | Zero unlayered utility overrides; single tokenized Tailwind v4 + layered CSS architecture; `0` duplicate/dead rules. |
| **TD-08** | Mobile nav post-hydration layout collapse & `setState` inside `useEffect` | **Phase 2 (`2C`)** | Header height invariant across SSR and hydration (`CLS = 0`); `0` `setState`-in-effect lint warnings. |
| **TD-09** | Missing Open Graph, Twitter cards, canonical, `robots.txt`, `sitemap.xml`, JSON-LD | **Phase 2 (`2B`) & Phase 6 (`6A`)** | Every prerendered route outputs complete social/canonical `<head>` tags; `sitemap.xml` & `robots.txt` generated at build time. |
| **TD-10** | Toolkit omits `Firebase`/`Firestore`/`EJS` and lists unsupported `Docker` | **Phase 3 (`3A`)** | Skills schema cross-linked to verified projects/research; every listed skill has explicit context or proof. |
| **TD-11** | Fragile `prerender.js` `.replace()`, Vite server re-opt log, missing CI/`vercel.json` | **Phase 2 (`2B`), Phase 6 (`6C`), Phase 7 (`7A`)** | Multi-route `vite build --ssr` prerender throws on marker mismatch; GitHub Actions CI & `vercel.json` added. |
| **TD-12** | `231.21 kB` React runtime underutilized on static page | **Phase 2 (`2B`) & Phase 5 (`5A`–`5D`)** | Resolved by approved multi-page interactive case-study/research architecture + route-level `React.lazy` splitting. |
| **TD-13** | LeetCode handle discrepancy (`hrittik702` vs `hrittik_india`) + fragile GitHub stat SVGs | **Phase 3 (`3A`) & Phase 5 (`5A`/`5D`)** | Owner-verified LeetCode URL used everywhere; third-party dark stat SVGs replaced by resilient fallback/themed component. |
| **TD-14** | `700`/`701`/`800px` breakpoint split, `4.2rem` mobile `h1`, skip link skipping Hero, `1.66:1` menu border, `↗` on `#contact` | **Phase 2 (`2C`) & Phase 4 (`4A`–`4B`)** | Standard Tailwind breakpoints (`sm`/`md`/`lg`), safe mobile `h1` clamp, skip link -> `#main-content`, `>= 3:1` UI borders, `↗` external-only. |
| **TD-15** | `<link rel="preload">` emitted inside `#root` & missing `width`/`height` on `<img>` | **Phase 2 (`2B`) & Phase 5 (`5A`–`5B`)** | Preload links emitted in `<head>`; `100%` of `<img>` tags include explicit `width` and `height`. |
| **TD-16** | Missing Experience, Research, DSA proof, CGPA `/10` & AKTU context, copy-email button | **Phase 3 (`3A`–`3C`) & Phase 5 (`5A`–`5D`)** | Populated via owner-verified content across `/`, `/research`, `/about`, `/resume`, and global Contact block. |
| **TD-17** | Zero ESLint, Prettier, typecheck, tests, `ErrorBoundary`, `<StrictMode>`, `README.md`, dead `.timeline-dot` | **Phase 2 (`2A`) & Phase 6 (`6C`)** | `<StrictMode>`, `ErrorBoundary`, ESLint, `tsc --checkJs`, Vitest + Playwright suite, and updated `README.md` active in CI. |
| **TD-18** | Mobile phone PII in public PDF + missing HTTP security headers | **Phase 3 (`3C`) & Phase 7 (`7A`)** | Web résumé PDF follows owner PII redaction choice; `CSP`, `X-Content-Type-Options`, `Referrer-Policy`, and `X-Frame-Options` configured in `vercel.json`. |
| **TD-19** | `base: "./"` and relative `Assets/...` break nested `/projects/:slug` routes | **Phase 2 (`2B`)** | `vite.config.js` updated to `base: "/"`; all public asset references normalized to root-relative `/Assets/...`. |
| **TD-20** | Missing dark mode, Linux `Georgia` fallback shift, compressed `30px` wordmark SVGs | **Phase 4 (`4A`–`4B`)** | Dual-theme semantic tokens, subsetted self-hosted WOFF2 or calibrated font stack, and crisp icon-only marks (`>= 24px`). |
| **TD-21** | Tailwind CSS v4 unscoped scanning reads `docs/**/*.md` (`+1,404 B` CSS) | **Phase 2 (`2A`)** | `src/style.css` explicitly scopes `@source` to `index.html` and `src/`, excluding `docs/` (`0 B` doc leakage verified). |
