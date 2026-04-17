import type { ReactNode } from "react";

type CalloutProps = {
  children: ReactNode;
  type?: "info" | "warn" | "tip";
};

const styles = {
  info: "border-accent/20 bg-accent-soft text-foreground",
  warn: "border-[#d6834f]/30 bg-[#d6834f]/10 text-foreground",
  tip: "border-[#18846b]/25 bg-[#18846b]/10 text-foreground",
} as const;

export function Callout({ children, type = "info" }: CalloutProps) {
  return (
    <aside className={`my-8 rounded-[1.5rem] border px-5 py-4 leading-7 ${styles[type]}`}>
      {children}
    </aside>
  );
}
