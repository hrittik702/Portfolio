import { researchStudies } from "../content/research.js";
import TransitionLink from "../components/ui/TransitionLink.jsx";
import SpotlightCard from "../components/ui/SpotlightCard.jsx";
import SignalTelemetryCanvas from "../components/interactive/SignalTelemetryCanvas.jsx";
import { IconArrowRight } from "../components/ui/Icons.jsx";

export default function ResearchPage() {
  return (
    <div className="shell py-12 sm:py-16">
      <header className="grid gap-8 border-b border-[var(--border-hairline)] pb-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <p className="eyebrow text-[var(--accent-cyan)]">
            APPLIED RESEARCH // MACHINE LEARNING & SEQUENCE MODELS
          </p>
          <h1 className="display-kinetic mt-2 text-4xl sm:text-5xl md:text-6xl">
            Time-series modeling & data imputation.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Alongside full-stack application engineering, I investigate machine-learning and deep neural sequence architectures—including CNNs and Transformers—for reconstructing missing sensor observations in noisy environmental time series.
          </p>
        </div>

        <SignalTelemetryCanvas />
      </header>

      {/* Active Research Studies */}
      <section aria-labelledby="active-studies-heading" className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="active-studies-heading" className="text-2xl font-bold">
            Active Research Investigations
          </h2>
          <span className="font-mono-tech text-xs text-[var(--text-muted)]">
            PUBLIC DISCLOSURE: METHODOLOGY ONLY
          </span>
        </div>

        <div className="mt-6 grid gap-6">
          {researchStudies.map((study) => (
            <SpotlightCard key={study.slug} as="article" className="p-6 sm:p-8">
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="eyebrow text-[var(--accent-signal)]">
                    {study.index} // {study.domain}
                  </span>
                  <span className="font-mono-tech rounded-full bg-[var(--accent-cyan-soft)] px-3 py-0.5 text-xs font-semibold text-[var(--accent-cyan)]">
                    {study.status}
                  </span>
                </div>

                <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  <TransitionLink
                    href={`/research/${study.slug}`}
                    className="no-underline hover:text-[var(--accent-signal)]"
                  >
                    {study.title}
                  </TransitionLink>
                </h3>

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {study.objective}
                </p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {study.tags.map((tag) => (
                    <li
                      key={tag}
                      className="font-mono-tech rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs text-[var(--text-primary)]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
                  <TransitionLink
                    href={`/research/${study.slug}`}
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[var(--accent-signal)] no-underline hover:underline"
                  >
                    <span>Inspect Study Architecture & Methodology</span>
                    <IconArrowRight className="h-4 w-4" />
                  </TransitionLink>
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    {study.disclosureLevel}
                  </span>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Research Engineering Principles */}
      <section aria-labelledby="principles-heading" className="mt-14">
        <p className="eyebrow text-[var(--accent-signal)]">RESEARCH DISCIPLINE</p>
        <h2 id="principles-heading" className="mt-1.5 text-2xl font-bold">
          Reproducibility & Publication Ethics
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="surface-panel rounded-xl p-5">
            <h3 className="text-base font-bold text-[var(--text-primary)]">
              Controlled Holdout Masking
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Models are evaluated strictly on artificially masked ground-truth windows—separating isolated point losses from multi-hour burst outages.
            </p>
          </div>
          <div className="surface-panel rounded-xl p-5">
            <h3 className="text-base font-bold text-[var(--text-primary)]">
              Baseline-First Comparison
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Deep CNN and Transformer architectures must justify their parameter cost against classical statistical and machine-learning baselines.
            </p>
          </div>
          <div className="surface-panel rounded-xl p-5">
            <h3 className="text-base font-bold text-[var(--text-primary)]">
              Responsible Disclosure
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Unpublished experimental metrics, private station feeds, and co-author manuscripts remain protected until formal review and approval.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
