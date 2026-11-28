import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { getAdjacentProjects, getOrderedProjects, getProjectBySlug, materialImages } from "@/content/projects";
import { siteConfig } from "@/content/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getOrderedProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project not found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: project.title,
    description: project.introduction,
    openGraph: {
      title: project.title,
      description: project.introduction,
      images: [project.coverImage],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <>
      <section className="project-hero" aria-labelledby="project-title">
        <div className="project-hero__media" aria-hidden="true">
          <Image src={project.coverImage} alt="" fill priority sizes="100vw" />
        </div>
        <div className="project-hero__content">
          <p className="eyebrow">{project.category}</p>
          <h1 id="project-title" className="project-hero__title">{project.title}</h1>
          <p className="project-hero__intro">{project.introduction}</p>
          <div className="chapter-card__meta meta" style={{ borderColor: "color-mix(in srgb, var(--contrast-fg) 20%, transparent)" }}>
            <span>{project.location}</span>
            <span>{project.year}</span>
          </div>
        </div>
      </section>

      <article className="section site-container">
        <Reveal kind="stagger" className="project-section">
          <div>
            <p className="eyebrow">Project overview</p>
          </div>
          <div>
            <h2 className="display-md">Overview</h2>
            <p className="lede" style={{ marginTop: "1.25rem" }}>{project.overview}</p>
            <p className="fictional-note" style={{ marginTop: "1.5rem" }}>{siteConfig.fictionalNotice}</p>
          </div>
        </Reveal>

        <Reveal kind="stagger" className="project-section" id="information">
          <div>
            <p className="eyebrow">Information &amp; specifications</p>
          </div>
          <div>
            <h2 className="display-md">Details</h2>
            <ul className="spec-list" style={{ marginTop: "1.5rem" }}>
              {project.specs.map((spec) => (
                <li key={spec.label}>
                  <span className="meta">{spec.label}</span>
                  <span>{spec.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal kind="stagger" className="project-section">
          <div>
            <p className="eyebrow">Design concept</p>
          </div>
          <div>
            <h2 className="display-md">Concept</h2>
            <p className="lede" style={{ marginTop: "1.25rem" }}>{project.concept}</p>
          </div>
        </Reveal>
      </article>

      <section className="section section--tight site-container" aria-labelledby="gallery-title">
        <Reveal kind="stagger">
          <p className="eyebrow">Full-width image gallery</p>
          <h2 id="gallery-title" className="display-lg" style={{ maxWidth: "14ch", marginTop: "1rem" }}>
            Material trace.
          </h2>
        </Reveal>
        <div style={{ marginTop: "clamp(2rem, 5vw, 4rem)" }}>
          <ProjectGallery images={project.gallery} title={project.title} />
        </div>
      </section>

      <section className="section site-container" aria-labelledby="materials-title">
        <Reveal kind="stagger">
          <p className="eyebrow">Materials &amp; architectural details</p>
          <h2 id="materials-title" className="display-lg" style={{ maxWidth: "14ch", marginTop: "1rem" }}>
            Quiet detail.
          </h2>
          <div className="materials-grid">
            {project.materials.map((material, index) => {
              const materialImage = materialImages[index % materialImages.length];
              return (
                <div className="materials-grid__item" key={material.title}>
                  <div className="image-frame media-ratio-3-2" style={{ marginBottom: "1rem" }}>
                    <Image
                      src={materialImage.src}
                      alt={materialImage.alt}
                      width={1200}
                      height={800}
                      sizes="(min-width: 1100px) 33vw, (min-width: 700px) 50vw, 100vw"
                    />
                  </div>
                  <h3 className="display-md" style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)" }}>{material.title}</h3>
                  <p className="lede" style={{ marginTop: "0.75rem", fontSize: "1rem" }}>{material.body}</p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      <section className="section section--contrast" aria-labelledby="conclusion-title">
        <div className="site-container project-section">
          <div>
            <p className="eyebrow">Project conclusion</p>
          </div>
          <div>
            <h2 id="conclusion-title" className="display-lg">Conclusion</h2>
            <p className="lede" style={{ marginTop: "1.25rem" }}>{project.conclusion}</p>
          </div>
        </div>
      </section>

      <nav className="site-container project-nav" aria-label="Project navigation">
        {previous ? (
          <Link href={`/projects/${previous.slug}`} className="btn">
            <ArrowLeft size={16} aria-hidden="true" />
            {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/projects/${next.slug}`} className="btn">
            {next.title}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        ) : null}
      </nav>
    </>
  );
}
