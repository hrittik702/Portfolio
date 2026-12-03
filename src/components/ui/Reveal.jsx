import { useEffect, useRef } from "react";

/**
 * Progressive scroll-reveal wrapper.
 * - Renders completely visible in SSR HTML (no opacity:0 trap).
 * - Never dims or flickers elements already visible in the viewport (fixes TD-05).
 * - Only animates elements starting below the viewport when reduced-motion is off.
 */
export default function Reveal({
  as: Tag = "div",
  className = "",
  delay = 0,
  children,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return undefined;

    if (
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return undefined;
    }

    const rect = el.getBoundingClientRect();
    const alreadyInOrAboveView = rect.top < window.innerHeight * 0.94;
    if (alreadyInOrAboveView) {
      return undefined;
    }

    el.classList.add("reveal-ready");
    if (delay > 0) {
      el.style.transitionDelay = `${delay}ms`;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
