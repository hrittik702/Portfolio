# 06 — Proposed Git Checkpoint Plan

> **Status:** Proposal only. **Zero files have been staged (`git add`), removed (`git rm`), committed, or pushed.**

---

## 1. Objective

Create a clean, reviewable Git checkpoint on `main` (or a dedicated stabilization branch if preferred) capturing the completed React 19 + Vite 8 + Tailwind CSS v4 + SSR prerendering migration separately from legacy asset cleanup and audit/phase documentation.

---

## 2. Recommended Multi-Commit Sequence (Option A — Clean Separation)

### Commit 1: Core React + Vite + SSR Prerendering Migration
**Proposed Message:** `feat: migrate portfolio from static HTML/GSAP to React 19, Vite 8, and SSR prerendering`

**Files to Stage (`36` paths):**
- Modified (`3`):
  - `.gitignore`
  - `index.html`
  - `projects.js`
- Deleted (`2`):
  - `script.js`
  - `style.css`
- Added (`31`):
  - `package.json`, `package-lock.json`, `vite.config.js`, `prerender.js`
  - `src/App.jsx`, `src/main.jsx`, `src/Navigation.jsx`, `src/Projects.jsx`, `src/Sections.jsx`, `src/Toolkit.jsx`, `src/style.css`
  - `public/favicon.svg`, `public/Assets/Hrittik_Maurya_Resume.pdf`, `public/Assets/profile.webp`, `public/Assets/projects/connect-karo.webp`, and `public/Assets/toolkit/*.svg` (`16` icons)

*(Note: Leaves `.vscode/settings.json`, `Assets/`, `hero-bg - reverse.jpg`, and `docs/` untouched during Commit 1 so the code migration diff is clean and auditable.)*

---

### Commit 2: Legacy Asset Cleanup (Only After User Approves Tier 1 / Tier 2)
**Proposed Message:** `chore: remove unreferenced legacy assets from vanilla portfolio`

- **If Tier 1 Only Approved:**
  - `git rm "hero-bg - reverse.jpg" "Assets/hero-bg - reverse.jpg" Assets/hero-bg.jpg Assets/footer-bg.jpg Assets/leetcode-brands-solid-full.svg Assets/LeetCode_logo_black.png Assets/leetcode.svg`
  - Delete untracked derivatives: `Assets/hero.webp`, `Assets/hero-mobile.webp`, `Assets/projects/antigravity.webp`, `Assets/projects/portfolio.webp`
- **If Tier 1 + Tier 2 Approved (After External Archive):**
  - `git rm -r Assets/ "hero-bg - reverse.jpg"` (also deletes untracked `Assets/*.webp` files cleanly)

---

### Commit 3: Audit & Phase 0 Stabilization Documentation
**Proposed Message:** `docs: add portfolio codebase audit and Phase 0 stabilization baseline`

**Files to Stage:**
- `docs/audit/` (`16` reports)
- `docs/phases/phase-00/` (`8` reports)

---

## 3. Alternative Single-Commit Option (Option B)
If a single atomic checkpoint is preferred instead of three commits, stage Commit 1 + approved Commit 2 + Commit 3 together after confirming Tier 1/Tier 2 asset handling. **Do not** run `git add -A` prior to deciding on untracked legacy files in `Assets/` (`hero.webp`, `hero-mobile.webp`, `antigravity.webp`, `portfolio.webp`, `spotify.webp`).

---

## 4. Pre-Commit Verification Checklist (To Run Before `git commit`)

1. Confirm `git status` shows **no** unintended untracked files (`node_modules/` and `dist/` remain ignored).
2. Run `npm ci --dry-run` (verifies `package-lock.json` sync).
3. Run `npm run build` (verifies clean Vite compile + SSR prerender into `dist/index.html`).
4. Review `git diff --cached --stat` before committing.
