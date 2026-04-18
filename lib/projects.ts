import path from "node:path";
import { promises as fs } from "node:fs";

import { cache } from "react";
import type { ReactNode } from "react";
import matter from "gray-matter";

import {
  compileMdx,
  getSlugFromFilename,
  readMdxFile,
  resolveContentPath,
} from "@/lib/mdx";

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

const projectsDirectory = resolveContentPath("projects");

async function getProjectFileNames() {
  const entries = await fs.readdir(projectsDirectory, { withFileTypes: true });

  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
    .map((entry) => entry.name);
}

export const getAllProjects = cache(async (): Promise<ProjectSummary[]> => {
  const fileNames = await getProjectFileNames();

  const projects = await Promise.all(
    fileNames.map(async (fileName) => {
      const source = await readMdxFile(path.join(projectsDirectory, fileName));
      const { data } = matter(source);

      return {
        ...(data as ProjectFrontmatter),
        slug: getSlugFromFilename(fileName),
      };
    }),
  );

  return projects.toSorted((a, b) => +new Date(b.date) - +new Date(a.date));
});

export const getFeaturedProjects = cache(async () => {
  const projects = await getAllProjects();

  return projects.filter((project) => project.featured).slice(0, 2);
});

export const getProjectBySlug = cache(
  async (slug: string): Promise<ProjectEntry> => {
    const filePath = path.join(projectsDirectory, `${slug}.mdx`);
    const source = await readMdxFile(filePath);
    const { content, frontmatter } =
      await compileMdx<ProjectFrontmatter>(source);

    return {
      slug,
      content,
      frontmatter,
    };
  },
);
