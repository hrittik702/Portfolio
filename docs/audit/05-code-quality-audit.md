# 05 — Code Quality and Engineering Practices Audit

## 1. Readability, Organization & Naming Conventions

- **Overall Code Clarity:** JSX modules are small and readable (`7` to `179` lines per file), using modern ESM syntax and consistent double-quoted formatting.
- **Inconsistent Module Organization:**
  - [`projects.js`](file:///home/hrittik702/Desktop/Portfolio/projects.js) sits at the **repository root** (left over from the vanilla static site) instead of `src/data/`, whereas [`src/Toolkit.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Toolkit.jsx#L1-L43) and [`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx) embed data inline.
  - [`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx) groups four unrelated components (`Hero`, `About`, `Education`, `Contact`), while `Navigation`, `Projects`, and `Toolkit` each occupy separate files.
  - [`src/Toolkit.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Toolkit.jsx#L45-L65) returns an array (`groups.map(...)`) without a wrapping container or `<>...</>` fragment.

---

## 2. CSS Duplication, Cascade Overrides & Dead Code (Exact Line References)

[`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css) shows clear signs of four sequential editing passes appended rather than refactored, creating conflicting overrides and dead selectors:

| Finding | File & Line(s) | Details & Practical Consequence |
| --- | --- | --- |
| **Tailwind v4 `@layer` vs. Unlayered CSS Conflict** | [`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L1-L3), [`L183-L185`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L183-L185), [`L415-L419`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L415-L419) | Custom rules are unlayered, so they override `@layer utilities`. `m-0` in `Toolkit.jsx:49` is overridden by `.skills { margin-top: 0.8rem; }`; `w-full` in `Projects.jsx:33` is overridden by `.project-card:first-child .project-preview { width: 95%; }`. |
| **Duplicate `.hero` Definition** | [`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L78-L84) & [`L422-L425`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L422-L425) | `grid-template-columns` and `padding-block` are defined at lines 78–84 and immediately overwritten at lines 422–425. |
| **Duplicate `h1` / `.hero h1` Rules** | [`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L99-L102) & [`L437-L440`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L437-L440) | `h1` (`clamp(4.3rem, 9.8vw, 9rem)`) is overridden by `.hero h1` (`clamp(4.2rem, 8.6vw, 8rem)`). |
| **Duplicate `figure` / `.hero figure` Rules** | [`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L122-L126) & [`L447-L452`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L447-L452) | `figure` initially sets `background: var(--lime)`, then `.hero figure` overrides it with `background: #e6e9d9; border-radius: 48% 48% ...`. |
| **Duplicate `.skills li` Selector** | [`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L186-L190) & [`L271-L277`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L271-L277) | Padding and styling are split across two separate `.skills li` blocks 85 lines apart. |
| **Overridden `.motto` & `.toolkit-title` & `footer .email`** | [`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L206-L208), [`L247-L260`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L247-L260), [`L309-L313`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L309-L313), [`L470-L487`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L470-L487) | `.email` sets `clamp(1.2rem, 3vw, 2rem)` on line 207 then `1rem` on line 311; `.motto` sets `max-width: 14em` then `none`; `.toolkit-title` sets `margin: 2rem 0 1rem` then `margin-top: 0`. |
| **Duplicate `@media (max-width: 700px)` Blocks** | [`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L213-L245) & [`L488-L496`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L488-L496) | Mobile `figure` sets `width: min(95%, 24rem)` at line 242 and adds `max-width: 20rem` at line 494; `.hero` grid columns overridden twice. |
| **Unused CSS Selectors** | [`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L169), [`L180-L182`](file:///home/hrittik702/Desktop/Portfolio/src/style.css#L180-L182) | `.all` (line 169) and `.split .lead + h3` (line 180) match zero DOM elements anywhere in the app. |
| **Dead HTML Markup** | [`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L111), [`L127`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L127) | `<div className="timeline-dot"></div>` has no matching CSS rules in `src/style.css`. |
| **16 Dead Legacy Files** | `Assets/` (`15` files) + [`hero-bg - reverse.jpg`](file:///home/hrittik702/Desktop/Portfolio/hero-bg%20-%20reverse.jpg) | `11 MB` + `1.4 MB` of completely unreferenced media left in the repository. |

---

## 3. React Anti-Patterns, Hardcoding & Error Handling

1. **Synchronous `setState` Inside `useEffect` ([`src/Navigation.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Navigation.jsx#L16-L17)):** Calling `setInteractive(true)` unconditionally on mount forces an immediate second render pass (`react-hooks/set-state-in-effect` violation under modern React ESLint rules) and triggers the mobile menu collapse shift.
2. **Imperative DOM Mutation from Root Component ([`src/App.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/App.jsx#L20-L22)):** `document.querySelectorAll(".project-card, .tool-group, .timeline-item")` couples `App.jsx` directly to child CSS class names and bypasses React refs.
3. **Missing `<StrictMode>` & Error Boundary ([`src/main.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/main.jsx#L5-L7)):** Neither `<StrictMode>` nor an Error Boundary wraps `<App />`. `document.getElementById("root")` assumes `#root` is non-null.
4. **Unchecked Ref Dereferences ([`src/Navigation.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Navigation.jsx#L20-L21), [`L31`](file:///home/hrittik702/Desktop/Portfolio/src/Navigation.jsx#L31)):** `list.current.contains(...)` and `toggle.current.focus()` lack null guards (`?.`).
5. **HTML Entities Inside JSX String Literals ([`src/Sections.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L77), [`L84`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L84), [`L91`](file:///home/hrittik702/Desktop/Portfolio/src/Sections.jsx#L91)):** URLs write `&amp;` inside string literals (`src="...&amp;theme=..."`), which works in JSX attribute parsing but breaks if refactored into plain JS constants or template literals.
6. **Hardcoded Values:** Breakpoints (`700px` in `Navigation.jsx:18` & `style.css:213,488`; `701px` in `Projects.jsx:56`; `800px` in `style.css:409`), 8+ raw hex colors outside `:root` tokens (`#698076`, `#d8e1d4`, `#fffdf6`, `#658071`, `#203b31`, `#e5eccf`, `#e6e9d9`, `#eaf0df`), and inline personal/education/social data inside JSX.
7. **Key Stability ([`src/Projects.jsx`](file:///home/hrittik702/Desktop/Portfolio/src/Projects.jsx#L60)):** `key={project.repository}` works for current projects, but assumes every project has a unique non-empty `repository` string.

---

## 4. Type Safety, Testing, Tooling & Documentation

- **Type Safety (`0%`):** Pure `.js`/`.jsx` codebase with no TypeScript, no JSDoc annotations, and no runtime schema checks on [`projects.js`](file:///home/hrittik702/Desktop/Portfolio/projects.js).
- **Automated Testing (`0%`):** Zero unit, component, integration, accessibility, or end-to-end tests (`vitest`, `@testing-library/react`, `playwright` are absent).
- **Linting & Formatting (`0%`):** No ESLint, Stylelint, or Prettier configs exist (`.bin/` contains only `vite`, `rolldown`, `jiti`, `nanoid`).
- **Dependency Hygiene:** Small dependency tree (`79` lockfile packages, `0` known vulnerabilities), **but** carrying both `react`/`react-dom` and `tailwindcss` v4 for minimal dynamic behavior represents unnecessary complexity unless expanded.
- **Documentation (`0%`):** No `README.md`, setup instructions, build/prerender explanation, or asset directory guide (creating high friction given `Assets/` vs `public/Assets/`).
