# 01 — Repository & Codebase Inventory

## 1. Repository Metadata & Git Status

- **Workspace Root:** `/home/hrittik702/Desktop/Portfolio`
- **Remote (`origin`):** `https://github.com/hrittik702/Portfolio.git` (fetch & push)
- **Current Branch:** `main` (tracking `origin/main`, `HEAD` at `83becc3564f39508d9c786f8fdfc71626fd78e67`, dated `Sat Jul 4 17:44:56 2026 +0530`)
- **Working Tree Status:** **Dirty / Mid-migration** — the entire React + Vite rewrite exists only as uncommitted working tree modifications and untracked files on top of the vanilla HTML/CSS/JS `HEAD`.

### Uncommitted Changes vs. `HEAD` (`83becc3`)
| Git Status | Path | Summary |
| --- | --- | --- |
| `M` (Modified) | [`.gitignore`](file:///home/hrittik702/Desktop/Portfolio/.gitignore) | Added `node_modules/` and `dist/` |
| `M` (Modified) | [`index.html`](file:///home/hrittik702/Desktop/Portfolio/index.html) | Replaced 114-line CDN-heavy HTML page with 20-line Vite entry template |
| `M` (Modified) | [`projects.js`](file:///home/hrittik702/Desktop/Portfolio/projects.js) | Replaced clone list + imperative `insertAdjacentHTML` DOM script with ES module export of `Connect-Karo`, `Shelfwise`, `Stayly` |
| `D` (Deleted) | `script.js` | Deleted legacy Lenis, GSAP, glitch-text, and custom scrollbar script (`174` lines in `HEAD`) |
| `D` (Deleted) | `style.css` | Deleted legacy 571-line vanilla stylesheet |
| `??` (Untracked) | `package.json`, `package-lock.json`, `vite.config.js`, `prerender.js` | New Node/Vite build & SSR prerendering pipeline |
| `??` (Untracked) | `src/` (`7` files) | React components, entry point, and Tailwind/custom CSS |
| `??` (Untracked) | `public/` (`20` files) | Served static assets (PDF résumé, profile WebP, Connect-Karo preview, 16 toolkit SVGs, favicon) |
| `??` (Untracked) | `Assets/*.webp` (`5` files) | Unused WebP conversions (`hero.webp`, `hero-mobile.webp`, `antigravity.webp`, `portfolio.webp`, `spotify.webp`) |

---

## 2. Directory & File Structure (Excluding `node_modules/`)

```text
Portfolio/
├── .git/                             # Git repository metadata
├── .gitignore                        # Ignores .vercel, spotify.png, misc.txt, node_modules/, dist/
├── .vscode/
│   └── settings.json                 # Legacy VS Code Live Server port (5501)
├── Assets/                           # [LEGACY / UNUSED] 11 MB of old images & SVGs
│   ├── LeetCode_logo_black.png       # 40 KB (tracked, unused)
│   ├── footer-bg.jpg                 # 2.5 MB, 8000x2800 (tracked, unused)
│   ├── hero-bg - reverse.jpg         # 1.4 MB, 3840x2160 (tracked, unused)
│   ├── hero-bg.jpg                   # 1.4 MB, 3840x2160 (tracked, unused)
│   ├── hero-image.png                # 1.7 MB, 1070x1212 (tracked, unused)
│   ├── hero-mobile.webp              # 3.8 KB, 720x406 (untracked, unused)
│   ├── hero.webp                     # 13 KB, 1600x900 (untracked, unused)
│   ├── leetcode-brands-solid-full.svg# 927 B (tracked, unused)
│   ├── leetcode.svg                  # 1.5 KB (tracked, unused)
│   ├── me.png                        # 1.4 MB, 1024x1024 (tracked, unused)
│   └── projects/
│       ├── antigravity.png           # 264 KB, 2842x1696 (tracked, unused)
│       ├── antigravity.webp          # 24 KB, 880x526 (untracked, unused)
│       ├── portfolio.png             # 1.6 MB, 2880x1800 (tracked, unused)
│       ├── portfolio.webp            # 9.6 KB, 880x550 (untracked, unused)
│       └── spotify.webp              # 56 KB, 880x550 (untracked, unused)
├── dist/                             # [GITIGNORED] 788 KB built & prerendered output
│   ├── Assets/                       # Copied from public/Assets/
│   ├── assets/
│   │   ├── index-BqzzoroW.css        # 9,481 B (3.05 kB gzip)
│   │   └── index-CgsR8wvR.js         # 231,212 B (72.32 kB gzip)
│   ├── favicon.svg                   # 253 B
│   └── index.html                    # ~10.67 KB prerendered HTML (3.35 kB gzip)
├── docs/audit/                       # Audit deliverables created in this phase
├── public/                           # Active Vite static asset directory (532 KB total)
│   ├── Assets/
│   │   ├── Hrittik_Maurya_Resume.pdf # 145 KB, 1-page PDF
│   │   ├── profile.webp              # 43 KB, 640x640 WebP
│   │   ├── projects/
│   │   │   └── connect-karo.webp     # 33 KB, 1200x820 WebP
│   │   └── toolkit/                  # 16 SVG icons (243,608 B total; linux-original.svg = 193,922 B)
│   └── favicon.svg                   # 253 B SVG monogram ("hm.")
├── src/                              # Active React application source
│   ├── App.jsx                       # 41 lines — root layout & IntersectionObserver reveal
│   ├── Navigation.jsx                # 72 lines — header brand, desktop links & mobile menu toggle
│   ├── Projects.jsx                  # 66 lines — project grid & ProjectCard component
│   ├── Sections.jsx                  # 179 lines — Hero, About, Education, Contact components
│   ├── Toolkit.jsx                   # 65 lines — 5 skill groups & 16 technology icons
│   ├── main.jsx                      # 7 lines — hydrateRoot / createRoot client bootstrap
│   └── style.css                     # 496 lines — Tailwind v4 layers + unlayered custom CSS
├── hero-bg - reverse.jpg             # [LEGACY / UNUSED] 1.4 MB duplicate at repo root (tracked)
├── index.html                        # 20 lines — Vite HTML shell
├── package.json                      # 20 lines — ESM config, scripts, React/Tailwind/Vite deps
├── package-lock.json                 # 44,038 B — 79 locked packages
├── prerender.js                      # 24 lines — post-build Vite SSR prerender script
├── projects.js                       # 31 lines — structured array of 3 projects
└── vite.config.js                    # 8 lines — base "./", React & Tailwind Vite plugins
```

---

## 3. Actual Technology Stack & Dependencies

Determined strictly from [`package.json`](file:///home/hrittik702/Desktop/Portfolio/package.json) and [`package-lock.json`](file:///home/hrittik702/Desktop/Portfolio/package-lock.json):

- **Runtime Environment (observed):** Node.js `v26.13.0`, npm `11.20.0`
- **Languages:** JavaScript (ES Modules, `"type": "module"`), JSX, CSS, HTML5, SVG
- **Production Dependencies (`dependencies`):**
  - `react`: declared `^19.3.1`, locked `19.3.1`
  - `react-dom`: declared `^19.3.1`, locked `19.3.1`
- **Development / Build Dependencies (`devDependencies`):**
  - `vite`: declared `^8.4.1`, locked `8.4.1` (uses Rolldown bundler in Vite 8)
  - `@vitejs/plugin-react`: declared `^6.3.1`, locked `6.3.1`
  - `tailwindcss`: declared `^4.3.5`, locked `4.3.5`
  - `@tailwindcss/vite`: declared `^4.3.5`, locked `4.3.5`
- **External Runtime Integrations (in DOM, no npm packages):**
  - `github-readme-stats-hrittik702.vercel.app` (GitHub stats & top languages SVGs inside `<details class="activity">`)
  - `streak-stats.demolab.com` (GitHub streak SVG inside `<details class="activity">`)

---

## 4. Entry Points, Routing, Config & Documentation

| Category | Current State | Evidence |
| --- | --- | --- |
| **HTML Entry** | [`index.html`](file:///home/hrittik702/Desktop/Portfolio/index.html) (`<div id="root"></div>`, `<script type="module" src="/src/main.jsx">`) | Lines 15–19 |
| **Client JS Entry** | [`src/main.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/main.jsx) (`hydrateRoot` if prerendered children exist, else `createRoot`) | Lines 1–7 |
| **Build-time SSR Entry** | [`prerender.js`](file:///home/hrittik702/Desktop/Portfolio/prerender.js) (loads `/src/App.jsx` via Vite `createServer`, writes `renderToString` output into `dist/index.html`) | Lines 7–24 |
| **Routing Architecture** | Single-page hash/fragment navigation (`#top`, `#projects`, `#about-me`, `#education`, `#contact`); no router library | [`src/Navigation.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Navigation.jsx#L3-L8) |
| **Environment Config** | None (no `.env`, `.env.example`, `import.meta.env` usage, or Node engine constraints) | Root directory scan |
| **Deployment Config** | None committed (`.vercel` is in `.gitignore`; no `vercel.json`, `netlify.toml`, or `.github/workflows/`) | [`.gitignore`](file:///home/hrittik702/Desktop/Portfolio/.gitignore#L1-L5) |
| **Documentation** | **Missing** — no `README.md`, `ARCHITECTURE.md`, `CONTRIBUTING.md`, or `LICENSE` | Root directory scan |

---

## 5. How Major Components Interact

1. **Build & Prerender Flow:** `npm run build` executes `vite build` (compiling [`index.html`](file:///home/hrittik702/Desktop/Portfolio/index.html), [`src/main.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/main.jsx), [`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css), and copying `public/` into `dist/`), then executes [`prerender.js`](file:///home/hrittik702/Desktop/Portfolio/prerender.js) which starts an internal Vite dev server in middleware mode to SSR-render [`src/App.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/App.jsx) into `dist/index.html`.
2. **Client Hydration & Interactivity:** In production, the browser immediately receives full HTML in `#root`, then downloads `dist/assets/index-CgsR8wvR.js` which calls `hydrateRoot(root, <App />)` ([`src/main.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/main.jsx#L6)). After mount, [`src/Navigation.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Navigation.jsx#L16-L26) enables the mobile menu toggle via `setInteractive(true)` and [`src/App.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/App.jsx#L7-L24) attaches an `IntersectionObserver` to `.project-card`, `.tool-group`, and `.timeline-item`.
3. **Content Binding:** [`src/Projects.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Projects.jsx#L1) imports `projects` from [`projects.js`](file:///home/hrittik702/Desktop/Portfolio/projects.js) at the repository root, while [`src/Toolkit.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Toolkit.jsx#L1-L43) and [`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx) embed their own content inline.

---

## 6. Unused, Redundant, Deprecated & Incomplete Files

- **15 unused files in `Assets/` (`11 MB`) + root [`hero-bg - reverse.jpg`](file:///home/hrittik702/Desktop/Portfolio/hero-bg%20-%20reverse.jpg) (`1.4 MB`):** Leftover from `HEAD` plus untracked `.webp` conversions (`hero.webp`, `hero-mobile.webp`, `antigravity.webp`, `portfolio.webp`, `spotify.webp`). A `grep` across `index.html`, `projects.js`, `prerender.js`, `vite.config.js`, `src/`, and `public/` confirmed zero references to any of these files.
- **Duplicate directory naming (`Assets/` vs. `public/Assets/`):** Keeping an active `public/Assets/` directory alongside an obsolete root `Assets/` directory risks contributor confusion, because files dropped into root `Assets/` are not bundled or copied to `dist/`.
- **Obsolete IDE config:** [`.vscode/settings.json`](file:///home/hrittik702/Desktop/Portfolio/.vscode/settings.json) configures Live Server port `5501`, reflecting the pre-Vite static workflow (`HEAD`).
- **Stale `.gitignore` entries:** `spotify.png` and `misc.txt` remain in [`.gitignore`](file:///home/hrittik702/Desktop/Portfolio/.gitignore#L2-L3) although neither file exists in the workspace.
