# 07 — SEO, Discoverability, and Accessibility Audit

---

## Part A: SEO & Discoverability Audit

### 1. Current Implementation Inventory (Verified in [`index.html`](file:///home/hrittik702/Desktop/Portfolio/index.html) & [`dist/index.html`](file:///home/hrittik702/Desktop/Portfolio/dist/index.html))

| Element | Status | Evidence & Evaluation |
| --- | --- | --- |
| `<html lang="en">` | **Present** | [`index.html:2`](file:///home/hrittik702/Desktop/Portfolio/index.html#L2) |
| `<title>` | **Present** | `Hrittik Maurya — Full-stack developer` ([`index.html:14`](file:///home/hrittik702/Desktop/Portfolio/index.html#L14)) — clear, concise (39 chars) |
| `<meta name="description">` | **Present** | `Hrittik Maurya, full-stack developer in Gorakhpur. Explore React and Node.js applications, source code and résumé.` ([`index.html:10-11`](file:///home/hrittik702/Desktop/Portfolio/index.html#L10-L11)) — 124 chars, well-sized, though geographically narrows search relevance to Gorakhpur |
| Prerendered HTML body | **Present** | [`prerender.js`](file:///home/hrittik702/Desktop/Portfolio/prerender.js) populates full DOM in `dist/index.html`, making copy & links indexable without JS execution |
| Favicon | **Partial** | `./favicon.svg` ([`public/favicon.svg`](file:///home/hrittik702/Desktop/Portfolio/public/favicon.svg)) only; missing PNG `apple-touch-icon` and `.ico` fallback |
| Open Graph (`og:*`) | **Missing** | No `og:title`, `og:description`, `og:type`, `og:url`, `og:image` |
| Twitter/X Cards (`twitter:*`) | **Missing** | No `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image` |
| Canonical URL (`<link rel="canonical">`) | **Missing** | Risk of duplicate indexing across `*.vercel.app` preview URLs and custom domains |
| `robots.txt` & `sitemap.xml` | **Missing** | Absent from [`public/`](file:///home/hrittik702/Desktop/Portfolio/public/) and [`dist/`](file:///home/hrittik702/Desktop/Portfolio/dist/) |
| Structured Data (JSON-LD) | **Missing** | No `Person` or `ProfilePage` schema linking GitHub, LinkedIn, LeetCode, education, and skills |
| Social Sharing Readiness | **Poor** | Sharing on LinkedIn, GitHub READMEs, Discord, or Slack renders a bare link without a preview image, structured summary, or rich card |
| Image `alt` attributes | **Good** | Descriptive `alt` on `profile.webp` and `connect-karo.webp`; `alt=""` on decorative toolkit icons |
| Semantic HTML & Headings | **Good (with minor notes)** | Uses `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<figcaption>`, `<footer>`. Valid `h1 -> h2 -> h3 -> h4` outline (one minor semantic quirk: `<h4>` used for college name in Education purely for styling scale) |

---

## Part B: Accessibility Audit (WCAG 2.1 Evaluation)

> **Verification Boundary:** Color contrast was **mathematically computed** from exact CSS hex colors in [`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css). Semantic DOM, ARIA attributes, keyboard handlers, and reduced-motion rules were verified in JSX/CSS. **Live keyboard tab order, screen-reader announcement behavior, zoom scaling at 200%, and computed DOM focus styles remain Not verified** due to the browser subagent blocker.

### 1. Mathematically Verified Color Contrast Ratios

| Pairing (Foreground on Background) | Usage | Contrast Ratio | WCAG 2.1 Result |
| --- | --- | --- | --- |
| `--ink` (`#192e28`) on `--paper` (`#f6f3e9`) | Primary body, nav, headings | **`12.93:1`** | Pass AA & AAA |
| `--green` (`#265d42`) on `--paper` (`#f6f3e9`) | `em`, `.role-link`, `.timeline-date` | **`6.94:1`** | Pass AA (nearly AAA) |
| `--green` (`#265d42`) on `#eaf0df` | Toolkit group `h4` headings | **`6.61:1`** | Pass AA |
| `--green` (`#265d42`) on `#e5eccf` | Featured card `.label` | **`6.32:1`** | Pass AA |
| `--ink` (`#192e28`) on `#e5eccf` | Featured card text & heading | **`11.78:1`** | Pass AA & AAA |
| `--ink` (`#192e28`) on `#fffdf6` | Skill pills inside Toolkit | **`14.11:1`** | Pass AA & AAA |
| `--paper` (`#f6f3e9`) on `#203b31` | Dark project card headings & links | **`10.93:1`** | Pass AA & AAA |
| `#d8e1d4` on `#203b31` | Dark project card summary | **`9.03:1`** | Pass AA & AAA |
| `--lime` (`#d2ec87`) on `#203b31` / `#192e28` | Dark section `em` & `.label` | **`9.29:1` / `11.00:1`** | Pass AA & AAA |
| `--ink` (`#192e28`) on `--lime` (`#d2ec87`) | Footer primary CTA `.button` | **`11.00:1`** | Pass AA & AAA |
| `#ffffff` on `--green` (`#265d42`) | `.button:hover` | **`7.70:1`** | Pass AA & AAA |
| `--line` (`#b9c2ad`) border on `--paper` (`#f6f3e9`) | Mobile `.menu-toggle` border (`style.css:224`) | **`1.66:1`** | **Fail WCAG 1.4.11** (`< 3:1` UI component boundary) |

### 2. Accessibility Issues by Severity

#### High / Moderate Severity (Confirmed in Source)
1. **WCAG 2.4.1 / UX — Skip Link Skips Entire Hero ([`src/App.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/App.jsx#L28-L30)):** `<a className="skip" href="#projects">Skip to work</a>` jumps straight to `#projects`, bypassing both `<nav>` and the entire `Hero` section (`<h1>`, intro pitch, and `Download résumé`). Best practice is skipping navigation to `<main id="main-content" tabIndex={-1}>`. Additionally, `.skip:focus` ([`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L43-L47)) lacks padding, causing focus background box clipping around text.
2. **WCAG 1.4.11 (Non-text Contrast) — Low-Contrast Mobile Menu Button Border ([`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L224)):** `.menu-toggle` uses `border: 1px solid var(--line)` (`#b9c2ad` on `#f6f3e9` = **`1.66:1`**), falling below the `3:1` threshold for interactive UI component boundaries (similarly `#fffdf6` pill background vs `#eaf0df` toolkit panel background has subtle edge contrast, though skill pills are non-interactive list items).
3. **WCAG 2.4.4 / Link Context — `↗` Symbol Ambiguity & External Link Cues:**
   - Hero `"Open to full-stack roles and internships ↗"` ([`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L26)) uses `↗` on an internal `#contact` fragment link, conflicting with external links (`GitHub ↗`, `LinkedIn ↗`, `LeetCode ↗`) and potentially misleading screen-reader/sighted users (`↗` isn't hidden with `aria-hidden="true"` unlike `↓` on line 19!).
   - In [`src/Projects.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Projects.jsx#L22-L27), `Live demo` and `Source code` have `aria-label` overrides (`"Live demo for Connect-Karo"`), which is helpful for link differentiation (WCAG 2.4.4), though visual text lacks `↗` or external destination cues.

#### Low Severity / Observations
4. **Heading Structure in Education ([`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L113-L114)):** Using `<h4>` for institution names under `<h3>` degree names treats institution as a sub-heading of the degree rather than metadata (`<p>`).
5. **Fixed `width` / `height` & `rem` Units:** Typography scales cleanly with `rem` and `clamp()`, supporting browser text zooming, **except** the `4.2rem` minimum `h1` size risks clipping/overflow at narrow viewports or enlarged text sizes.
6. **Accessible Strengths Already Implemented:**
   - Strong `:focus-visible { outline: 3px solid currentColor; outline-offset: 4px; }` ([`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L34-L37)).
   - Proper `@media (prefers-reduced-motion: no-preference)` guard wrapping all animations and smooth scrolling ([`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L323-L365)) plus `.entered:focus-within { animation: none; }`.
   - `Navigation.jsx` implements `aria-expanded`, `aria-controls="section-links"`, `aria-label="Main navigation"`, and `Escape` key collapse returning focus to the toggle button.
   - `<footer id="contact" tabIndex="-1">` aids fragment navigation focus transfer.
