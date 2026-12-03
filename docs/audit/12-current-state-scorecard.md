# 12 — Current State Scorecard

> **Scoring Methodology:** Each category is scored `/10` strictly from directly observed files, build artifacts, `npm audit` output, and mathematical contrast calculations. Categories whose primary evaluation depends on live browser rendering and Core Web Vitals (`Responsiveness`, `Performance`) are marked **`Not verified`** rather than guessing unmeasured metrics, with verified source/build observations noted alongside them.

---

## 1. Category-by-Category Scorecard

| # | Category | Score (`/10`) | Confidence | Primary Evidence & Justification |
| --- | --- | --- | --- | --- |
| 1 | **Software architecture** | **5.5 / 10** | High | Clean component separation (`Navigation`, `Projects`, `Toolkit`) and working `prerender.js` SSR, **but** [`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx) lumps 4 unrelated sections, [`projects.js`](file:///home/hrittik702/Desktop/Portfolio/projects.js) sits at repo root, `231.21 kB` React runtime serves minimal interactivity, and `base: "./"` blocks nested routing. |
| 2 | **Code quality** | **5.0 / 10** | High | Clean JSX syntax and semantic tags, **but** [`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css) contains 7 duplicated/overridden rule groups, unlayered rules overriding Tailwind `@layer utilities`, dead selectors (`.all`, `.split .lead + h3`), dead `.timeline-dot` markup, `setInteractive(true)` in `useEffect`, and `0` linting/typecheck. |
| 3 | **Maintainability** | **4.5 / 10** | High | Content split across 3 places (`projects.js`, `Toolkit.jsx`, `Sections.jsx`), duplicate `Assets/` vs `public/Assets/` directories (`11 MB` dead assets), raw hex values outside `:root`, no `README.md`, and zero automated tests. |
| 4 | **Functionality** | **6.0 / 10** | Medium | Core navigation, project cards, résumé download, mailto links, `<details>` toggle, and prerendered HTML exist and build cleanly; **however**, Experience/Research/Achievements/Contact Form/Theme Switch are absent, résumé PDF is outdated, and live runtime execution is **Not verified**. |
| 5 | **Visual design** | **7.5 / 10** | Medium | Cohesive, memorable editorial palette (`#f6f3e9` / `#192e28` / `#d2ec87`) and typography; **offset by** `connect-karo.webp` mid-animation text (`"The future of"`), dark GitHub widgets inside light `#eaf0df`, `footer .label` color inconsistency, and tiny `30x30px` wordmark SVGs. Live browser render **Not verified**. |
| 6 | **User experience** | **5.5 / 10** | Medium | Concise scan-friendly layout and working anchor structure; **hurt by** `.entered` opacity dip (`1 -> 0.45`) flicker, mobile nav post-hydration collapse shift, `Skip to work` skipping Hero, `mailto:`-only contact without copy-to-clipboard, and `↗` on internal `#contact`. Live interaction **Not verified**. |
| 7 | **Responsiveness** | **Not verified** | Low (Blocked) | Source inspection identifies a `700px`/`701px`/`800px` breakpoint mismatch affecting `768px` tablets, a `4.2rem` (`67.2px`) `h1` mobile overflow risk, and mobile nav hydration CLS; **however**, actual multi-viewport rendering (`1440px`, `768px`, `375px`) could not be inspected due to browser subagent DNS failure. |
| 8 | **Performance** | **Not verified** | Low (Blocked) | Build measurements show compact HTML (`10.67 kB`) and CSS (`9.48 kB`), zero external font requests, and WebP assets, **countered by** `231.21 kB` JS (`72.32 kB` gzip) for minimal DOM behavior, `193,922 B` `linux-original.svg` (`712` paths), `<link rel="preload">` inside `#root`, and missing image `width`/`height`. **LCP, INP, CLS, FCP, TBT, and Lighthouse score are Not verified.** |
| 9 | **Accessibility** | **6.5 / 10** | Medium | Mathematical contrast passes AA/AAA (`6.32:1`–`14.11:1`), strong `:focus-visible`, `prefers-reduced-motion` guard, and ARIA menu attributes; **weakened by** `1.66:1` mobile `.menu-toggle` border (`--line`), skip link bypassing Hero without padding, and `↗` arrow ambiguity. Live keyboard & screen reader behavior **Not verified**. |
| 10 | **SEO** | **4.5 / 10** | High | Prerendered semantic HTML, `<title>`, `<meta name="description">`, and SVG favicon are present; **missing** Open Graph, Twitter Cards, canonical URL, `robots.txt`, `sitemap.xml`, JSON-LD `Person` schema, and PNG/Apple touch icon fallbacks. |
| 11 | **Security** | **7.0 / 10** | Medium | `npm audit` confirms `0` vulnerabilities, zero secrets/`.env` leaks, and JSX escaping (removing legacy `insertAdjacentHTML`); **weakened by** public mobile phone number inside downloadable résumé PDF and zero HTTP security header config (`vercel.json` / CSP). Live headers **Not verified**. |
| 12 | **Reliability** | **5.5 / 10** | Medium | Clean `hydrateRoot` / `createRoot` fallback and zero broken local assets in `dist/`; **weakened by** unguarded third-party GitHub stat SVGs (no `onError`), missing React Error Boundary, unchecked DOM/ref nulls, fragile `prerender.js` `.replace()`, and `hrittik702` vs `hrittik_india` LeetCode handle discrepancy. External uptime & hydration logs **Not verified**. |
| 13 | **Project presentation** | **4.0 / 10** | High | Real full-stack project selection (`Connect-Karo`, `Shelfwise`, `Stayly`) replaces legacy UI clones, **but** 2 of 3 projects lack screenshots and live demos, descriptions are 2 sentences without architecture/challenges/metrics/role, and `connect-karo.webp` displays fake FAANG mock profiles and cut-off hero copy. |
| 14 | **Professional branding** | **3.5 / 10** | High | Authentic personal tone in About/Hero, **critically undermined by** [`Hrittik_Maurya_Resume.pdf`](file:///home/hrittik702/Desktop/Portfolio/public/Assets/Hrittik_Maurya_Resume.pdf) contradicting the website (Frontend clones vs Full-stack projects), Toolkit omitting `Firebase`/`EJS` while claiming unsupported `Docker`, missing Experience/Research/DSA proof, and Gorakhpur-only geo framing. |
| 15 | **Deployment readiness** | **3.0 / 10** | High | `npm run build` passes (`111ms`), **but** entire rewrite is uncommitted over old vanilla `HEAD`, `11 MB` unused assets sit in root `Assets/`, no `vercel.json` or `.github/workflows/` CI exists, Node version is unpinned, and `vite build` alone skips `prerender.js`. |

---

## 2. Overall Portfolio Score

- **Verified Score Across 13 Scored Categories:** **`71.0 / 130` = `5.5 / 10`**
- **Excluded Runtime-Blocked Categories (`2`):** `Responsiveness` (`Not verified`), `Performance` (`Not verified`)

### Bottom-Line Interpretation
Design craft (`7.5/10` source-assessed) and dependency/security hygiene (`7.0/10`) are ahead of the codebase's engineering maturity (`4.5–5.5/10`) and **far** ahead of its professional branding (`3.5/10`), project depth (`4.0/10`), and deployment readiness (`3.0/10`). Resolving the résumé contradiction, repository state, and project depth yields the highest immediate ROI for technical recruiting.
