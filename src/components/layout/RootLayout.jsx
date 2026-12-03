import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import AppHeader from "./AppHeader.jsx";
import ContactFooter from "./ContactFooter.jsx";
import ErrorBoundary from "./ErrorBoundary.jsx";
import { getRouteSeo } from "../../routes/seo.js";

const CommandPalette = lazy(() => import("../ui/CommandPalette.jsx"));

export default function RootLayout({ children }) {
  const [location] = useLocation();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteMounted, setPaletteMounted] = useState(false);
  const firstMountRef = useRef(true);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    const seo = getRouteSeo(location);
    if (typeof document !== "undefined") {
      document.title = seo.title;
      const desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute("content", seo.description);
      const canon = document.querySelector('link[rel="canonical"]');
      if (canon) canon.setAttribute("href", seo.canonical);
    }

    if (firstMountRef.current) {
      firstMountRef.current = false;
      return;
    }

    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    setAnnouncement(`Navigated to ${seo.title}`);
  }, [location]);

  useEffect(() => {
    function handleGlobalShortcut(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteMounted(true);
        setPaletteOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleGlobalShortcut);
    return () => window.removeEventListener("keydown", handleGlobalShortcut);
  }, []);

  function openPalette() {
    setPaletteMounted(true);
    setPaletteOpen(true);
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div role="status" aria-live="polite" className="sr-only">
        {announcement}
      </div>

      <AppHeader onOpenPalette={openPalette} />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>
      </main>

      <ContactFooter />

      {paletteMounted && (
        <Suspense fallback={null}>
          <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}
