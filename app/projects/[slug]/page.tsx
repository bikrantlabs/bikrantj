import type { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/ui/Container";
import { MdxProse } from "@/components/ui/MdxProse";
import { Reveal } from "@/components/ui/Reveal";
import { getAllProjects, getProjectBySlug } from "@/lib/content/projects";
import { getAbsoluteUrl } from "@/lib/site";

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  const projects = await getAllProjects();

  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  try {
    const project = await getProjectBySlug(params.slug);

    return {
      title: project.frontmatter.title,
      description: project.frontmatter.description,
      openGraph: {
        title: project.frontmatter.title,
        description: project.frontmatter.description,
        type: "article",
        url: getAbsoluteUrl(`/projects/${params.slug}`),
        images: [
          {
            url: getAbsoluteUrl(project.frontmatter.cover),
            alt: project.frontmatter.title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: project.frontmatter.title,
        description: project.frontmatter.description,
        images: [getAbsoluteUrl(project.frontmatter.cover)],
      },
    };
  } catch {
    return {};
  }
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  try {
    const project = await getProjectBySlug(params.slug);

    return (
      <main className="py-16 sm:py-20">
        <Container className="space-y-10">
          <Reveal className="grid gap-8 border-b border-border/80 pb-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(280px,0.45fr)] lg:items-end">
            <div className="space-y-6">
              <p className="eyebrow">Project case study</p>
              <h1 className="max-w-4xl text-balance font-display text-4xl leading-none text-foreground sm:text-6xl">
                {project.frontmatter.title}
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-foreground/70">
                {project.frontmatter.description}
              </p>
            </div>

            <dl className="grid gap-5 text-sm text-foreground/66 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <dt className="text-[0.7rem] uppercase tracking-[0.25em] text-muted">
                  Published
                </dt>
                <dd className="mt-2">{project.frontmatter.date}</dd>
              </div>
              <div>
                <dt className="text-[0.7rem] uppercase tracking-[0.25em] text-muted">
                  Status
                </dt>
                <dd className="mt-2 capitalize">
                  {project.frontmatter.status}
                </dd>
              </div>
              <div>
                <dt className="text-[0.7rem] uppercase tracking-[0.25em] text-muted">
                  Links
                </dt>
                <dd className="mt-2 flex flex-wrap gap-3">
                  {project.frontmatter.liveUrl ? (
                    <Link
                      className="text-accent underline underline-offset-4"
                      href={project.frontmatter.liveUrl}
                    >
                      Live
                    </Link>
                  ) : null}
                  {project.frontmatter.githubUrl ? (
                    <Link
                      className="text-accent underline underline-offset-4"
                      href={project.frontmatter.githubUrl}
                    >
                      Code
                    </Link>
                  ) : null}
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal
            className="overflow-hidden rounded-[2rem] border border-border bg-surface shadow-glow"
            delay={0.06}
          >
            <Image
              alt={project.frontmatter.title}
              className="h-auto w-full object-cover"
              height={1080}
              priority
              src={project.frontmatter.cover}
              width={1920}
            />
          </Reveal>

          <Reveal
            className="flex flex-wrap gap-3 border-b border-border/80 pb-8"
            delay={0.1}
          >
            {project.frontmatter.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-surface px-4 py-2 text-xs uppercase tracking-[0.22em] text-foreground/62"
              >
                {tag}
              </span>
            ))}
          </Reveal>

          <MdxProse>{project.content}</MdxProse>
        </Container>
      </main>
    );
  } catch {
    notFound();
  }
}
