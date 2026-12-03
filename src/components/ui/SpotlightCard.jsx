import { useRef } from "react";

export default function SpotlightCard({
  as: Tag = "div",
  className = "",
  children,
  ...rest
}) {
  const ref = useRef(null);

  function handlePointerMove(event) {
    if (event.pointerType === "touch" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    ref.current.style.setProperty("--mx", `${x}px`);
    ref.current.style.setProperty("--my", `${y}px`);
  }

  return (
    <Tag
      ref={ref}
      onPointerMove={handlePointerMove}
      className={`spotlight-card rounded-xl ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
