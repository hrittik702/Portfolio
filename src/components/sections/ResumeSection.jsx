import { profile } from "../../content/profile.js";
import { featuredProjects } from "../../content/projects.js";
import { researchStudies } from "../../content/research.js";
import { educationTimeline } from "../../content/timeline.js";
import { toolkitGroups } from "../../content/toolkit.js";
import { IconArrowUpRight, IconPrinter } from "../ui/Icons.jsx";
import InlineText from "../ui/InlineText.jsx";

export default function ResumeSection() {
  const study = researchStudies[0];

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="shell border-t border-[var(--border-hairline)] py-[var(--section-space)]"
    >
      <div className="no-print flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">04 · Curriculum Vitae</p>
          <h2 id="resume-heading" className="mt-2">
            Engineering <em>résumé.</em>
          </h2>
          <p className="mt-3 text-sm text-[var(--text-muted)]">
            {profile.legacyResumePdf.note}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-primary"
          >
            <IconPrinter className="h-4 w-4" />
            <span>Print / Save as PDF</span>
          </button>
          <a
            href={profile.legacyResumePdf.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <span>Archived PDF</span>
            <IconArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <article className="print-sheet surface-panel mt-8 rounded-xl p-6 sm:p-10">
        <header className="border-b border-[var(--border-hairline)] pb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <h3 className="font-serif text-3xl text-[var(--text-primary)]">
                {profile.name}
              </h3>
              <p className="mt-1 font-medium text-[var(--accent-signal)]">
                {profile.role} · B.Tech Information Technology (2024–2028)
              </p>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--text-secondary)]">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a
                href={profile.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/hrittik702
              </a>
              <a
                href={profile.socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                in/hrittik-maurya
              </a>
              <a
                href={profile.socials.leetcode.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                leetcode.com/u/hrittik702
              </a>
            </div>
          </div>
          <p className="mt-4 max-w-4xl text-sm text-[var(--text-secondary)]">
            {profile.shortIntro}
          </p>
        </header>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.35fr_0.85fr]">
          <div className="space-y-6">
            <div>
              <p className="eyebrow">Selected Full-Stack Engineering Projects</p>
              <div className="mt-3 space-y-4">
                {featuredProjects.map((project) => (
                  <div
                    key={project.slug}
                    className="border-b border-[var(--border-hairline)] pb-4 last:border-b-0"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-semibold text-[var(--text-primary)]">
                        {project.name} — {project.category}
                      </h4>
                      <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                        {project.stack.slice(0, 4).join(" · ")}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                      <InlineText text={project.solution} />
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {study && (
              <div className="border-t border-[var(--border-hairline)] pt-5">
                <p className="eyebrow">Applied Research ({study.status})</p>
                <h4 className="mt-2 font-semibold text-[var(--text-primary)]">
                  {study.title}
                </h4>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                  {study.summary}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <p className="eyebrow">Education</p>
              <div className="mt-3 space-y-3">
                {educationTimeline.map((edu) => (
                  <div key={edu.id} className="text-sm">
                    <div className="flex items-baseline justify-between gap-2 font-semibold text-[var(--text-primary)]">
                      <span>{edu.degree}</span>
                      <span className="shrink-0 whitespace-nowrap font-mono-tech text-xs text-[var(--accent-signal)]">
                        {edu.metric}
                      </span>
                    </div>
                    <p className="text-[var(--text-secondary)]">
                      {edu.institution} ({edu.period})
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-5">
              <p className="eyebrow">Technical Stack</p>
              <dl className="mt-3 space-y-2.5 text-sm">
                {toolkitGroups.map((group) => (
                  <div key={group.id}>
                    <dt className="font-semibold text-[var(--text-primary)]">
                      {group.name}
                    </dt>
                    <dd className="text-[var(--text-secondary)]">
                      {group.skills.map((s) => s.name).join(", ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
