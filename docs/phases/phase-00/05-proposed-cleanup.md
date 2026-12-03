# 05 — Proposed Legacy Asset & Hygiene Cleanup Plan

> **Approval Gate:** **Zero files have been deleted or modified during Phase 0.** The actions below are a proposal only and require explicit user approval before execution.

---

## 1. Tiered Cleanup Proposal

### Tier 1 — Safe Permanent Deletion (`11` Confirmed Unused / Duplicate Files — `6,887,230 B` / `~6.57 MiB`)
Every file in Tier 1 is either an exact byte-for-byte duplicate, a stock wallpaper from the deleted dark-blue design (`HEAD`), a compressed WebP derivative of a higher-resolution PNG retained in Tier 2, or a replaced legacy icon:

| File | Git Action (if approved) | Exact Size | Reason Safe to Delete |
| --- | --- | --- | --- |
| [`hero-bg - reverse.jpg`](file:///home/hrittik702/Desktop/Portfolio/hero-bg%20-%20reverse.jpg) | `git rm` | `1,412,041 B` | Root duplicate (SHA-256 identical to `Assets/hero-bg - reverse.jpg`) |
| `Assets/hero-bg - reverse.jpg` | `git rm` | `1,412,041 B` | Unused legacy wallpaper |
| `Assets/hero-bg.jpg` | `git rm` | `1,411,735 B` | Unused legacy wallpaper from deleted `style.css` |
| `Assets/footer-bg.jpg` | `git rm` | `2,557,224 B` | Unused stock lamp banner (`8000x2800`) never referenced in `HEAD` or rewrite |
| `Assets/hero.webp` | `rm` (untracked) | `13,264 B` | Derivative WebP of `hero-bg.jpg` |
| `Assets/hero-mobile.webp` | `rm` (untracked) | `3,876 B` | Mobile derivative WebP of `hero-bg.jpg` |
| `Assets/leetcode-brands-solid-full.svg` | `git rm` | `927 B` | Legacy Font Awesome link icon from deleted `HEAD:index.html` |
| `Assets/LeetCode_logo_black.png` | `git rm` | `40,735 B` | Unused PNG icon |
| `Assets/leetcode.svg` | `git rm` | `1,485 B` | Unused SVG icon (replaceable anytime; current UI uses `LeetCode ↗` text) |
| `Assets/projects/antigravity.webp` | `rm` (untracked) | `24,134 B` | Derivative WebP of `Assets/projects/antigravity.png` |
| `Assets/projects/portfolio.webp` | `rm` (untracked) | `9,768 B` | Derivative WebP of `Assets/projects/portfolio.png` |

*(Wait: note sum is `6,887,230 B` / `~6.57 MiB` across those 11 files.)*

---

### Tier 2 — Archive Outside Repo or Retain Until Confirmed (`5` Files — `5,200,359 B` / `~4.96 MiB`)
These files are **not** used by the current React application, **but** contain original personal portraits or unique screenshots of earlier projects. **Do not delete without explicit approval:**

| File | Classification | Exact Size | Why Review Is Needed |
| --- | --- | --- | --- |
| `Assets/me.png` | Legacy but potentially useful | `1,435,414 B` | High-res transparent personal portrait cutout (`1024x1024`) |
| `Assets/hero-image.png` | Legacy but potentially useful | `1,769,972 B` | Personal portrait cutout over teal brushstroke (`1070x1212`) |
| `Assets/projects/antigravity.png` | Legacy but potentially useful | `269,802 B` | Hi-res screenshot (`2842x1696`) of Antigravity Clone |
| `Assets/projects/portfolio.png` | Legacy but potentially useful | `1,667,993 B` | Hi-res screenshot (`2880x1800`) of v1 portfolio (`DEVELOPEX`) |
| `Assets/projects/spotify.webp` | **Uncertain** | `57,178 B` | Only local copy of Spotify UI Clone screenshot (`spotify.png` is absent) |

**Recommended Option:** Back up Tier 2 files to a local personal folder outside the Git working tree (e.g., `~/Pictures/Portfolio-Archive/`), then `git rm` / remove `Assets/` completely so the repository has **one clear asset root (`public/Assets/`)** and shrinks by `12,087,589 B` (`11.53 MiB`) in the current tree. *(Note: historical blobs remain in Git history unless history is intentionally rewritten, which is unnecessary and not recommended here.)*

---

### Tier 3 — Deferred Config / Hygiene Items (Recommend Phase 2, Not Phase 0 Code)
1. [`.vscode/settings.json`](file:///home/hrittik702/Desktop/Portfolio/.vscode/settings.json): Remove obsolete Live Server port `5501` setting or replace with Vite settings.
2. [`.gitignore`](file:///home/hrittik702/Desktop/Portfolio/.gitignore): Remove stale `spotify.png` and `misc.txt`; add `.env*`, `.DS_Store`, `*.log`, `.vite/`.
3. [`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css): Add explicit Tailwind v4 `@source` scoping in Phase 2 so `docs/` markdown files stop inflating the compiled CSS bundle (`9,481 B` -> `10,846 B`).
