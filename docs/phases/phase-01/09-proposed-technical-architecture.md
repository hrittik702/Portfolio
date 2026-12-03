# 09 — Proposed Technical Architecture

## 1. Conceptual Target Architecture

Retains the approved **React 19 + Vite 8 + Tailwind CSS v4 + Build-Time SSR Prerendering** stack—without introducing Next.js, a CMS, a database, or server runtime dependencies.

```mermaid
flowchart TD
    subgraph ContentLayer["Typed Static Content Layer (src/content/)"]
        ProfileData["profile.js & education.js"]
        SkillsData["toolkit.js & dsa.js"]
        ProjectsData["projects.js (Case Study Schemas)"]
        ResearchData["research.js (Disclosure-Gated Studies)"]
        SchemaCheck["scripts/validate-content.js (Build Gate)"]
        ProfileData --> SchemaCheck
        SkillsData --> SchemaCheck
        ProjectsData --> SchemaCheck
        ResearchData --> SchemaCheck
    end

    subgraph AppLayer["React 19 Application (src/)"]
        EntryClient["entry-client.jsx (hydrateRoot / createRoot)"]
        EntryServer["entry-server.jsx (renderToString + Head Collector)"]
        Router["Lightweight Router (Browser History + Static SSR Path)"]
        ThemeProvider["ThemeProvider + <head> Zero-FOUC Script"]
        RootLayout["RootLayout (SkipLink, AppHeader, Main, ContactFooter, ErrorBoundary)"]
        Pages["Route Views: / | /projects | /projects/:slug | /research | /research/:slug | /about | /resume | 404"]

        EntryClient --> Router
        EntryServer --> Router
        Router --> ThemeProvider --> RootLayout --> Pages
    end

    ContentLayer --> Pages

    subgraph BuildPipeline["Vite 8 + Multi-Route Prerender Pipeline"]
        ViteClient["vite build -> dist/ (Client JS/CSS + public/)"]
        ViteSSR["vite build --ssr src/entry-server.jsx -> dist-ssr/"]
        PrerenderScript["prerender.js (Iterates All Static Routes)"]
        StaticOut["dist/index.html, dist/<route>/index.html, dist/404.html, sitemap.xml, robots.txt"]

        SchemaCheck --> ViteClient
        ViteClient --> PrerenderScript
        ViteSSR --> PrerenderScript
        PrerenderScript --> StaticOut
    end
```

---

## 2. Routing Architecture Evaluation

### 2.1 Why [`vite.config.js`](file:///home/hrittik702/Desktop/Portfolio/vite.config.js) Must Change `base: "./"` → `base: "/"` (`TD-19`)
Currently `base: "./"` emits `./assets/index-*.js` and components use relative `Assets/profile.webp`. On nested routes like `/projects/connect-karo`, relative paths resolve against `/projects/` and **404**. Switching to `base: "/"` and root-relative `/Assets/...` guarantees identical asset resolution on `/`, `/projects/connect-karo`, browser refreshes, and `dist/404.html`.

### 2.2 Routing Options Comparison

| Option | Gzip Weight | Direct URL & Refresh | Static Hosting & Prerendering | Assessment |
| --- | --- | --- | --- | --- |
| **1. Hash Router (`/#/projects/...`)** | `0–1 kB` | Poor (clean URLs lost) | Crawlers & social scrapers ignore `#`, breaking per-page Open Graph/SEO | **Rejected** |
| **2. `wouter` (v3) — Recommended Option A** | **`~2.1 kB`** | Clean URLs (`/projects/shelfwise`) | Native `<Router ssrPath={url}>` support for `prerender.js`; tiny hook API (`useLocation`, `useRoute`) | **Recommended** for minimal JS budget (`< 3 kB` cost) |
| **3. `react-router` (v7 Declarative Mode) — Option B** | `~15–20 kB` | Clean URLs | Mature `<BrowserRouter>` + `<StaticRouter>`, built-in `<NavLink>` & scroll restoration | Viable alternative if standard ecosystem conventions outweigh `+15 kB` gzip |
| **4. Custom History Context Router (~90 LOC)** | `< 1 kB` | Clean URLs | Zero external dependency; requires maintaining `:slug` matching, link interception & scroll/focus reset in-house | Good zero-dep fallback, though `wouter` provides tested matching for `~2 kB` |

