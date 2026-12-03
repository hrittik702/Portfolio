import { projects } from "../projects.js";

function ProjectCard({ project }) {
  const { name, category, description, stack, demo, repository, preview, alt } =
    project;
  return (
    <article className="project-card min-w-0 overflow-hidden rounded-[.65rem]">
      <div className="project-copy">
        <p className="label">{category}</p>
        <h3>{name}</h3>
        <p className="summary">{description}</p>
        <ul
          className="project-stack flex list-none flex-wrap gap-2 p-0"
          aria-label="Technologies"
        >
          {stack.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <div className="project-links flex flex-wrap items-center gap-4">
          {demo && (
            <a href={demo} aria-label={"Live demo for " + name}>
              Live demo
            </a>
          )}
          <a href={repository} aria-label={"Source code for " + name}>
            Source code
          </a>
        </div>
      </div>
      {preview && (
        <img
          className="project-preview block h-auto w-full self-center"
          src={preview}
          alt={alt || ""}
          loading="lazy"
        />
      )}
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="work">
      <div className="shell">
        <div className="project-heading flex flex-wrap items-center justify-between gap-4">
          <h2>
            Full-stack <em>projects.</em>
          </h2>
          <a href="https://github.com/hrittik702?tab=repositories">
            All repositories ↗
          </a>
        </div>
        <div
          className="mt-10 grid gap-5 min-[701px]:grid-cols-2"
          id="project-cards"
        >
          {projects.map((project) => (
            <ProjectCard key={project.repository} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
