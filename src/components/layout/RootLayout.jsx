import { Suspense, lazy, useEffect, useState } from "react";
import { getRouteSeo } from "../../routes/seo.js";
import AppHeader from "./AppHeader.jsx";
import ContactFooter from "./ContactFooter.jsx";
import ErrorBoundary from "./ErrorBoundary.jsx";

const CommandPalette = lazy(() => import("../ui/CommandPalette.jsx"));

function upsertMeta(attrName, attrValue, content) {
  if (typeof document === "undefined") return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel, href) {
  if (typeof document === "undefined") return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function upsertJsonLd(data) {
  if (typeof document === "undefined") return;
  let script = document.head.querySelector('script[type="application/ld+json"]');
  if (!data) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement("script");
    script.setAttribute("type", "application/ld+json");
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export default function RootLayout({
  pathname = "/",
  isNotFound = false,
  activeSection = "",
  onSelectProject,
  children,
}) {
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const seo = getRouteSeo(isNotFound ? "/404" : pathname);
    document.title = seo.title;
    upsertMeta("name", "description", seo.description);
    upsertMeta("name", "robots", seo.robots);
    upsertLink("canonical", seo.canonical);
    upsertMeta("property", "og:title", seo.title);
    upsertMeta("property", "og:description", seo.description);
    upsertMeta("property", "og:url", seo.canonical);
    upsertMeta("property", "og:type", seo.ogType);
    upsertMeta("property", "og:image", seo.ogImage);
    upsertMeta("name", "twitter:title", seo.title);
    upsertMeta("name", "twitter:description", seo.description);
    upsertMeta("name", "twitter:image", seo.ogImage);
    upsertJsonLd(seo.jsonLd);
  }, [pathname, isNotFound]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <AppHeader
        onOpenPalette={() => setPaletteOpen(true)}
        activeSection={activeSection}
        isNotFound={isNotFound}
      />

      <main id="main-content" tabIndex={-1} className="flex-1">
        <ErrorBoundary resetKey={pathname}>{children}</ErrorBoundary>
      </main>

      <ContactFooter isNotFound={isNotFound} />

      {paletteOpen && (
        <Suspense fallback={null}>
          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            onSelectProject={onSelectProject}
            isNotFound={isNotFound}
          />
        </Suspense>
      )}
    </div>
  );
}
