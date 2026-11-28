import type { Metadata } from "next";
import { ProjectFilters } from "@/components/projects/project-filters";
import { Reveal } from "@/components/motion/reveal";
import { getOrderedProjects, projectFilters } from "@/content/projects";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `Selected fictional projects from ${siteConfig.name} — editorial architecture and interior concept studies.`,
};

export default function ProjectsPage() {
  const projects = getOrderedProjects();

  return (
    <>
      <section className="page-header site-container" aria-labelledby="projects-title">
        <Reveal kind="stagger">
          <p className="eyebrow">Projects</p>
          <h1 id="projects-title" className="page-header__title">Selected work.</h1>
          <p className="lede" style={{ marginTop: "1.5rem" }}>
            A filtered visual portfolio of fictional projects. Cover images in this build are high-resolution Pexels photographs converted to WebP; see `/images/atelier/SOURCES.md`.
          </p>
        </Reveal>
      </section>

      <section className="section section--tight site-container">
        <ProjectFilters projects={projects} filters={projectFilters} />
        <p className="fictional-note" style={{ marginTop: "2rem" }}>{siteConfig.fictionalNotice}</p>
      </section>
    </>
  );
}
