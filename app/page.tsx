import Link from "next/link";

import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Hero } from "@/components/home/Hero";
import { Skills } from "@/components/home/Skills";
import { Container } from "@/components/ui/Container";
import { getAllArticles } from "@/lib/content/articles";
import { getAllProjects, getFeaturedProjects } from "@/lib/content/projects";
import { siteConfig } from "@/lib/site";
import { getRightNow } from "@/lib/content/right-now";

export default async function Home() {
  const [projects, featuredProjects, articles, rightNow] = await Promise.all([
    getAllProjects(),
    getFeaturedProjects(),
    getAllArticles(),
    getRightNow(),
  ]);
  const latestArticle = articles[0];

  return (
    <main className="overflow-hidden">
      <Hero
        articleCount={articles.length}
        githubUrl={siteConfig.socials.github.href}
        projectCount={projects.length}
        rightNow={rightNow}
      />
      <FeaturedProjects
        projects={
          featuredProjects.length ? featuredProjects : projects.slice(0, 2)
        }
      />
      <Skills />
      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-8 border-t border-border/80 pt-12 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-4">
            <p className="eyebrow">Latest writing</p>
            <h2 className="font-display text-3xl text-foreground sm:text-4xl">
              {latestArticle?.title ?? "Writing section coming next."}
            </h2>
            {latestArticle ? (
              <p className="max-w-xl text-base leading-8 text-foreground/68">
                {latestArticle.description}
              </p>
            ) : (
              <p className="max-w-xl text-base leading-8 text-foreground/68">
                I&apos;m using this space for notes on frontend decisions,
                portfolio building, and the tradeoffs behind the work.
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className="button-secondary" href="/about">
              About me
            </Link>
            <Link
              className="button-primary"
              href={
                latestArticle ? `/articles/${latestArticle.slug}` : "/articles"
              }
            >
              {latestArticle ? "Read latest article" : "Open articles"}
              <span aria-hidden>&#8599;</span>
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
