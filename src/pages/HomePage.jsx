import { profile } from "../content/profile.js";
import { featuredProjects } from "../content/projects.js";
import { researchStudies } from "../content/research.js";
import { dsaHighlights, educationTimeline, engineeringActivities } from "../content/timeline.js";
import TransitionLink from "../components/ui/TransitionLink.jsx";
import SpotlightCard from "../components/ui/SpotlightCard.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import SignalTelemetryCanvas from "../components/interactive/SignalTelemetryCanvas.jsx";
import { IconArrowRight, IconArrowUpRight } from "../components/ui/Icons.jsx";

export default function HomePage() {
  const primaryStudy = researchStudies[0];

  return (
    <div>
      {/* HERO — Kinetic Signal Monograph + Precision Systems Lab */}
      <section
        aria-labelledby="hero-heading"
        className="lab-grid-bg relative border-b border-[var(--border-hairline)] py-12 sm:py-16 lg:py-22"
      >
        <div className="shell grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
          <div className="hero-kinetic-enter">
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono-tech text-xs">
              <span
                aria-hidden="true"
                className="signal-pulse inline-block h-2 w-2 rounded-full bg-[var(--accent-live)]"
              />
              <span className="font-semibold text-[var(--text-primary)]">
                {profile.role}
              </span>
              <span aria-hidden="true" className="text-[var(--text-muted)]">
                ·
              </span>
              <span className="text-[var(--text-muted)]">B.Tech IT ’28</span>
            </div>

            <h1
              id="hero-heading"
              className="display-kinetic mt-6 text-[clamp(2.45rem,6.2vw,4.85rem)] text-[var(--text-primary)]"
            >
              Full-stack systems,{" "}
              <span className="text-[var(--accent-signal)]">engineered</span>{" "}
              from schema to interface.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {profile.shortIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <TransitionLink href="/projects" className="btn-primary">
                <span>Explore Case Studies</span>
                <IconArrowRight className="h-4 w-4" />
              </TransitionLink>
              <TransitionLink href="/resume" className="btn-secondary">
                <span>Engineering Résumé</span>
              </TransitionLink>
              <a href="#contact" className="btn-secondary">
                <span>Contact</span>
              </a>
            </div>

            <dl className="mt-9 grid grid-cols-2 gap-4 border-t border-[var(--border-hairline)] pt-6 sm:grid-cols-3">
              <div>
                <dt className="eyebrow">Core Stack</dt>
                <dd className="mt-1 font-mono-tech text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                  React 19 · Node · Express 5
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Data Layers</dt>
                <dd className="mt-1 font-mono-tech text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                  MySQL · MongoDB · Firestore
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="eyebrow">Foundations & ML</dt>
                <dd className="mt-1 font-mono-tech text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                  C++ DSA · CNN / Transformer
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col gap-4">
            <div className="surface-panel rounded-xl p-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={profile.portrait.src}
                    alt={profile.portrait.alt}
                    width={profile.portrait.width}
                    height={profile.portrait.height}
                    fetchPriority="high"
                    className="h-16 w-16 rounded-lg border border-[var(--border-hairline)] object-cover object-[center_32%] sm:h-20 sm:w-20"
                  />
                  <div>
                    <p className="eyebrow text-[var(--accent-signal)]">
                      OPERATOR // ID
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-[var(--text-primary)]">
                      {profile.name}
                    </p>
                    <p className="font-mono-tech text-xs text-[var(--text-muted)]">
                      {profile.location}
                    </p>
                  </div>
                </div>
                <div className="hidden text-right font-mono-tech text-[0.68rem] text-[var(--text-muted)] sm:block">
                  <p>REC AMBEDKAR NAGAR</p>
                  <p className="mt-0.5 text-[var(--accent-live)]">STATUS: ACTIVE</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-3 font-mono-tech text-xs">
                <a
                  href={profile.socials.github.url}
                  className="inline-flex min-h-9 items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-subtle)]/60 px-2.5 py-1 font-medium text-[var(--text-primary)] no-underline hover:border-[var(--accent-signal)]"
                >
                  <span>GitHub</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={profile.socials.linkedin.url}
                  className="inline-flex min-h-9 items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-subtle)]/60 px-2.5 py-1 font-medium text-[var(--text-primary)] no-underline hover:border-[var(--accent-signal)]"
                >
                  <span>LinkedIn</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={profile.socials.leetcode.url}
                  className="inline-flex min-h-9 items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-subtle)]/60 px-2.5 py-1 font-medium text-[var(--text-primary)] no-underline hover:border-[var(--accent-signal)]"
                >
                  <span>LeetCode</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <SignalTelemetryCanvas />
          </div>
        </div>
      </section>

      {/* 01 // FEATURED CASE STUDIES */}
      <section aria-labelledby="featured-projects-heading" className="shell py-16 md:py-22">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
          <div>
            <p className="eyebrow text-[var(--accent-signal)]">
              01 // SELECTED ENGINEERING WORK
            </p>
            <h2
              id="featured-projects-heading"
              className="display-kinetic mt-2 text-3xl sm:text-4xl"
            >
              Full-stack case studies.
            </h2>
          </div>
          <TransitionLink
            href="/projects"
            className="inline-flex min-h-10 items-center gap-1.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] hover:text-[var(--accent-signal)]"
          >
            <span>All systems & repositories</span>
            <IconArrowRight className="h-4 w-4" />
          </TransitionLink>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {featuredProjects.map((project, idx) => {
            const isLead = idx === 0;
            return (
              <Reveal
                key={project.slug}
                className={isLead ? "lg:col-span-2" : ""}
              >
                <SpotlightCard
                  as="article"
                  className={`h-full p-6 sm:p-8 ${
                    isLead && project.preview
                      ? "grid gap-8 lg:grid-cols-[1.08fr_1fr] lg:items-center"
                      : "flex flex-col justify-between"
                  }`}
                >
                  <div className="relative z-10 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="eyebrow text-[var(--accent-cyan)]">
                          {project.index} // {project.domainTag}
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

                      <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                        <TransitionLink
                          href={`/projects/${project.slug}`}
                          className="no-underline hover:text-[var(--accent-signal)]"
                        >
                          {project.name}
                        </TransitionLink>
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                        {project.summary}
                      </p>

                      <ul
                        aria-label={`${project.name} technology stack`}
                        className="mt-5 flex flex-wrap gap-1.5"
                      >
                        {project.stack.map((tech) => (
                          <li
                            key={tech}
                            className="font-mono-tech rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs text-[var(--text-primary)]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[var(--border-hairline)] pt-4 text-sm font-semibold">
                      <TransitionLink
                        href={`/projects/${project.slug}`}
                        aria-label={`Read engineering case study for ${project.name}`}
                        className="inline-flex min-h-9 items-center gap-1.5 text-[var(--accent-signal)] no-underline hover:underline"
                      >
                        <span>Read Case Study</span>
                        <IconArrowRight className="h-4 w-4" />
                      </TransitionLink>

                      {project.links.live && (
                        <a
                          href={project.links.live}
                          aria-label={`Open live deployment for ${project.name}`}
                          className="inline-flex min-h-9 items-center gap-1 text-[var(--text-primary)] no-underline hover:text-[var(--accent-signal)]"
                        >
                          <span>Live Demo</span>
                          <IconArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}

                      <a
                        href={project.links.repository}
                        aria-label={`Inspect source code for ${project.name}`}
                        className="inline-flex min-h-9 items-center gap-1 text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)]"
                      >
                        <span>Source</span>
                        <IconArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  {isLead && project.preview && (
                    <TransitionLink
                      href={`/projects/${project.slug}`}
                      aria-label={`Inspect ${project.name} architecture and preview`}
                      className="relative z-10 block overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
                    >
                      <img
                        src={project.preview.src}
                        alt={project.preview.alt}
                        width={project.preview.width}
                        height={project.preview.height}
                        loading="lazy"
                        decoding="async"
                        className="block h-auto w-full transition-transform duration-300 hover:scale-[1.015]"
                      />
                    </TransitionLink>
                  )}
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 02 // TECHNICAL CAPABILITIES & C++ / DSA */}
      <section
        aria-labelledby="capabilities-heading"
        className="border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] py-16 md:py-22"
      >
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-[var(--accent-signal)]">
                02 // ARCHITECTURE & ALGORITHMS
              </p>
              <h2
                id="capabilities-heading"
                className="display-kinetic mt-2 text-3xl sm:text-4xl"
              >
                Capabilities backed by code.
              </h2>
            </div>
            <TransitionLink
              href="/about"
              className="inline-flex min-h-10 items-center gap-1.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] hover:text-[var(--accent-signal)]"
            >
              <span>Full toolkit & C++ breakdown</span>
              <IconArrowRight className="h-4 w-4" />
            </TransitionLink>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profile.engineeringPillars.map((pillar) => (
              <Reveal key={pillar.id}>
                <div className="surface-subtle flex h-full flex-col justify-between rounded-xl p-5">
                  <div>
                    <span className="font-mono-tech text-xs font-bold text-[var(--accent-signal)]">
                      // {pillar.id}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {pillar.summary}
                    </p>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-3">
                    {pillar.proof.map((item) => (
                      <li
                        key={item}
                        className="font-mono-tech text-[0.68rem] text-[var(--text-muted)]"
                      >
                        [{item}]
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          {/* C++ & DSA Highlight Strip */}
          <Reveal className="mt-6">
            <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-6 sm:p-7">
              <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-center">
                <div>
                  <p className="eyebrow text-[var(--accent-cyan)]">
                    ALGORITHMIC PRACTICE // C++ STL
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold text-[var(--text-primary)]">
                    Structured Data Structures & Algorithm Write-Ups
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {dsaHighlights.philosophy}
                  </p>
                </div>
                <div className="flex flex-col items-start gap-3 lg:items-end">
                  <div className="flex flex-wrap gap-1.5 lg:justify-end">
                    {["Arrays", "Hash Tables", "Priority Queues", "Sorting", "DP & Memoization"].map(
                      (topic) => (
                        <span
                          key={topic}
                          className="font-mono-tech rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--text-primary)]"
                        >
                          {topic}
                        </span>
                      ),
                    )}
                  </div>
                  <a
                    href={dsaHighlights.repository}
                    className="inline-flex min-h-10 items-center gap-1.5 font-mono-tech text-xs font-bold uppercase tracking-wider text-[var(--accent-signal)] hover:underline"
                  >
                    <span>Inspect hrittik702/LeetCode-DSA</span>
                    <IconArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 03 // RESEARCH SPOTLIGHT + 04 // EDUCATION & CAMPUS SNAPSHOT */}
      <section className="shell py-16 md:py-22">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr]">
          {primaryStudy && (
            <Reveal>
              <SpotlightCard as="article" className="flex h-full flex-col justify-between p-6 sm:p-8">
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="eyebrow text-[var(--accent-cyan)]">
                      03 // RESEARCH SPOTLIGHT
                    </span>
                    <span className="font-mono-tech rounded-full bg-[var(--accent-cyan-soft)] px-2.5 py-0.5 text-[0.68rem] font-semibold text-[var(--accent-cyan)]">
                      {primaryStudy.status}
                    </span>
                  </div>
                  <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                    {primaryStudy.shortTitle}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {primaryStudy.summary}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {primaryStudy.tags.map((tag) => (
                      <li
                        key={tag}
                        className="font-mono-tech rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs text-[var(--text-primary)]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
                  <TransitionLink
                    href={`/research/${primaryStudy.slug}`}
                    className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-[var(--accent-signal)] no-underline hover:underline"
                  >
                    <span>Explore Methodology & Pipeline</span>
                    <IconArrowRight className="h-4 w-4" />
                  </TransitionLink>
                  <span className="font-mono-tech text-[0.68rem] text-[var(--text-muted)]">
                    {primaryStudy.disclosureLevel}
                  </span>
                </div>
              </SpotlightCard>
            </Reveal>
          )}

          <Reveal delay={60}>
            <div className="surface-panel flex h-full flex-col justify-between rounded-xl p-6 sm:p-8">
              <div>
                <p className="eyebrow text-[var(--accent-signal)]">
                  04 // EDUCATION & ENGINEERING COMMUNITY
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                  Academic & Campus Track
                </h2>

                <div className="mt-5 space-y-4">
                  <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/65 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-xs text-[var(--text-muted)]">
                      <span>{educationTimeline[0].period}</span>
                      <span className="font-semibold text-[var(--accent-live)]">
                        {educationTimeline[0].metric}
                      </span>
                    </div>
                    <h3 className="mt-1 text-base font-bold text-[var(--text-primary)]">
                      {educationTimeline[0].degree}
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      {educationTimeline[0].institution} · AKTU
                    </p>
                  </div>

                  <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/65 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-xs text-[var(--text-muted)]">
                      <span>{engineeringActivities[0].type}</span>
                      {engineeringActivities[0].live && (
                        <a
                          href={engineeringActivities[0].live}
                          className="inline-flex items-center gap-1 text-[var(--accent-signal)] hover:underline"
                        >
                          <span>Live Portal</span>
                          <IconArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                    <h3 className="mt-1 text-base font-bold text-[var(--text-primary)]">
                      {engineeringActivities[0].role} — E-Cell REC ABN
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {engineeringActivities[0].summary}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4 text-sm font-semibold">
                <TransitionLink
                  href="/about"
                  className="inline-flex min-h-9 items-center gap-1.5 text-[var(--text-primary)] no-underline hover:text-[var(--accent-signal)]"
                >
                  <span>Full Biography & Timeline</span>
                  <IconArrowRight className="h-4 w-4" />
                </TransitionLink>
                <TransitionLink
                  href="/resume"
                  className="inline-flex min-h-9 items-center gap-1.5 text-[var(--accent-signal)] no-underline hover:underline"
                >
                  <span>View Résumé</span>
                  <IconArrowRight className="h-4 w-4" />
                </TransitionLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
