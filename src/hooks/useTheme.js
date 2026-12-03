import { createContext, createElement, useCallback, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "hm-portfolio-theme";

const ThemeContext = createContext({
  preference: "system",
  resolvedTheme: "light",
  setThemePreference: (_next) => {},
  cycleTheme: () => {},
});

function resolveEffectiveTheme(pref) {
  if (pref === "light" || pref === "dark") return pref;
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return "light";
}

function applyDomTheme(resolved, withTransition = false) {
  if (typeof document === "undefined") return;
  const update = () => {
    document.documentElement.dataset.theme = resolved;
    document.documentElement.style.colorScheme = resolved;
  };
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  if (
    withTransition &&
    !reduced &&
    typeof document.startViewTransition === "function"
  ) {
    document.startViewTransition(update);
  } else {
    update();
  }
}

export function ThemeProvider({ children }) {
  const [preference, setPreference] = useState(() => {
    if (typeof window === "undefined") return "system";
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark" || saved === "system") {
        return saved;
      }
    } catch {
      // Ignore storage access errors in restricted privacy modes
    }
    return "system";
  });

  const [resolvedTheme, setResolvedTheme] = useState(() => {
    if (typeof document !== "undefined" && document.documentElement.dataset.theme) {
      return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    }
    return "light";
  });

  useEffect(() => {
    const nextResolved = resolveEffectiveTheme(preference);
    setResolvedTheme(nextResolved);
    applyDomTheme(nextResolved, false);

    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = () => {
      if (preference === "system") {
        const sys = media.matches ? "dark" : "light";
        setResolvedTheme(sys);
        applyDomTheme(sys, false);
      }
    };
    media.addEventListener("change", handleSystemChange);
    return () => media.removeEventListener("change", handleSystemChange);
  }, [preference]);

  const setThemePreference = useCallback((next) => {
    const valid = next === "light" || next === "dark" ? next : "system";
    setPreference(valid);
    try {
      if (valid === "system") window.localStorage.removeItem(STORAGE_KEY);
      else window.localStorage.setItem(STORAGE_KEY, valid);
    } catch {
      // Ignore storage failures
    }
    const resolved = resolveEffectiveTheme(valid);
    setResolvedTheme(resolved);
    applyDomTheme(resolved, true);
  }, []);

  const cycleTheme = useCallback(() => {
    const current =
      typeof document !== "undefined" &&
      document.documentElement.dataset.theme === "dark"
        ? "dark"
        : "light";
    setThemePreference(current === "dark" ? "light" : "dark");
  }, [setThemePreference]);

  return createElement(
    ThemeContext.Provider,
    {
      value: {
        preference,
        resolvedTheme,
        setThemePreference,
        cycleTheme,
      },
    },
    children,
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
