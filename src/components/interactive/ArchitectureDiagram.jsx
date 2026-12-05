import { useState } from "react";

/**
 * Interactive keyboard- and click-accessible SVG system architecture schematic
 * for project case studies (/projects/:slug).
 */
export default function ArchitectureDiagram({ architecture, projectName }) {
  const { nodes, edges, summary } = architecture;
  const [selectedId, setSelectedId] = useState(nodes[0]?.id || "");
  const activeNode = nodes.find((n) => n.id === selectedId) || nodes[0];

  function findNode(id) {
    return nodes.find((n) => n.id === id);
  }

  return (
    <div className="surface-panel rounded-xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <p className="eyebrow text-[var(--accent-signal)]">
            INTERACTIVE SCHEMATIC // {projectName.toUpperCase()}
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{summary}</p>
        </div>
        <span className="font-mono-tech rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs text-[var(--text-muted)]">
          Select node to inspect
        </span>
      </div>

      {/* Node selector buttons for full keyboard + mobile touch accessibility */}
      <div
        role="group"
        aria-label={`${projectName} architecture subsystems`}
        className="mt-4 flex flex-wrap gap-2"
      >
        {nodes.map((node, index) => {
          const isSelected = node.id === activeNode.id;
          return (
            <button
              key={node.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(node.id)}
              className={`inline-flex min-h-9 items-center gap-2 rounded-md border px-3 py-1.5 font-mono-tech text-xs font-medium transition-colors ${
                isSelected
                  ? "border-[var(--accent-signal)] bg-[var(--accent-signal-soft)] text-[var(--text-primary)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
              }`}
            >
              <span className="text-[var(--accent-signal)]">0{index + 1}</span>
              <span>{node.label}</span>
            </button>
          );
        })}
      </div>

      {/* Visual SVG schematic */}
      <div
        role="region"
        aria-label="Scrollable architecture diagram"
        tabIndex={0}
        className="mt-5 overflow-x-auto rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/60 p-3"
      >
        <svg
          viewBox="0 0 740 205"
          role="img"
          aria-label={`System architecture diagram for ${projectName}`}
          className="mx-auto block h-auto min-w-[540px] w-full max-w-[740px]"
        >
          <defs>
            <marker
              id="arch-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
            </marker>
            <marker
              id="arch-arrow-active"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-signal)" />
            </marker>
          </defs>

          {edges.map((edge) => {
            const source = findNode(edge.from);
            const target = findNode(edge.to);
            if (!source || !target) return null;
            const highlighted =
              source.id === activeNode.id || target.id === activeNode.id;

            const x1 = source.x + 82;
            const y1 = source.y;
            const x2 = target.x - 82;
            const y2 = target.y;
            const sameColumn = Math.abs(source.x - target.x) < 30;

            const pathD = sameColumn
              ? `M ${source.x} ${source.y + 28} L ${target.x} ${target.y - 28}`
              : `M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`;

            const midX = sameColumn ? source.x + 48 : (x1 + x2) / 2;
            const midY = sameColumn
              ? (source.y + target.y) / 2
              : (y1 + y2) / 2 - 8;

            return (
              <g key={`${edge.from}-${edge.to}`}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={
                    highlighted
                      ? "var(--accent-signal)"
                      : "var(--border-strong)"
                  }
                  strokeWidth={highlighted ? "2.2" : "1.4"}
                  strokeDasharray={highlighted ? undefined : "4 3"}
                  markerEnd={
                    highlighted ? "url(#arch-arrow-active)" : "url(#arch-arrow)"
                  }
                />
                <text
                  x={midX}
                  y={midY}
                  textAnchor="middle"
                  fill={
                    highlighted ? "var(--text-primary)" : "var(--text-muted)"
                  }
                  fontSize="10"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {edge.label}
                </text>
              </g>
            );
          })}

          {nodes.map((node) => {
            const isSelected = node.id === activeNode.id;
            return (
              <g
                key={node.id}
                onClick={() => setSelectedId(node.id)}
                className="cursor-pointer"
              >
                <rect
                  x={node.x - 80}
                  y={node.y - 28}
                  width="160"
                  height="56"
                  rx="8"
                  fill="var(--bg-surface)"
                  stroke={
                    isSelected ? "var(--accent-signal)" : "var(--border-strong)"
                  }
                  strokeWidth={isSelected ? "2.2" : "1.2"}
                />
                <text
                  x={node.x}
                  y={node.y - 4}
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="12"
                  fontWeight="700"
                >
                  {node.label}
                </text>
                <text
                  x={node.x}
                  y={node.y + 14}
                  textAnchor="middle"
                  fill="var(--text-muted)"
                  fontSize="9.5"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live subsystem detail inspector */}
      <div
        aria-live="polite"
        className="mt-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-[var(--text-primary)]">
            {activeNode.label}
          </h4>
          <span className="font-mono-tech text-xs text-[var(--accent-cyan)]">
            {activeNode.sublabel}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {activeNode.detail}
        </p>
      </div>
    </div>
  );
}
