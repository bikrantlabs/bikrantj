import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const groups = [
  {
    title: "Design systems",
    items: ["Token-driven UI", "Type hierarchy", "Layout rhythm"],
  },
  {
    title: "Frontend engineering",
    items: ["Next.js App Router", "TypeScript", "Component architecture"],
  },
  {
    title: "Content systems",
    items: ["MDX authoring", "Case-study structure", "Static generation"],
  },
];

export function Skills() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="grid gap-10 border-t border-border/80 pt-12 lg:grid-cols-[0.72fr_1.28fr]">
        <Reveal className="space-y-4">
          <p className="eyebrow">Skills and stack</p>
          <h2 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
            I care about how systems look, read, and age.
          </h2>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-3">
          {groups.map((group, index) => (
            <Reveal
              key={group.title}
              className="space-y-4 border-t border-border/80 pt-5 md:border-t-0 md:border-l md:pl-6"
              delay={0.06 * index}
            >
              <h3 className="font-display text-2xl text-foreground">
                {group.title}
              </h3>
              <ul className="space-y-3 text-base leading-8 text-foreground/68">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
