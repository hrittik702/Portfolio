# 10 — Post-Cleanup Validation & Before/After Comparison

---

## 1. Post-Cleanup Validation Commands & Outcomes

Executed directly after Commit 3 (`6b97827`) in both the main workspace and an isolated clean `git archive HEAD` extract (`scratch/verify-head/`, removed immediately after verification):

| Validation Check | Command | Outcome | Observed Result |
| --- | --- | --- | --- |
| **Git Status** | `git status --short --branch` | **Pass** | `## main...origin/main [ahead 3]` (clean working tree) |
| **Lockfile Consistency** | `npm ci --dry-run` | **Pass (`160ms`)** | `up to date in 160ms` |
| **Dependency Integrity** | `npm ls --all --depth=0` | **Pass** | All `6` direct deps match locked versions (`react@19.3.1`, `react-dom@19.3.1`, `vite@8.4.1`, `tailwindcss@4.3.5`, `@tailwindcss/vite@4.3.5`, `@vitejs/plugin-react@6.3.1`) |
| **Security Audit** | `npm audit --json` | **Pass** | `0` vulnerabilities across `78` packages (`4` prod, `75` dev incl. `47` optional) |
| **Production Build (Workspace)** | `npm run build` | **Pass (`124ms`)** | `21` modules transformed; CSS `10.88 kB` (`10,885 B`), JS `231.21 kB` (`231,212 B`), prerendered `dist/index.html` `10,907 B` (`prerender.js` logged `Re-optimizing dependencies...`) |
| **Independent Committed `HEAD` Build** | `git archive HEAD` -> `npm ci --offline && npm run build` | **Pass (`495ms` install + `120ms` build)** | Clean Linux install (`35` packages, `0` vulns) produced **identical hashed outputs**: `index-B7HwmH8u.css` (`10.88 kB`), `index-CNDMRY1R.js` (`231.21 kB`), `dist/index.html` (`10,907 B`), `0` missing assets, `0` broken anchor targets |
| **Browser Runtime Validation** | `browser` subagent / local browser CLI | **Not verified (Blocked)** | Browser subagent previously failed on `daily-cloudcode-pa.googleapis.com` DNS resolution; no local `chromium`, `playwright`, or `lighthouse` CLI installed |

---

## 2. Before-and-After Baseline Measurements

| Metric | Phase 0 Initial Baseline (Pre-`docs/`) | Post-Cleanup Committed `HEAD` (`6b97827`) | Independent `git archive HEAD` Build | Delta vs. Initial Baseline |
| --- | --- | --- | --- | --- |
| **Working Directory Size (`.`)** | `98,093,355 B` (`98M`) | `88,940,684 B` (`89M`) | — | **`-9,152,671 B`** (`-9.3%`) |
| **Unreferenced Legacy Assets** | `16` files (`12,087,589 B`) | **`0` files (`0 B`)** | **`0` files (`0 B`)** | **`-12,087,589 B`** (`-100%`) |
| **`.git/` Object Store Size** | `11,530,418 B` (`12M`) | `11,634,380 B` (`12M`) | — | `+103,962 B` (new commits preserved) |
| **`node_modules/` Size** | `73,089,210 B` (`73M`) | `75,878,169 B` (`76M`) | Fresh `35` Linux pkgs | `+2,788,959 B` (`node_modules/.vite` cache) |
| **`public/` Active Assets** | `20` files (`469,404 B`) | `20` files (`469,404 B`) | `20` files (`469,404 B`) | `0 B` (100% preserved) |
| **`dist/` Total Build Output** | `721,004 B` *(pre-docs)* / `722,369 B` | `722,408 B` (`788K`) | Verified clean | `+1,404 B` (CSS growth below) |
| **Prerendered `dist/index.html`** | `10,907 B` (`3,354 B` gzip) | `10,907 B` (`3,354 B` gzip) | `10,907 B` | `0 B` (exact match) |
| **Compiled JS (`dist/assets/*.js`)** | `231,212 B` (`71,506 B` `gzip -c` / `72.32 kB`) | `231,212 B` (`71,506 B` `gzip -c` / `72.32 kB`) | `231,212 B` | `0 B` (exact match) |
| **Compiled CSS (`dist/assets/*.css`)** | `9,481 B` (`3,069 B` `gzip -c`) | `10,885 B` (`3,424 B` `gzip -c`) | `10,885 B` | **`+1,404 B`** (`+14.8%`) |

---

## 3. Unexpected Finding Logged (`TD-21`)

Comparing initial (`9,481 B`) -> post-`docs/audit/` (`10,846 B`) -> post-`docs/phases/phase-00/` (`10,885 B`) builds confirmed that **Tailwind CSS v4 automatically scans `docs/**/*.md`** because [`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css) has no `@source` restriction. Logged as **`TD-21`** in [`13-technical-debt-risk-register.md`](file:///home/hrittik702/Desktop/Portfolio/docs/audit/13-technical-debt-risk-register.md) and intentionally preserved untouched per Decision 03 for Phase 2 resolution.
