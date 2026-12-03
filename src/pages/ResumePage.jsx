import { profile } from "../content/profile.js";
import { featuredProjects } from "../content/projects.js";
import { researchStudies } from "../content/research.js";
import { toolkitGroups } from "../content/toolkit.js";
import { educationTimeline, engineeringActivities } from "../content/timeline.js";
import TransitionLink from "../components/ui/TransitionLink.jsx";
import { IconArrowUpRight, IconPrinter } from "../components/ui/Icons.jsx";

export default function ResumePage() {
  function handlePrint() {
    if (typeof window !== "undefined") {
      window.print();
    }
  }

  return (
    <div className="shell py-12 sm:py-16">
      {/* Action Bar (Hidden in Print) */}
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
        <div>
          <p className="eyebrow text-[var(--accent-signal)]">
            CURRICULUM VITAE // SYNCHRONIZED FULL-STACK DOSSIER
          </p>
          <h1 className="display-kinetic mt-1.5 text-3xl sm:text-4xl">
            Engineering Résumé
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={handlePrint} className="btn-primary">
            <IconPrinter className="h-4 w-4" />
            <span>Print / Save as PDF</span>
          </button>
          <a href={`mailto:${profile.email}`} className="btn-secondary">
            <span>Email Direct</span>
          </a>
        </div>
      </div>

      {/* Print-Friendly Structured Sheet */}
      <article
        aria-label="Hrittik Maurya Résumé"
        className="print-sheet surface-panel mx-auto max-w-4xl rounded-xl p-6 sm:p-10"
      >
        <header className="border-b border-[var(--border-hairline)] pb-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                {profile.name}
              </h2>
              <p className="mt-1 font-mono-tech text-sm font-semibold text-[var(--accent-signal)]">
                {profile.role}
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {profile.location}
              </p>
            </div>

            <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono-tech text-xs text-[var(--text-secondary)] sm:flex-col sm:items-end">
              <li>
                <a href={`mailto:${profile.email}`} className="hover:underline">
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={profile.socials.github.url} className="hover:underline">
                  github.com/hrittik702
                </a>
              </li>
              <li>
                <a href={profile.socials.linkedin.url} className="hover:underline">
                  linkedin.com/in/hrittik-maurya
                </a>
              </li>
            </ul>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
            {profile.shortIntro}
          </p>
        </header>

        {/* Technical Skills */}
        <section className="mt-6 border-b border-[var(--border-hairline)] pb-6">
          <h3 className="eyebrow text-[var(--text-primary)]">TECHNICAL SKILLS</h3>
          <dl className="mt-3 grid gap-2 text-sm">
            {toolkitGroups.map((group) => (
              <div
                key={group.id}
                className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-3"
              >
                <dt className="font-semibold text-[var(--text-primary)]">
                  {group.name}:
                </dt>
                <dd className="text-[var(--text-secondary)]">
                  {group.skills.map((s) => s.name).join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Selected Full-Stack Projects */}
        <section className="mt-6 border-b border-[var(--border-hairline)] pb-6">
          <h3 className="eyebrow text-[var(--text-primary)]">
            FULL-STACK ENGINEERING PROJECTS
          </h3>
          <div className="mt-4 space-y-5">
            {featuredProjects.map((project) => (
              <div key={project.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-base font-bold text-[var(--text-primary)]">
                    <TransitionLink
                      href={`/projects/${project.slug}`}
                      className="no-underline hover:underline"
                    >
                      {project.name}
                    </TransitionLink>{" "}
                    <span className="font-normal text-[var(--text-muted)]">
                      — {project.category}
                    </span>
                  </h4>
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    {project.stack.slice(0, 5).join(" · ")}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.solution}
                </p>
                <div className="no-print mt-1.5 flex flex-wrap gap-4 font-mono-tech text-xs">
                  <a
                    href={project.links.repository}
                    className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    <span>Source</span>
                    <IconArrowUpRight className="h-3 w-3" />
                  </a>
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      className="inline-flex items-center gap-1 text-[var(--accent-signal)] hover:underline"
                    >
                      <span>Live Demo</span>
                      <IconArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Research & Campus Engineering */}
        <section className="mt-6 border-b border-[var(--border-hairline)] pb-6">
          <h3 className="eyebrow text-[var(--text-primary)]">
            RESEARCH & CAMPUS INVOLVEMENT
          </h3>
          <div className="mt-3 space-y-3 text-sm">
            {researchStudies.map((study) => (
              <div key={study.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-bold text-[var(--text-primary)]">
                    {study.shortTitle}
                  </h4>
                  <span className="font-mono-tech text-xs text-[var(--accent-cyan)]">
                    {study.status}
                  </span>
                </div>
                <p className="mt-0.5 text-[var(--text-secondary)]">
                  {study.summary}
                </p>
              </div>
            ))}

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-bold text-[var(--text-primary)]">
                  {engineeringActivities[0].role} — {engineeringActivities[0].organization}
                </h4>
                <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                  Campus Platform
                </span>
              </div>
              <p className="mt-0.5 text-[var(--text-secondary)]">
                {engineeringActivities[0].summary}
              </p>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="mt-6">
          <h3 className="eyebrow text-[var(--text-primary)]">EDUCATION</h3>
          <div className="mt-3 space-y-4 text-sm">
            {educationTimeline.map((edu) => (
              <div key={edu.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-bold text-[var(--text-primary)]">
                    {edu.degree}
                  </h4>
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    {edu.period}
                  </span>
                </div>
                <p className="text-[var(--text-secondary)]">
                  {edu.institution}
                  {edu.affiliation ? ` (${edu.affiliation})` : ""} ·{" "}
                  <strong className="text-[var(--text-primary)]">
                    {edu.metric}
                  </strong>
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  Activities: {edu.activities.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>
      </article>

      {/* Transparent Archive Notice for Existing Static PDF */}
      <aside
        aria-label="Static PDF file notice"
        className="no-print mx-auto mt-6 max-w-4xl rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 p-4 text-xs leading-relaxed text-[var(--text-muted)]"
      >
        <p>
          <strong className="font-mono-tech uppercase text-[var(--text-primary)]">
            PDF File Note:{" "}
          </strong>
          {profile.legacyResumePdf.note}{" "}
          <a
            href={profile.legacyResumePdf.href}
            download
            className="font-medium text-[var(--text-secondary)] underline hover:text-[var(--text-primary)]"
          >
            Download archived PDF file
          </a>
          .
        </p>
      </aside>
    </div>
  );
}
