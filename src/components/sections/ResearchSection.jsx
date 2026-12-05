import { researchStudies } from "../../content/research.js";
import ImputationPipeline from "../interactive/ImputationPipeline.jsx";
import SignalTelemetryCanvas from "../interactive/SignalTelemetryCanvas.jsx";
import Reveal from "../ui/Reveal.jsx";

export default function ResearchSection() {
  const study = researchStudies[0];
  if (!study) return null;

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="shell print-exclude border-t border-[var(--border-hairline)] py-[var(--section-space)]"
    >
      <div className="journal-section border-t-0 py-0">
        <div>
          <p className="eyebrow">
            02 · {study.index} · {study.status}
          </p>
          <h2 id="research-heading" className="mt-2">
            Environmental <em>time-series imputation.</em>
          </h2>
          <p className="mt-3 text-sm text-[var(--text-muted)]">{study.domain}</p>
        </div>

        <div className="reading">
          <p className="lede">{study.title}</p>
          <p>{study.summary}</p>

          <div
            role="note"
            aria-label="Research disclosure boundary"
            className="surface-panel rounded-lg p-4 text-sm"
          >
            <p className="eyebrow text-[var(--accent-signal)]">
              {study.disclosureLevel}
            </p>
            <p className="mt-1.5 text-[var(--text-secondary)]">
              {study.disclosureNotice}
            </p>
          </div>
        </div>
      </div>

      <Reveal className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <SignalTelemetryCanvas />

        <div className="space-y-6">
          <div>
            <p className="eyebrow">Research Objective</p>
            <p className="mt-2 text-sm">{study.objective}</p>
          </div>
          <div className="border-t border-[var(--border-hairline)] pt-5">
            <p className="eyebrow">Problem Framing</p>
            <p className="mt-2 text-sm">{study.problemStatement}</p>
          </div>
          <div className="border-t border-[var(--border-hairline)] pt-5">
            <p className="eyebrow">Physical Context</p>
            <p className="mt-2 text-sm">{study.background}</p>
          </div>
        </div>
      </Reveal>

      <div className="mt-10">
        <p className="eyebrow mb-3">Experimental Workflow Stages</p>
        <ImputationPipeline stages={study.pipelineStages} />
      </div>

      <div className="case-text mt-8">
        <details>
          <summary className="inline-flex min-h-[44px] items-center text-sm text-[var(--accent-signal)]">
            Model families, evaluation protocol &amp; scope boundaries
          </summary>

          <div className="grid gap-8 pt-2 md:grid-cols-3">
            <div>
              <h3 className="text-lg">Model Families Investigated</h3>
              <ul>
                {study.modelFamilies.map((model) => (
                  <li
                    key={model.name}
                    className="text-sm text-[var(--text-secondary)]"
                  >
                    <strong className="text-[var(--text-primary)]">
                      {model.name}:
                    </strong>{" "}
                    {model.detail}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg">Evaluation Protocol</h3>
              <ul>
                {study.evaluationMetrics.map((item) => (
                  <li
                    key={item.metric}
                    className="text-sm text-[var(--text-secondary)]"
                  >
                    <strong className="text-[var(--text-primary)]">
                      {item.metric}:
                    </strong>{" "}
                    {item.purpose}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg">Limitations &amp; Disclosure</h3>
              <ul>
                {study.limitationsAndScope.map((note) => (
                  <li
                    key={note}
                    className="text-sm text-[var(--text-secondary)]"
                  >
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}
