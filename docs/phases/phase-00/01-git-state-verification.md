# 01 — Git State Verification

## 1. Repository & Branch Status

Verified via `git status`, `git remote -v`, `git branch -a`, `git ls-files -s`, and `git status --ignored -s`:

- **Current Branch:** `main`
- **Tracking Remote:** `origin/main` (`https://github.com/hrittik702/Portfolio.git`, fetch & push)
- **`HEAD` Commit:** `83becc3564f39508d9c786f8fdfc71626fd78e67` (`Sat Jul 4 17:44:56 2026 +0530` — `"Add : Projects Img"`)
- **Staged Changes (`git diff --cached`):** None (`0` files staged)
- **Working Tree State:** Uncommitted full migration from a vanilla HTML/CSS/GSAP/Lenis static page to React 19 + Vite 8 + Tailwind CSS v4 + custom SSR prerendering.

---

## 2. Tracked Files in `HEAD` (`18` Files)

| Path (`git ls-files`) | Working Tree State | Migration Role |
| --- | --- | --- |
| [`.gitignore`](file:///home/hrittik702/Desktop/Portfolio/.gitignore) | **Modified (`M`)** | Added `node_modules/` and `dist/` |
| [`index.html`](file:///home/hrittik702/Desktop/Portfolio/index.html) | **Modified (`M`)** | Replaced 114-line CDN/GSAP/Lenis HTML page with 20-line Vite entry shell |
| [`projects.js`](file:///home/hrittik702/Desktop/Portfolio/projects.js) | **Modified (`M`)** | Replaced clone array + imperative DOM script with ES export (`Connect-Karo`, `Shelfwise`, `Stayly`) |
| `script.js` | **Deleted (`D`)** | Removed legacy Lenis/GSAP/glitch-text/custom scrollbar JS (`174` lines) |
| `style.css` | **Deleted (`D`)** | Removed legacy vanilla stylesheet (`571` lines) |
| [`.vscode/settings.json`](file:///home/hrittik702/Desktop/Portfolio/.vscode/settings.json) | Unchanged | Leftover Live Server port (`5501`) |
| [`hero-bg - reverse.jpg`](file:///home/hrittik702/Desktop/Portfolio/hero-bg%20-%20reverse.jpg) | Unchanged | Legacy 1.41 MB wallpaper duplicate at repo root |
| `Assets/LeetCode_logo_black.png` | Unchanged | Legacy PNG icon |
| `Assets/footer-bg.jpg` | Unchanged | Legacy 2.56 MB banner photo |
| `Assets/hero-bg - reverse.jpg` | Unchanged | Legacy 1.41 MB wallpaper (SHA-256 identical to root copy) |
| `Assets/hero-bg.jpg` | Unchanged | Legacy 1.41 MB wallpaper |
| `Assets/hero-image.png` | Unchanged | Legacy 1.77 MB cutout composite portrait |
| `Assets/leetcode-brands-solid-full.svg` | Unchanged | Legacy Font Awesome SVG |
| `Assets/leetcode.svg` | Unchanged | Legacy color LeetCode SVG |
| `Assets/me.png` | Unchanged | Legacy 1.44 MB transparent portrait cutout |
| `Assets/projects/antigravity.png` | Unchanged | Legacy hi-res clone screenshot |
| `Assets/projects/portfolio.png` | Unchanged | Legacy v1 portfolio (`DEVELOPEX`) screenshot |

---

## 3. Untracked Files (`??`) Inventory

### A. Active Migration Source, Build & Public Assets (`31` files)
- **Root Config & Build (`4`):** [`package.json`](file:///home/hrittik702/Desktop/Portfolio/package.json), [`package-lock.json`](file:///home/hrittik702/Desktop/Portfolio/package-lock.json), [`vite.config.js`](file:///home/hrittik702/Desktop/Portfolio/vite.config.js), [`prerender.js`](file:///home/hrittik702/Desktop/Portfolio/prerender.js)
- **React & CSS Source (`7` in `src/`):** [`App.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/App.jsx), [`main.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/main.jsx), [`Navigation.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Navigation.jsx), [`Projects.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Projects.jsx), [`Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx), [`Toolkit.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Toolkit.jsx), [`style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css)
- **Served Static Assets (`20` in `public/`):** [`favicon.svg`](file:///home/hrittik702/Desktop/Portfolio/public/favicon.svg), [`Assets/Hrittik_Maurya_Resume.pdf`](file:///home/hrittik702/Desktop/Portfolio/public/Assets/Hrittik_Maurya_Resume.pdf), [`Assets/profile.webp`](file:///home/hrittik702/Desktop/Portfolio/public/Assets/profile.webp), [`Assets/projects/connect-karo.webp`](file:///home/hrittik702/Desktop/Portfolio/public/Assets/projects/connect-karo.webp), and `16` toolkit SVGs in `public/Assets/toolkit/`

### B. Untracked Legacy Media Derivatives (`5` files in `Assets/`)
- `Assets/hero.webp`, `Assets/hero-mobile.webp`, `Assets/projects/antigravity.webp`, `Assets/projects/portfolio.webp`, `Assets/projects/spotify.webp`

### C. Documentation (`docs/`)
- `16` audit reports in `docs/audit/` and `8` Phase 0 reports in `docs/phases/phase-00/`.

---

## 4. `.gitignore` Audit (`git status --ignored -s`)

Current [`.gitignore`](file:///home/hrittik702/Desktop/Portfolio/.gitignore):
```gitignore
.vercel
spotify.png
misc.txt
node_modules/
dist/
```

**Findings:**
1. **No Unintentionally Ignored Files:** Only `dist/` and `node_modules/` matched (`!!`) in the working tree. All source files (`src/*`), configuration (`package.json`, `package-lock.json`, `vite.config.js`, `prerender.js`), and served assets (`public/*`) are unignored and visible to Git.
2. **Stale Ignore Entries:** `spotify.png` and `misc.txt` do not exist anywhere in the current working tree or `HEAD`.
3. **Missing Recommended Ignores (Future Phase):** Common local noise files such as `.env*`, `.DS_Store`, `*.log`, and `.vite/` are not yet listed (though none exist in the working tree today).
4. **Side-Effect Note on `docs/`:** Because `docs/` is not gitignored (and intentionally tracked as project documentation), Tailwind CSS v4 scans `docs/**/*.md` unless `src/style.css` scopes `@source` (see [`03-baseline-validation.md`](file:///home/hrittik702/Desktop/Portfolio/docs/phases/phase-00/03-baseline-validation.md)).
