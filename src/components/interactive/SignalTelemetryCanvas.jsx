import { useEffect, useRef, useState } from "react";

/**
 * Interactive 2D telemetry signal strip:
 * Visualizes a noisy environmental/system signal containing a dropout gap
 * reconstructed by a smooth imputed curve.
 * - Pauses offscreen via IntersectionObserver and when tab is hidden.
 * - Renders a single static frame when prefers-reduced-motion is active.
 */
export default function SignalTelemetryCanvas({ className = "" }) {
  const canvasRef = useRef(null);
  const pointerXRef = useRef(null);
  const [readout, setReadout] = useState({
    mode: "Illustrative reconstruction",
    gap: "t=[0.38..0.64]",
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let rafId = 0;
    let inView = true;
    let phase = 0;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = preference.matches;

    function getPalette() {
      const dark = document.documentElement.dataset.theme === "dark";
      return dark
        ? {
            grid: "rgba(243, 245, 248, 0.06)",
            observed: "#a5c7ad",
            imputed: "#d2ec87",
            gapFill: "rgba(210, 236, 135, 0.08)",
            gapBorder: "rgba(210, 236, 135, 0.35)",
            cursor: "rgba(243, 245, 248, 0.45)",
            dotBg: "#10131a",
          }
        : {
            grid: "rgba(11, 13, 18, 0.06)",
            observed: "#245b42",
            imputed: "#795226",
            gapFill: "rgba(121, 82, 38, 0.06)",
            gapBorder: "rgba(121, 82, 38, 0.32)",
            cursor: "rgba(11, 13, 18, 0.35)",
            dotBg: "#ffffff",
          };
    }

    function signalAt(u, t) {
      return (
        Math.sin(u * Math.PI * 3.2 + t) * 0.44 +
        Math.cos(u * Math.PI * 7.1 - t * 0.65) * 0.21 +
        Math.sin(u * Math.PI * 13.0 + t * 1.2) * 0.08
      );
    }

    function smoothImputedAt(u, t) {
      return (
        Math.sin(u * Math.PI * 3.2 + t) * 0.44 +
        Math.cos(u * Math.PI * 7.1 - t * 0.65) * 0.19
      );
    }

    function drawFrame() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth || 520;
      const height = canvas.clientHeight || 150;
      if (
        canvas.width !== Math.floor(width * dpr) ||
        canvas.height !== Math.floor(height * dpr)
      ) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const colors = getPalette();
      const midY = height * 0.52;
      const amp = height * 0.34;
      const gapStart = 0.38;
      const gapEnd = 0.64;

      // Grid hairlines
      ctx.strokeStyle = colors.grid;
      ctx.lineWidth = 1;
      for (let i = 1; i < 4; i += 1) {
        const y = (height / 4) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Missingness window highlight
      const gx0 = width * gapStart;
      const gx1 = width * gapEnd;
      ctx.fillStyle = colors.gapFill;
      ctx.fillRect(gx0, 8, gx1 - gx0, height - 16);
      ctx.strokeStyle = colors.gapBorder;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(gx0, 8);
      ctx.lineTo(gx0, height - 8);
      ctx.moveTo(gx1, 8);
      ctx.lineTo(gx1, height - 8);
      ctx.stroke();
      ctx.setLineDash([]);

      // Imputed trajectory inside dropout gap
      ctx.strokeStyle = colors.imputed;
      ctx.lineWidth = 2.25;
      ctx.beginPath();
      const steps = 140;
      let startedGap = false;
      for (let i = 0; i <= steps; i += 1) {
        const u = i / steps;
        if (u >= gapStart - 0.02 && u <= gapEnd + 0.02) {
          const x = u * width;
          const y = midY - smoothImputedAt(u, phase) * amp;
          if (!startedGap) {
            ctx.moveTo(x, y);
            startedGap = true;
          } else {
            ctx.lineTo(x, y);
          }
        }
      }
      ctx.stroke();

      // Observed telemetry segments (left & right of dropout gap)
      ctx.strokeStyle = colors.observed;
      ctx.lineWidth = 2;
      for (const [segStart, segEnd] of [
        [0, gapStart],
        [gapEnd, 1],
      ]) {
        ctx.beginPath();
        let first = true;
        for (let i = 0; i <= steps; i += 1) {
          const u = i / steps;
          if (u >= segStart && u <= segEnd) {
            const x = u * width;
            const y = midY - signalAt(u, phase) * amp;
            if (first) {
              ctx.moveTo(x, y);
              first = false;
            } else {
              ctx.lineTo(x, y);
            }
          }
        }
        ctx.stroke();
      }

      // Boundary anchor nodes
      for (const boundary of [gapStart, gapEnd]) {
        const bx = boundary * width;
        const by = midY - signalAt(boundary, phase) * amp;
        ctx.fillStyle = colors.dotBg;
        ctx.strokeStyle = colors.imputed;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(bx, by, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Optional pointer inspection crosshair
      if (pointerXRef.current !== null) {
        const px = Math.max(0, Math.min(width, pointerXRef.current));
        const u = px / width;
        const inGap = u > gapStart && u < gapEnd;
        const py =
          midY - (inGap ? smoothImputedAt(u, phase) : signalAt(u, phase)) * amp;

        ctx.strokeStyle = colors.cursor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px, 6);
        ctx.lineTo(px, height - 6);
        ctx.stroke();

        ctx.fillStyle = inGap ? colors.imputed : colors.observed;
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function tick() {
      if (!inView || document.hidden || reducedMotion) return;
      phase += 0.022;
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    }

    drawFrame();
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    let observer = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
          if (inView && !reducedMotion && !document.hidden) {
            window.cancelAnimationFrame(rafId);
            rafId = window.requestAnimationFrame(tick);
          }
        },
        { threshold: 0.05 },
      );
      observer.observe(canvas);
    }

    function handleVisibility() {
      if (!document.hidden && inView && !reducedMotion) {
        window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(tick);
      }
    }

    const themeObserver = new MutationObserver(() => {
      if (reducedMotion || !inView) drawFrame();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    window.addEventListener("resize", drawFrame);
    function handleMotionChange() {
      reducedMotion = preference.matches;
      window.cancelAnimationFrame(rafId);
      drawFrame();
      handleVisibility();
    }
    preference.addEventListener("change", handleMotionChange);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", drawFrame);
      preference.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibility);
      observer?.disconnect();
      themeObserver.disconnect();
    };
  }, []);

  function onPointerMove(event) {
    if (event.pointerType === "touch" || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    pointerXRef.current = x;
    const u = Math.max(0, Math.min(1, x / (rect.width || 1)));
    const inGap = u > 0.38 && u < 0.64;
    setReadout({
      mode: inGap ? "IMPUTED SEGMENT" : "OBSERVED STREAM",
      gap: `t=${u.toFixed(2)}`,
    });
  }

  function onPointerLeave() {
    pointerXRef.current = null;
    setReadout({ mode: "Illustrative reconstruction", gap: "t=[0.38..0.64]" });
  }

  return (
    <div className={`surface-panel rounded-xl p-4 ${className}`}>
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[0.68rem] uppercase tracking-wider text-[var(--text-muted)]">
        <span className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-[var(--accent-cyan)]"
          />
          <span>{readout.mode}</span>
        </span>
        <span className="text-[var(--accent-signal)]">MASK {readout.gap}</span>
      </div>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="block h-32 w-full cursor-crosshair rounded-lg bg-[var(--bg-subtle)]/55"
      />

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[0.68rem] text-[var(--text-muted)]">
        <span className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-3 rounded-xs bg-[var(--accent-cyan)]" />
            Observed telemetry
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-3 rounded-xs bg-[var(--accent-signal)]" />
            Imputed dropout window
          </span>
        </span>
        <span>Simulated signal</span>
      </div>
    </div>
  );
}
