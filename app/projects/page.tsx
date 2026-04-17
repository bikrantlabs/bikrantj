import { Container } from "@/components/ui/Container";

export default function ProjectsPage() {
  return (
    <main className="py-20 sm:py-24">
      <Container className="space-y-5">
        <p className="eyebrow">Projects</p>
        <h1 className="max-w-3xl font-display text-4xl text-foreground sm:text-5xl">
          The project index will be powered by local MDX content in the next
          phase.
        </h1>
        <p className="max-w-2xl text-base leading-8 text-foreground/68">
          The route exists now so the navigation is stable. Next we&apos;ll read
          project frontmatter from `content/projects` and replace this with a
          proper editorial grid.
        </p>
      </Container>
    </main>
  );
}
