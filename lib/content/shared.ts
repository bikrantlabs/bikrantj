import matter from "gray-matter";
import { cache } from "react";

const BASE_URL =
  "https://raw.githubusercontent.com/bikrantlabs/portfolio-content/refs/heads/main";

// ----------------------------------------
// fetch raw file from GitHub
// ----------------------------------------
export async function fetchFile(filePath: string) {
  const res = await fetch(`${BASE_URL}/${filePath}`, {
    next: { revalidate: 120 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch: ${filePath}`);
  }

  return res.text();
}

// ----------------------------------------
// load index.json (shared)
// ----------------------------------------
export const getIndex = cache(async () => {
  const raw = await fetchFile("index.json");
  return JSON.parse(raw) as {
    articles: string[];
    projects: string[];
  };
});

// ----------------------------------------
// extract slug from path
// ----------------------------------------
export function getSlug(filePath: string) {
  return filePath.split("/").pop()?.replace(".mdx", "") as string;
}

// ----------------------------------------
// parse MDX frontmatter
// ----------------------------------------
export function parseMdx(source: string) {
  const { content, data } = matter(source);
  return { content, data };
}
