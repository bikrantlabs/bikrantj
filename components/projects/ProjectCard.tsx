import Image from "next/image";
import Link from "next/link";

import type { ProjectSummary } from "@/lib/content/projects";

import { Reveal } from "@/components/ui/Reveal";
import { GitHubIcon } from "@/components/ui/icons";
import { IconLink } from "../ui/IconLink";

type ProjectCardProps = {
  project: ProjectSummary;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group grid gap-5 rounded-[2rem] border border-border bg-surface p-4 shadow-glow transition duration-300 ">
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
              <h3 className="font-display text-3xl leading-none text-foreground transition group-hover:text-accent hover:underline">
                {project.title}
              </h3>
            </Link>
            <p className="max-w-xl text-base leading-8 text-foreground/70">
              {project.description}
            </p>
          </div>
          {project.githubUrl ? (
            <Link
              href={project.githubUrl}
              className="underline text-sm font-medium"
            >
              Github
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
