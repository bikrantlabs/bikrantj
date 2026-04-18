import { cache } from "react";
import type { ReactNode } from "react";
import { fetchFile, getIndex, getSlug, parseMdx } from "./shared";
import { compileMdx } from "@/lib/mdx";

export type ProjectFrontmatter = {
  title: string;
  description: string;
  date: string;
  status: "live" | "archived" | "wip";
  tags: string[];
  cover: string;
  video?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
};

export type ProjectSummary = ProjectFrontmatter & {
  slug: string;
};

export type ProjectEntry = {
  slug: string;
  content: ReactNode;
  frontmatter: ProjectFrontmatter;
};

// ----------------------------------------
// ALL PROJECTS
// ----------------------------------------
export const getAllProjects = cache(async (): Promise<ProjectSummary[]> => {
  const index = await getIndex();

  const projects = await Promise.all(
    index.projects.map(async (filePath) => {
      const source = await fetchFile(filePath);
      const { data } = parseMdx(source);

      return {
        ...(data as ProjectFrontmatter),
        slug: getSlug(filePath),
      };
    }),
  );

  return projects.sort((a, b) => +new Date(b.date) - +new Date(a.date));
});

// ----------------------------------------
// FEATURED PROJECTS
// ----------------------------------------
export const getFeaturedProjects = cache(async () => {
  const projects = await getAllProjects();
  return projects.filter((p) => p.featured).slice(0, 2);
});

// ----------------------------------------
// SINGLE PROJECT
// ----------------------------------------
export const getProjectBySlug = cache(
  async (slug: string): Promise<ProjectEntry> => {
    const index = await getIndex();

    const filePath = index.projects.find((p) => p.endsWith(`${slug}.mdx`));

    if (!filePath) throw new Error("Project not found");

    const source = await fetchFile(filePath);
    const { data } = parseMdx(source);
    const mdx = await compileMdx(source);

    return {
      slug,
      content: mdx.content,
      frontmatter: data as ProjectFrontmatter,
    };
  },
);
