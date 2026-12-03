# 03 — Baseline Technical Validation

> **Scope & Limitations:** All CLI, dependency, lockfile, build, SSR prerendering, and static HTML/asset checks were executed directly against the unmodified repository. Live browser smoke testing could not be executed because the `browser` subagent failed earlier (`dial tcp: lookup daily-cloudcode-pa.googleapis.com: Temporary failure in name resolution`) and no local `chromium`, `playwright`, `lighthouse`, `eslint`, or `tsc` binary is installed.

---

## 1. Validation Matrix

| Check | Exact Command | Result | Verified Findings |
| --- | --- | --- | --- |
| **Dependency Consistency** | `npm ls --all --depth=0` | **Pass** | All 6 direct packages resolve cleanly to `package-lock.json` (`react@19.3.1`, `react-dom@19.3.1`, `@tailwindcss/vite@4.3.5`, `@vitejs/plugin-react@6.3.1`, `tailwindcss@4.3.5`, `vite@8.4.1`) |
| **Lockfile Integrity** | `npm ci --dry-run` | **Pass (`162ms`)** | Reports `up to date in 162ms`; `package-lock.json` is synchronized with `package.json` |
| **Security Audit** | `npm audit --json` | **Pass (`0` vulns)** | `0` info/low/moderate/high/critical vulnerabilities across `78` packages (`4` prod, `75` dev incl. `47` optional) |
| **Dev Server Startup** | `npm run dev -- --port 5176 --bypass-lock` | **Pass (`133ms`)** | `VITE v8.4.1 ready in 133 ms` on `http://localhost:5176/`. Default `npm run dev` hits an existing project Vite lock (`PID 66094` on port `5173`) |
| **Production Build + Prerender** | `npm run build` | **Pass (`127ms` Vite + Node SSR)** | Transforms `21` modules cleanly (`dist/index.html` `0.71 kB` -> `10,907 B` prerendered; CSS `10.84 kB`; JS `231.21 kB`). Warning/info logged by `prerender.js`: `Re-optimizing dependencies because vite config has changed` |
| **Production Preview Startup** | `npm run preview -- --port 4176 --bypass-lock` | **Pass** | Starts cleanly on `http://localhost:4176/`. Default `npm run preview` hits an existing preview lock (`PID 64171` on `http://127.0.0.1:4173/`) |
| **SSR Prerender Output** | Node HTML check on `dist/index.html` | **Pass (with 1 note)** | `<!doctype html>` present, `#root` populated (`0` unreplaced `<div id="root"></div>`), all 8 `#` anchor links resolve to valid DOM IDs (`top`, `projects`, `about-me`, `education`, `contact`), `<button hidden="" class="menu-toggle">` present. Note: React 19 `renderToString` injects `<link rel="preload" as="image" href="Assets/profile.webp" fetchPriority="high"/>` inside `#root` |
| **Client Hydration Entry** | Source inspection of [`src/main.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/main.jsx) | **Source Verified** | Branches on `root.hasChildNodes()` -> `hydrateRoot(root, <App />)` in prod, `createRoot` in dev. Actual browser console hydration cleanliness is **Not verified** |
| **Asset Resolution** | Node scan of `dist/index.html` & CSS `url()` check | **Pass (`100%`)** | All `21` local `src`/`href` paths in `dist/index.html` resolve to existing files in `dist/`; `dist/assets/*.css` has zero `url(...)` asset references |
| **Browser Smoke Test** | `browser` subagent / local CLI check | **Not verified (Blocked)** | Browser subagent failed on API DNS resolution; no local `playwright`/`chromium`/`lighthouse` installed |

---

## 2. Critical Phase 0 Build Discovery: Tailwind v4 Unscoped Scanning

Comparing `npm run build` output **before** and **after** writing markdown documentation into `docs/audit/` uncovered an unexpected baseline behavior:

| Build Snapshot | CSS Output Filename | Raw CSS Size | Gzip CSS Size | Cause |
| --- | --- | --- | --- | --- |
| Pre-`docs/` (`13:17`) | `dist/assets/index-BqzzoroW.css` | `9,481 B` (`9.48 kB`) | `3,069 B` (`3.05 kB`) | Only `src/`, root files, `public/`, and `Assets/` present |
| Post-`docs/audit/` (`13:59`) | `dist/assets/index-C8hwB-GW.css` | `10,840 B` (`10.84 kB`) | `~3.39 kB` | Tailwind CSS v4 automatically scans non-gitignored workspace directories, including `docs/**/*.md` |

Inspecting `dist/assets/index-C8hwB-GW.css` confirms Tailwind generated `.collapse`, `.visible`, `.relative`, `.static`, `.sticky`, `.container` (plus 5 breakpoint media queries), `.inline`, `.border`, `.uppercase`, `.outline`, and `.transition` strictly from words/tokens appearing in `docs/audit/*.md`.

*Phase 0 constraint honored:* [`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css) was **not** modified; adding `@source` scoping is scheduled for Phase 2 styling refactor.

---

## 3. Existing Build Warnings & Quirks

1. **Vite Re-Optimization Log During Build:** [`prerender.js`](file:///home/hrittik702/Desktop/Portfolio/prerender.js#L7-L10) creates a Vite dev server (`createServer`) after `vite build` completes, logging `[vite] (client) Re-optimizing dependencies because vite config has changed`. No error exit occurs, though it adds unnecessary server startup overhead to production builds.
2. **Pre-Existing Local Vite Locks:** Two user-owned Vite processes (`PID 66094` on `5173` and `PID 64171` on `4173`) were already running prior to Phase 0; temporary verification checks used `--bypass-lock` on separate ports (`5176`, `4176`) and were terminated cleanly afterward.
