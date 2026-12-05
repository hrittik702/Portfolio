import { useEffect, useState } from "react";
import { profile } from "../../content/profile.js";
import { useTheme } from "../../hooks/useTheme.js";
import { IconClose, IconCommand, IconMenu } from "../ui/Icons.jsx";

export const NAV_ITEMS = [
  { id: "projects", href: "#projects", label: "Projects", code: "01" },
  { id: "research", href: "#research", label: "Research", code: "02" },
  { id: "about", href: "#about", label: "About", code: "03" },
  { id: "resume", href: "#resume", label: "Résumé", code: "04" },
  { id: "contact", href: "#contact", label: "Contact", code: "05" },
];

export default function AppHeader({
  onOpenPalette,
  activeSection = "",
  isNotFound = false,
}) {
  const { preference, setThemePreference } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const prefix = isNotFound ? "/" : "";
  const homeHref = isNotFound ? "/" : "#top";

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleEscape = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [mobileOpen]);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/92 backdrop-blur-md">
      <div className="shell flex min-h-16 items-center justify-between gap-3 py-2">
        <a
          href={homeHref}
          onClick={() => setMobileOpen(false)}
          className="group inline-flex min-h-[44px] items-center gap-2.5 text-[var(--text-primary)] no-underline"
        >
          <span className="font-semibold tracking-tight">{profile.name}</span>
          <span className="hidden text-xs text-[var(--text-muted)] lg:inline">
            {profile.role}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = !isNotFound && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`${prefix}${item.href}`}
                aria-current={active ? "location" : undefined}
                className={`inline-flex min-h-[44px] items-center gap-1.5 border-b-2 px-2.5 text-sm no-underline transition-colors ${
                  active
                    ? "border-[var(--accent-signal)] font-semibold text-[var(--text-primary)]"
                    : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span className="font-mono-tech text-[0.68rem] text-[var(--text-muted)]">
                  {item.code}
                </span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            title="Open command palette (⌘K / Ctrl+K)"
            className="hidden min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:inline-flex"
          >
            <IconCommand className="h-3.5 w-3.5" />
            <span>Palette</span>
          </button>

          <select
            aria-label="Color theme"
            value={preference}
            onChange={(e) => setThemePreference(e.target.value)}
            className="theme-select rounded-md border border-[var(--border-hairline)]"
          >
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? (
              <IconClose className="h-5 w-5" />
            ) : (
              <IconMenu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <noscript>
        <nav
          aria-label="No-script section navigation"
          className="shell flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[var(--border-hairline)] py-2 text-sm md:hidden"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`${prefix}${item.href}`}
              className="py-1 text-[var(--text-secondary)] underline underline-offset-4"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </noscript>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="shell flex flex-col py-3"
          >
            {NAV_ITEMS.map((item) => {
              const active = !isNotFound && activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`${prefix}${item.href}`}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "location" : undefined}
                  className={`flex min-h-[44px] items-center justify-between border-b border-[var(--border-hairline)] py-2 text-base no-underline ${
                    active
                      ? "font-semibold text-[var(--accent-signal)]"
                      : "text-[var(--text-primary)]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    {item.code}
                  </span>
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPalette();
              }}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-sm font-medium text-[var(--text-primary)]"
            >
              <IconCommand className="h-4 w-4" />
              <span>Command Palette</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
