import { profile } from "../../content/profile.js";
import { useCopyEmail } from "../../hooks/useCopyEmail.js";

export default function ContactFooter({ isNotFound = false }) {
  const { copied, copy } = useCopyEmail(profile.email);
  const mailHref = `mailto:${profile.email}?subject=${encodeURIComponent(profile.mailtoSubject)}`;
  const topHref = isNotFound ? "/" : "#top";

  return (
    <footer id="contact" className="contact-band no-print">
      <div className="shell">
        <p className="eyebrow">05 · Contact</p>
        <h2>Open to full-stack engineering roles.</h2>
        <p className="mt-4 max-w-xl text-[#d4dfcf]">
          {profile.availability}. Based in {profile.location}.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-6">
          <a href={mailHref} className="font-semibold text-[#f6f3e9]">
            {profile.email}
          </a>
          <button
            type="button"
            onClick={copy}
            className="min-h-[44px] text-sm font-medium text-[#d2ec87]"
          >
            {copied ? "Copied email" : "Copy email"}
          </button>
          <span role="status" aria-live="polite" className="sr-only">
            {copied ? "Email address copied to clipboard." : ""}
          </span>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-[#d4dfcf]">
          <div className="flex flex-wrap gap-5">
            <a
              href={profile.socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href={profile.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href={profile.socials.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              LeetCode
            </a>
          </div>
          <a href={topHref}>Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
