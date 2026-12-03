# 11 — Build, Testing and Deployment Audit

---

## 1. Executed Commands & Observed Results

Every command below was run without altering project dependencies or configuration:

| Check | Exact Command Executed | Result | Observed Output / Notes |
| --- | --- | --- | --- |
| **Production Build & Prerender** | `npm run build` | **Pass (`0`)** | `vite v8.4.1`: 21 modules transformed, built in `111ms` (`dist/index.html` `0.71 kB`, CSS `9.48 kB`, JS `231.21 kB`), followed by `node prerender.js` writing `10,670 B` prerendered HTML. **Warning/Note:** `prerender.js` logged `Re-optimizing dependencies because vite config has changed` because it spawns a Vite dev server after build. |
| **Dev Server Startup** | `npm run dev -- --port 5175 --bypass-lock` | **Pass (`0` startup)** | `VITE v8.4.1 ready in 136 ms` on `http://localhost:5175/`. **Note:** Plain `npm run dev` failed initially with Vite command-lock error because PID `66094` was already running `vite` on port `5173`. |
| **Preview Server Startup** | `npm run preview -- --port 4174 --bypass-lock` | **Pass (`0` startup)** | Started cleanly on `http://localhost:4174/`. **Note:** Plain `npm run preview` failed initially due to existing preview lock (`PID 64171` on `http://127.0.0.1:4173/`). |
| **Dependency Vulnerability Audit** | `npm audit` | **Pass (`0`)** | `found 0 vulnerabilities` across `79` lockfile packages. |
| **Tooling CLI Discovery** | `which eslint prettier tsc playwright chromium google-chrome lighthouse` | **None found (`exit 1`)** | Zero lint, formatting, type-checking, or browser automation binaries installed locally or in `node_modules/.bin/`. |

---

## 2. Linting, Type Checking & Automated Testing

- **Linting:** **Not configured** (no ESLint config, no `lint` script in [`package.json`](file:///home/hrittik702/Desktop/Portfolio/package.json)).
- **Type Checking:** **Not configured** (JavaScript/JSX only; no `tsconfig.json` or `jsconfig.json`).
- **Automated Tests:** **None** (`0` unit, component, integration, accessibility, or E2E tests).
- **Formatting:** **Not enforced** (no Prettier config or pre-commit hooks).

---

## 3. Build Pipeline & Deployment Readiness Analysis

### 3.1 Prerender Script Fragility ([`prerender.js`](file:///home/hrittik702/Desktop/Portfolio/prerender.js))
1. **Fragile String Replacement (Line 17–20):** `html.replace('<div id="root"></div>', ...)` fails silently if Vite minifies/reformats attributes or whitespace in `index.html`. There is no assertion checking `html.includes('<div id="root"></div>')`.
2. **Double Vite Initialization:** Running `vite.createServer` after `vite build` triggers Vite dependency re-optimization logs (`1:17:09 PM [vite] (client) Re-optimizing dependencies...`). Using Vite SSR build (`vite build --ssr`) or an explicit build verification step avoids spinning up a dev server during production builds.
3. **Platform Build Command Risk:** Because `npm run build` chains `vite build && node prerender.js`, any CI/PaaS preset that invokes `vite build` directly will skip prerendering and publish an empty `<div id="root"></div>`.

### 3.2 Deployment & CI/CD Gaps
- **No CI/CD Workflows:** No `.github/workflows/` exist to run build verification, link checks, accessibility audits, or deploy previews on pull requests.
- **No Explicit Hosting Config:** [`.gitignore`](file:///home/hrittik702/Desktop/Portfolio/.gitignore#L1) references `.vercel`, and the résumé cites `portfolio-hrittik.vercel.app`, yet no `vercel.json` specifies build commands, SPA/static headers, caching rules, or redirects.
- **Environment Reproducibility:** [`package.json`](file:///home/hrittik702/Desktop/Portfolio/package.json) lacks `"engines"` (note local environment runs Node `v26.13.0` + npm `11.20.0`, while many CI defaults use Node 20/22 LTS—Vite 8 / Tailwind v4 compatibility on older LTS should be pinned via `.nvmrc` / `engines`).
- **Uncommitted Repository State:** Deploying from Git right now (`origin/main` at `83becc3`) would still deploy the **old vanilla HTML/CSS/GSAP site**, not the current Vite/React portfolio in the working directory.
