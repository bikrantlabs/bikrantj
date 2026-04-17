# Portfolio Implementation Plan

## Current Baseline

The repository already includes:

- Next.js `14.2.35` with App Router
- React `18`
- TypeScript
- Tailwind CSS
- `pnpm-lock.yaml`, so `pnpm` is already the project package manager

What is still missing is the actual portfolio architecture, MDX content pipeline, design system, and page implementation described in [portfolio-plan.md](/C:/Users/bikrant/Desktop/portfolio/portfolio-plan.md).

## Goal

Build a fast, editorial-style portfolio and project showcase site that:

- uses the homepage as a custom React experience
- stores projects and articles as local MDX files
- renders project and article detail pages from frontmatter + MDX
- stays easy to maintain without a CMS or database

## Recommended Build Order

## Phase 1: Foundation and Tooling

Objective: turn the starter into a stable portfolio app foundation.

Tasks:

- Replace the starter homepage, metadata, and default styling
- Define a site-wide design system in Tailwind and CSS variables
- Choose and wire production fonts with `next/font`
- Add shared app shell pieces: navbar, footer, container, section helpers
- Create a clean content directory structure for projects and articles

Dependencies to add with `pnpm`:

```bash
pnpm add next-mdx-remote gray-matter rehype-pretty-code shiki framer-motion lucide-react clsx tailwind-merge
pnpm add @mdx-js/mdx @mdx-js/react
pnpm add -D @tailwindcss/typography
```

Deliverables:

- `components/layout/*`
- `components/ui/*`
- `content/projects/*`
- `content/articles/*`
- updated [app/layout.tsx](/C:/Users/bikrant/Desktop/portfolio/app/layout.tsx)
- updated [app/globals.css](/C:/Users/bikrant/Desktop/portfolio/app/globals.css)
- updated [tailwind.config.ts](/C:/Users/bikrant/Desktop/portfolio/tailwind.config.ts)

## Phase 2: Content System

Objective: make projects and articles file-driven.

Tasks:

- Create `lib/projects.ts` and `lib/articles.ts`
- Read `.mdx` files from `content/projects` and `content/articles`
- Parse frontmatter with `gray-matter`
- Define TypeScript types for `ProjectFrontmatter` and `ArticleFrontmatter`
- Add helpers for:
  - `getAllProjects()`
  - `getFeaturedProjects()`
  - `getProjectBySlug(slug)`
  - `getAllArticles()`
  - `getArticleBySlug(slug)`
- Sort content by date and filter unpublished items if needed

Recommended frontmatter shape:

```ts
type ProjectFrontmatter = {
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
```

Deliverables:

- `lib/projects.ts`
- `lib/articles.ts`
- sample MDX files for one project and one article

## Phase 3: MDX Rendering Layer

Objective: render rich MDX content with custom components and good prose styling.

Tasks:

- Create `components/mdx/MDXComponents.tsx`
- Add custom MDX components:
  - `Callout`
  - `BlogImage`
  - `Video`
  - `Tag`
  - styled links, headings, lists, blockquotes, and code blocks
- Configure syntax highlighting with `rehype-pretty-code` and Shiki
- Ensure standard markdown images are upgraded to a styled image component
- Add a reusable prose wrapper for project/article pages

Implementation note:

- For Next.js 14 App Router, prefer a local MDX pipeline built around `next-mdx-remote/rsc` or a direct compile/render flow using `@mdx-js/mdx`. The original brief mentions `next-mdx-remote`, which is still workable, but use the RSC-compatible path instead of the old Pages Router pattern.

Deliverables:

- `components/mdx/*`
- reusable MDX render utility in `lib/mdx.ts` or similar

## Phase 4: Core Routes

Objective: build the full information architecture.

Routes to implement:

- `/` homepage
- `/about`
- `/projects`
- `/projects/[slug]`
- `/articles`
- `/articles/[slug]`

Tasks by route:

- Homepage:
  - hero section
  - featured projects section
  - skills or stack section
  - CTA to projects/about/contact
- Projects index:
  - card grid
  - optional tag/status filtering
  - featured vs all projects handling
- Project detail:
  - cover image
  - metadata row
  - external links
  - MDX body
