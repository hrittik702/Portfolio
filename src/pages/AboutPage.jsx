import { profile } from "../content/profile.js";
import { toolkitGroups } from "../content/toolkit.js";
import { dsaHighlights, educationTimeline, engineeringActivities } from "../content/timeline.js";
import TransitionLink from "../components/ui/TransitionLink.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import { IconArrowRight, IconArrowUpRight } from "../components/ui/Icons.jsx";

export default function AboutPage() {
  return (
    <div className="shell py-12 sm:py-16">
      {/* Biography & Portrait Header */}
      <section
        aria-labelledby="about-heading"
        className="grid gap-10 border-b border-[var(--border-hairline)] pb-12 lg:grid-cols-[1.35fr_0.85fr] lg:items-start"
      >
        <div>
          <p className="eyebrow text-[var(--accent-signal)]">
            PROFILE // BIOGRAPHY & PHILOSOPHY
          </p>
          <h1
            id="about-heading"
            className="display-kinetic mt-2 text-4xl sm:text-5xl md:text-6xl"
          >
            Behind the systems I build.
          </h1>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
            {profile.biography.map((paragraph) => (
              <p key={paragraph.slice(0, 28)}>{paragraph}</p>
            ))}
          </div>

          <blockquote className="mt-7 border-l-3 border-[var(--accent-signal)] pl-4 text-lg font-semibold italic text-[var(--text-primary)]">
            “{profile.motto}”
          </blockquote>
        </div>

        <aside className="surface-panel rounded-xl p-6">
          <div className="flex items-center gap-4">
            <img
              src={profile.portrait.src}
              alt={profile.portrait.alt}
              width={profile.portrait.width}
              height={profile.portrait.height}
              className="h-20 w-20 rounded-xl border border-[var(--border-hairline)] object-cover object-[center_32%]"
            />
            <div>
              <h2 className="text-lg font-bold text-[var(--text-primary)]">
                {profile.name}
              </h2>
              <p className="font-mono-tech text-xs text-[var(--accent-signal)]">
                {profile.role}
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                {profile.location}
              </p>
            </div>
          </div>

          <dl className="mt-5 divide-y divide-[var(--border-hairline)] text-xs">
            <div className="flex justify-between gap-2 py-2.5">
              <dt className="text-[var(--text-muted)]">Institution</dt>
              <dd className="text-right font-medium text-[var(--text-primary)]">
                REC Ambedkar Nagar (AKTU)
              </dd>
            </div>
            <div className="flex justify-between gap-2 py-2.5">
              <dt className="text-[var(--text-muted)]">Degree</dt>
              <dd className="text-right font-medium text-[var(--text-primary)]">
                B.Tech IT (2024–2028)
              </dd>
            </div>
            <div className="flex justify-between gap-2 py-2.5">
              <dt className="text-[var(--text-muted)]">Primary OS</dt>
              <dd className="text-right font-mono-tech text-[var(--text-primary)]">
                Linux
              </dd>
            </div>
            <div className="flex justify-between gap-2 pt-2.5">
              <dt className="text-[var(--text-muted)]">Status</dt>
              <dd className="text-right font-mono-tech text-[var(--accent-live)]">
                Open to Internships & Roles
              </dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-wrap gap-2">
            <TransitionLink href="/resume" className="btn-primary w-full">
              <span>Open Engineering Résumé</span>
              <IconArrowRight className="h-4 w-4" />
            </TransitionLink>
          </div>
        </aside>
      </section>

      {/* Reconciled Technical Toolkit */}
      <section aria-labelledby="toolkit-heading" className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow text-[var(--accent-cyan)]">
              VERIFIED TECHNICAL TOOLKIT
            </p>
            <h2 id="toolkit-heading" className="mt-1.5 text-3xl font-extrabold tracking-tight">
              Technologies mapped to real projects
            </h2>
          </div>
          <p className="font-mono-tech text-xs text-[var(--text-muted)]">
            ZERO ARBITRARY PERCENTAGE BARS · 100% REPO-BACKED
          </p>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {toolkitGroups.map((group) => (
            <Reveal key={group.id}>
              <div className="surface-panel h-full rounded-xl p-5">
                <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    {group.name}
                  </h3>
                  <span className="font-mono-tech text-xs text-[var(--accent-signal)]">
                    {group.code}
                  </span>
                </div>
                <ul className="mt-4 space-y-3">
                  {group.skills.map((skill) => (
                    <li key={skill.name} className="flex items-start gap-3">
                      <span className="icon-well inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md p-1">
                        <img
                          src={skill.icon}
                          alt=""
                          width="22"
                          height="22"
                          loading="lazy"
                          decoding="async"
                          className="h-5 w-5 object-contain"
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[var(--text-primary)]">
                          {skill.name}
                        </p>
                        <p className="text-xs text-[var(--text-muted)]">
                          {skill.context}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* C++ & DSA Journey */}
      <section aria-labelledby="dsa-heading" className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <p className="eyebrow text-[var(--accent-signal)]">
              PROBLEM SOLVING // {dsaHighlights.language}
            </p>
            <h2 id="dsa-heading" className="mt-1.5 text-3xl font-extrabold tracking-tight">
              Data Structures & Algorithms Journey
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono-tech text-xs font-semibold">
            <a
              href={dsaHighlights.repository}
              className="inline-flex min-h-9 items-center gap-1 text-[var(--accent-signal)] hover:underline"
            >
              <span>LeetCode-DSA Repo</span>
              <IconArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={dsaHighlights.companionRepository}
              className="inline-flex min-h-9 items-center gap-1 text-[var(--text-primary)] hover:text-[var(--accent-signal)]"
            >
              <span>CPP-Programming Repo</span>
              <IconArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {dsaHighlights.philosophy}
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {dsaHighlights.domains.map((domain) => (
            <div key={domain.topic} className="surface-panel rounded-xl p-5">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                {domain.topic}
              </h3>
              <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                {domain.focus}
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {domain.examples.map((ex) => (
                  <li
                    key={ex}
                    className="font-mono-tech rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[0.7rem] text-[var(--text-primary)]"
                  >
                    {ex}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Campus Engineering Timeline */}
      <section className="mt-16 grid gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-[var(--accent-cyan)]">ACADEMIC RECORD</p>
          <h2 className="mt-1.5 text-2xl font-bold">Education</h2>
          <ol className="mt-5 space-y-4">
            {educationTimeline.map((edu) => (
              <li key={edu.id} className="surface-panel rounded-xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-xs">
                  <span className="text-[var(--text-muted)]">{edu.period}</span>
                  <span className="rounded-full bg-[var(--accent-live-soft)] px-2.5 py-0.5 font-semibold text-[var(--accent-live)]">
                    {edu.metric}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-[var(--text-primary)]">
                  {edu.degree}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                  {edu.institution}
                </p>
                {edu.affiliation && (
                  <p className="text-xs text-[var(--text-muted)]">{edu.affiliation}</p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {edu.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {edu.activities.map((act) => (
                    <span
                      key={act}
                      className="font-mono-tech rounded-xs bg-[var(--bg-subtle)] px-2 py-0.5 text-[0.7rem] text-[var(--text-muted)]"
                    >
                      {act}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <p className="eyebrow text-[var(--accent-signal)]">PRACTICAL INVOLVEMENT</p>
          <h2 className="mt-1.5 text-2xl font-bold">
            Campus Engineering & Research Activities
          </h2>
          <div className="mt-5 space-y-4">
            {engineeringActivities.map((item) => (
              <div key={item.id} className="surface-panel rounded-xl p-6">
                <span className="eyebrow text-[var(--accent-cyan)]">{item.type}</span>
                <h3 className="mt-1.5 text-lg font-bold text-[var(--text-primary)]">
                  {item.role}
                </h3>
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  {item.organization}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold">
                  {item.link && (
                    <a
                      href={item.link}
                      className="inline-flex min-h-9 items-center gap-1 text-[var(--text-primary)] hover:text-[var(--accent-signal)]"
                    >
                      <span>GitHub Repository</span>
                      <IconArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {item.live && (
                    <a
                      href={item.live}
                      className="inline-flex min-h-9 items-center gap-1 text-[var(--accent-signal)] hover:underline"
                    >
                      <span>Live Portal</span>
                      <IconArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {item.internalRoute && (
                    <TransitionLink
                      href={item.internalRoute}
                      className="inline-flex min-h-9 items-center gap-1 text-[var(--accent-signal)] no-underline hover:underline"
                    >
                      <span>Research Overview</span>
                      <IconArrowRight className="h-3.5 w-3.5" />
                    </TransitionLink>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
