# 02 — Application Architecture Audit

## 1. Existing Architecture Diagram

```mermaid
flowchart TD
    subgraph BuildPipeline["Build & Prerender Pipeline"]
        IndexHtml["index.html (Shell)"] --> ViteBuild["vite build (Vite 8 + Rolldown)"]
        PublicAssets["public/Assets & favicon.svg"] --> ViteBuild
        SrcMain["src/main.jsx"] --> ViteBuild
        ViteBuild --> DistRaw["dist/index.html + assets/"]
        Prerender["prerender.js (Vite SSR Server)"] -->|"ssrLoadModule /src/App.jsx"| AppComp["src/App.jsx"]
        AppComp -->|"renderToString"| Prerender
        DistRaw --> Prerender
        Prerender -->|"String replace #root"| DistFinal["dist/index.html (Prerendered)"]
    end

    subgraph RuntimeTree["React Component & Data Flow"]
        Root["#root (hydrateRoot / createRoot)"] --> App["App.jsx (IntersectionObserver)"]
        App --> Nav["Navigation.jsx (open, interactive state)"]
        App --> Main["main"]
        App --> Contact["Sections.Contact (footer)"]
        Main --> Hero["Sections.Hero"]
        Main --> Projects["Projects.jsx"]
        Main --> About["Sections.About"]
        Main --> Education["Sections.Education"]
        Projects -->|"imports array"| ProjectsData["projects.js (repo root)"]
        Projects --> Card["ProjectCard"]
        About --> Toolkit["Toolkit.jsx (inline groups array)"]
        About --> GHWidgets["details.activity (3 external SVGs)"]
    end
```

---

## 2. Structural & Component Analysis

