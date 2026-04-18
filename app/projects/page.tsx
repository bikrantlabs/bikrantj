import Link from "next/link";

import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { getAllProjects } from "@/lib/content/projects";

type ProjectsPageProps = {
  searchParams?: {
    tag?: string;
  };
};

export default async function ProjectsPage({
  searchParams,
}: ProjectsPageProps) {
  const projects = await getAllProjects();
  const allTags = Array.from(
    new Set(projects.flatMap((project) => project.tags)),
  ).toSorted();
  const activeTag = searchParams?.tag;
  const filteredProjects = activeTag
    ? projects.filter((project) => project.tags.includes(activeTag))
    : projects;

  return (
    <main className="py-20 sm:py-24">
      <Container>
        <Reveal className="space-y-8">
          <div className="flex flex-wrap gap-3">
            <Link
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.22em] transition ${
                !activeTag
                  ? "border-accent/20 bg-accent-soft text-accent"
                  : "border-border bg-surface text-foreground/62 hover:border-accent/25"
              }`}
              href="/projects"
              scroll={false}
            >
              All
            </Link>
            {allTags.map((tag) => (
              <Link
                key={tag}
                className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.22em] transition ${
                  activeTag === tag
                    ? "border-accent/20 bg-accent-soft text-accent"
                    : "border-border bg-surface text-foreground/62 hover:border-accent/25"
                }`}
                href={`/projects?tag=${encodeURIComponent(tag)}`}
                scroll={false}
              >
                {tag}
              </Link>
            ))}
          </div>

          {filteredProjects.length ? (
            <ProjectGrid projects={filteredProjects} />
          ) : (
            <Reveal className="rounded-[2rem] border border-border bg-surface p-8 text-base leading-8 text-foreground/68">
              No projects match this tag yet. Pick another filter or go back to
              the full list.
            </Reveal>
          )}
        </Reveal>
      </Container>
    </main>
  );
}
