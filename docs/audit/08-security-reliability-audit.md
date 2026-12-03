# 08 — Security and Reliability Audit

---

## 1. Credentials, Secrets & Sensitive Data Handling

- **API Keys & Environment Variables:** **None exposed / None present.** No `.env`, `.env.*`, tokens, Firebase configs, or hardcoded API credentials exist in `src/`, `index.html`, `projects.js`, `prerender.js`, `vite.config.js`, or recent `HEAD` diffs.
- **Public PII Exposure in Résumé PDF:** [`public/Assets/Hrittik_Maurya_Resume.pdf`](file:///home/hrittik702/Desktop/Portfolio/public/Assets/Hrittik_Maurya_Resume.pdf) is publicly downloadable from `Assets/Hrittik_Maurya_Resume.pdf` and includes a personal mobile phone number alongside `mmhrittik@gmail.com`. While email is an intentional contact channel in [`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L168), publishing a direct mobile number inside a static public portfolio asset increases spam/scraping risk.

---

## 2. Dependency Security & Input Validation

- **Dependency Audit (`npm audit`):** Executed directly against [`package-lock.json`](file:///home/hrittik702/Desktop/Portfolio/package-lock.json) (`79` packages): **`found 0 vulnerabilities`**.
- **Input Validation & Form Security:** **Not applicable / Minimal surface.** The current rewrite removed the unconfigured `<form>` present in `HEAD` and handles contact exclusively via `mailto:` anchors ([`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L158-L170)). There are no form inputs, URL query parameter readers, `dangerouslySetInnerHTML`, or `eval` calls in `src/`.
- **Build-Time XSS Note:** Project fields in [`projects.js`](file:///home/hrittik702/Desktop/Portfolio/projects.js) are rendered via React JSX interpolation (auto-escaped) rather than `insertAdjacentHTML` (which the legacy `HEAD:projects.js` used). One hygiene improvement would be validating `demo`/`repository` protocol schemes (`https://`) if [`projects.js`](file:///home/hrittik702/Desktop/Portfolio/projects.js) is ever generated dynamically.

---

## 3. Reliability & Failure Modes (Source-Verified)

### 3.1 Fragile External Integrations (`<details class="activity">`)
[`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L71-L93) embeds three third-party SVG endpoints:
1. `https://github-readme-stats-hrittik702.vercel.app/api?username=hrittik702&...`
2. `https://github-readme-stats-hrittik702.vercel.app/api/top-langs/?username=hrittik702&...`
3. `https://streak-stats.demolab.com?user=hrittik702&...`

**Reliability Risks:**
- **No `onError` or Fallback State:** Public GitHub stat renderers frequently hit GitHub GraphQL rate limits, cold-start timeouts, or content-blocker filtering. When they fail, browsers display broken-image icons / raw alt text with zero graceful degradation.
- **Live Status (`Not verified`):** External reachability of these endpoints could not be checked due to the browser subagent network failure.

### 3.2 Username Discrepancy & Unverified External Links
- **LeetCode Handle Changed Between Commits:** `HEAD:index.html` linked to `https://leetcode.com/u/hrittik_india/`, whereas [`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L174) links to `https://leetcode.com/u/hrittik702/`. Which handle is active (or whether one 404s) is **Not verified**.
- **Unverified External Targets:** Reachability of `connect-karo-xi.vercel.app`, `github.com/hrittik702/Connect-Karo`, `github.com/hrittik702/shelfwise-lms`, `github.com/hrittik702/Stayly`, `github.com/hrittik702/LeetCode-DSA`, `linkedin.com/in/hrittik-maurya/`, and `portfolio-hrittik.vercel.app` (referenced in the PDF résumé) is **Not verified**.
- **Broken Local Resources:** **None** in `dist/` — every local asset referenced in `src/` and `projects.js` (`Assets/profile.webp`, `Assets/Hrittik_Maurya_Resume.pdf`, `Assets/projects/connect-karo.webp`, all 16 `Assets/toolkit/*.svg`, and `favicon.svg`) exists inside [`public/`](file:///home/hrittik702/Desktop/Portfolio/public/) and copies into `dist/`.

### 3.3 Client Runtime Error Handling
- **No React Error Boundary:** Any unexpected runtime error during render crashes the entire `#root` tree rather than falling back to a safe static message.
- **Unchecked DOM / Ref Access:**
  - [`src/main.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/main.jsx#L5-L6) calls `root.hasChildNodes()` without verifying `root !== null`.
  - [`src/Navigation.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Navigation.jsx#L20-L21), [`L31`](file:///home/hrittik702/Desktop/Portfolio/src/Navigation.jsx#L31) access `.current.contains()` and `.current.focus()` without optional chaining.
- **Console Errors & Hydration Warnings:** **Not verified** (browser subagent blocked). In particular, React 19 `renderToString` injects `<link rel="preload" as="image" href="Assets/profile.webp" fetchPriority="high"/>` inside `<div id="root">` in [`dist/index.html`](file:///home/hrittik702/Desktop/Portfolio/dist/index.html#L19); runtime hydration cleanliness remains unverified.

---

## 4. Deployment Security & HTTP Headers

- **Missing Security Header Configuration:** No `vercel.json`, `netlify.toml`, or edge header configuration exists in the repository to enforce:
  - `Content-Security-Policy` (especially relevant because external images are loaded from `*.vercel.app` and `streak-stats.demolab.com`)
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `X-Frame-Options: DENY` / `frame-ancestors 'none'`
  - `Permissions-Policy`
- **Live HTTP Headers:** **Not verified** (no deployed site inspection performed).
- **External Link Attributes:** External `<a>` tags omit `target="_blank"` (navigating in same tab, which avoids `window.opener` tabnabbing risks if left same-tab, though adding `rel="noopener noreferrer"` is best practice whenever `target="_blank"` is used).
