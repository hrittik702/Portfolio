import { profile } from "../../content/profile.js";
import { IconArrowRight, IconArrowUpRight } from "../ui/Icons.jsx";

export default function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="shell print-exclude intro-spread hero-kinetic-enter"
    >
      <div>
        <p className="eyebrow">
          {profile.name} · {profile.location}
        </p>
        <h1 id="hero-heading">
          Full-stack <em>developer.</em>
        </h1>
        <p className="lede">{profile.shortIntro}</p>

        <div className="actions">
          <a href="#projects" className="btn-primary">
            <span>Explore projects</span>
            <IconArrowRight className="h-4 w-4" />
          </a>
          <a href="#resume">Read résumé ↗</a>
          <a href="#contact">Contact ↗</a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border-hairline)] pt-4 text-sm text-[var(--text-muted)]">
          <span>{profile.availability}</span>
          <div className="flex flex-wrap gap-4">
            <a
              href={profile.socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--text-primary)]"
            >
              <span>GitHub</span>
              <IconArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={profile.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--text-primary)]"
            >
              <span>LinkedIn</span>
              <IconArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={profile.socials.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--text-primary)]"
            >
              <span>LeetCode</span>
              <IconArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      <figure>
        <img
          src={profile.portrait.src}
          alt={profile.portrait.alt}
          width={profile.portrait.width}
          height={profile.portrait.height}
          fetchPriority="high"
        />
        <figcaption className="eyebrow">
          <span>{profile.campus.split(",")[0]}</span>
          <span>2024–2028</span>
        </figcaption>
      </figure>
    </section>
  );
}
