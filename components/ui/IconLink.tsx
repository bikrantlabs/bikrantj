import { cn } from "@/lib/classnames";
import { siteConfig } from "@/lib/site";
import Link from "next/link";
import { ReactNode } from "react";

type IconLinkProps = {
  children: ReactNode;
  className?: string;
  url: {
    href: string;
    ariaLabel: string;
  };
};

export function IconLink({ children, url, className }: IconLinkProps) {
  return (
    <Link
      aria-label={url.ariaLabel}
      className={cn(
        "h-11 w-11 inline-flex items-center justify-center rounded-full border border-border bg-surface text-foreground/72 transition hover:border-accent/25 hover:bg-white hover:text-accent",
        className,
      )}
      href={url.href}
      rel="noreferrer"
      target="_blank"
    >
      {children}
    </Link>
  );
}
