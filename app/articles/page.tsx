import { Container } from "@/components/ui/Container";

export default function ArticlesPage() {
  return (
    <main className="py-20 sm:py-24">
      <Container className="max-w-prose space-y-5">
        <p className="eyebrow">Articles</p>
        <h1 className="font-display text-4xl text-foreground sm:text-5xl">
          Articles are reserved for the optional writing section.
        </h1>
        <p className="text-base leading-8 text-foreground/68">
          The route and content directory are in place, so we can add the MDX
          article pipeline without changing the overall shell.
        </p>
      </Container>
    </main>
  );
}