### Component Hierarchy & Organization
- [`src/main.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/main.jsx): Dual-mode hydration/mount bootstrap without `<StrictMode>` or an Error Boundary.
- [`src/App.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/App.jsx): Renders a skip link, [`Navigation`](file:///home/hrittik702/Desktop/Portfolio/src/Navigation.jsx), `<main>` containing `Hero`, `Projects`, `About`, `Education`, and `<footer>` (`Contact`).
- [`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx): Bundles **four unrelated page sections** (`Hero`, `About`, `Education`, `Contact`) into a single 179-line module, whereas `Navigation`, `Projects`, and `Toolkit` each live in their own files.
- [`src/Projects.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Projects.jsx): Defines `ProjectCard` (internal component) and `Projects`.
- [`src/Toolkit.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Toolkit.jsx): Returns a bare array (`groups.map(...)`) of `.tool-group` blocks directly without a container element or fragment wrapper.

### Layout, Routing & State Management
- **Routing:** Single-page document using fragment anchors (`#top`, `#projects`, `#about-me`, `#education`, `#contact`). No client-side routing or multi-page detail views exist.
- **State Management:** Only [`Navigation`](file:///home/hrittik702/Desktop/Portfolio/src/Navigation.jsx#L11-L12) holds React state (`open`, `interactive`). Everything else is stateless JSX except the native `<details class="activity">` element in [`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L69).
- **Imperative DOM Side-Effect:** [`src/App.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/App.jsx#L20-L22) runs `document.querySelectorAll(".project-card, .tool-group, .timeline-item")` inside `useEffect` and mutates class lists directly (`target.classList.add("entered")`), bypassing React refs/component encapsulation.

### Styling Architecture
[`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css) mixes two paradigms awkwardly:
1. Lines 1–3 import `tailwindcss/theme.css` and `tailwindcss/utilities.css` inside `@layer`, **omitting `tailwindcss/preflight.css`**.
2. Lines 5–496 define manual resets and component rules **outside any `@layer`**.
3. Because unlayered CSS always overrides `@layer utilities` in CSS Cascade Layers, custom rules silently override Tailwind utilities placed in JSX (e.g., `.skills { margin-top: 0.8rem; }` overrides `m-0` on [`src/Toolkit.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Toolkit.jsx#L49), and `.project-card:first-child .project-preview { width: 95%; }` overrides `w-full` on [`src/Projects.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Projects.jsx#L33)).
4. Meanwhile, `tailwindcss` + `@tailwindcss/vite` only generate ~25 basic layout utilities (`flex`, `grid`, `gap-*`, `mt-10`, `min-[701px]:grid-cols-2`, etc.) across the entire site.

### Content Management & API / Backend Architecture
- **No Backend:** Purely static output (`dist/`) with `mailto:` links for contact and static PDF résumé download.
- **Split Content Sources:** Project items reside in root [`projects.js`](file:///home/hrittik702/Desktop/Portfolio/projects.js); skill groups reside inside [`src/Toolkit.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Toolkit.jsx#L1-L43); education timeline items and personal bio reside inline in [`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L44-L179).
- **External Services:** [`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L72-L92) embeds three external image URLs (`github-readme-stats-hrittik702.vercel.app` and `streak-stats.demolab.com`) inside `<details class="activity">`.

### Error Handling & Fallbacks
- **Build-Time Prerender:** [`prerender.js`](file:///home/hrittik702/Desktop/Portfolio/prerender.js#L17-L20) uses literal string replacement `html.replace('<div id="root"></div>', ...)`. If `index.html` whitespace or attributes change, prerendering silently becomes a no-op.
- **Client Runtime:** No React Error Boundary; non-null assumptions on `document.getElementById("root")` ([`src/main.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/main.jsx#L5-L6)) and `list.current` / `toggle.current` ([`src/Navigation.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Navigation.jsx#L20-L32)); no `onError` fallback for external GitHub stat SVGs.

---

## 3. Architectural Weaknesses & Scalability Limitations

1. **Runtime Over-Engineering vs. Actual Interactivity:** Shipping `231.21 kB` (`72.32 kB` gzip) of React 19 + ReactDOM hydration JavaScript solely to drive one boolean mobile menu toggle and one `IntersectionObserver` adds significant JS parse/hydration cost unless future interactive views (filtering, routing, interactive project case studies/demos) justify React.
2. **Relative Base & Asset Paths Block Multi-Page Routing:** [`vite.config.js`](file:///home/hrittik702/Desktop/Portfolio/vite.config.js#L6) sets `base: "./"`, and components reference relative paths (`Assets/profile.webp`, `Assets/projects/connect-karo.webp`, `Assets/toolkit/...`, `Assets/Hrittik_Maurya_Resume.pdf`). Adding sub-routes like `/projects/connect-karo` will immediately break asset loading on nested URLs unless converted to root-relative or `import.meta.env.BASE_URL` paths, and [`prerender.js`](file:///home/hrittik702/Desktop/Portfolio/prerender.js) currently only renders a single route (`/`).
3. **Prerender Pipeline Side-Effect & Build Split Risk:** Running `vite build` alone (e.g., if a hosting dashboard defaults to `vite build`) skips [`prerender.js`](file:///home/hrittik702/Desktop/Portfolio/prerender.js) and ships an empty SPA shell. Furthermore, `prerender.js` spins up a separate Vite dev server after `vite build`, triggering `"Re-optimizing dependencies because vite config has changed"` during `npm run build`.
4. **Tight Coupling Between `App.jsx`, `Navigation.jsx`, and `style.css`:** `App.jsx` hardcodes child CSS selectors (`.project-card`, `.tool-group`, `.timeline-item`); `Projects.jsx` relies on `:first-child` CSS pseudo-class magic rather than an explicit `featured` property to promote `Connect-Karo`; `Navigation.jsx` duplicates the CSS `700px` breakpoint in `matchMedia("(max-width: 700px)")`.
5. **No Data Schema Validation:** Missing properties in [`projects.js`](file:///home/hrittik702/Desktop/Portfolio/projects.js) (like omitting `alt` when `preview` is supplied, which silently falls back to `alt || ""` in [`src/Projects.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Projects.jsx#L35)) are neither type-checked nor validated at build time.
