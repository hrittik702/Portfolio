import { profile } from "../../content/profile.js";
import { useCopyEmail } from "../../hooks/useCopyEmail.js";
import TransitionLink from "../ui/TransitionLink.jsx";
import { IconArrowUpRight, IconCheck, IconCopy } from "../ui/Icons.jsx";

export default function ContactFooter() {
  const { copied, copy } = useCopyEmail(profile.email);
  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(profile.mailtoSubject)}`;

  return (
    <footer
      id="contact"
      className="mt-20 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]"
    >
      <div className="shell py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow flex items-center gap-2 text-[var(--accent-signal)]">
              <span
                aria-hidden="true"
                className="signal-pulse inline-block h-2 w-2 rounded-full bg-[var(--accent-live)]"
              />
              <span>{profile.availability}</span>
            </p>
            <h2 className="display-kinetic mt-3 text-3xl sm:text-4xl md:text-5xl">
              Let’s build reliable software together.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
              Hiring for full-stack software engineering internships, entry-level roles, or collaborating on open-source and applied ML research? Reach out directly.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copy}
                className="btn-primary"
                aria-label={`Copy email address ${profile.email}`}
              >
                {copied ? (
                  <>
                    <IconCheck className="h-4 w-4" />
                    <span>Copied {profile.email}</span>
                  </>
                ) : (
                  <>
                    <IconCopy className="h-4 w-4" />
                    <span>Copy {profile.email}</span>
                  </>
                )}
              </button>

              <a href={mailtoHref} className="btn-secondary">
                <span>Compose Email</span>
                <IconArrowUpRight className="h-4 w-4" />
              </a>

              <TransitionLink href="/resume" className="btn-secondary">
                <span>Engineering Résumé</span>
              </TransitionLink>
            </div>

            <p role="status" aria-live="polite" className="sr-only">
              {copied ? `Copied ${profile.email} to clipboard` : ""}
            </p>
          </div>

          <div className="surface-subtle rounded-xl p-6">
            <p className="eyebrow">DIRECT CHANNELS // VERIFIED</p>
            <ul className="mt-4 divide-y divide-[var(--border-hairline)] text-sm">
              <li className="flex items-center justify-between py-2.5">
                <span className="text-[var(--text-muted)]">GitHub</span>
                <a
                  href={profile.socials.github.url}
                  className="inline-flex items-center gap-1 font-mono-tech font-medium text-[var(--text-primary)] hover:text-[var(--accent-signal)]"
                >
                  <span>{profile.socials.github.handle}</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li className="flex items-center justify-between py-2.5">
                <span className="text-[var(--text-muted)]">LinkedIn</span>
                <a
                  href={profile.socials.linkedin.url}
                  className="inline-flex items-center gap-1 font-mono-tech font-medium text-[var(--text-primary)] hover:text-[var(--accent-signal)]"
                >
                  <span>{profile.socials.linkedin.handle}</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li className="flex items-center justify-between py-2.5">
                <span className="text-[var(--text-muted)]">LeetCode</span>
                <a
                  href={profile.socials.leetcode.url}
                  className="inline-flex items-center gap-1 font-mono-tech font-medium text-[var(--text-primary)] hover:text-[var(--accent-signal)]"
                >
                  <span>{profile.socials.leetcode.handle}</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li className="flex items-center justify-between pt-2.5">
                <span className="text-[var(--text-muted)]">C++ DSA Repo</span>
                <a
                  href={profile.socials.dsaRepo.url}
                  className="inline-flex items-center gap-1 font-mono-tech font-medium text-[var(--text-primary)] hover:text-[var(--accent-signal)]"
                >
                  <span>LeetCode-DSA</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 font-mono-tech text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <TransitionLink href="/" className="hover:text-[var(--text-primary)]">
              Home
            </TransitionLink>
            <TransitionLink href="/projects" className="hover:text-[var(--text-primary)]">
              Projects
            </TransitionLink>
            <TransitionLink href="/research" className="hover:text-[var(--text-primary)]">
              Research
            </TransitionLink>
            <TransitionLink href="/about" className="hover:text-[var(--text-primary)]">
              About
            </TransitionLink>
            <TransitionLink href="/resume" className="hover:text-[var(--text-primary)]">
              Résumé
            </TransitionLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
