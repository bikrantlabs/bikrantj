# Portfolio + Project Showcase Site — Implementation Plan

---

## 1. Problem Statement

Most developer portfolios fall into one of two traps:

- **Too minimal** — plain black/white text, generic layout, forgettable.
- **Too complex** — overengineered CMS setups, hard to maintain, slow to update.

The gap is a site that looks like a *product* — modern, designed with intention — but is as easy to maintain as editing a Markdown file. Adding a new project should mean writing a `.mdx` file, not touching a database or a CMS dashboard. The site also needs to go beyond a simple list of GitHub links; each project deserves its own detail page — a mini case study with cover images, demo videos, code blocks, and readable prose.

---

## 2. Objectives

### Primary Goals

- Build a **personal portfolio homepage** using full React/Next.js — complete creative control over layout, animations, and design.
- Build a **project showcase system** where each project lives at `/projects/[slug]` and is authored in MDX (Markdown + React components).
- Build an optional **articles/writing section** at `/articles/[slug]` using the same MDX system.
- Keep the **content authoring experience simple** — adding a new project = adding one `.mdx` file.

### Non-Goals (keep it simple)

- No CMS dashboard.
- No database.
- No user authentication.

### Quality Bar

- Fast — statically generated, loads in under 1s.
- Beautiful — intentional typography, color, and spacing. Not a template aesthetic.
- Readable — project detail pages feel like reading a polished article, not a README.
- Maintainable — one developer (you) can add content in minutes.

---

## 3. Design Philosophy

> *"Design is not decoration. It is the clarity with which an idea is communicated."*

### Typography

Typography is the first impression. Use a pairing that signals personality and readability.

