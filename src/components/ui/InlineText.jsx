/**
 * Renders plain prose with backtick-delimited spans styled as inline code.
 */
export default function InlineText({ text }) {
  if (!text || !text.includes("`")) return text ?? null;

  const parts = String(text).split(/(`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={index}
          className="rounded bg-[var(--bg-subtle)] px-1 py-0.5 font-mono-tech text-[0.88em] text-[var(--text-primary)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}
