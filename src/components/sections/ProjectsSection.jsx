import { useMemo, useState } from "react";
import {
  additionalRepositories,
  featuredProjects,
} from "../../content/projects.js";
import ArchitectureDiagram from "../interactive/ArchitectureDiagram.jsx";
import Reveal from "../ui/Reveal.jsx";
import { IconArrowUpRight } from "../ui/Icons.jsx";
import InlineText from "../ui/InlineText.jsx";

const STACK_FILTERS = [
  { key: "All", label: "All" },
  { key: "React", label: "React" },
  { key: "MySQL", label: "MySQL" },
  { key: "MongoDB", label: "MongoDB" },
];

export default function ProjectsSection({ expandedSlug, onToggleProject }) {
  const [filter, setFilter] = useState("All");

  const visibleProjects = useMemo(() => {
    if (filter === "All") return featuredProjects;
    const match = filter.toLowerCase();
    return featuredProjects.filter((p) =>
      p.stack.some((tech) => tech.toLowerCase().includes(match)),
    );
  }, [filter]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="shell print-exclude border-t border-[var(--border-hairline)] py-[var(--section-space)]"
    >
      <div className="mb-4 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">01 · Selected Work</p>
          <h2 id="projects-heading" className="mt-2">
            Full-stack systems &amp; <em>engineering notes.</em>
          </h2>
          <p className="mt-3 max-w-2xl">
            Three end-to-end applications built across React + Firebase, Express
            5 + MySQL, and Express 5 + MongoDB—paired with interactive system
            architecture notes.
          </p>
        </div>

        <div className="filters" role="group" aria-label="Filter projects by stack">
          {STACK_FILTERS.map((item) => (
            <button
              key={item.key}
              type="button"
              aria-pressed={filter === item.key}
              onClick={() => setFilter(item.key)}
              className="px-2 py-1 text-sm text-[var(--text-primary)]"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        {visibleProjects.map((project) => {
          const isOpen = expandedSlug === project.slug;
          return (
            <Reveal key={project.slug}>
              <article
                id={`project-${project.slug}`}
                className="directory-row"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="eyebrow">
                      {project.index} · {project.category}
                    </p>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[0.68rem] uppercase ${
                        project.statusTone === "live"
                          ? "bg-[var(--accent-live-soft)] text-[var(--accent-live)]"
                          : "bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-2">{project.name}</h3>
                  <p className="mt-2">{project.tagline}</p>

                  <ul
                    aria-label={`${project.name} stack`}
                    className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 font-mono-tech text-xs text-[var(--text-muted)]"
                  >
                    {project.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>

                  <div className="actions">
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)]"
                      >
                        <span>Live demo</span>
                        <IconArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={project.links.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)]"
                    >
                      <span>Source code</span>
                      <IconArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div>
                  {project.preview ? (
                    <figure>
                      <img
                        src={project.preview.src}
                        alt={project.preview.alt}
                        width={project.preview.width}
                        height={project.preview.height}
                        loading="lazy"
                        className="directory-preview rounded-md border border-[var(--border-hairline)]"
                      />
                      <figcaption className="mt-2 text-xs text-[var(--text-muted)]">
                        {project.preview.caption}
                      </figcaption>
                    </figure>
                  ) : (
                    <div className="surface-panel rounded-lg p-5">
                      <p className="eyebrow">{project.domainTag}</p>
                      <p className="mt-2 text-sm text-[var(--text-secondary)]">
                        {project.summary}
                      </p>
                      <div className="mt-4 grid gap-3 border-t border-[var(--border-hairline)] pt-4 sm:grid-cols-2">
                        {Object.entries(project.stackByLayer).map(
                          ([layer, tools]) => (
                            <div key={layer}>
                              <p className="font-mono-tech text-[0.68rem] uppercase text-[var(--text-muted)]">
                                {layer}
                              </p>
                              <p className="mt-1 text-xs text-[var(--text-primary)]">
                                {tools.join(" · ")}
                              </p>
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="case-text md:col-span-2">
                  <details open={isOpen}>
                    <summary
                      onClick={(event) => {
                        event.preventDefault();
                        onToggleProject(project.slug);
                      }}
                      className="inline-flex min-h-[44px] items-center gap-2 text-sm text-[var(--accent-signal)]"
                    >
                      <span>
                        {isOpen
                          ? `Hide ${project.name} architecture & engineering notes`
                          : `Inspect ${project.name} architecture & engineering notes`}
                      </span>
                    </summary>

                    <div className="space-y-8 pt-2">
                      <div className="grid gap-6 md:grid-cols-3">
                        <div>
                          <p className="eyebrow">Problem</p>
                          <p className="mt-2 text-sm">
                            <InlineText text={project.problem} />
                          </p>
                        </div>
                        <div>
                          <p className="eyebrow">Solution</p>
                          <p className="mt-2 text-sm">
                            <InlineText text={project.solution} />
                          </p>
                        </div>
                        <div>
                          <p className="eyebrow">Contribution</p>
                          <p className="mt-2 text-sm">
                            <InlineText text={project.individualContribution} />
                          </p>
                        </div>
                      </div>

                      {project.architecture && (
                        <div className="case-architecture">
                          <ArchitectureDiagram
                            architecture={project.architecture}
                            projectName={project.name}
                          />
                        </div>
                      )}

                      <div className="grid gap-8 md:grid-cols-2">
                        <div>
                          <h4 className="font-semibold text-[var(--text-primary)]">
                            Core Capabilities
                          </h4>
                          <ul>
                            {project.features.map((feat) => (
                              <li
                                key={feat.title}
                                className="text-sm text-[var(--text-secondary)]"
                              >
                                <strong className="text-[var(--text-primary)]">
                                  {feat.title}:
                                </strong>{" "}
                                <InlineText text={feat.detail} />
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-semibold text-[var(--text-primary)]">
                            Decisions, Trade-Offs &amp; Evidence
                          </h4>
                          <ul>
                            {project.decisions.map((item) => (
                              <li
                                key={item.decision}
                                className="text-sm text-[var(--text-secondary)]"
                              >
                                <strong className="text-[var(--text-primary)]">
                                  <InlineText text={item.decision} />:
                                </strong>{" "}
                                <InlineText text={item.rationale} /> Trade-off:{" "}
                                <InlineText text={item.tradeOff} />
                              </li>
                            ))}
                            {project.challenges.map((ch) => (
                              <li
                                key={ch.challenge}
                                className="text-sm text-[var(--text-secondary)]"
                              >
                                <strong className="text-[var(--text-primary)]">
                                  Challenge — {ch.challenge}:
                                </strong>{" "}
                                <InlineText text={ch.resolution} />
                              </li>
                            ))}
                            {project.verifiedResults.map((res) => (
                              <li
                                key={res}
                                className="text-sm text-[var(--text-secondary)]"
                              >
                                <InlineText text={res} />
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </details>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <div className="border-t border-[var(--border-hairline)] pt-10">
        <p className="eyebrow">Secondary Repositories &amp; Open Source</p>
        <div className="mt-5 grid gap-6 md:grid-cols-3">
          {additionalRepositories.map((repo) => (
            <article
              key={repo.name}
              className="surface-panel flex flex-col justify-between rounded-lg p-5"
            >
              <div>
                <p className="eyebrow">{repo.category}</p>
                <h3 className="mt-1 text-xl">{repo.name}</h3>
                <p className="mt-2 text-sm">{repo.summary}</p>
              </div>
              <div className="mt-4 border-t border-[var(--border-hairline)] pt-3">
                <p className="font-mono-tech text-xs text-[var(--text-muted)]">
                  {repo.stack.join(" · ")}
                </p>
                <div className="mt-3 flex flex-wrap gap-4 text-sm">
                  {repo.live && (
                    <a
                      href={repo.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live ↗
                    </a>
                  )}
                  <a
                    href={repo.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