- Articles index:
  - simple editorial list or card layout
- Article detail:
  - date, title, reading layout, MDX body
- About page:
  - concise personal story, skills, work style, contact links

Deliverables:

- updated [app/page.tsx](/C:/Users/bikrant/Desktop/portfolio/app/page.tsx)
- `app/about/page.tsx`
- `app/projects/page.tsx`
- `app/projects/[slug]/page.tsx`
- `app/articles/page.tsx`
- `app/articles/[slug]/page.tsx`

## Phase 5: Visual Polish

Objective: make the site feel intentional rather than template-like.

Tasks:

- Replace the default black/white starter look with a controlled palette
- Define reusable spacing, border, surface, and text tokens
- Customize Tailwind typography for article/project prose
- Add subtle motion with `framer-motion`
- Add polished hover states for cards, buttons, and text links
- Ensure image treatment is consistent: rounded corners, borders, captions
- Tune mobile layouts at `375px`, `768px`, and desktop widths

Design guidance from the brief to keep:

- dark layered background instead of pure black
- one strong accent color used consistently
- confident display typography
- narrower prose width for reading pages
- wider layouts for index/grid pages

## Phase 6: SEO and Platform Readiness

Objective: make the site production-ready.

Tasks:

- Replace starter metadata with real site metadata
- Add route-level metadata for projects and articles
- Generate Open Graph metadata from frontmatter
- Add sitemap generation
- Add `robots.txt`
- Add favicons/social preview assets if available
- Verify `next/image` usage for local assets

Nice-to-have:

- RSS feed for articles
- reading time calculation
- JSON-LD for articles/projects

## Phase 7: Content Authoring Workflow

Objective: make adding new work frictionless.

Tasks:

- Create one polished sample project case study
- Create one sample article
- Document the authoring rules in `README.md`
- Define image/video asset placement conventions under `public/`

Suggested content workflow:

1. Add media to `public/images/projects` or `public/videos`
2. Create a new `.mdx` file in `content/projects`
3. Fill in frontmatter
4. Write the case-study content
5. Run `pnpm dev` and review locally
6. Commit and deploy

## Suggested File Structure

```text
app/
  about/page.tsx
  articles/page.tsx
  articles/[slug]/page.tsx
  projects/page.tsx
  projects/[slug]/page.tsx
  layout.tsx
  page.tsx

components/
  home/
  layout/
  mdx/
  projects/
  ui/

content/
  articles/
  projects/

lib/
  articles.ts
  mdx.ts
  projects.ts

public/
  images/
  videos/
```

## Execution Checklist

Use this order when implementing:

1. Set site metadata, fonts, colors, and shell layout.
2. Add dependencies with `pnpm`.
3. Build the content loaders in `lib/`.
4. Build MDX components and rendering.
5. Add one sample project MDX file and validate rendering first.
6. Build `/projects` and `/projects/[slug]`.
7. Build homepage sections around featured projects.
8. Build `/articles` and `/articles/[slug]`.
9. Finish `/about`.
10. Add motion, SEO, sitemap, and final responsive polish.

## Commands

Development:

```bash
pnpm dev
```

Production build check:

```bash
pnpm build
pnpm start
```

Dependency install for this project:

```bash
pnpm add next-mdx-remote gray-matter rehype-pretty-code shiki framer-motion lucide-react clsx tailwind-merge @mdx-js/mdx @mdx-js/react
pnpm add -D @tailwindcss/typography
```

## Risks and Decisions to Lock Early

- Font choice: the brief suggests `Clash Display` or `Syne`; lock this before polishing typography.
- MDX rendering approach: use an App Router-safe path from the start.
- Media strategy: decide whether project videos are self-hosted in `public/videos` or externally embedded.
- Filtering UX: decide whether project filtering should be static links, client-side pills, or omitted for v1.
- Article section scope: optional in the brief, so it can ship after projects if needed.

## Recommended MVP Scope

To ship faster, treat this as the first production milestone:

- homepage
- about page
- projects index
- project detail pages from MDX
- one featured project
- one non-featured project
- shared layout and polished styling

Then add articles, animation extras, and richer metadata as phase-two improvements.
