import path from "node:path";
import { promises as fs } from "node:fs";

import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import remarkGfm from "remark-gfm";

import { mdxComponents } from "@/components/mdx/MDXComponents";

const prettyCodeOptions = {
  theme: "github-light",
  keepBackground: false,
};

export async function readMdxFile(filePath: string) {
  return fs.readFile(filePath, "utf8");
}

export async function compileMdx<TFrontmatter extends Record<string, unknown>>(
  source: string,
) {
  return compileMDX<TFrontmatter>({
    source,
    components: mdxComponents,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [[rehypePrettyCode, prettyCodeOptions]],
      },
    },
  });
}

export function getSlugFromFilename(fileName: string) {
  return fileName.replace(/\.mdx$/, "");
}

export function resolveContentPath(...segments: string[]) {
  return path.join(process.cwd(), "content", ...segments);
}
