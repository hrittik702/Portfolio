import { Suspense, lazy } from "react";
import { Route, Router, Switch } from "wouter";
import { ThemeProvider } from "./hooks/useTheme.js";
import RootLayout from "./components/layout/RootLayout.jsx";
import HomePage from "./pages/HomePage.jsx";
import { importers, resolvedPages } from "./routes/lazyPages.js";

const LazyProjects = lazy(importers.projects);
const LazyProjectDetail = lazy(importers.projectDetail);
const LazyResearch = lazy(importers.research);
const LazyResearchDetail = lazy(importers.researchDetail);
const LazyAbout = lazy(importers.about);
const LazyResume = lazy(importers.resume);
const LazyNotFound = lazy(importers.notFound);

export default function App({ ssrPath, ssrPages } = {}) {
  const routerProps = ssrPath ? { ssrPath } : {};
  const pages = ssrPages || resolvedPages;

  const ProjectsComp = pages.projects || LazyProjects;
  const ProjectDetailComp = pages.projectDetail || LazyProjectDetail;
  const ResearchComp = pages.research || LazyResearch;
  const ResearchDetailComp = pages.researchDetail || LazyResearchDetail;
  const AboutComp = pages.about || LazyAbout;
  const ResumeComp = pages.resume || LazyResume;
  const NotFoundComp = pages.notFound || LazyNotFound;

  return (
    <Router {...routerProps}>
      <ThemeProvider>
        <RootLayout>
          <Suspense
            fallback={
              <div className="shell py-16 font-mono-tech text-xs text-[var(--text-muted)]">
                LOADING MODULE...
              </div>
            }
          >
            <Switch>
              <Route path="/" component={HomePage} />
              <Route path="/projects" component={ProjectsComp} />
              <Route path="/projects/:slug">
                {(params) => <ProjectDetailComp slug={params.slug} />}
              </Route>
              <Route path="/research" component={ResearchComp} />
              <Route path="/research/:slug">
                {(params) => <ResearchDetailComp slug={params.slug} />}
              </Route>
              <Route path="/about" component={AboutComp} />
              <Route path="/resume" component={ResumeComp} />
              <Route component={NotFoundComp} />
            </Switch>
          </Suspense>
        </RootLayout>
      </ThemeProvider>
    </Router>
  );
}