**Static Hosting Direct-URL & 404 Behavior:**
Because `prerender.js` writes `dist/projects/connect-karo/index.html` for every valid route and `dist/404.html` for unknown URLs:
- Direct requests to `/projects/connect-karo` hit static HTML directly on Vercel/Cloudflare/Netlify (`HTTP 200`, zero SPA rewrite delay!).
- Requests to unknown URLs (`/projects/nonexistent`) serve `dist/404.html` with proper `HTTP 404` status on static hosts, while client-side navigation to an invalid slug renders the exact same `<NotFoundPage />` component.

---

## 3. Evolution of [`prerender.js`](file:///home/hrittik702/Desktop/Portfolio/prerender.js) (`TD-09`, `TD-11`, `TD-15`)

Reviewing the current 24-line `prerender.js` identifies three flaws: *(1)* `vite.createServer` triggers dependency re-optimization during production builds, *(2)* only `/` is rendered, and *(3)* unguarded `.replace('<div id="root"></div>', ...)` neither validates markers nor injects per-route `<head>` tags.

### Proposed Multi-Route Prerender Pipeline
1. **Route Manifest (`src/routes/manifest.js`):** Derives the authoritative list of static paths from content modules:
   - Static: `/`, `/projects`, `/research`, `/about`, `/resume`, `/404`
   - Dynamic: `projects.map(p => '/projects/' + p.slug)` and `research.map(r => '/research/' + r.slug)`
2. **SSR Bundle Step:** `vite build && vite build --ssr src/entry-server.jsx --outDir dist-ssr && node prerender.js` (removes `dist-ssr/` in `finally`). Eliminates `vite.createServer` completely!
3. **Per-Route Head & Body Synthesis:** `render(url)` returns `{ html, head }` containing route-specific `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:*`, `twitter:*`, route JSON-LD, and `<link rel="preload">` inside `<head>` (preventing React from injecting preload links inside `#root`, fixing `TD-15`).
4. **Hard Assertions & Sitemap Generation:** `prerender.js` throws a build-failing error if `#root` or head placeholders are missing, writes `dist/<route>/index.html` (`dist/404.html` for `/404`), and emits `dist/sitemap.xml` (excluding `/404`) + `dist/robots.txt`.

---

## 4. Proposed Source Directory Organization

```text
src/
├── entry-client.jsx        # hydrateRoot / createRoot + StrictMode
├── entry-server.jsx        # Static SSR render(url) + head metadata builder
├── App.jsx                 # Router, route table, scroll/focus manager, ErrorBoundary
├── content/                # Validated JSDoc-typed data modules
│   ├── profile.js          # Identity, bio, social links, availability, resume meta
│   ├── projects.js         # Case-study entries (migrated from root projects.js)
│   ├── research.js         # Disclosure-gated research studies
│   ├── toolkit.js          # Verified skills cross-referenced to projects
│   └── timeline.js         # Education, campus leadership (SDC/E-Cell), DSA highlights
├── components/
│   ├── layout/             # AppHeader, MobileNavDrawer, ContactFooter, SkipLink, RootLayout
│   ├── ui/                 # Button, Badge, SurfaceCard, SectionHeading, CopyEmailButton, ThemeToggle
│   ├── diagrams/           # ArchitectureDiagram, ResearchPipelineDiagram (accessible inline SVGs)
│   └── motion/             # RevealOnScroll, ViewTransitionLink (reduced-motion safe)
├── pages/                  # HomePage, ProjectsPage, ProjectDetailPage, ResearchPage, ResearchDetailPage, AboutPage, ResumePage, NotFoundPage
├── hooks/                  # useTheme, useReducedMotion, useCopyToClipboard
└── styles/
    ├── tokens.css          # Semantic Light & Dark CSS custom properties
    └── main.css            # Scoped Tailwind v4 (@source "../") + layered base/components
```

---

## 5. Error Handling, Accessibility & Testing Strategy

- **Error Resilience:** Route-level `ErrorBoundary` around page views so an isolated diagram/component error never blanks global navigation or contact details; defensive image fallback UI; build-time content validator (`scripts/validate-content.js`) checking every image path in `public/` and required schema field before `vite build`.
- **Route Change Accessibility:** On client route transitions, manage scroll restoration (`window.scrollTo(0, 0)` on forward nav) and move focus or announce the new page `<title>` via an `aria-live="polite"` route announcer while keeping `Skip to main content` (`#main-content`) first in tab order.
- **Verification Stack (Phase 2/6):** ESLint + Prettier + TypeScript `tsc --allowJs --checkJs --noEmit` + Vitest (schema/unit/SSR render tests) + Playwright (multi-viewport, theme-no-flash, keyboard nav, and axe WCAG 2.2 AA checks in CI).
