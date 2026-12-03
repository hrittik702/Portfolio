import { featuredProjects, getProjectBySlug } from "../content/projects.js";
import TransitionLink from "../components/ui/TransitionLink.jsx";
import ArchitectureDiagram from "../components/interactive/ArchitectureDiagram.jsx";
import NotFoundPage from "./NotFoundPage.jsx";
import { IconArrowLeft, IconArrowRight, IconArrowUpRight } from "../components/ui/Icons.jsx";

export default function ProjectDetailPage({ slug }) {
  const projectIndex = featuredProjects.findIndex((p) => p.slug === slug);
  const project = getProjectBySlug(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const prevProject =
    featuredProjects[
      (projectIndex - 1 + featuredProjects.length) % featuredProjects.length
    ];
  const nextProject =
    featuredProjects[(projectIndex + 1) % featuredProjects.length];

  return (
    <article className="shell py-12 sm:py-16">
      <nav aria-label="Breadcrumb" className="mb-6">
        <TransitionLink
          href="/projects"
          className="inline-flex min-h-9 items-center gap-1.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] no-underline hover:text-[var(--accent-signal)]"
        >
          <IconArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Systems Directory</span>
        </TransitionLink>
      </nav>

      {/* Case Study Hero */}
      <header className="border-b border-[var(--border-hairline)] pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="eyebrow text-[var(--accent-signal)]">
            CASE STUDY {project.index} // {project.domainTag}
          </span>
          <span
            className={`font-mono-tech rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              project.statusTone === "live"
                ? "bg-[var(--accent-live-soft)] text-[var(--accent-live)]"
                : "bg-[var(--bg-subtle)] text-[var(--text-muted)]"
            }`}
          >
            {project.status}
          </span>
        </div>

        <h1 className="display-kinetic mt-3 text-4xl sm:text-5xl md:text-6xl">
          {project.name}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {project.tagline}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.links.live && (
            <a href={project.links.live} className="btn-primary">
              <span>Open Live Application</span>
              <IconArrowUpRight className="h-4 w-4" />
            </a>
          )}
          <a href={project.links.repository} className="btn-secondary">
            <span>Inspect GitHub Source</span>
            <IconArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      {/* Problem, Proposed Solution & Contribution */}
      <section aria-label="Problem and solution overview" className="mt-10 grid gap-6 lg:grid-cols-3">
        <div className="surface-panel rounded-xl p-6">
          <h2 className="eyebrow text-[var(--accent-signal)]">01 // PROBLEM STATEMENT</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.problem}
          </p>
        </div>

        <div className="surface-panel rounded-xl p-6">
          <h2 className="eyebrow text-[var(--accent-cyan)]">02 // ENGINEERED SOLUTION</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.solution}
          </p>
        </div>

        <div className="surface-subtle rounded-xl p-6">
          <h2 className="eyebrow">03 // INDIVIDUAL CONTRIBUTION</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.individualContribution}
          </p>
        </div>
      </section>

      {/* Interactive System Schematic */}
      <section aria-labelledby="arch-heading" className="mt-12">
        <h2 id="arch-heading" className="sr-only">
          Technical Architecture
        </h2>
        <ArchitectureDiagram
          architecture={project.architecture}
          projectName={project.name}
        />
      </section>

      {/* Optional Verified Screenshot */}
      {project.preview && (
        <section aria-label="Interface preview" className="mt-12">
          <figure className="surface-panel overflow-hidden rounded-xl p-3 sm:p-5">
            <img
              src={project.preview.src}
              alt={project.preview.alt}
              width={project.preview.width}
              height={project.preview.height}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full rounded-lg border border-[var(--border-hairline)]"
            />
            <figcaption className="mt-3 px-1 font-mono-tech text-xs text-[var(--text-muted)]">
              {project.preview.caption}
            </figcaption>
          </figure>
        </section>
      )}

      {/* Key Features + Stack by Layer */}
      <section className="mt-12 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="eyebrow text-[var(--accent-signal)]">CORE CAPABILITIES</p>
          <h2 className="mt-1.5 text-2xl font-bold">Implemented Features</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {project.features.map((feat) => (
              <div key={feat.title} className="surface-panel rounded-xl p-5">
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {feat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow text-[var(--accent-cyan)]">TECHNOLOGY MATRIX</p>
          <h2 className="mt-1.5 text-2xl font-bold">Stack by Layer</h2>
          <div className="surface-panel mt-5 divide-y divide-[var(--border-hairline)] rounded-xl p-5">
            {Object.entries(project.stackByLayer).map(([layer, items]) => (
              <div key={layer} className="py-3.5 first:pt-0 last:pb-0">
                <h3 className="font-mono-tech text-xs font-semibold uppercase text-[var(--text-muted)]">
                  {layer.replace("BackendAndAuth", "Backend & Auth")}
                </h3>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="font-mono-tech rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs text-[var(--text-primary)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Decisions & Technical Challenges */}
      <section className="mt-12 grid gap-8 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-[var(--accent-signal)]">ARCHITECTURAL REASONING</p>
          <h2 className="mt-1.5 text-2xl font-bold">Decisions & Trade-Offs</h2>
          <div className="mt-5 space-y-4">
            {project.decisions.map((item) => (
              <div key={item.decision} className="surface-panel rounded-xl p-5">
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {item.decision}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">Why: </strong>
                  {item.rationale}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  <strong className="font-mono-tech uppercase text-[var(--accent-cyan)]">
                    Trade-off:{" "}
                  </strong>
                  {item.tradeOff}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow text-[var(--accent-cyan)]">IMPLEMENTATION RIGOR</p>
          <h2 className="mt-1.5 text-2xl font-bold">Challenges & Resolutions</h2>
          <div className="mt-5 space-y-4">
            {project.challenges.map((item) => (
              <div key={item.challenge} className="surface-panel rounded-xl p-5">
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {item.challenge}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.resolution}
                </p>
              </div>
            ))}

            <div className="surface-subtle rounded-xl p-5">
              <h3 className="eyebrow text-[var(--accent-live)]">
                VERIFIED REPOSITORY EVIDENCE
              </h3>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm text-[var(--text-secondary)]">
                {project.verifiedResults.map((res) => (
                  <li key={res}>{res}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Adjacent Case Study Navigation */}
      <nav
        aria-label="Adjacent case studies"
        className="mt-14 grid gap-4 border-t border-[var(--border-hairline)] pt-8 sm:grid-cols-2"
      >
        <TransitionLink
          href={`/projects/${prevProject.slug}`}
          className="surface-panel group flex flex-col rounded-xl p-5 no-underline hover:border-[var(--accent-signal)]"
        >
          <span className="eyebrow flex items-center gap-1.5">
            <IconArrowLeft className="h-3.5 w-3.5" />
            <span>Previous System</span>
          </span>
          <span className="mt-2 text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-signal)]">
            {prevProject.name}
          </span>
          <span className="mt-0.5 text-xs text-[var(--text-muted)]">
            {prevProject.category}
          </span>
        </TransitionLink>

        <TransitionLink
          href={`/projects/${nextProject.slug}`}
          className="surface-panel group flex flex-col items-end rounded-xl p-5 text-right no-underline hover:border-[var(--accent-signal)]"
        >
          <span className="eyebrow flex items-center gap-1.5">
            <span>Next System</span>
            <IconArrowRight className="h-3.5 w-3.5" />
          </span>
          <span className="mt-2 text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-signal)]">
            {nextProject.name}
          </span>
          <span className="mt-0.5 text-xs text-[var(--text-muted)]">
            {nextProject.category}
          </span>
        </TransitionLink>
      </nav>
    </article>
  );
}
