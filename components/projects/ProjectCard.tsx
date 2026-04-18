import Image from "next/image";
import Link from "next/link";

import type { ProjectSummary } from "@/lib/projects";

import { Reveal } from "@/components/ui/Reveal";

type ProjectCardProps = {
  project: ProjectSummary;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div
      as="article"
      className="group grid gap-5 rounded-[2rem] border border-border bg-surface p-4 shadow-glow transition duration-300 hover:-translate-y-1 hover:border-accent/30"
    >
      <Link
        className="overflow-hidden rounded-[1.5rem] border border-border bg-white"
        href={`/projects/${project.slug}`}
      >
        <Image
          alt={project.title}
          className="h-[240px] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
          height={900}
          src={project.cover}
          width={1600}
        />
      </Link>

      <div className="grid gap-4 px-1 pb-1">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <Link href={`/projects/${project.slug}`}>
              <h3 className="font-display text-3xl leading-none text-foreground transition group-hover:text-accent">
                {project.title}
              </h3>
            </Link>
            <p className="max-w-xl text-base leading-8 text-foreground/70">
              {project.description}
            </p>
          </div>
          {project.githubUrl ? (
            <Link
              aria-label={`View ${project.title} on GitHub`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-foreground/72 transition hover:border-accent/25 hover:text-accent"
              href={project.githubUrl}
              rel="noreferrer"
              target="_blank"
            >
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 1.5A10.5 10.5 0 0 0 8.676 22c.526.098.717-.228.717-.507 0-.25-.01-1.08-.014-1.958-2.92.634-3.536-1.239-3.536-1.239-.477-1.212-1.164-1.534-1.164-1.534-.952-.651.072-.638.072-.638 1.053.074 1.607 1.081 1.607 1.081.936 1.604 2.455 1.141 3.053.873.095-.678.366-1.141.666-1.403-2.331-.265-4.782-1.165-4.782-5.188 0-1.146.41-2.083 1.08-2.818-.108-.266-.468-1.336.103-2.786 0 0 .882-.282 2.89 1.076A10.07 10.07 0 0 1 12 6.844c.893.004 1.792.121 2.632.355 2.006-1.358 2.886-1.076 2.886-1.076.573 1.45.213 2.52.105 2.786.672.735 1.079 1.672 1.079 2.818 0 4.033-2.455 4.92-4.793 5.18.376.325.711.964.711 1.944 0 1.404-.013 2.536-.013 2.882 0 .282.19.61.723.506A10.5 10.5 0 0 0 12 1.5Z" />
              </svg>
            </Link>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-white px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-foreground/60"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
