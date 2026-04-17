import type { ReactNode } from "react";

type TagProps = {
  children: ReactNode;
};

export function Tag({ children }: TagProps) {
  return (
    <span className="inline-flex rounded-full border border-accent/15 bg-accent-soft px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-accent">
      {children}
    </span>
  );
}
