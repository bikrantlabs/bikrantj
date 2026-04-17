import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { getAllProjects } from "@/lib/projects";

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <main className="py-20 sm:py-24">
      <Container className="space-y-10">
        <p className="eyebrow">Projects</p>


        <div className="grid gap-6">
          {projects.map((project) => (
            <Link
              key={project.slug}
              className="grid gap-4 border-b border-border/70 py-6 transition hover:border-accent/30"
              href={`/projects/${project.slug}`}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="font-display text-3xl text-foreground">
                  {project.title}
                </h2>
                <p className="text-xs uppercase tracking-[0.22em] text-muted">
                  {project.date}
                </p>
              </div>
              <p className="max-w-2xl text-base leading-8 text-foreground/68">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-foreground/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </main>
  );
}
