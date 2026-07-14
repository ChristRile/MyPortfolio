import { projects } from "../data/portfolio";

export function ProjectsPage() {
  return (
    <div className="screen-page work-page">
      <p className="eyebrow">CH 03 · SELECTED WORK</p>
      <div className="project-list">
        {projects.map((project) => (
          <a key={project.id} href={project.href}>
            <b>{project.id}</b>
            <span>
              {project.title}
              <small>
                {project.category} · {project.year}
              </small>
            </span>
            <i>↗</i>
          </a>
        ))}
      </div>
    </div>
  );
}
