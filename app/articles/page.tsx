import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { getAllArticles } from "@/lib/content/articles";

export default async function ArticlesPage() {
  const articles = await getAllArticles();

  return (
    <main className="py-20 sm:py-24">
      <Container className="max-w-prose space-y-6">
        <div className="grid gap-5 border-t border-border/80 pt-6">
          {articles.map((article, index) => (
            <Reveal key={article.slug} delay={0.04 * index}>
              <Link
                className="grid gap-2 border-b border-border/70 pb-5 transition hover:border-accent/30"
                href={`/articles/${article.slug}`}
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <h2 className="font-display text-2xl text-foreground">
                    {article.title}
                  </h2>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">
                    {article.date}
                  </p>
                </div>
                <p className="text-base leading-8 text-foreground/68">
                  {article.description}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </main>
  );
}
