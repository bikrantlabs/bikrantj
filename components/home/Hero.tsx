import Link from "next/link";

import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { GitHubIcon } from "@/components/ui/icons";
import rightNow from "@/content/right-now.json";
type HeroProps = {
  projectCount: number;
  articleCount: number;
  githubUrl: string;
};

const highlights = [
  "Frontend systems that stay readable as they grow.",
  "Calm, editorial interfaces with enough motion to feel alive.",
  "Case studies and write-ups that explain decisions, not just outcomes.",
];

export function Hero({ projectCount, articleCount, githubUrl }: HeroProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border/80">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_18%,rgba(54,85,208,0.16),transparent_24%),radial-gradient(circle_at_88%_22%,rgba(54,85,208,0.08),transparent_22%),linear-gradient(180deg,rgba(255,255,255,0.48),rgba(249,245,238,0.98))]" />
      <div className="absolute right-[8%] top-20 -z-10 h-56 w-56 rounded-full bg-accent/8 blur-3xl" />

      <Container className="grid min-h-[calc(100svh-5rem)] items-center gap-14 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:py-24">
        <Reveal className="max-w-3xl space-y-10">
          <div className="space-y-5">
            <p className="eyebrow">Personal portfolio</p>
            <h1 className="text-balance font-display text-5xl leading-[0.92] text-foreground sm:text-6xl lg:text-[5.25rem]">
              I design and engineer stuffs.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-foreground/72 sm:text-lg">
              I&apos;m Bikrant, a design-led engineer who enjoys turning rough
              product ideas into interfaces people can understand quickly and
              keep trusting over time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link className="button-primary" href="/projects">
              See my work
              <span aria-hidden>&#8599;</span>
            </Link>
            <Link className="button-secondary" href="/about">
              More about me
            </Link>
            <Link
              aria-label="Visit Bikrant on GitHub"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface text-foreground/72 transition duration-300 hover:-translate-y-0.5 hover:border-accent/25 hover:bg-white hover:text-accent"
              href={githubUrl}
              rel="noreferrer"
              target="_blank"
            >
              <GitHubIcon className="h-5 w-5" />
            </Link>
          </div>

          <div className="grid gap-5 border-t border-border/80 pt-8 sm:grid-cols-3">
            <div className="space-y-1">
              <p className="font-display text-3xl text-foreground">
                {projectCount}
              </p>
              <p className="text-xs uppercase tracking-[0.22em] text-muted">
                Projects
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-display text-3xl text-foreground">
                {articleCount}
              </p>
              <p className="text-xs uppercase tracking-[0.22em] text-muted">
                Articles
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal
          className="relative overflow-hidden rounded-[2rem] border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.7),rgba(245,238,228,0.88))] p-7 shadow-glow sm:p-8"
          delay={0.12}
        >
          <div className="space-y-8">
            <div className="flex items-start justify-between gap-4 border-b border-border/80 pb-5">
              <div>
                <p className="eyebrow">Right now</p>
                <p className="mt-3 max-w-sm font-display text-3xl leading-tight text-foreground">
                  {rightNow.title}
                </p>
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-muted">
                {rightNow.date}
              </span>
            </div>

            <div className="space-y-4">
              {rightNow.motto.map((item, index) => (
                <div
                  key={item}
                  className="grid gap-2 border-b border-border/70 pb-4 last:border-b-0 last:pb-0"
                >
                  <span className="font-mono text-xs text-muted">
                    0{index + 1}
                  </span>
                  <p className="text-base leading-8 text-foreground/74">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className="gap-4 border-t border-border/80 pt-5">
              <div className="space-y-2">
                <p className="text-[0.72rem] uppercase tracking-[0.28em] text-muted">
                  What you&apos;ll find here
                </p>
                <p className="text-sm leading-7 text-foreground/64">
                  {rightNow.description}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
