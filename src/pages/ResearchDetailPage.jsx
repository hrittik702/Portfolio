import { getResearchBySlug } from "../content/research.js";
import TransitionLink from "../components/ui/TransitionLink.jsx";
import ImputationPipeline from "../components/interactive/ImputationPipeline.jsx";
import SignalTelemetryCanvas from "../components/interactive/SignalTelemetryCanvas.jsx";
import NotFoundPage from "./NotFoundPage.jsx";
import { IconArrowLeft } from "../components/ui/Icons.jsx";

export default function ResearchDetailPage({ slug }) {
  const study = getResearchBySlug(slug);

  if (!study) {
    return <NotFoundPage />;
  }

  return (
    <article className="shell py-12 sm:py-16">
      <nav aria-label="Breadcrumb" className="mb-6">
        <TransitionLink
          href="/research"
          className="inline-flex min-h-9 items-center gap-1.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] no-underline hover:text-[var(--accent-signal)]"
        >
          <IconArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Research Overview</span>
        </TransitionLink>
      </nav>

      <header className="border-b border-[var(--border-hairline)] pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="eyebrow text-[var(--accent-cyan)]">
            STUDY {study.index} // {study.domain}
          </span>
          <span className="font-mono-tech rounded-full bg-[var(--accent-cyan-soft)] px-3 py-0.5 text-xs font-semibold text-[var(--accent-cyan)]">
            {study.status}
          </span>
        </div>

        <h1 className="display-kinetic mt-3 text-3xl sm:text-5xl">
          {study.title}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {study.summary}
        </p>

        {/* Disclosure & Publication Clearance Notice */}
        <div
          role="note"
          aria-label="Research disclosure status"
          className="mt-6 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]"
        >
          <strong className="font-mono-tech uppercase text-[var(--accent-signal)]">
            Disclosure Policy ({study.disclosureLevel}):{" "}
          </strong>
          {study.disclosureNotice}
        </div>
      </header>

      {/* Objective, Problem & Domain Background */}
      <section className="mt-10 grid gap-6 lg:grid-cols-3">
        <div className="surface-panel rounded-xl p-6">
          <h2 className="eyebrow text-[var(--accent-signal)]">01 // RESEARCH OBJECTIVE</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {study.objective}
          </p>
        </div>

        <div className="surface-panel rounded-xl p-6">
          <h2 className="eyebrow text-[var(--accent-cyan)]">02 // PROBLEM FORMULATION</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {study.problemStatement}
          </p>
        </div>

        <div className="surface-panel rounded-xl p-6">
          <h2 className="eyebrow">03 // TEMPORAL DYNAMICS</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {study.background}
          </p>
        </div>
      </section>

      {/* Interactive Pipeline + Live Signal Reconstruction Concept */}
      <section aria-labelledby="pipeline-heading" className="mt-12 space-y-6">
        <h2 id="pipeline-heading" className="sr-only">
          Methodology and Imputation Pipeline
        </h2>
        <ImputationPipeline stages={study.pipelineStages} />
        <SignalTelemetryCanvas />
      </section>

      {/* Model Families & Evaluation Framework */}
      <section className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="eyebrow text-[var(--accent-signal)]">MODEL ARCHITECTURES</p>
          <h2 className="mt-1.5 text-2xl font-bold">Evaluated Model Families</h2>
          <div className="mt-5 space-y-4">
            {study.modelFamilies.map((family) => (
              <div key={family.name} className="surface-panel rounded-xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    {family.name}
                  </h3>
                  <span className="font-mono-tech text-xs text-[var(--accent-cyan)]">
                    {family.role}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {family.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow text-[var(--accent-cyan)]">VALIDATION CRITERIA</p>
          <h2 className="mt-1.5 text-2xl font-bold">Evaluation Metrics & Scope</h2>
          <div className="mt-5 space-y-4">
            {study.evaluationMetrics.map((m) => (
              <div key={m.metric} className="surface-panel rounded-xl p-5">
                <h3 className="font-mono-tech text-sm font-bold text-[var(--text-primary)]">
                  {m.metric}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {m.purpose}
                </p>
              </div>
            ))}

            <div className="surface-subtle rounded-xl p-5">
              <h3 className="eyebrow">SCOPE & LIMITATIONS</h3>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                {study.limitationsAndScope.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
