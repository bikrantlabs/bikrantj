import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export default function AboutPage() {
  return (
    <main className="py-20 sm:py-24">
      <Container className="space-y-14">
        <Reveal className="grid gap-8 border-b border-border/80 pb-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(280px,0.5fr)] lg:items-end">
          <div className="space-y-5">
            <p className="eyebrow">About</p>
            <h1 className="max-w-4xl font-display text-4xl leading-tight text-foreground sm:text-6xl">
              I like building interfaces that are easier to trust after five
              minutes of use, not just at first glance.
            </h1>
          </div>
          <p className="max-w-xl text-base leading-8 text-foreground/68">
            My work sits between product thinking, frontend execution, and
            visual refinement. I care about how systems behave, how they read,
            and how easy they are to maintain once the launch excitement is
            gone.
          </p>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.75fr)]">
          <Reveal className="max-w-prose space-y-6">
            <p className="text-lg leading-8 text-foreground/76">
              I&apos;m most at home on projects where the UI needs to feel calm,
              precise, and well-paced, but the underlying implementation still
              needs to stay practical. That usually means design systems,
              interface cleanup, route architecture, content systems, and
              frontend polish that makes the product feel more finished than it
              did a week earlier.
            </p>
            <p className="text-lg leading-8 text-foreground/76">
              This portfolio is being built around the same idea. Rather than a
              one-page resume or a list of repo links, it&apos;s meant to become a
              small publishing surface for project stories, technical decisions,
              and the reasoning behind the work.
            </p>
          </Reveal>

          <div className="grid gap-6">
            {[
              {
                title: "What I focus on",
                items: [
                  "Frontend systems",
                  "Design-led refactors",
                  "MDX and content tooling",
                ],
              },
              {
                title: "How I work",
                items: [
                  "Iterative shipping",
                  "Clear visual hierarchy",
                  "Thoughtful defaults",
                ],
              },
            ].map((section, index) => (
              <Reveal
                key={section.title}
                className="rounded-[2rem] border border-border bg-surface p-6 shadow-glow"
                delay={0.06 * index}
              >
                <h2 className="font-display text-2xl text-foreground">
                  {section.title}
                </h2>
                <ul className="mt-4 space-y-3 text-base leading-8 text-foreground/68">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="flex flex-wrap gap-3 border-t border-border/80 pt-8">
          <Link className="button-primary" href="/projects">
            Browse projects
            <span aria-hidden>&#8599;</span>
          </Link>
          <Link className="button-secondary" href="/articles">
            Read articles
          </Link>
        </Reveal>
      </Container>
    </main>
  );
}
