import Link from "next/link";

import { Container } from "@/components/ui/Container";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/articles", label: "Articles" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link href="/" className="flex min-w-0 flex-col">
          <span className="font-display text-xl tracking-[-0.06em] text-foreground">
            Bikrant
          </span>
          <span className="text-[0.68rem] uppercase tracking-[0.28em] text-muted">
            Design-led engineer
          </span>
        </Link>

        <nav className="flex items-center gap-1 rounded-full border border-border bg-surface px-1.5 py-1.5 shadow-[0_12px_24px_rgba(32,36,42,0.04)]">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm text-foreground/72 transition hover:bg-white hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
