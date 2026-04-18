import Link from "next/link";

import type { ProjectSummary } from "@/lib/projects";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectGrid } from "@/components/projects/ProjectGrid";

type FeaturedProjectsProps = {
  projects: ProjectSummary[];
};

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  return (
    <section className="py-16 sm:py-24">
      <Container className="space-y-10">
        <Reveal className="grid gap-6 border-b border-border/80 pb-8 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.42fr)] lg:items-end">
          <div className="space-y-4">
            <p className="eyebrow">Featured projects</p>
            <h2 className="max-w-3xl font-display text-4xl leading-tight text-foreground sm:text-5xl">
              Selected work with room for process, tradeoffs, and code.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-foreground/68">
            Each project page is written as a small case study, not just a link
            dump. The system is file-based, so adding a project is as simple as
            adding one MDX file.
          </p>
        </Reveal>

        <ProjectGrid projects={projects} />

        <Reveal className="flex justify-end" delay={0.08}>
          <Link className="button-secondary" href="/projects">
            Browse all projects
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
