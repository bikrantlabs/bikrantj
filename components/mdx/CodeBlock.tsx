"use client";

import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { useMemo, useState } from "react";

type CodeBlockProps = ComponentPropsWithoutRef<"pre"> & {
  label?: string;
};

function extractText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map(extractText).join("");
  }

  if (
    node &&
    typeof node === "object" &&
    "props" in node &&
    node.props &&
    typeof node.props === "object" &&
    "children" in node.props
  ) {
    return extractText(node.props.children as ReactNode);
  }

  return "";
}
export function CodeBlock({
  children,
  className,
  label = "Code",
  ...props
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const rawCode = useMemo(() => extractText(children).replace(/\n$/, ""), [children]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(rawCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <figure className="my-8 overflow-hidden rounded-[1.65rem] border border-border bg-[#f3ede3] shadow-glow">
      <div className="flex items-center justify-between border-b border-black/5 px-4 py-3">
        <span className="font-mono text-[0.72rem] uppercase tracking-[0.22em] text-foreground/44">
          {label}
        </span>
        <button
          className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 text-xs font-medium text-foreground/72 transition hover:border-accent/20 hover:text-accent"
          onClick={handleCopy}
          type="button"
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              d="M9 9.75A2.25 2.25 0 0 1 11.25 7.5h7.5A2.25 2.25 0 0 1 21 9.75v7.5a2.25 2.25 0 0 1-2.25 2.25h-7.5A2.25 2.25 0 0 1 9 17.25v-7.5Z"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
            <path
              d="M15 7.5v-.75A2.25 2.25 0 0 0 12.75 4.5h-7.5A2.25 2.25 0 0 0 3 6.75v7.5a2.25 2.25 0 0 0 2.25 2.25H6"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
          </svg>
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        {...props}
        className={[
          "overflow-x-auto bg-transparent px-6 py-5 text-sm leading-7 text-foreground",
          "[&_code]:bg-transparent [&_code]:p-0 [&_code]:text-[0.95rem] [&_code]:leading-7",
          "[&_code]:text-inherit [&_span]:!bg-transparent",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {children}
      </pre>
    </figure>
  );
}
