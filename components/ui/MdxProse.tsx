import type { ReactNode } from "react";

type MdxProseProps = {
  children: ReactNode;
  className?: string;
};

export function MdxProse({ children, className }: MdxProseProps) {
  return (
    <article
      className={["prose-editorial mx-auto max-w-prose", className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </article>
  );
}
