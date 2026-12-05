import { useCallback, useEffect, useState } from "react";
import { ThemeProvider } from "./hooks/useTheme.js";
import RootLayout from "./components/layout/RootLayout.jsx";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { isValidPortfolioPath } from "./routes/seo.js";

const TRACKED_SECTIONS = ["projects", "research", "about", "resume", "contact"];

function getClientPathname() {
  if (typeof window === "undefined") return "/";
  return window.location.pathname || "/";
}

export default function App({ ssrPath }) {
  const pathname = ssrPath ?? getClientPathname();
  const isNotFound = !isValidPortfolioPath(pathname);
  const [expandedProjectSlug, setExpandedProjectSlug] = useState(null);
  const [activeSection, setActiveSection] = useState("");

  const handleToggleProject = useCallback((slug) => {
    setExpandedProjectSlug((prev) => (prev === slug ? null : slug));
  }, []);

  const handleSelectProjectFromPalette = useCallback((slug) => {
    setExpandedProjectSlug(slug);
  }, []);

  useEffect(() => {
    if (isNotFound || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const elements = TRACKED_SECTIONS.map((id) =>
      document.getElementById(id),
    ).filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isNotFound]);

  return (
    <ThemeProvider>
      <RootLayout
        pathname={pathname}
        isNotFound={isNotFound}
        activeSection={activeSection}
        onSelectProject={handleSelectProjectFromPalette}
      >
        {isNotFound ? (
          <NotFoundPage />
        ) : (
          <HomePage
            expandedProjectSlug={expandedProjectSlug}
            onToggleProject={handleToggleProject}
          />
        )}
      </RootLayout>
    </ThemeProvider>
  );
}
