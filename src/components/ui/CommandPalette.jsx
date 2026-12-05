import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { profile } from "../../content/profile.js";
import { featuredProjects } from "../../content/projects.js";
import { useTheme } from "../../hooks/useTheme.js";
import { useCopyEmail } from "../../hooks/useCopyEmail.js";
import { IconArrowRight, IconClose } from "./Icons.jsx";

export default function CommandPalette({
  open,
  onClose,
  onSelectProject,
  isNotFound = false,
}) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const { setThemePreference } = useTheme();
  const { copy } = useCopyEmail(profile.email);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const jumpToSection = useCallback(
    (sectionId) => {
      if (isNotFound) {
        window.location.assign(sectionId === "top" ? "/" : `/#${sectionId}`);
        return;
      }
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

      if (sectionId === "top") {
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        window.history.replaceState(null, "", "/");
        return;
      }

      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
        window.history.replaceState(null, "", `#${sectionId}`);
      }
    },
    [isNotFound],
  );

  const actions = useMemo(
    () => [
      {
        id: "nav-top",
        group: "Section",
        label: "Top — Overview",
        hint: "#top",
        run: () => jumpToSection("top"),
      },
      {
        id: "nav-projects",
        group: "Section",
        label: "Projects — Full-Stack Systems",
        hint: "#projects",
        run: () => jumpToSection("projects"),
      },
      {
        id: "nav-research",
        group: "Section",
        label: "Research — Air-Pollution Time-Series ML",
        hint: "#research",
        run: () => jumpToSection("research"),
      },
      {
        id: "nav-about",
        group: "Section",
        label: "About — Bio, Toolkit & C++ DSA",
        hint: "#about",
        run: () => jumpToSection("about"),
      },
      {
        id: "nav-education",
        group: "Section",
        label: "Education & Campus Engineering",
        hint: "#education",
        run: () => jumpToSection("education"),
      },
      {
        id: "nav-resume",
        group: "Section",
        label: "Résumé — Engineering Dossier",
        hint: "#resume",
        run: () => jumpToSection("resume"),
      },
      {
        id: "nav-contact",
        group: "Section",
        label: "Contact — Email & Profiles",
        hint: "#contact",
        run: () => jumpToSection("contact"),
      },
      ...featuredProjects.map((p) => ({
        id: `proj-${p.slug}`,
        group: "Case Study",
        label: `${p.name} — ${p.category}`,
        hint: `#project-${p.slug}`,
        run: () => {
          onSelectProject?.(p.slug);
          requestAnimationFrame(() => jumpToSection(`project-${p.slug}`));
        },
      })),
      {
        id: "act-copy-email",
        group: "Action",
        label: `Copy Email (${profile.email})`,
        hint: "Clipboard",
        run: () => copy(),
      },
      {
        id: "theme-light",
        group: "Theme",
        label: "Switch to Light Theme",
        hint: "Paper",
        run: () => setThemePreference("light"),
      },
      {
        id: "theme-dark",
        group: "Theme",
        label: "Switch to Dark Theme",
        hint: "Evergreen",
        run: () => setThemePreference("dark"),
      },
      {
        id: "theme-system",
        group: "Theme",
        label: "Use System Theme Preference",
        hint: "Auto",
        run: () => setThemePreference("system"),
      },
    ],
    [copy, jumpToSection, onSelectProject, setThemePreference],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q),
    );
  }, [actions, query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
      setQuery("");
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  function executeItem(item) {
    if (!item) return;
    onClose();
    item.run();
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev + 1) % filtered.length : 0,
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (event.key === "Enter" && filtered[activeIndex]) {
      event.preventDefault();
      executeItem(filtered[activeIndex]);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Command palette"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto w-[min(92vw,36rem)] rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-0 text-[var(--text-primary)] shadow-2xl backdrop:bg-black/55 backdrop:backdrop-blur-xs"
    >
      <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3">
        <span className="font-mono-tech text-xs text-[var(--accent-signal)]">
          CMD
        </span>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Jump to section, project case study, or theme..."
          aria-label="Filter commands"
          className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close command palette"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        >
          <IconClose className="h-4 w-4" />
        </button>
      </div>

      <ul
        role="listbox"
        aria-label="Available commands"
        className="max-h-80 overflow-y-auto p-2"
      >
        {filtered.length === 0 ? (
          <li className="px-3 py-6 text-center text-sm text-[var(--text-muted)]">
            No matching sections or actions found.
          </li>
        ) : (
          filtered.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <li key={item.id} role="option" aria-selected={active}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => executeItem(item)}
                  className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                    active
                      ? "bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="font-mono-tech text-[0.68rem] uppercase text-[var(--text-muted)]">
                      [{item.group}]
                    </span>
                    <span className="font-medium">{item.label}</span>
                  </span>
                  <span className="flex items-center gap-1.5 font-mono-tech text-xs text-[var(--text-muted)]">
                    {item.hint}
                    <IconArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              </li>
            );
          })
        )}
      </ul>
    </dialog>
  );
}
