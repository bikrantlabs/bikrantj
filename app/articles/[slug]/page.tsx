import type { Metadata } from "next";

import { notFound } from "next/navigation";

import { Container } from "@/components/ui/Container";
import { MdxProse } from "@/components/ui/MdxProse";
import { Reveal } from "@/components/ui/Reveal";
import { getAllArticles, getArticleBySlug } from "@/lib/articles";

type ArticlePageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  const articles = await getAllArticles();

  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  try {
    const article = await getArticleBySlug(params.slug);

    return {
      title: article.frontmatter.title,
      description: article.frontmatter.description,
    };
  } catch {
    return {};
  }
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  try {
    const article = await getArticleBySlug(params.slug);

    return (
      <main className="py-16 sm:py-20">
        <Container className="max-w-prose space-y-10">
          <Reveal as="section" className="space-y-5 border-b border-border/80 pb-8">
            <p className="eyebrow">Article</p>
            <h1 className="font-display text-4xl leading-tight text-foreground sm:text-5xl">
              {article.frontmatter.title}
            </h1>
            <p className="text-lg leading-8 text-foreground/68">
              {article.frontmatter.description}
            </p>
            <p className="text-sm uppercase tracking-[0.22em] text-muted">
              {article.frontmatter.date}
            </p>
          </Reveal>

          <MdxProse>{article.content}</MdxProse>
        </Container>
      </main>
    );
  } catch {
    notFound();
  }
}
