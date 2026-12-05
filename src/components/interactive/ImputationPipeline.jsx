import { useState } from "react";

export default function ImputationPipeline({ stages }) {
  const [activeId, setActiveId] = useState(stages[0]?.id || "");
  const activeStage = stages.find((s) => s.id === activeId) || stages[0];

  return (
    <div className="surface-panel rounded-xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <p className="eyebrow text-[var(--accent-cyan)]">Method</p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Inspect each stage of the time-series missing-data reconstruction
            workflow.
          </p>
        </div>
        <span className="font-mono-tech text-xs text-[var(--text-muted)]">
          STAGE {activeStage.step} / 0{stages.length}
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Imputation pipeline stages"
        className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {stages.map((stage, index) => {
          const selected = stage.id === activeStage.id;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              id={`tab-${stage.id}`}
              aria-selected={selected}
              aria-controls="pipeline-panel"
              tabIndex={selected ? 0 : -1}
              onKeyDown={(event) => {
                const next = {
                  ArrowRight: (index + 1) % stages.length,
                  ArrowLeft: (index + stages.length - 1) % stages.length,
                  Home: 0,
                  End: stages.length - 1,
                }[event.key];
                if (next === undefined) return;
                event.preventDefault();
                setActiveId(stages[next].id);
                document.getElementById("tab-" + stages[next].id)?.focus();
              }}
              onClick={() => setActiveId(stage.id)}
              className={`flex flex-col items-start rounded-lg border p-4 text-left transition-colors ${
                selected
                  ? "border-[var(--accent-signal)] bg-[var(--accent-signal-soft)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)]"
              }`}
            >
              <span className="font-mono-tech text-xs font-bold text-[var(--accent-signal)]">
                STEP {stage.step}
              </span>
              <span className="mt-1.5 text-sm font-bold text-[var(--text-primary)]">
                {stage.label}
              </span>
              <span className="mt-1 font-mono-tech text-[0.7rem] text-[var(--text-muted)]">
                {stage.sublabel}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="pipeline-panel"
        aria-labelledby={`tab-${activeStage.id}`}
        className="mt-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-base font-bold text-[var(--text-primary)]">
            {activeStage.step}. {activeStage.label}
          </h4>
          <span className="font-mono-tech text-xs text-[var(--accent-cyan)]">
            {activeStage.sublabel}
          </span>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {activeStage.detail}
        </p>
      </div>
    </div>
  );
}
