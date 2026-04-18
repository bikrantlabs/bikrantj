import { cache } from "react";
import type { ReactNode } from "react";
import { fetchFile, getIndex, getSlug, parseMdx } from "./shared";
import { compileMdx } from "@/lib/mdx";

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

// ----------------------------------------
// ALL ARTICLES
// ----------------------------------------
export const getAllArticles = cache(async (): Promise<ArticleSummary[]> => {
  const index = await getIndex();

  const articles = await Promise.all(
    index.articles.map(async (filePath) => {
      const source = await fetchFile(filePath);
      const { data } = parseMdx(source);

      return {
        ...(data as ArticleFrontmatter),
        slug: getSlug(filePath),
      };
    }),
  );

  return articles.sort((a, b) => +new Date(b.date) - +new Date(a.date));
});

// ----------------------------------------
// SINGLE ARTICLE
// ----------------------------------------
export const getArticleBySlug = cache(
  async (slug: string): Promise<ArticleEntry> => {
    const index = await getIndex();

    const filePath = index.articles.find((p) => p.endsWith(`${slug}.mdx`));

    if (!filePath) throw new Error("Article not found");

    const source = await fetchFile(filePath);
    const { data } = parseMdx(source);
    const mdx = await compileMdx(source);

    return {
      slug,
      content: mdx.content,
      frontmatter: data as ArticleFrontmatter,
    };
  },
);