| Role | Font | Source |
|---|---|---|
| Display / Headings | `Clash Display` or `Syne` | [Fontshare](https://www.fontshare.com) / [Google Fonts](https://fonts.google.com) |
| Body / Prose | `Inter` or `DM Sans` | Google Fonts |
| Code | `JetBrains Mono` or `Fira Code` | Google Fonts |

- Heading sizes should be **large and confident** — `5xl` to `7xl` for hero text.
- Body text at `17–18px` with `1.7` line height for comfortable reading.
- Generous letter-spacing on labels and tags.

### Color Palette

Avoid pure black/white. Use a dark surface with layered depth and a single strong accent.

```
Background:    #0C0C10  (near-black, not pure black)
Surface:       #13131A  (card backgrounds, panels)
Border:        #1E1E2E  (subtle separators)
Text Primary:  #F0F0F5  (off-white, easier on eyes)
Text Muted:    #7A7A9A  (metadata, labels, dates)
Accent:        #7C6AF7  (violet-purple — links, highlights, CTAs)
Accent Glow:   #7C6AF720 (translucent, for hover glows and backgrounds)
```

> The accent color is your brand. Pick one and use it consistently — hover states, active tags, underlines, gradient hints.

### Spacing & Layout

- Use a **max-width of `768px`** for prose content (project detail pages) — optimal reading width.
- Use **wider layouts (`1100–1280px`)** for grid pages (project list, homepage).
- Generous vertical whitespace between sections — sections should breathe.

### Motion & Interaction

Keep animations **purposeful and subtle**. Motion should reveal, not distract.

- Page transitions: fade + slight upward translate (150ms).
- Cards: subtle scale + shadow lift on hover.
- Headings: staggered fade-in on scroll (Framer Motion `viewport` trigger).
- No spinning loaders, no bouncing elements.

### Component Aesthetic

- Cards with `border: 1px solid #1E1E2E` and a faint background — no heavy drop shadows.
- Tags/badges with small rounded corners, muted background, accent text.
- Code blocks with a terminal-like dark theme, subtle syntax colors (Shiki `github-dark-dimmed` or `one-dark-pro`).
- Images with `rounded-xl` and a subtle border — no raw/unstyled `<img>` tags.

---

## 4. Architecture

### Technology Stack

| Layer | Choice | Why |c
|---|---|---|
| Framework | Next.js(v14 strictly) (App Router) | File-based routing, static generation, `[slug]` pages just work |
| Package Manager | pnpm | - |
| Styling | Tailwind CSS | Utility-first, easy to build custom design systems |
| MDX Engine | `next-mdx-remote` | Render `.mdx` files with custom React components |
| Syntax Highlight | `rehype-pretty-code` + Shiki | Beautiful, themed code blocks with line numbers |
| Typography | `@tailwindcss/typography` (customized) | Base prose styles, heavily overridden |
| Fonts | `next/font` + Fontsource | Zero layout shift, self-hosted |
| Animations | `framer-motion` | Page transitions, scroll-triggered reveals |
| Icons | `lucide-react` | Clean, consistent icon set |
| Images | `next/image` | Optimized, lazy loaded, responsive |
| Video | Custom `<Video />` component | With `videojs` |
| Deployment | Vercel | Zero-config, free tier, auto-deploy on push |

### Folder Structure

```
my-portfolio/
├── app/
│   ├── layout.tsx                 # Root layout (fonts, global nav, footer)
│   ├── page.tsx                   # Homepage — full React
│   ├── about/
│   │   └── page.tsx               # About page — React or MDX
│   ├── projects/
│   │   ├── page.tsx               # Project grid — reads frontmatter from MDX files
│   │   └── [slug]/
│   │       └── page.tsx           # Project detail — renders MDX content
│   └── articles/
│       ├── page.tsx               # Article list
│       └── [slug]/
│           └── page.tsx           # Article detail — renders MDX content
│
├── content/
│   ├── projects/
│   │   ├── my-saas-app.mdx
│   │   ├── cli-tool.mdx
│   │   └── portfolio-site.mdx
│   └── articles/
│       └── how-i-built-x.mdx
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── FeaturedProjects.tsx
│   │   └── Skills.tsx
│   ├── projects/
│   │   ├── ProjectCard.tsx
│   │   └── ProjectGrid.tsx
│   ├── mdx/
│   │   ├── MDXComponents.tsx      # Custom element overrides
│   │   ├── CodeBlock.tsx          # Syntax-highlighted code
│   │   ├── Video.tsx              # Video embed component
│   │   ├── Callout.tsx            # Info/warning/tip boxes
│   │   ├── BlogImage.tsx          # Optimized image with caption
│   │   └── Tag.tsx                # Project tags/badges
│   │   └── More...                # Some more useful components
│   └── ui/
│       ├── Button.tsx
│       └── Badge.tsx
│
├── lib/
│   ├── projects.ts                # Read + parse MDX frontmatter for project list
│   └── articles.ts                # Same for articles
│
├── public/
│   ├── images/
│   └── videos/
│
├── tailwind.config.ts
└── next.config.mjs
```

---

## 5. Content Model

### MDX Frontmatter — Projects

```mdx
---
title: "My SaaS App"
description: "A short one-liner shown in the project card."
date: "2024-11-01"
status: "live"                        # live | archived | wip
tags: ["Next.js", "TypeScript", "Supabase"]
cover: "/images/projects/my-saas.png"
video: "/videos/my-saas-demo.mp4"     # optional
liveUrl: "https://myapp.com"          # optional
githubUrl: "https://github.com/..."   # optional
featured: true                        # shows on homepage
---

## The Problem

Some intro paragraph here...

## What I Built

<Video src="/videos/my-saas-demo.mp4" />

More prose...

## Tech Decisions

<Callout type="info">
  I chose Supabase over PlanetScale because of the realtime subscriptions.
</Callout>

## Key Code

```tsx
export default function Dashboard() {
  return <div>...</div>
}
```

## What I Learned

Final reflections...
```

### Custom MDX Components Available Inside Any `.mdx` File

| Component | Usage | Purpose |
|---|---|---|
| `<Video src="..." />` | Inline | Renders a styled HTML5 video player |
| `<Callout type="info|warn|tip">` | Inline | Highlighted note/tip boxes |
| `<BlogImage src="..." caption="..." />` | Inline | Optimized image with optional caption |
| `<Tag>` | Inline | Renders a styled badge/tag |
| Standard `![alt](src)` | Markdown | Auto-upgraded to `next/image` |
| Standard ` ```lang ``` ` | Markdown | Auto-highlighted via Shiki |

---

## 6. Implementation Plan

### Phase 1 — Project Setup

- [ ] Scaffold Next.js 14 with TypeScript + Tailwind + App Router
- [ ] Install dependencies: `next-mdx-remote`, `rehype-pretty-code`, `framer-motion`, `@tailwindcss/typography`, `lucide-react`
- [ ] Configure `tailwind.config.ts` with custom color palette, fonts, and typography overrides
- [ ] Set up `next/font` with Clash Display + Inter
- [ ] Create root `layout.tsx` with Navbar and Footer
- [ ] Set up `lib/projects.ts` — reads all `.mdx` files, returns frontmatter array

### Phase 2 — MDX Engine

- [ ] Create `app/projects/[slug]/page.tsx` — renders MDX with `next-mdx-remote`
- [ ] Build `MDXComponents.tsx` — map `h1`, `h2`, `pre`, `img`, `a` to styled versions
- [ ] Build `CodeBlock.tsx` — syntax highlighting via `rehype-pretty-code` + Shiki
- [ ] Build `Video.tsx` — styled video player component
- [ ] Build `Callout.tsx` — info/warn/tip callout boxes
- [ ] Build `BlogImage.tsx` — `next/image` wrapper with caption support
- [ ] Write one real project as a test `.mdx` file to validate the full pipeline

### Phase 3 — Core Pages

- [ ] `app/page.tsx` — Homepage: Hero section, Featured Projects strip, Skills/Stack section
- [ ] `app/projects/page.tsx` — Project grid with tag filtering
- [ ] `app/projects/[slug]/page.tsx` — Project detail with cover image, metadata bar, MDX body
- [ ] `app/about/page.tsx` — About page
- [ ] `app/articles/[slug]/page.tsx` — Article detail (same MDX pipeline, different layout)

### Phase 4 — Polish

- [ ] Add Framer Motion page transitions and scroll-triggered section reveals
- [ ] Card hover states, button interactions, link underline animations
- [ ] Dark mode consistency audit — no unstyled white flash anywhere
- [ ] Mobile responsiveness — test all pages on 375px and 768px
- [ ] Open Graph meta tags for project pages (for sharing previews)
- [ ] `sitemap.xml` auto-generation from MDX file slugs

### Phase 5 — Deploy

- [ ] Push to GitHub
- [ ] Connect to Vercel — zero config needed for Next.js
- [ ] Set custom domain if available
- [ ] Verify all static pages are generated correctly via Vercel build logs

---

## 7. Adding New Content

Once built, the workflow to add a new project is:

1. Create `/content/projects/my-new-project.mdx`
2. Fill in frontmatter (title, description, tags, cover, etc.)
3. Write the content — prose, images, code blocks, video — in MDX
4. `git push` → Vercel auto-deploys in ~30 seconds

No database. No dashboard. No migrations. Just a file.

---

## 8. Reference: Design Inspiration

| Site | What to study |
|---|---|
| `emilkowal.ski` | Motion, spacing, elegance |
| `antfu.me` | Color personality, minimal but warm |
| `rauno.me` | Typography scale, modern layout |
| `joshwcomeau.com` | Rich MDX custom components |
| `leerob.io` | App Router MDX architecture |

---

*Plan version 1.0 — ready to implement.*
```
