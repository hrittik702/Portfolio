# 04 — Baseline Measurements

> **Measurement Discipline:** All numbers below were directly measured on `/home/hrittik702/Desktop/Portfolio` (`stat -c "%s"`, `du -sb`, `du -sh`, `wc -lc`, `gzip -c`, `vite build`, `npm audit --json`). Runtime browser metrics are separated under Section 6 as **Not verified**.

---

## 1. Repository & Directory Sizes

| Directory / Artifact | Exact Bytes (`du -sb`) | Disk Block Usage (`du -sh`) | Notes |
| --- | --- | --- | --- |
| Full working directory (`.`) | `98,093,355 B` *(prior to `phase-00/` docs)* | `98M` | Includes `node_modules/`, `.git/`, `Assets/`, `dist/` |
| `node_modules/` | `73,089,210 B` | `73M` | Gitignored; `78` installed packages |
| `.git/` | `11,530,418 B` | `12M` | Includes historical large media blobs in `HEAD` history |
| `Assets/` (legacy dir) | `10,675,548 B` | `11M` | Unreferenced in current Vite build (`15` files) |
| Root `hero-bg - reverse.jpg` | `1,412,041 B` *(file `stat`)* | `1.4M` | Unreferenced duplicate of `Assets/hero-bg - reverse.jpg` |
| `dist/` (current build) | `722,369 B` | `788K` | Gitignored production output |
| `public/` (served assets) | `469,404 B` | `532K` | `20` active files copied to `dist/` |
| `src/` (app code & CSS) | `21,801 B` | `44K` | `7` files |
| `docs/` (prior to `phase-00/` writes) | `147,852 B` | `208K` | `16` audit docs (`phase-00/` adds 8 docs) |

---

## 2. Source Code Metrics (`wc -lc`)

| File | Lines | Bytes | React Components |
| --- | --- | --- | --- |
| [`index.html`](file:///home/hrittik702/Desktop/Portfolio/index.html) | `20` | `610 B` | — |
| [`projects.js`](file:///home/hrittik702/Desktop/Portfolio/projects.js) | `31` | `1,468 B` | — |
| [`prerender.js`](file:///home/hrittik702/Desktop/Portfolio/prerender.js) | `24` | `769 B` | — |
| [`vite.config.js`](file:///home/hrittik702/Desktop/Portfolio/vite.config.js) | `8` | `210 B` | — |
| [`package.json`](file:///home/hrittik702/Desktop/Portfolio/package.json) | `20` | `417 B` | — |
| [`src/main.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/main.jsx) | `7` | `251 B` | `0` (bootstrap entry) |
| [`src/App.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/App.jsx) | `41` | `1,036 B` | `1` (`App`) |
| [`src/Navigation.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Navigation.jsx) | `72` | `1,891 B` | `1` (`Navigation`) |
| [`src/Projects.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Projects.jsx) | `66` | `1,947 B` | `2` (`Projects`, `ProjectCard`) |
| [`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx) | `179` | `6,472 B` | `4` (`Hero`, `About`, `Education`, `Contact`) |
| [`src/Toolkit.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Toolkit.jsx) | `65` | `1,550 B` | `1` (`Toolkit`) |
| [`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css) | `496` | `8,654 B` | — |
| **Total Source / Config (`12` files)** | **`1,029`** | **`25,275 B`** | **`9` React function components** across `5` `.jsx` files |

---

## 3. Dependency Counts (`package.json` & `npm audit --json`)

- **Direct `dependencies` (`2`):** `react` (`19.3.1`), `react-dom` (`19.3.1`)
- **Direct `devDependencies` (`4`):** `vite` (`8.4.1`), `@vitejs/plugin-react` (`6.3.1`), `tailwindcss` (`4.3.5`), `@tailwindcss/vite` (`4.3.5`)
- **Lockfile Resolved Graph (`78` installed packages; `79` `packages` keys incl. root):**
  - Production packages: `4`
  - Development packages: `75` (`47` optional platform native binaries)
  - Known security vulnerabilities: `0`

---

## 4. Production Build & Bundle Sizes

| Artifact | Raw Bytes | Vite Reported Size | `gzip -c` Bytes | Vite Gzip Size | Notes |
| --- | --- | --- | --- | --- | --- |
| `dist/index.html` (pre-SSR) | — | `0.71 kB` | — | `0.41 kB` | Raw shell before `prerender.js` |
| `dist/index.html` (post-SSR) | `10,907 B` | — | `3,354 B` | — | Complete prerendered HTML |
| `dist/assets/index-jtB9IW99.js` | `231,212 B` | `231.21 kB` | `71,506 B` | `72.32 kB` | Single client JS chunk (no code splitting) |
| `dist/assets/index-BqzzoroW.css` *(pre-`docs/`)* | `9,481 B` | `9.48 kB` | `3,069 B` | `3.05 kB` | Baseline CSS before markdown docs existed |
| `dist/assets/index-C8hwB-GW.css` *(with `docs/`)* | `10,846 B` | `10.84 kB` | `3,405 B` | `3.39 kB` | `+1,365 B` raw due to unscoped Tailwind v4 scanning `docs/` |
| **Total `dist/` Output** | **`722,369 B`** | — | — | — | Includes `public/` copies + built assets |

---

## 5. Individual Public Asset Sizes (`20` Files in `public/`)

| Asset | Exact Bytes | Asset | Exact Bytes |
| --- | --- | --- | --- |
| `public/favicon.svg` | `253 B` | `public/Assets/toolkit/github-original.svg` | `1,866 B` |
| `public/Assets/Hrittik_Maurya_Resume.pdf` | `148,209 B` | `public/Assets/toolkit/git-original.svg` | `778 B` |
| `public/Assets/profile.webp` | `43,886 B` | `public/Assets/toolkit/html5-original.svg` | `607 B` |
| `public/Assets/projects/connect-karo.webp` | `33,448 B` | `public/Assets/toolkit/javascript-original.svg` | `1,144 B` |
| `public/Assets/toolkit/bootstrap-original.svg` | `2,075 B` | **`public/Assets/toolkit/linux-original.svg`** | **`193,922 B`** |
| `public/Assets/toolkit/cplusplus-original.svg` | `1,143 B` | `public/Assets/toolkit/mongodb-original-wordmark.svg` | `13,170 B` |
| `public/Assets/toolkit/css3-original.svg` | `778 B` | `public/Assets/toolkit/mongoose-original-wordmark.svg` | `9,903 B` |
| `public/Assets/toolkit/docker-original.svg` | `4,452 B` | `public/Assets/toolkit/mysql-original-wordmark.svg` | `4,333 B` |
| `public/Assets/toolkit/express-original.svg` | `914 B` | `public/Assets/toolkit/nodejs-original-wordmark.svg` | `5,447 B` |
| `public/Assets/toolkit/react-original.svg` | `2,387 B` | `public/Assets/toolkit/tailwindcss-original.svg` | `689 B` |

*(Sum of all `16` toolkit SVGs = `243,608 B`; `linux-original.svg` alone = `79.60%`.)*

---

## 6. Build Logs & Unmeasured Runtime Metrics

- **Build Log Note:** `npm run build` completes in `127ms` (Vite) with zero errors; `prerender.js` logs `Re-optimizing dependencies because vite config has changed`.
- **Not Verified (No Estimates Recorded):** `LCP`, `INP`, `CLS`, `FCP`, `TBT`, Lighthouse score, browser JS heap/hydration timing, and external GitHub widget transfer sizes remain **Not verified** due to unavailable browser execution.
