import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import TransitionLink from "../ui/TransitionLink.jsx";
import { useTheme } from "../../hooks/useTheme.js";
import { IconClose, IconCommand, IconMenu, IconMoon, IconSun } from "../ui/Icons.jsx";

const NAV_ITEMS = [
  { href: "/projects", label: "Projects", code: "01" },
  { href: "/research", label: "Research", code: "02" },
  { href: "/about", label: "About", code: "03" },
  { href: "/resume", label: "Résumé", code: "04" },
];

function isRouteActive(currentPath, itemHref) {
  if (itemHref === "/") return currentPath === "/";
  return currentPath === itemHref || currentPath.startsWith(`${itemHref}/`);
}

export default function AppHeader({ onOpenPalette }) {
  const [location] = useLocation();
  const { resolvedTheme, cycleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    function onKeyDown(event) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    }
    function onPointerDown(event) {
      if (
        drawerRef.current &&
        !drawerRef.current.contains(event.target) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(event.target)
      ) {
        setMobileOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/90 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <TransitionLink
          href="/"
          className="group inline-flex min-h-11 items-center gap-2.5 text-sm font-bold tracking-tight text-[var(--text-primary)] no-underline"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] font-mono-tech text-xs font-extrabold tracking-tighter text-[var(--text-primary)] transition-colors group-hover:border-[var(--accent-signal)]"
          >
            HM<span className="text-[var(--accent-signal)]">.</span>
          </span>
          <span className="flex flex-col leading-tight">
            <span>Hrittik Maurya</span>
            <span className="font-mono-tech text-[0.66rem] font-medium text-[var(--text-muted)]">
              FULL-STACK // SYS
            </span>
          </span>
        </TransitionLink>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(location, item.href);
            return (
              <TransitionLink
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex min-h-10 items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium no-underline transition-colors ${
                  active
                    ? "bg-[var(--bg-subtle)] text-[var(--text-primary)] font-semibold"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]/60 hover:text-[var(--text-primary)]"
                }`}
              >
                <span className="font-mono-tech text-[0.68rem] text-[var(--text-muted)]">
                  {item.code}
                </span>
                <span>{item.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-[0.55rem] h-0.5 rounded-full bg-[var(--accent-signal)]"
                  />
                )}
              </TransitionLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette (Ctrl+K)"
            className="hidden min-h-10 items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono-tech text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--text-primary)] hover:text-[var(--text-primary)] sm:inline-flex"
          >
            <IconCommand className="h-3.5 w-3.5" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={cycleTheme}
            aria-label={
              resolvedTheme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
            title="Toggle color theme"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-signal)]"
          >
            <span className="theme-icon-moon">
              <IconMoon className="h-4 w-4" />
            </span>
            <span className="theme-icon-sun">
              <IconSun className="h-4 w-4" />
            </span>
          </button>

          <button
            ref={toggleBtnRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? (
              <IconClose className="h-5 w-5" />
            ) : (
              <IconMenu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          ref={drawerRef}
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] md:hidden"
        >
          <ul className="shell flex flex-col gap-1 py-3">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(location, item.href);
              return (
                <li key={item.href}>
                  <TransitionLink
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-11 items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium no-underline ${
                      active
                        ? "bg-[var(--bg-subtle)] text-[var(--text-primary)] font-semibold"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-tech text-xs text-[var(--accent-signal)]">
                      {item.code}
                    </span>
                  </TransitionLink>
                </li>
              );
            })}
            <li className="mt-1 border-t border-[var(--border-hairline)] pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPalette();
                }}
                className="flex min-h-11 w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
              >
                <span>Quick Jump & Theme Actions</span>
                <span className="font-mono-tech text-xs">CMD+K</span>
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
