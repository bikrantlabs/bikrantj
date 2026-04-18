import Link from "next/link";

import type { ProjectSummary } from "@/lib/content/projects";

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
            <p className="eyebrow">Selected work</p>
            <h2 className="max-w-3xl font-display text-4xl leading-tight text-foreground sm:text-5xl">
              A few projects that show how I approach product, interface, and
              implementation details together.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-foreground/68">
            I want the work here to read like real project stories, with
            context, tradeoffs, and the small decisions that usually get lost
            between design mockups and shipped code.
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
