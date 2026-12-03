import { useMemo, useState } from "react";
import { additionalRepositories, featuredProjects } from "../content/projects.js";
import TransitionLink from "../components/ui/TransitionLink.jsx";
import SpotlightCard from "../components/ui/SpotlightCard.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import { IconArrowRight, IconArrowUpRight } from "../components/ui/Icons.jsx";

const FILTERS = [
  { id: "all", label: "All Systems" },
  { id: "sql", label: "Relational SQL" },
  { id: "nosql", label: "Document / Cloud DB" },
  { id: "react", label: "React SPA" },
  { id: "express", label: "Express MVC" },
];

function matchesFilter(project, filterId) {
  if (filterId === "all") return true;
  const joined = `${project.domainTag} ${project.stack.join(" ")}`.toLowerCase();
  if (filterId === "sql") return joined.includes("mysql") || joined.includes("sql");
  if (filterId === "nosql") {
    return joined.includes("mongodb") || joined.includes("firestore");
  }
  if (filterId === "react") return joined.includes("react");
  if (filterId === "express") return joined.includes("express");
  return true;
}

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleProjects = useMemo(
    () => featuredProjects.filter((p) => matchesFilter(p, activeFilter)),
    [activeFilter],
  );

  return (
    <div className="shell py-12 sm:py-16">
      <header className="border-b border-[var(--border-hairline)] pb-8">
        <p className="eyebrow text-[var(--accent-signal)]">
          SYSTEMS DIRECTORY // CASE STUDIES
        </p>
        <h1 className="display-kinetic mt-2 text-4xl sm:text-5xl md:text-6xl">
          Engineered web applications.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          End-to-end projects spanning role-verified React portals, relational MySQL circulation schemas, and Express + MongoDB MVC architectures. Select any system to inspect its architecture schematic, decisions, and source code.
        </p>

        <div
          role="group"
          aria-label="Filter projects by architecture"
          className="mt-7 flex flex-wrap gap-2"
        >
          {FILTERS.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(filter.id)}
                className={`min-h-10 rounded-md border px-3.5 py-1.5 font-mono-tech text-xs font-semibold transition-colors ${
                  active
                    ? "border-[var(--accent-signal)] bg-[var(--accent-signal)] text-white dark:text-[#090b0f]"
                    : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Primary Case Study Grid */}
      <section aria-label="Case study list" className="mt-10 grid gap-6">
        {visibleProjects.length === 0 ? (
          <div className="surface-panel rounded-xl p-8 text-center">
            <p className="text-sm text-[var(--text-secondary)]">
              No projects match the selected filter.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className="btn-secondary mt-4"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          visibleProjects.map((project) => (
            <Reveal key={project.slug}>
              <SpotlightCard
                as="article"
                className={`p-6 sm:p-8 ${
                  project.preview
                    ? "grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center"
                    : ""
                }`}
              >
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="eyebrow text-[var(--accent-cyan)]">
                      {project.index} // {project.category}
                    </span>
                    <span
                      className={`font-mono-tech rounded-full px-2.5 py-0.5 text-[0.68rem] font-semibold ${
                        project.statusTone === "live"
                          ? "bg-[var(--accent-live-soft)] text-[var(--accent-live)]"
                          : "bg-[var(--bg-subtle)] text-[var(--text-muted)]"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                    <TransitionLink
                      href={`/projects/${project.slug}`}
                      className="no-underline hover:text-[var(--accent-signal)]"
                    >
                      {project.name}
                    </TransitionLink>
                  </h2>

                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {project.summary}
                  </p>

                  <div className="mt-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/65 p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    <strong className="font-mono-tech uppercase text-[var(--text-primary)]">
                      Architecture:{" "}
                    </strong>
                    {project.architecture.summary}
                  </div>

                  <ul
                    aria-label={`${project.name} technologies`}
                    className="mt-4 flex flex-wrap gap-1.5"
                  >
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="font-mono-tech rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--text-primary)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--border-hairline)] pt-4 text-sm font-semibold">
                    <TransitionLink
                      href={`/projects/${project.slug}`}
                      aria-label={`Open full case study for ${project.name}`}
                      className="inline-flex min-h-10 items-center gap-1.5 text-[var(--accent-signal)] no-underline hover:underline"
                    >
                      <span>Inspect Case Study & Schematic</span>
                      <IconArrowRight className="h-4 w-4" />
                    </TransitionLink>

                    {project.links.live && (
                      <a
                        href={project.links.live}
                        aria-label={`Live demo for ${project.name}`}
                        className="inline-flex min-h-10 items-center gap-1 text-[var(--text-primary)] no-underline hover:text-[var(--accent-signal)]"
                      >
                        <span>Live Demo</span>
                        <IconArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    <a
                      href={project.links.repository}
                      aria-label={`GitHub repository for ${project.name}`}
                      className="inline-flex min-h-10 items-center gap-1 text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)]"
                    >
                      <span>GitHub Source</span>
                      <IconArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {project.preview && (
                  <TransitionLink
                    href={`/projects/${project.slug}`}
                    className="relative z-10 block overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
                  >
                    <img
                      src={project.preview.src}
                      alt={project.preview.alt}
                      width={project.preview.width}
                      height={project.preview.height}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full"
                    />
                  </TransitionLink>
                )}
              </SpotlightCard>
            </Reveal>
          ))
        )}
      </section>

      {/* Secondary Verified Open-Source & Campus Archive */}
      <section aria-labelledby="archive-heading" className="mt-16 pt-4">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <p className="eyebrow text-[var(--accent-cyan)]">
              ADDITIONAL VERIFIED REPOSITORIES
            </p>
            <h2 id="archive-heading" className="mt-1 text-2xl font-bold">
              Campus Platforms, Developer Tools & C++ Archive
            </h2>
          </div>
          <a
            href="https://github.com/hrittik702?tab=repositories"
            className="inline-flex min-h-10 items-center gap-1 font-mono-tech text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-signal)]"
          >
            <span>All GitHub Repositories</span>
            <IconArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {additionalRepositories.map((repo) => (
            <div
              key={repo.name}
              className="surface-panel flex flex-col justify-between rounded-xl p-5"
            >
              <div>
                <p className="eyebrow">{repo.category}</p>
                <h3 className="mt-1.5 text-lg font-bold text-[var(--text-primary)]">
                  {repo.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {repo.summary}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {repo.stack.map((item) => (
                    <li
                      key={item}
                      className="font-mono-tech rounded-xs bg-[var(--bg-subtle)] px-2 py-0.5 text-[0.7rem] text-[var(--text-muted)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 flex items-center gap-4 border-t border-[var(--border-hairline)] pt-3 text-xs font-semibold">
                <a
                  href={repo.repository}
                  className="inline-flex min-h-9 items-center gap-1 text-[var(--text-primary)] hover:text-[var(--accent-signal)]"
                >
                  <span>Repository</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </a>
                {repo.live && (
                  <a
                    href={repo.live}
                    className="inline-flex min-h-9 items-center gap-1 text-[var(--accent-signal)] hover:underline"
                  >
                    <span>Live Portal</span>
                    <IconArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
