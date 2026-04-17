import Link from "next/link";

import { Container } from "@/components/ui/Container";

const projects = [
  {
    name: "Atlas",
    blurb: "A release planning surface that balances dense information with calm interaction design.",
    stack: "Next.js / Product Systems",
  },
  {
    name: "Signal CLI",
    blurb: "A terminal workflow built around speed, legibility, and the small details that shape developer trust.",
    stack: "Node.js / Terminal UX",
  },
];

const notes = ["Design systems", "Product engineering", "Case-study writing"];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <section className="relative isolate min-h-[calc(100svh-5rem)] border-b border-border/80">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_18%,rgba(54,85,208,0.18),transparent_22%),radial-gradient(circle_at_78%_24%,rgba(218,131,79,0.14),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.52),rgba(249,245,238,0.98))]" />

        <div className="mx-auto grid min-h-[calc(100svh-5rem)] w-full max-w-[1600px] lg:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.9fr)]">
          <Container className="flex min-h-[calc(100svh-5rem)] items-center py-16 sm:py-20 lg:py-24">
            <div className="max-w-3xl space-y-10">
              <div className="space-y-4">
                <p className="text-[0.72rem] uppercase tracking-[0.34em] text-muted">
                  Bikrant
                </p>
                <h1 className="max-w-4xl text-balance font-display text-5xl leading-[0.9] text-foreground sm:text-6xl lg:text-[5.3rem]">
                  Digital work with a cleaner eye and a stronger point of view.
                </h1>
                <p className="max-w-xl text-base leading-8 text-foreground/72 sm:text-lg">
                  I build interfaces, systems, and case studies that feel
                  composed rather than assembled.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Link className="button-primary" href="/projects">
                  View selected work
                  <span aria-hidden>&#8599;</span>
                </Link>
                <Link className="button-secondary" href="/about">
                  Read profile
                </Link>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-border/80 pt-7">
                {notes.map((note) => (
                  <span
                    key={note}
                    className="rounded-full border border-border bg-white/70 px-4 py-2 text-xs uppercase tracking-[0.24em] text-foreground/65"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>
          </Container>

          <div className="relative hidden overflow-hidden border-l border-border/80 lg:block">
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.48),rgba(245,238,228,0.88))]" />
            <div className="absolute left-[14%] top-[12%] h-40 w-40 rounded-full bg-accent/12 blur-3xl" />
            <div className="absolute bottom-[12%] right-[10%] h-48 w-48 rounded-full bg-[#d6834f]/20 blur-3xl" />

            <div className="relative flex h-full flex-col justify-between p-10">
              <div className="flex items-start justify-between text-[0.72rem] uppercase tracking-[0.28em] text-muted">
                <span>Selected practice</span>
                <span>2026</span>
              </div>

              <div className="space-y-10">
                <div className="space-y-5">
                  <div className="h-px w-16 bg-accent/35" />
                  <p className="max-w-sm font-display text-3xl leading-tight text-foreground">
                    Product surfaces, writing systems, and thoughtful frontend
                    craft.
                  </p>
                </div>

                <div className="grid gap-6 border-t border-border/80 pt-7">
                  {projects.map((project, index) => (
                    <div
                      key={project.name}
                      className="grid gap-2 border-b border-border/70 pb-6 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-mono text-xs text-muted">
                          0{index + 1}
                        </span>
                        <span className="text-xs uppercase tracking-[0.22em] text-muted">
                          {project.stack}
                        </span>
                      </div>
                      <h2 className="font-display text-[2rem] leading-none text-foreground">
                        {project.name}
                      </h2>
                      <p className="max-w-md text-sm leading-7 text-foreground/68">
                        {project.blurb}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="max-w-xs text-sm leading-7 text-foreground/58">
                The site is moving toward a case-study-driven portfolio with
                longform project pages and simple file-based publishing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="space-y-4">
            <p className="eyebrow">Approach</p>
            <h2 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
              A lighter system with editorial structure instead of template
              chrome.
            </h2>
          </div>

          <div className="grid gap-8 border-l-0 lg:border-l lg:border-border/80 lg:pl-10">
            <div className="grid gap-3 border-b border-border/80 pb-8">
              <p className="text-[0.72rem] uppercase tracking-[0.28em] text-muted">
                01 / Tone
              </p>
              <p className="max-w-2xl text-lg leading-8 text-foreground/74">
                Warm neutrals, restrained cobalt accents, and typography-led
                hierarchy keep the page feeling current without leaning on the
                usual startup dashboard vocabulary.
              </p>
            </div>
            <div className="grid gap-3 border-b border-border/80 pb-8">
              <p className="text-[0.72rem] uppercase tracking-[0.28em] text-muted">
                02 / Structure
              </p>
              <p className="max-w-2xl text-lg leading-8 text-foreground/74">
                The first screen now behaves like a poster: one dominant
                message, one supporting column, and enough air for the content
                to feel intentional.
              </p>
            </div>
            <div className="grid gap-3">
              <p className="text-[0.72rem] uppercase tracking-[0.28em] text-muted">
                03 / Next
              </p>
              <p className="max-w-2xl text-lg leading-8 text-foreground/74">
                Phase 2 can now focus on the MDX engine and real projects
                without needing another design reset first.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="flex flex-col gap-8 border-t border-border/80 pt-12 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-4">
            <p className="eyebrow">Next up</p>
            <h2 className="font-display text-3xl text-foreground sm:text-4xl">
              Build the MDX content layer and wire real project pages.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className="button-secondary" href="https://github.com">
              <span aria-hidden className="font-mono text-xs">
                GH
              </span>
              GitHub
            </Link>
            <Link className="button-primary" href="/articles">
              Future articles
              <span aria-hidden>&#8599;</span>
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
