import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/content/projects";
import { Reveal } from "@/components/motion/reveal";

type ChapterCardProps = {
  project: Project;
  index: number;
  reverse?: boolean;
  contrast?: boolean;
};

export function ChapterCard({ project, index, reverse = false, contrast = false }: ChapterCardProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className={`chapter-card ${reverse ? "chapter-card--reverse" : ""} ${contrast ? "section--contrast" : ""}`.trim()}>
      <Reveal kind="clip" className="chapter-card__media">
        <Link href={`/projects/${project.slug}`} aria-label={`View ${project.title}`}>
          <div className="image-frame media-ratio-4-5">
            <Image
              src={project.coverImage}
              alt={project.coverAlt}
              width={1200}
              height={1500}
              sizes="(min-width: 900px) 55vw, 100vw"
            />
          </div>
        </Link>
      </Reveal>

      <div className="chapter-card__body">
        <Reveal kind="stagger">
          <span className="meta chapter-card__number">Chapter {number}</span>
          <p className="meta">{project.category}</p>
          <h3 className="chapter-card__title">{project.title}</h3>
          <p className="lede">{project.introduction}</p>
          <div className="chapter-card__meta meta">
            <span>{project.location}</span>
            <span>{project.year}</span>
          </div>
          <p style={{ marginTop: "1.5rem" }}>
            <Link href={`/projects/${project.slug}`} className="btn">
              View project
            </Link>
          </p>
          {contrast ? null : null}
        </Reveal>
      </div>
    </article>
  );
}
