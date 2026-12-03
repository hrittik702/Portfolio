import { useLocation } from "wouter";

export default function TransitionLink({
  href,
  children,
  onClick,
  className = "",
  ...rest
}) {
  const [location, navigate] = useLocation();

  function handleClick(event) {
    if (onClick) onClick(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("#")) {
      return;
    }

    event.preventDefault();
    if (href === location) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (!reduced && typeof document !== "undefined" && typeof document.startViewTransition === "function") {
      document.startViewTransition(() => {
        navigate(href);
      });
    } else {
      navigate(href);
    }
  }

  return (
    <a href={href} onClick={handleClick} className={className} {...rest}>
      {children}
    </a>
  );
}
