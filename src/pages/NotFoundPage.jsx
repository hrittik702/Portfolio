import { IconArrowRight } from "../components/ui/Icons.jsx";

export default function NotFoundPage() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="shell editorial py-20 sm:py-28"
    >
      <div className="surface-panel mx-auto max-w-2xl rounded-xl p-8 sm:p-10">
        <p className="eyebrow text-[var(--accent-signal)]">404</p>
        <h1
          id="not-found-heading"
          className="mt-3 text-4xl sm:text-5xl"
        >
          Page not <em>found.</em>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
          This portfolio lives on a single page. Return to the main monograph
          or jump straight to a section below.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/" className="btn-primary">
            <span>Return to Portfolio</span>
            <IconArrowRight className="h-4 w-4" />
          </a>
          <a href="/#projects" className="btn-secondary">
            <span>Projects</span>
          </a>
          <a href="/#research" className="btn-secondary">
            <span>Research</span>
          </a>
          <a href="/#about" className="btn-secondary">
            <span>About</span>
          </a>
          <a href="/#resume" className="btn-secondary">
            <span>Résumé</span>
          </a>
        </div>
      </div>
    </section>
  );
}
