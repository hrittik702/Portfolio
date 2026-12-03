# 06 — Performance and Optimization Audit

> **Measured vs. Theoretical Boundary:** Build artifact sizes, gzipped weights, SVG complexity, and prerendered HTML output were **measured directly** on disk and from `npm run build` output. Runtime browser metrics (**LCP, INP, CLS, FCP, TBT, Lighthouse score**, network waterfalls, and main-thread execution timing) are **Not verified** because the `browser` subagent failed to launch due to a DNS resolution error and no local `chromium` or `lighthouse` binary is installed.

---

## 1. Measured Build & Asset Footprint

From running `npm run build` (`vite build && node prerender.js`) and inspecting `dist/`, `public/`, and `Assets/`:

| Artifact / Asset | Raw Size | Gzipped Size | Notes |
| --- | --- | --- | --- |
| `dist/index.html` (pre-prerender) | `0.71 kB` | `0.41 kB` | Raw Vite HTML shell |
| `dist/index.html` (post-prerender) | `10.67 kB` (`10,670 B`) | `3.35 kB` (`3,354 B`) | Full SSR HTML inside `#root` |
| `dist/assets/index-BqzzoroW.css` | `9.48 kB` (`9,481 B`) | `3.05 kB` (`3,069 B`) | Tailwind v4 utilities + custom CSS |
| `dist/assets/index-CgsR8wvR.js` | `231.21 kB` (`231,212 B`) | `72.32 kB` (`71,506 B` via `gzip -c`) | React 19 + ReactDOM client runtime |
| `public/Assets/toolkit/linux-original.svg` | **`193,922 B` (~190 KB)** | — | **79.6% of all 16 toolkit SVGs combined** (`712` `<path>`, `22` gradients, `64` stops) |
| Other 15 toolkit SVGs combined | `49,686 B` (~48.5 KB) | — | Range: `607 B` (`html5`) to `13,170 B` (`mongodb-wordmark`) |
| `public/Assets/profile.webp` | `43 KB` | — | `640x640` WebP portrait |
| `public/Assets/projects/connect-karo.webp` | `33 KB` | — | `1200x820` WebP screenshot |
| `public/Assets/Hrittik_Maurya_Resume.pdf` | `145 KB` | — | 1-page PDF (fetched only on user click) |
| `public/favicon.svg` | `253 B` | — | Minimal inline SVG |
| **Total `dist/` folder** | **`788 KB`** | — | Includes 190 KB `linux-original.svg` & 145 KB PDF |
| **Unused legacy `Assets/` + root JPG** | **`11 MB` + `1.4 MB`** | — | Not copied to `dist/`, but bloats git repo |

---

## 2. Performance Strengths (Verified in Code & Build)

1. **Zero External Font Network Requests:** Uses native `Georgia`, `system-ui`, and `ui-monospace`, eliminating Google Fonts CSS + font-file roundtrips and avoiding FOIT/FOUT latency.
2. **Prerendered Initial HTML (`dist/index.html`):** First meaningful content renders directly from the initial HTML response without waiting for JS download/execution.
3. **WebP Media & `fetchPriority="high"`:** Active raster images (`profile.webp` at `43 KB` and `connect-karo.webp` at `33 KB`) are reasonably compressed WebP assets, and the hero portrait uses `fetchPriority="high"` plus `loading="lazy"` on below-the-fold previews and toolkit SVGs.
4. **Compact CSS Payload (`3.05 kB` gzip):** Small stylesheet footprint with zero CSS background image bloat (unlike `HEAD`, which loaded multi-megabyte `.jpg` backgrounds and 4 external icon/font CDNs + GSAP + Lenis).

---

## 3. Identified Optimization Issues & Risks

