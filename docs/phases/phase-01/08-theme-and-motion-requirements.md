# 08 — Light/Dark Theme & Advanced Motion Architecture

---

## Part A: Mandatory Light & Dark Theme Requirements

### 1. Preference Resolution, Persistence & Zero-FOUC SSR Boot
- **Three-Tier Resolution Order:**
  1. Explicit user choice stored in `localStorage.getItem("portfolio-theme")` (`"light"` | `"dark"`).
  2. Operating system preference via `window.matchMedia("(prefers-color-scheme: dark)")` when no explicit override is saved (`"system"` default).
  3. Deterministic fallback to `"light"` when storage/media APIs are unavailable.
- **Zero-Flash Initial Rendering (SSR-Safe):**
  - Place a tiny synchronous inline `<script>` (`< 350 B`) inside `<head>` of [`index.html`](file:///home/hrittik702/Desktop/Portfolio/index.html) **before** `<link rel="stylesheet">` that sets `document.documentElement.dataset.theme = resolved` and `document.documentElement.style.colorScheme = resolved` prior to first paint.
  - **Hydration Invariance:** Because `<html>` sits outside `<div id="root">`, React `hydrateRoot` sees identical DOM inside `#root` regardless of theme. The theme toggle button renders both sun/moon SVG paths controlled purely via CSS (`[data-theme="dark"] .theme-icon-sun { ... }`), avoiding `setState`-on-mount hydration flashes (`TD-08`).
- **Live System Listener:** If the user has not locked a manual override (or resets to `System`), listen to `matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ...)` and update smoothly.

### 2. Centralized Semantic Token Architecture (Single Component Set)
Maintain **one** set of React components styled through semantic tokens in [`src/style.css`](file:///home/hrittik702/Desktop/Portfolio/src/style.css) + Tailwind CSS v4 `@theme`:
- Configure `@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));`.
- Define semantic roles (never raw hexes in JSX, resolving `TD-07` & `TD-20`):
  - Surfaces: `--bg-canvas`, `--bg-surface`, `--bg-surface-elevated`, `--bg-subtle`, `--bg-inverse`
  - Typography: `--text-primary`, `--text-secondary`, `--text-muted`, `--text-accent`, `--text-on-accent`
  - Structure & Interactive: `--border-subtle`, `--border-strong` (`>= 3:1` contrast for interactive controls, fixing `TD-14`), `--focus-ring`
  - Status & Diagrams: `--diagram-node`, `--diagram-edge`, `--diagram-active`, `--status-live`, `--status-ongoing`

### 3. Contrast, Asset Adaptation & Theme Controls
- **Contrast Floor (Both Themes):** Normal body text `>= 4.5:1`, large display text `>= 3.0:1`, interactive borders/icons/focus indicators `>= 3.0:1` (WCAG 2.2 AA).
- **Theme-Aware Assets & Diagrams:**
  - Architecture and research pipeline diagrams use inline SVG bound to `var(--diagram-*)` and `currentColor`.
  - Dark-glyph icons (`github`, `express`) use `currentColor` masks or high-contrast badge containers so they never disappear on dark surfaces.
  - Project screenshots sit inside subtle framed browser/device bezels (`1px solid var(--border-subtle)`) so bright screenshots do not glare in Dark mode and dark UI screenshots do not bleed into Dark backgrounds.
- **Accessible Control & Transitions:**
  - Header `<button type="button">` with dynamic `aria-label` (`"Switch to dark theme"` / `"Switch to light theme"`), keyboard focus ring, and optional `⌘K` action.
  - Theme switches apply View Transitions API cross-fade (`180ms`) when supported (disabled on initial page load and skipped instantaneously under `prefers-reduced-motion: reduce`).

---

## Part B: Advanced Animation & Interaction Architecture

### 1. Technology Evaluation & Selection

| Technology | Size Impact | Strengths | Limitations | Recommendation |
| --- | --- | --- | --- | --- |
| **CSS Animations, Transitions & Custom Properties** | `0 kB` | Off-main-thread GPU compositor (`transform`, `opacity`), SSR-ready, zero JS parse cost | Cannot easily animate DOM unmounts or dynamic FLIP layout re-ordering | **Core Baseline (Adopt)** |
| **Web Animations API (WAAPI) + `IntersectionObserver`** | `0 kB` | Native imperative control, cancelable promises, hardware-accelerated | Slightly verbose for multi-element React layout shifts | **Core Baseline (Adopt)** |
| **Native View Transitions API (`document.startViewTransition`)** | `0 kB` | Seamless cross-route & theme morphing with shared `view-transition-name` elements | Progressive enhancement (graceful instant fallback in older browsers) | **Adopt with Fallback** |
| **`Motion` (`motion/react` `LazyMotion` + `domAnimation`)** | `~15 kB` gzip | Declarative React `AnimatePresence`, filter grid FLIP layout projections, clean `useReducedMotion()` | Adds JS weight if full `motion` (`~34 kB`) imported carelessly | **Optional Single Library** *(only via strict `LazyMotion` `m.*` imports if approved)* |
| **GSAP + ScrollTrigger** | `~35+ kB` gzip | Complex timeline scrubbing | Imperative DOM mutations clash with React 19 hydration; overlaps Motion/CSS | **Reject** |
| **WebGL / Three.js** | `~150+ kB` gzip | 3D shaders | Heavy TBT, memory & battery cost; low recruiter signal | **Reject** (use lightweight `< 3 kB` 2D `<canvas>` or SVG if needed) |

---

### 2. Evaluation of All 14 Interaction Categories

| # | Interaction | UX Objective | Proposed Behavior | Tech | Perf Impact | Mobile Behavior | A11y & `prefers-reduced-motion` Fallback | Complexity & Maint. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | **Hero Entrance & Typography** | Crisp, authoritative arrival without delaying LCP | Subtle `translateY(8px -> 0)` + accent rule draw while keeping text readable (`opacity: 1` or `>= 0.85`, never `0`) | CSS Keyframes | Zero TBT / Zero LCP delay | Identical lightweight CSS | Static immediate render under `reduce` | Low |
| 2 | **Page Load Transitions** | Cohesive first paint | Instant prerendered HTML paint—**no blocking preloader curtains** | Native SSR + CSS | Positive | Instant | Native static | Very Low |
| 3 | **Route Transitions** | Spatial continuity between `/` and `/projects/:slug` | `180ms` cross-fade + shared project title/card `view-transition-name` morph; scroll & focus reset to `<main>` | View Transitions API (fallback: instant route swap) | Negligible | Smooth cross-fade | Instant route swap without motion under `reduce`; announces new route title | Low–Medium |
| 4 | **Scroll-Driven Storytelling** | Guide attention through case-study/research pipeline steps | Sticky architecture diagram highlights active stage as corresponding prose scrolls into view (`IntersectionObserver`) | `IntersectionObserver` + CSS state | Very Low (no `scroll` listener layout thrash) | Stacks cleanly with tap-to-select stages | Step buttons remain keyboard/click selectable without scroll motion | Medium |
| 5 | **Section Reveal Animations** | Gentle progressive rhythm below the fold (replaces broken `TD-05`) | Below-fold items animate once (`translateY(10px -> 0)`, `280ms`); above-fold items skip observer completely | `IntersectionObserver` hook + CSS | Very Low (`unobserve` after entry) | Reduced `6px` travel | Disabled completely under `reduce` (`opacity: 1; transform: none`) | Low |
| 6 | **Project Card Interactions** | Signal clickability & preview depth | `2px` lift, border highlight, subtle preview scale (`1.015`), and directional arrow shift | CSS Transitions (`transform`) | GPU-only | Tap active feedback (`scale(0.99)`); no hover traps | Clear `:focus-visible` ring matching card radius | Low |
| 7 | **Navigation Transitions** | Clear active location & smooth mobile drawer | Sliding active indicator pill on desktop; `200ms` clip/height transition on mobile drawer with focus trap | CSS + `Motion` / WAAPI | Very Low | Touch-friendly `44px` rows | Instant open/close under `reduce`; `Escape` closes & restores focus | Low–Medium |
| 8 | **Theme Transitions** | Non-jarring light ↔ dark switch | Synchronized `180ms` View Transition cross-fade (suppressing per-element CSS transition lag) | View Transitions API / CSS class lock | Negligible | Identical | Instant token swap under `reduce` | Low |
| 9 | **Interactive Backgrounds** | Subtle technical atmosphere (e.g., Hero/Research signal grid) | Low-contrast SVG coordinate grid or paused-when-offscreen 2D `<canvas>` time-series imputation trace | SVG or `< 3 kB` 2D `<canvas>` | Pauses via `IntersectionObserver` + `visibilitychange` | Static SVG fallback on small/low-power screens | `aria-hidden="true"`; static frame under `reduce` | Medium |
| 10 | **Cursor-Responsive Elements** | Tactile desktop polish on bento/project borders | Radial CSS gradient border spotlight tracking `--mouse-x`/`--mouse-y` on card container (**no custom cursor replacement!**) | Pointer event CSS vars (`@media (hover: hover) and (pointer: fine)`) | Negligible (`requestAnimationFrame`-throttled or passive) | **Disabled on touch devices** | Purely decorative; native OS cursor preserved `100%` | Low |
| 11 | **Micro-Interactions** | Confirm user actions clearly | Copy-email checkmark morph + polite toast, filter pill counts, button press states | CSS / WAAPI | Negligible | Haptic-like visual tap response | Paired with `aria-live="polite"` text announcement | Low |
| 12 | **Interactive Diagrams** | Let engineers & researchers inspect system/model internals | Clickable/focusable SVG nodes (`Client`, `Express`, `MySQL` or `Sensor Input`, `CNN`, `Transformer`) revealing schema/layer details in an adjacent panel | React state + inline SVG | Very Low | Horizontal scroll or stacked node cards + tap inspector | Nodes rendered as `<button>` / focusable SVG controls with `aria-pressed` & text panel | Medium |
| 13 | **Optional Command Palette (`⌘K`)** | Fast keyboard navigation for engineers | Modal search/jump across routes, case studies, theme switch, and copy email (`Could have`) | `React.lazy` `<dialog>` | `0 B` initial load (async chunk on `⌘K` / click) | Accessible via header search/action icon or desktop-only | Native `<dialog>` focus management, `Escape` close, ARIA combobox roles | Medium |
| 14 | **Optional WebGL / 3D** | Evaluated per Section 12 | **Not recommended / Not planned** — heavy bundle & GPU overhead outweighs value | — | Avoids `~150 kB+` JS cost | Avoids mobile thermal throttling | Eliminates 3D motion-sickness & canvas a11y barriers | Saved |
