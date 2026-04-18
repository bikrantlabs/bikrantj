import Link from "next/link";

import { Reveal } from "@/components/ui/Reveal";

type HeroProps = {
  projectCount: number;
  articleCount: number;
};

export function Hero({ projectCount, articleCount }: HeroProps) {
  return (
    <section className="relative isolate min-h-[calc(100svh-5rem)] border-b border-border/80">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_18%,rgba(54,85,208,0.18),transparent_22%),radial-gradient(circle_at_78%_24%,rgba(218,131,79,0.14),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.52),rgba(249,245,238,0.98))]" />

      <div className="mx-auto grid min-h-[calc(100svh-5rem)] w-full max-w-[1600px] lg:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.9fr)]">
        <div className="flex min-h-[calc(100svh-5rem)] items-center px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <Reveal className="max-w-3xl space-y-10">
            <div className="space-y-4">
              <p className="text-[0.72rem] uppercase tracking-[0.34em] text-muted">
                Bikrant
              </p>
              <h1 className="max-w-4xl text-balance font-display text-5xl leading-[0.9] text-foreground sm:text-6xl lg:text-[5.3rem]">
                Product-minded frontend work shaped for clarity, motion, and
                narrative.
              </h1>
              <p className="max-w-xl text-base leading-8 text-foreground/72 sm:text-lg">
                I build interfaces that read cleanly, feel considered, and
                explain the thinking behind the work.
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

            <div className="grid max-w-2xl gap-4 border-t border-border/80 pt-7 sm:grid-cols-3">
              <div className="space-y-1">
                <p className="font-display text-3xl text-foreground">
                  {projectCount}
                </p>
                <p className="text-xs uppercase tracking-[0.22em] text-muted">
                  Project stories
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
              <div className="space-y-1">
                <p className="font-display text-3xl text-foreground">1</p>
                <p className="text-xs uppercase tracking-[0.22em] text-muted">
                  Design system
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="relative hidden overflow-hidden border-l border-border/80 lg:block">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.48),rgba(245,238,228,0.88))]" />
          <div className="absolute left-[14%] top-[12%] h-40 w-40 rounded-full bg-accent/12 blur-3xl" />
          <div className="absolute bottom-[12%] right-[10%] h-48 w-48 rounded-full bg-[#d6834f]/20 blur-3xl" />

          <Reveal className="relative flex h-full flex-col justify-between p-10" delay={0.15}>
            <div className="flex items-start justify-between text-[0.72rem] uppercase tracking-[0.28em] text-muted">
              <span>Current focus</span>
              <span>2026</span>
            </div>

            <div className="space-y-10">
              <div className="space-y-5">
                <div className="h-px w-16 bg-accent/35" />
                <p className="max-w-sm font-display text-3xl leading-tight text-foreground">
                  Case studies, portfolio systems, and frontend execution with a
                  lighter editorial feel.
                </p>
              </div>

              <div className="grid gap-6 border-t border-border/80 pt-7">
                {[
                  "Meaningful motion instead of chrome-heavy UI.",
                  "MDX-authored projects that stay easy to maintain.",
                  "Layouts that feel intentional on both mobile and desktop.",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="grid gap-2 border-b border-border/70 pb-6 last:border-b-0 last:pb-0"
                  >
                    <span className="font-mono text-xs text-muted">
                      0{index + 1}
                    </span>
                    <p className="max-w-md text-base leading-8 text-foreground/74">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="max-w-xs text-sm leading-7 text-foreground/58">
              The portfolio now has a working content engine, so the next job is
              making each page feel finished.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
