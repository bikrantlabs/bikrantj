import Link from "next/link";

import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-border/80 py-8">
      <Container className="flex flex-col gap-4 text-sm text-foreground/58 sm:flex-row sm:items-center sm:justify-between">
        <p>Built with Next.js, MDX, and a light editorial design system.</p>
        <div className="flex items-center gap-5">
          <Link className="transition hover:text-accent" href="/projects">
            Projects
          </Link>
          <Link className="transition hover:text-accent" href="/articles">
            Articles
          </Link>
          <Link className="transition hover:text-accent" href="/about">
            About
          </Link>
        </div>
      </Container>
    </footer>
  );
}
