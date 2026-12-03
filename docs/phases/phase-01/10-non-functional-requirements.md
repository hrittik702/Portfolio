# 10 — Non-Functional Requirements & Engineering Budgets

> **Baseline vs. Target Note:** Phase 0 measured static build sizes (`231.21 kB` raw / `72.32 kB` Vite gzip JS; `10.88 kB` raw / `3.40 kB` gzip CSS; `193.9 kB` `linux-original.svg`), while browser runtime metrics (**LCP, INP, CLS, FCP, TBT, Lighthouse**) remain **Not verified** in the current sandbox ([`docs/phases/phase-00/04-baseline-metrics.md`](file:///home/hrittik702/Desktop/Portfolio/docs/phases/phase-00/04-baseline-metrics.md)). All figures below are **proposed engineering targets** to be enforced in Phases 2–6.

---

## 1. Performance & Asset Size Budgets

| Resource / Metric | Phase 0 Measured Baseline | Proposed Target Budget | Enforcement Mechanism |
| --- | --- | --- | --- |
| **Initial Critical JS (`/`)** | `231.21 kB` raw / `72.32 kB` gzip | **`<= 95 kB` gzip** (`<= 295 kB` raw) | Minimal router (`wouter`), `React.lazy()` on secondary interactive modules (`⌘K`, complex visualizers) |
| **Async Per-Route JS Chunk** | N/A (single bundle) | **`<= 25 kB` gzip** per lazy route/feature | Vite Rollup/Rolldown chunk size checks |
| **Total Compiled CSS** | `10.88 kB` raw / `3.40 kB` gzip (`9.48 kB` pre-docs) | **`<= 12 kB` gzip** (`<= 50 kB` raw) | Scoped Tailwind `@source` (`TD-21`), deduplicated layered rules |
| **Self-Hosted Web Fonts (if used)** | `0 B` (system fonts) | **`<= 45 kB` total WOFF2** (max `2` subsetted files, `font-display: swap`) | Latin subsetting + metric-matched fallback font descriptors (`size-adjust`) |
| **Single SVG Icon Size** | `193.9 kB` (`linux-original.svg`) | **`<= 5 kB` raw** (`<= 55 kB` for entire icon set) | Build-time asset size check (`scripts/validate-content.js`) |
| **Hero Portrait Image** | `43.9 kB` (`profile.webp`) | **`<= 50 kB` WebP/AVIF** | Explicit `width`/`height` + `<head>` `preload` |
| **Case-Study Screenshot** | `33.4 kB` (`connect-karo.webp`) | **`<= 120 kB` WebP/AVIF** per image | Responsive `srcset` where needed + `loading="lazy"` + `decoding="async"` |
| **Initial Critical-Path Transfer (`/`)** | Unmeasured at runtime | **`<= 165 kB` compressed** (HTML + CSS + critical JS + hero portrait + fonts) | Lighthouse / Playwright network transfer assertion in CI |

### Core Web Vitals & Lighthouse Targets (Verified in Phase 6)
- **FCP (First Contentful Paint):** `<= 1.0 s` (Simulated Fast 4G / Mobile)
- **LCP (Largest Contentful Paint):** `<= 1.8 s` (Mobile), `<= 1.2 s` (Desktop)
- **INP (Interaction to Next Paint):** `<= 100 ms` across filter, drawer, diagram, and theme interactions
- **CLS (Cumulative Layout Shift):** **`<= 0.02`** (`0.00` target on initial load and hydration)
- **TBT (Total Blocking Time):** `<= 100 ms`
- **Lighthouse Category Targets (Mobile & Desktop):** Performance `>= 95`, Accessibility `100`, Best Practices `100`, SEO `100`.

---

## 2. Accessibility Requirements (WCAG 2.2 Level AA)

1. **Perceivable:**
   - Text contrast `>= 4.5:1` (normal) and `>= 3.0:1` (large `>= 24px` or `18.66px` bold) in **both** Light and Dark modes.
   - Non-text UI component & focus boundaries `>= 3.0:1` (`1.4.11`, resolving `TD-14`).
   - Meaningful `alt` text on content/diagram imagery; `alt=""` / `aria-hidden="true"` on decorative visuals; text equivalents/panels alongside interactive SVG diagrams.
   - Reflow (`1.4.10`) without horizontal scrolling at `320px` CSS width and `200%` text zoom.
2. **Operable (Including New WCAG 2.2 Criteria):**
   - Full keyboard reachability (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, arrow keys in tabs/menus) with unmistakable `:focus-visible` rings.
   - **WCAG 2.4.11 (Focus Not Obscured — Minimum):** Sticky header (`scroll-padding-top`) must never cover focused elements.
   - **WCAG 2.5.7 (Dragging Movements):** Zero drag-only interactions (any slider/scrubber must have click/keyboard equivalents).
   - **WCAG 2.5.8 (Target Size — Minimum):** All interactive controls `>= 24x24 CSS px` (`>= 44x44 CSS px` for mobile primary navigation & touch buttons).
   - **WCAG 2.3.3 / Motion Safety:** `prefers-reduced-motion: reduce` disables parallax, canvas loops, layout morphs, and smooth-scroll jumps.
3. **Understandable & Robust:**
   - First-tab `Skip to main content` link targeting `<main id="main-content" tabIndex={-1}>`.
   - Route changes announce updated page titles to assistive tech; clipboard copy announces confirmation via `aria-live="polite"`.

---

## 3. Responsiveness, Compatibility, SEO, Security & Quality Gates

- **Responsive Viewport Matrix:** Verified clean (`0px` unintended `overflow-x`) at `320px` (small mobile), `375px`–`430px` (modern mobile), `768px`–`1024px` (tablet/split-screen), `1280px`–`1440px` (laptop/desktop), and `1920px+` (wide monitor max-width container).
- **Browser Compatibility:** Latest 2 major versions of Chrome/Edge, Firefox, Safari (macOS & iOS), and Samsung Internet. Progressive APIs (`startViewTransition`, `clipboard`) degrade gracefully without throwing errors.
- **Reliability:** Zero unguarded third-party image/API calls (`TD-13`); route-level React `ErrorBoundary`; `100%` content remains readable with JavaScript disabled via prerendered HTML.
- **SEO Readiness:** Unique `<title>` (`<= 60` chars) and `<meta name="description">` (`110–160` chars) per route, self-referencing `<link rel="canonical">`, `og:image` (`1200x630`), `robots.txt`, `sitemap.xml`, valid semantic heading hierarchy (single `<h1>` per page), and valid JSON-LD.
- **Security & Privacy (`TD-18`):** Zero secrets in repo/client bundle; `npm audit` `0` high/moderate vulnerabilities; host headers configured (`Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy`); owner-approved PII boundaries on `/resume`.
- **Animation Smoothness:** Only compositor-friendly properties (`transform`, `opacity`, `clip-path`, `filter`) animated continuously; `60fps` frame budget (`<= 16.6ms`/frame), zero background-tab `requestAnimationFrame` drain.
- **Build Reproducibility & Maintainability:** Deterministic `npm ci && npm run build` passing in clean CI (`Node 22 LTS` pinned via `.nvmrc` / `"engines"`), zero ESLint or `tsc --checkJs` errors, and documented authoring guide in `README.md`.
