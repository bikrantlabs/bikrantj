import type { ProjectSummary } from "@/lib/content/projects";

import { ProjectCard } from "@/components/projects/ProjectCard";

type ProjectGridProps = {
  projects: ProjectSummary[];
};

export function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
