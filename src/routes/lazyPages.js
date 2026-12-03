import HomePage from "../pages/HomePage.jsx";

const importers = {
  projects: () => import("../pages/ProjectsPage.jsx"),
  projectDetail: () => import("../pages/ProjectDetailPage.jsx"),
  research: () => import("../pages/ResearchPage.jsx"),
  researchDetail: () => import("../pages/ResearchDetailPage.jsx"),
  about: () => import("../pages/AboutPage.jsx"),
  resume: () => import("../pages/ResumePage.jsx"),
  notFound: () => import("../pages/NotFoundPage.jsx"),
};

export const resolvedPages = {
  home: HomePage,
  projects: null,
  projectDetail: null,
  research: null,
  researchDetail: null,
  about: null,
  resume: null,
  notFound: null,
};

export async function preloadRouteModule(pathname) {
  const clean = pathname === "/" ? "/" : pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") return;

  if (clean === "/projects") {
    resolvedPages.projects = (await importers.projects()).default;
  } else if (clean.startsWith("/projects/")) {
    resolvedPages.projectDetail = (await importers.projectDetail()).default;
    resolvedPages.notFound = (await importers.notFound()).default;
  } else if (clean === "/research") {
    resolvedPages.research = (await importers.research()).default;
  } else if (clean.startsWith("/research/")) {
    resolvedPages.researchDetail = (await importers.researchDetail()).default;
    resolvedPages.notFound = (await importers.notFound()).default;
  } else if (clean === "/about") {
    resolvedPages.about = (await importers.about()).default;
  } else if (clean === "/resume") {
    resolvedPages.resume = (await importers.resume()).default;
  } else {
    resolvedPages.notFound = (await importers.notFound()).default;
  }
}

export { importers };
