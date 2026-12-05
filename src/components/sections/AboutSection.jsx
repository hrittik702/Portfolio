import { profile } from "../../content/profile.js";
import {
  dsaHighlights,
  educationTimeline,
  engineeringActivities,
} from "../../content/timeline.js";
import { toolkitGroups } from "../../content/toolkit.js";
import Reveal from "../ui/Reveal.jsx";

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="shell print-exclude border-t border-[var(--border-hairline)] py-[var(--section-space)]"
    >
      <div className="journal-section border-t-0 py-0">
        <div>
          <p className="eyebrow">03 · About &amp; Toolkit</p>
          <h2 id="about-heading" className="mt-2">
            From UI layout to <em>persistent state.</em>
          </h2>
          <blockquote className="mt-5 border-l-2 border-[var(--accent-signal)] pl-4 font-serif italic text-[var(--text-primary)]">
            “{profile.motto}”
          </blockquote>
          <dl className="mt-6 space-y-2 border-t border-[var(--border-hairline)] pt-4 text-sm text-[var(--text-secondary)]">
            <div>
              <dt className="eyebrow inline">Campus: </dt>
              <dd className="inline">{profile.campus}</dd>
            </div>
            <div>
              <dt className="eyebrow inline">Base: </dt>
              <dd className="inline">{profile.location}</dd>
            </div>
          </dl>
        </div>

        <div className="reading">
          {profile.biography.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
      </div>

      <Reveal className="mt-12 grid gap-4 border-t border-[var(--border-hairline)] pt-8 sm:grid-cols-2 lg:grid-cols-4">
        {profile.engineeringPillars.map((pillar) => (
          <article key={pillar.id} className="surface-panel rounded-lg p-5">
            <p className="eyebrow">{pillar.id}</p>
            <h3 className="mt-2 text-lg">{pillar.title}</h3>
            <p className="mt-2 text-sm">{pillar.summary}</p>
            <p className="mt-3 font-mono-tech text-xs text-[var(--accent-signal)]">
              {pillar.proof.join(" · ")}
            </p>
          </article>
        ))}
      </Reveal>

      <div className="mt-12 border-t border-[var(--border-hairline)] pt-10">
        <p className="eyebrow">Verified Technical Toolkit</p>
        <div className="mt-6">
          {toolkitGroups.map((group) => (
            <div key={group.id} className="tool-line">
              <div className="grid gap-4 md:grid-cols-[220px_1fr] md:items-start">
                <div>
                  <p className="eyebrow">{group.code}</p>
                  <h3 className="mt-1 text-lg">{group.name}</h3>
                </div>
                <ul className="mt-1">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      title={skill.context}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-sm text-[var(--text-primary)]"
                    >
                      <img
                        src={skill.icon}
                        alt=""
                        width="20"
                        height="20"
                        loading="lazy"
                      />
                      <span>{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 border-t border-[var(--border-hairline)] pt-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Problem Solving · {dsaHighlights.language}</p>
            <h3 className="mt-1">Algorithmic &amp; data-structure practice</h3>
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            <a
              href={dsaHighlights.repository}
              target="_blank"
              rel="noopener noreferrer"
            >
              LeetCode-DSA ↗
            </a>
            <a
              href={dsaHighlights.companionRepository}
              target="_blank"
              rel="noopener noreferrer"
            >
              CPP-Programming ↗
            </a>
            <a
              href={profile.socials.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              LeetCode Profile ↗
            </a>
          </div>
        </div>
        <p className="mt-3 text-sm">{dsaHighlights.philosophy}</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dsaHighlights.domains.map((domain) => (
            <article key={domain.topic} className="surface-panel rounded-lg p-4">
              <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                {domain.topic}
              </h4>
              <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                {domain.focus}
              </p>
              <p className="mt-2 font-mono-tech text-[0.7rem] text-[var(--text-muted)]">
                {domain.examples.join(" · ")}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div
        id="education"
        className="mt-12 grid gap-10 border-t border-[var(--border-hairline)] pt-10 lg:grid-cols-2"
      >
        <div>
          <p className="eyebrow">Academic Background</p>
          <div className="mt-4 space-y-6">
            {educationTimeline.map((edu) => (
              <article
                key={edu.id}
                className="border-b border-[var(--border-hairline)] pb-5 last:border-b-0"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg">{edu.degree}</h3>
                  <span className="shrink-0 whitespace-nowrap font-mono-tech text-xs font-semibold text-[var(--accent-signal)]">
                    {edu.metric}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[var(--text-primary)]">
                  {edu.institution} · {edu.period}
                </p>
                {edu.affiliation && (
                  <p className="text-xs text-[var(--text-muted)]">
                    {edu.affiliation}
                  </p>
                )}
                <p className="mt-2 text-sm">{edu.summary}</p>
              </article>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow">Campus &amp; Research Contributions</p>
          <div className="mt-4 space-y-5">
            {engineeringActivities.map((act) => (
              <article key={act.id} className="surface-panel rounded-lg p-5">
                <p className="eyebrow">{act.type}</p>
                <h3 className="mt-1 text-lg">
                  {act.role} — {act.organization}
                </h3>
                <p className="mt-2 text-sm">{act.summary}</p>
                {(act.live || act.link || act.internalRoute) && (
                  <div className="mt-3 flex flex-wrap gap-4 text-sm">
                    {act.live && (
                      <a
                        href={act.live}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live ↗
                      </a>
                    )}
                    {act.link && (
                      <a
                        href={act.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Source ↗
                      </a>
                    )}
                    {act.internalRoute && (
                      <a href={act.internalRoute}>View study section ↓</a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