### 3.1 Massive Single-Icon SVG Bloat (`linux-original.svg` — Confirmed)
- [`public/Assets/toolkit/linux-original.svg`](file:///home/hrittik702/Desktop/Portfolio/public/Assets/toolkit/linux-original.svg) weighs **`193,922` bytes** and contains **`712 <path>` elements**, **`20 <linearGradient>`**, **`2 <radialGradient>`**, and **`64 <stop>`** elements—just to render a `30x30px` decorative badge icon! It is nearly **3x larger than the entire gzipped JavaScript bundle** (`72.32 kB`) and **63x larger than the entire gzipped CSS file** (`3.05 kB`).

### 3.2 Unnecessary 231 KB JavaScript Runtime (Confirmed)
- Shipping `231.21 kB` (`72.32 kB` gzip) of React 19 + ReactDOM strictly to handle:
  1. One boolean mobile navbar toggle (`Navigation.jsx`)
  2. One `IntersectionObserver` adding `.entered` (`App.jsx`)
- Every visitor incurs JS download, parse, compilation, and full React `hydrateRoot` traversal over static DOM nodes solely for ~30 lines of native DOM behavior. Even keeping React, there is no lazy/code-split separation because the site is a single lightweight landing page.

### 3.3 Suboptimal Preload Placement & Missing Image Dimensions (Confirmed)
- **Preload Emitted Inside `<body>`:** In [`dist/index.html`](file:///home/hrittik702/Desktop/Portfolio/dist/index.html#L19), React 19 `renderToString` automatically injected `<link rel="preload" as="image" href="Assets/profile.webp" fetchPriority="high"/>` as the **first child of `<div id="root">`** inside `<body>` rather than inside `<head>`. Moving an explicit `<link rel="preload" as="image" href="./Assets/profile.webp" fetchpriority="high">` into [`index.html`](file:///home/hrittik702/Desktop/Portfolio/index.html) `<head>` allows the browser preload scanner to start fetching earlier.
- **Missing `width`/`height` Attributes:**
  - `Hero` portrait `<img>` ([`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L30-L34)) lacks `width="640" height="640"` (mitigated by CSS `aspect-ratio: 4/4.4`).
  - `Connect-Karo` preview `<img>` ([`src/Projects.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Projects.jsx#L32-L37)) lacks `width="1200" height="820"` **and** has no CSS `aspect-ratio`, creating a theoretical CLS risk when scrolling to `#projects` as the lazy-loaded image decodes.

### 3.4 Theoretical Layout Shift & Animation Risks (Source-Based)
- **Mobile Navbar Post-Hydration CLS Risk:** On mobile (`<= 700px`), SSR HTML omits the toggle button (`hidden`) and displays `#section-links` wrapped below `.brand`. Once JS hydrates and `setInteractive(true)` runs ([`src/Navigation.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Navigation.jsx#L17)), `#section-links` collapses to `display: none`, shifting the entire mobile hero upward.
- **Compositor vs. Transition Notes:** Hero animations (`opacity` + `transform`) use GPU-composited properties (good), **but** `.entered` drops visible elements back to `opacity: 0.45` and `translateY(12px)` upon intersection, creating visual jank.
- **External Network Requests:** Opening `<details class="activity">` triggers 3 uncached third-party requests to `github-readme-stats-hrittik702.vercel.app` and `streak-stats.demolab.com`.
- **Caching Opportunity:** No explicit cache-control header config (e.g., immutable long-TTL for hashed `/assets/*` vs short-TTL for `index.html` and `Hrittik_Maurya_Resume.pdf`) is configured in the repo.

---

## 4. Core Web Vitals & Lighthouse Metrics

| Metric | Status | Note |
| --- | --- | --- |
| **LCP (Largest Contentful Paint)** | **Not verified** | Requires live browser run (likely `h1` text or `profile.webp`) |
| **INP (Interaction to Next Paint)** | **Not verified** | Requires live browser interaction measurement |
| **CLS (Cumulative Layout Shift)** | **Not verified** | Requires live browser observation (risk noted on mobile nav hydration & `connect-karo.webp`) |
| **FCP (First Contentful Paint)** | **Not verified** | Requires live browser paint measurement |
| **TBT (Total Blocking Time)** | **Not verified** | Requires live main-thread profiling during `hydrateRoot` |
| **Lighthouse Performance Score** | **Not verified** | Browser subagent blocked; no local Lighthouse CLI installed |
