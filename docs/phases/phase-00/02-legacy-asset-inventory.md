# 02 — Legacy & Active Asset Inventory

> **Verification Method:** Every file in root, `Assets/`, and `public/` (`36` asset files total) was inspected via `stat -c "%s"`, `file`, `sha256sum`, full-repo `grep` across `index.html`, `projects.js`, `prerender.js`, `vite.config.js`, `src/`, `public/`, and `dist/`, and direct visual inspection of key images via `read_file`.

---

## 1. Classification Summary

| Classification | Count | Total Bytes | Handling Recommendation |
| --- | --- | --- | --- |
| **Actively used** (`public/`) | `20` | `469,404 B` (`~458 KiB`) | **Keep** (served to `dist/`) |
| **Duplicate** (`Assets/` + root) | `3` | `1,445,943 B` (`~1.38 MiB`) | **Safe to delete** after approval |
| **Confirmed unused** (`Assets/`) | `8` | `5,441,287 B` (`~5.19 MiB`) | **Safe to delete** after approval |
| **Legacy but potentially useful** (`Assets/`) | `4` | `5,143,181 B` (`~4.90 MiB`) | **Archive or confirm before deletion** |
| **Uncertain** (`Assets/`) | `1` | `57,178 B` (`~55.8 KiB`) | **Do not delete without explicit confirmation** |

*(Note: `Assets/` exact file bytes = `10,675,548 B` + root `hero-bg - reverse.jpg` `1,412,041 B` = **`12,087,589 B`** across all `16` unreferenced files. Note `Assets/projects/antigravity.webp` and `portfolio.webp` are WebP derivatives classified under Duplicate alongside root `hero-bg - reverse.jpg`.)*

---

## 2. Unreferenced Root & `Assets/` Inventory (`16` Files)

| Asset Path | Git Status | Exact Size | Dimensions / Type | SHA-256 (Prefix) | Classification | Evidence & Rationale |
| --- | --- | --- | --- | --- | --- | --- |
| [`hero-bg - reverse.jpg`](file:///home/hrittik702/Desktop/Portfolio/hero-bg%20-%20reverse.jpg) | Tracked | `1,412,041 B` | `3840x2160` JPEG | `51abf6f8...` | **Duplicate** | Exact byte-for-byte SHA-256 match with `Assets/hero-bg - reverse.jpg`; zero code refs |
| `Assets/hero-bg - reverse.jpg` | Tracked | `1,412,041 B` | `3840x2160` JPEG | `51abf6f8...` | **Confirmed unused** | Duplicate of root copy; unused background from deleted `style.css` |
| `Assets/hero-bg.jpg` | Tracked | `1,411,735 B` | `3840x2160` JPEG | `08f616cf...` | **Confirmed unused** | Only used in deleted `style.css:479`; blue concentric-circle stock background |
| `Assets/footer-bg.jpg` | Tracked | `2,557,224 B` | `8000x2800` JPEG | `d235e9b8...` | **Confirmed unused** | Exif `"White table lamp on a red background"`; unused even in `HEAD` |
| `Assets/hero.webp` | Untracked | `13,264 B` | `1600x900` WebP | `e7cb95d1...` | **Confirmed unused** | Visually inspected: dark blue concentric rings WebP derivative of `hero-bg.jpg` |
| `Assets/hero-mobile.webp` | Untracked | `3,876 B` | `720x406` WebP | `9eab76bc...` | **Confirmed unused** | Mobile WebP derivative of `hero-bg.jpg`; zero code refs |
| `Assets/leetcode-brands-solid-full.svg` | Tracked | `927 B` | SVG (FA Free 7.3.0) | `2a92a1ae...` | **Confirmed unused** | Actually a Font Awesome link icon from deleted `HEAD:index.html:98`; unused |
| `Assets/LeetCode_logo_black.png` | Tracked | `40,735 B` | `512x512` PNG | `3bd382b0...` | **Confirmed unused** | Unused black LeetCode PNG from commit `5d06060`; current footer uses text link |
| `Assets/leetcode.svg` | Tracked | `1,485 B` | SVG (`24x24` viewBox) | `fa19d18c...` | **Confirmed unused** | Unused 3-path color LeetCode mark; easily re-added if an icon is ever wanted |
| `Assets/projects/antigravity.webp` | Untracked | `24,134 B` | `880x526` WebP | `f5570c0b...` | **Duplicate** | Compressed WebP derivative of `Assets/projects/antigravity.png`; unreferenced |
| `Assets/projects/portfolio.webp` | Untracked | `9,768 B` | `880x550` WebP | `97030f92...` | **Duplicate** | Compressed WebP derivative of `Assets/projects/portfolio.png`; unreferenced |
| `Assets/me.png` | Tracked | `1,435,414 B` | `1024x1024` PNG | `764c9671...` | **Legacy but potentially useful** | Visually inspected: clean transparent portrait cutout of Hrittik in yellow t-shirt (distinct from `profile.webp`) |
| `Assets/hero-image.png` | Tracked | `1,769,972 B` | `1070x1212` PNG | `a073de02...` | **Legacy but potentially useful** | Visually inspected: portrait cutout over teal brushstroke graphic; personal photo asset |
| `Assets/projects/antigravity.png` | Tracked | `269,802 B` | `2842x1696` PNG | `9b2f03d3...` | **Legacy but potentially useful** | Hi-res original screenshot of Antigravity Clone project (still listed in current PDF résumé) |
| `Assets/projects/portfolio.png` | Tracked | `1,667,993 B` | `2880x1800` PNG | `3aad6db9...` | **Legacy but potentially useful** | Hi-res screenshot of v1 portfolio (`DEVELOPEX`); archival reference |
| `Assets/projects/spotify.webp` | Untracked | `57,178 B` | `880x550` WebP | `123759e2...` | **Uncertain** | Visually inspected: Spotify UI Clone screenshot; original `spotify.png` is gitignored & absent from disk, making this the **only** local copy |

---

## 3. Active `public/` Assets Inventory (`20` Files — All `Actively used`)

Every file below is untracked in Git (`?? public/`), referenced by source files, and copied into `dist/` during `npm run build`:

| Path | Exact Size | Notes |
| --- | --- | --- |
| [`public/favicon.svg`](file:///home/hrittik702/Desktop/Portfolio/public/favicon.svg) | `253 B` | Used by `index.html:13` (`./favicon.svg`) |
| [`public/Assets/Hrittik_Maurya_Resume.pdf`](file:///home/hrittik702/Desktop/Portfolio/public/Assets/Hrittik_Maurya_Resume.pdf) | `148,209 B` | Used by Hero (`Sections.jsx:21`) & Contact (`Sections.jsx:164`) |
| [`public/Assets/profile.webp`](file:///home/hrittik702/Desktop/Portfolio/public/Assets/profile.webp) | `43,886 B` | `640x640` WebP portrait used by Hero (`Sections.jsx:31`) |
| [`public/Assets/projects/connect-karo.webp`](file:///home/hrittik702/Desktop/Portfolio/public/Assets/projects/connect-karo.webp) | `33,448 B` | `1200x820` WebP preview used by `projects.js:12` |
| [`public/Assets/toolkit/linux-original.svg`](file:///home/hrittik702/Desktop/Portfolio/public/Assets/toolkit/linux-original.svg) | `193,922 B` | **Actively used** in `Toolkit.jsx:39` (disproportionately large: `712` paths for `30x30px`) |
| Remaining `15` SVGs in `public/Assets/toolkit/` | `49,686 B` | All `Actively used` in `Toolkit.jsx:5-40` (`607 B` to `13,170 B` each) |
