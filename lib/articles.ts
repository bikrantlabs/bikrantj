import path from "node:path";
import { promises as fs } from "node:fs";

import { cache } from "react";
import type { ReactNode } from "react";
import matter from "gray-matter";

import { compileMdx, getSlugFromFilename, readMdxFile, resolveContentPath } from "@/lib/mdx";

export type ArticleFrontmatter = {
  title: string;
  description: string;
  date: string;
  tags: string[];
};

export type ArticleSummary = ArticleFrontmatter & {
  slug: string;
};

export type ArticleEntry = {
  slug: string;
  content: ReactNode;
  frontmatter: ArticleFrontmatter;
};

const articlesDirectory = resolveContentPath("articles");

async function getArticleFileNames() {
  const entries = await fs.readdir(articlesDirectory, { withFileTypes: true });

  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
    .map((entry) => entry.name);
}

export const getAllArticles = cache(async (): Promise<ArticleSummary[]> => {
  const fileNames = await getArticleFileNames();

  const articles = await Promise.all(
    fileNames.map(async (fileName) => {
      const source = await readMdxFile(path.join(articlesDirectory, fileName));
      const { data } = matter(source);

      return {
        ...(data as ArticleFrontmatter),
        slug: getSlugFromFilename(fileName),
      };
    }),
  );

  return articles.toSorted(
    (a, b) => +new Date(b.date) - +new Date(a.date),
  );
});

export const getArticleBySlug = cache(async (slug: string): Promise<ArticleEntry> => {
  const filePath = path.join(articlesDirectory, `${slug}.mdx`);
  const source = await readMdxFile(filePath);
  const { content, frontmatter } = await compileMdx<ArticleFrontmatter>(source);

  return {
    slug,
    content,
    frontmatter,
  };
});
