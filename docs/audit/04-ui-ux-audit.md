# 04 — UI/UX and Visual Design Audit

> **Verification Boundary:** Visual asset inspection (`public/Assets/profile.webp`, `public/Assets/projects/connect-karo.webp`), full CSS token/layout inspection ([`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css)), and mathematical WCAG contrast calculations were completed directly. **Live browser rendering across Desktop, Tablet, and Mobile viewports and screenshots were NOT captured** because the `browser` subagent failed (`Temporary failure in name resolution` when contacting `daily-cloudcode-pa.googleapis.com`). Every live layout observation below is clearly tagged as source-based vs. visually verified.

---

## 1. Visual Identity & Aesthetic Assessment (Source & Asset Verified)

### Strengths Over Previous `HEAD` Version
Compared to the committed `HEAD` version (which used a stock dark wallpaper background, neon glow, Lenis scroll hijack, and glitching monospace headings), the uncommitted rewrite establishes a **distinctive, editorial software-engineer aesthetic**:
- **Color System:** Warm off-white paper (`--paper: #f6f3e9`), deep forest-green ink (`--ink: #192e28`), sage accent (`--green: #265d42`), and crisp chartreuse highlight (`--lime: #d2ec87`), alternating light/dark section bands (`Hero` light → `Projects` dark → `About & Education` light → `Contact` dark).
- **Typographic Pairing:** High-contrast editorial `Georgia, serif` headings (`letter-spacing: -0.06em; line-height: 0.95`) paired with `system-ui, sans-serif` body copy and `ui-monospace` uppercase labels/tech tags.
- **Hero Portrait (`public/Assets/profile.webp` — visually inspected):** Sharp outdoor portrait (`640x640`, `43 KB`) framed inside an arched `.hero figure` (`border-radius: 48% 48% 0.4rem 0.4rem`, rotated `1.5deg`) with `object-position: center 36%` that properly frames the head and shoulders.

---

## 2. Specific Design, Consistency & UX Defects (Source & Asset Verified)

### 2.1 Typography & Mobile Sizing Risk
- **Oversized Mobile `h1` Floor ([`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L437-L440)):** `.hero h1` sets `font-size: clamp(4.2rem, 8.6vw, 8rem)` (`67.2px` minimum at `16px` root). Inside a `90%`-wide `.shell` on `320px`–`375px` viewports (`288px`–`337.5px` content width), the 10-character word `"developer."` at `67.2px` leaves virtually zero margin and risks horizontal overflow or clipping—especially on Linux systems lacking `Georgia`, where wider fallback serifs (`DejaVu Serif`, `Liberation Serif`) are substituted.
- **Unstyled System Serif Fallback Variance:** `Georgia` is not pre-installed on standard Linux distributions; relying on generic `serif` fallback alters stroke weight and character width unpredictably across OSes.

### 2.2 Visual Clutter & Component Inconsistencies
- **Featured Card vs. Secondary Cards Imbalance ([`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L370-L392)):** `Connect-Karo` (`:first-child`) sits on a light `#e5eccf` surface with a `4.5rem` title and preview image, while `Shelfwise` and `Stayly` sit side-by-side on dark `#203b31` cards with small text, no previews, and only a `Source code` link. Visually, the bottom two projects read like secondary footnotes rather than flagship full-stack work.
- **Screenshot Quality Issue (`public/Assets/projects/connect-karo.webp` — visually inspected):**
  - The hero headline in the Connect-Karo screenshot reads **"The future of"** (apparently caught mid-animation on a rotating phrase), leaving the screen looking incomplete.
  - The embedded dashboard mockup displays generic placeholder profiles (`"Sarah Jenkins — Senior SWE @ Google"`, `"Rahul Mehta — PM @ Meta"`, `"Emily Chen — Founder @ Stealth"`, `dashboard.connect-karo.edu`), creating a template-demo impression rather than authentic student-alumni usage.
- **Dark GitHub Widgets Inside Light Panel ([`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L72-L92)):** Inside `.toolkit-panel` (`background: #eaf0df`), opening `<details class="activity">` displays three `github_dark` / `github-dark-blue` stat cards—introducing an unstyled dark-blue visual block inside a warm sage-cream light container.
- **Footer Label Color Mismatch ([`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L148-L152)):** `.work .label` is explicitly styled `color: var(--lime)`, whereas `footer .label` (`"FULL-STACK OPPORTUNITIES"`) was omitted and stays `--paper` (`#f6f3e9`), breaking section parity between dark bands.
- **Wordmark SVGs Compressed to `30x30px` ([`src/Toolkit.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Toolkit.jsx#L22-L31)):** Wordmark SVGs (`nodejs-original-wordmark.svg`, `mongoose-original-wordmark.svg`, `mysql-original-wordmark.svg`, `mongodb-original-wordmark.svg`) contain horizontal text inside `width="30" height="30"` boxes (`object-fit: contain`), rendering the embedded wordmark text nearly unreadable.
- **Dead Timeline Markup ([`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L111-L127)):** `<div className="timeline-dot"></div>` exists in both Education entries without any styling in `src/style.css`.

### 2.3 Responsive Breakpoint & Hydration Layout Issues
- **Breakpoint Mismatch (`700px` vs. `701px` vs. `800px`):**
  - Mobile nav & `.hero`/`.split` collapse at `<= 700px` ([`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L213), [`src/Navigation.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Navigation.jsx#L18)).
  - Project cards switch to 2 columns at `>= 701px` (`min-[701px]:grid-cols-2` in [`src/Projects.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Projects.jsx#L56)).
  - Featured card 2-column image split does not activate until `>= 800px` ([`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L409)).
  - **Consequence (Source-based):** On standard `768px` tablet viewports (`701px–799px`), `#project-cards` becomes a 2-column grid while the wide featured `Connect-Karo` card remains stacked vertically rather than sitting side-by-side.
- **Mobile Post-Hydration Nav Collapse (Source-based CLS Risk):** SSR HTML renders `<button hidden="" class="menu-toggle">` and leaves `#section-links` visible in flex-wrap layout. On client mount, `setInteractive(true)` ([`src/Navigation.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Navigation.jsx#L17)) removes `hidden` and hides `#section-links` via `.menu-toggle:not([hidden])[aria-expanded="false"] + #section-links`, collapsing navbar height and shifting the mobile Hero upward right after JS executes.

### 2.4 Animation, Interaction Feedback & Missing States
- **Backward Scroll-Reveal Flash ([`src/App.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/App.jsx#L9-L22), [`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L333-L356)):** `.project-card`, `.tool-group`, and `.timeline-item` have no initial hidden/offset style (`opacity: 1`). When `IntersectionObserver` adds `.entered` (`threshold: 0.12`), `@keyframes enter` snaps already-visible elements **back** to `opacity: 0.45` and `translateY(12px)` before animating up—creating an unintended flicker.
- **Arrow Affordance Inconsistency:** Hero `"Open to full-stack roles and internships ↗"` ([`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L26)) uses `↗` (everywhere else reserved for external links/mailto) on an internal `#contact` anchor.
- **Theme Support:** No dark-mode palette or `prefers-color-scheme: dark` media query exists.
- **Loading, Empty & Error States:** No loading indicator or broken-image fallback inside `<details class="activity">`; no empty state guard if `projects` is empty.

---

## 3. Live Rendered Verification Status (`Not verified`)

Because the headless `browser` subagent could not start due to DNS failure, the following items are **Not verified visually**:
- Actual rendered spacing, wrapping, and horizontal overflow (`scrollWidth > innerWidth`) at `1440x900`, `768x1024`, and `375x812`.
- Actual visual appearance of the mobile `"Menu"` drawer open/closed states.
- Live appearance of the 3 external GitHub stats SVGs inside `<details class="activity">`.
- Actual hover/focus visual states and scroll-reveal behavior in motion.
