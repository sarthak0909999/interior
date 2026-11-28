import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/content/projects";

type ProjectCardProps = {
  project: Project;
  priority?: boolean;
};

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  return (
    <article className="project-card">
      <Link href={`/projects/${project.slug}`} className="project-card__link" aria-label={`View ${project.title}`}>
        <div className="project-card__media">
          <Image
            src={project.coverImage}
            alt={project.coverAlt}
            width={1200}
            height={1500}
            sizes="(min-width: 800px) 50vw, 100vw"
            priority={priority}
          />
        </div>
        <div className="project-card__body">
          <p className="meta">{project.category}</p>
          <h3 className="project-card__title">{project.title}</h3>
          <p className="lede" style={{ fontSize: "1rem", maxWidth: "48ch" }}>
            {project.introduction}
          </p>
          <div className="project-card__meta meta">
            <span>{project.location}</span>
            <span>{project.year}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
