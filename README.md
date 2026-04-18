# Bikrant Portfolio

A light-themed Next.js portfolio built around local MDX content for projects and articles.

## Stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- MDX via `next-mdx-remote/rsc`
- `rehype-pretty-code` for code highlighting
- `framer-motion` for lightweight reveals
- `pnpm` for package management

## Local Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content Authoring

Projects live in `content/projects`.
Articles live in `content/articles`.

Each file is a local `.mdx` document with frontmatter at the top.

### Project frontmatter

```mdx
---
title: "Project Title"
description: "Short summary used in cards and metadata."
date: "2026-04-18"
status: "live"
tags: ["Next.js", "TypeScript"]
cover: "/images/projects/example-cover.svg"
video: "/videos/example-demo.mp4"
liveUrl: "https://example.com"
githubUrl: "https://github.com/you/example"
featured: true
---
```

### Article frontmatter

```mdx
---
title: "Article Title"
description: "Short summary used in listings and metadata."
date: "2026-04-18"
tags: ["MDX", "Writing"]
---
```

## MDX Components

You can use these components directly inside any `.mdx` file:

- `<Callout type="info" />`
- `<BlogImage src="" alt="" caption="" />`
- `<Video src="" title="" />`
- `<Tag>Label</Tag>`

Standard markdown also works:

- fenced code blocks
- lists
- blockquotes
- links
- images

## Adding a New Project

1. Add media under `public/images/projects` or `public/videos`.
2. Create a new file in `content/projects`, for example `my-project.mdx`.
3. Fill in the frontmatter.
4. Write the case study in MDX.
5. Run `pnpm dev` and review the page locally.

## Adding a New Article

1. Create a new file in `content/articles`.
2. Add article frontmatter.
3. Write the body in MDX.
4. Review locally with `pnpm dev`.

## Build

```bash
pnpm build
pnpm start
```

## Deployment

Set `NEXT_PUBLIC_SITE_URL` in production so metadata, sitemap, and robots output use the correct domain.
