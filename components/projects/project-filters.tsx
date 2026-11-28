"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/projects/project-card";
import type { Project, ProjectFilter } from "@/content/projects";

type ProjectFiltersProps = {
  projects: Project[];
  filters: readonly ProjectFilter[];
};

export function ProjectFilters({ projects, filters }: ProjectFiltersProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All Projects");

  const visibleProjects = useMemo(() => {
    if (activeFilter === "All Projects") return projects;
    return projects.filter((project) => project.filterCategory === activeFilter);
  }, [activeFilter, projects]);

  return (
    <section aria-label="Project filters">
      <div className="filter-bar" role="group" aria-label="Filter projects">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className="filter-btn"
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      {visibleProjects.length === 0 ? (
        <div className="empty-state">
          <p className="display-md">No projects in this category.</p>
          <p className="lede" style={{ marginTop: "1rem" }}>
            Choose another filter.
          </p>
        </div>
      ) : (
        <div className="projects-grid">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} priority={index < 2} />
          ))}
        </div>
      )}
    </section>
  );
}
