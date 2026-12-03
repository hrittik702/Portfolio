import TransitionLink from "../components/ui/TransitionLink.jsx";
import { IconArrowRight } from "../components/ui/Icons.jsx";

export default function NotFoundPage() {
  return (
    <section aria-labelledby="not-found-heading" className="shell py-20 sm:py-28">
      <div className="surface-panel mx-auto max-w-2xl rounded-xl p-8 sm:p-10">
        <p className="eyebrow text-[var(--accent-signal)]">
          HTTP 404 // ROUTE UNRESOLVED
        </p>
        <h1
          id="not-found-heading"
          className="display-kinetic mt-3 text-4xl sm:text-5xl"
        >
          Signal lost at this path.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
          The page or case study you requested does not exist or may have moved during the multi-page architecture upgrade.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <TransitionLink href="/" className="btn-primary">
            <span>Return to Homepage</span>
            <IconArrowRight className="h-4 w-4" />
          </TransitionLink>
          <TransitionLink href="/projects" className="btn-secondary">
            <span>Systems Directory</span>
          </TransitionLink>
          <TransitionLink href="/research" className="btn-secondary">
            <span>Research</span>
          </TransitionLink>
          <TransitionLink href="/resume" className="btn-secondary">
            <span>Résumé</span>
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
