import { Container } from "@/components/ui/Container";

export default function AboutPage() {
  return (
    <main className="py-20 sm:py-24">
      <Container className="max-w-prose space-y-5">
        <p className="eyebrow">About</p>
        <h1 className="font-display text-4xl text-foreground sm:text-5xl">
          This page will become the personal narrative layer of the portfolio.
        </h1>
        <p className="text-base leading-8 text-foreground/68">
          Phase 1 sets the visual foundation and route structure. In a later
          phase, this page can hold your background, work style, strengths, and
          contact pathways without needing a CMS.
        </p>
      </Container>
    </main>
  );
}
