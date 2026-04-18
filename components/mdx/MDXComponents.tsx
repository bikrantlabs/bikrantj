import type { ComponentPropsWithoutRef } from "react";

import Link from "next/link";

import { BlogImage } from "@/components/mdx/BlogImage";
import { Callout } from "@/components/mdx/Callout";
import { CodeBlock } from "@/components/mdx/CodeBlock";
import { Tag } from "@/components/mdx/Tag";
import { Video } from "@/components/mdx/Video";
import { resolveLanguageLabel } from "@/lib/language-label";

type MdxPreProps = ComponentPropsWithoutRef<"pre"> & {
  "data-language"?: string;
};

function MdxLink(props: ComponentPropsWithoutRef<"a">) {
  const href = props.href ?? "";

  if (href.startsWith("/")) {
    return (
      <Link
        className="font-medium text-accent underline decoration-accent/30 underline-offset-4 transition hover:decoration-accent"
        href={href}
      >
        {props.children}
      </Link>
    );
  }

  return (
    <a
      {...props}
      className="font-medium text-accent underline decoration-accent/30 underline-offset-4 transition hover:decoration-accent"
      rel="noreferrer"
      target="_blank"
    />
  );
}

export const mdxComponents = {
  a: MdxLink,
  h1: (props: ComponentPropsWithoutRef<"h1">) => (
    <h1 className="mt-12 text-4xl font-display leading-tight text-foreground first:mt-0 sm:text-5xl" {...props} />
  ),
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2 className="mt-14 text-3xl font-display leading-tight text-foreground sm:text-4xl" {...props} />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3 className="mt-10 text-2xl font-display leading-tight text-foreground" {...props} />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p className="text-[1.05rem] leading-8 text-foreground/78" {...props} />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul className="my-6 ml-5 list-disc space-y-3 text-[1.02rem] leading-8 text-foreground/78" {...props} />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol className="my-6 ml-5 list-decimal space-y-3 text-[1.02rem] leading-8 text-foreground/78" {...props} />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => (
    <li className="pl-1" {...props} />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="my-8 border-l-2 border-accent/40 pl-6 font-display text-2xl leading-10 text-foreground/80"
      {...props}
    />
  ),
  pre: (props: MdxPreProps) => {
    const dataLanguage =
      typeof props["data-language"] === "string" ? props["data-language"] : "";
    const classLanguage =
      typeof props.className === "string"
        ? props.className.match(/language-([\w#+-]+)/)?.[1] ?? ""
        : "";
    const label = resolveLanguageLabel(dataLanguage || classLanguage);

    return <CodeBlock {...props} label={label} />;
  },
  code: (props: ComponentPropsWithoutRef<"code">) => (
    props.className ? (
      <code className={props.className} {...props} />
    ) : (
      <code
        className="rounded bg-black/[0.04] px-1.5 py-0.5 font-mono text-[0.9em] text-foreground"
        {...props}
      />
    )
  ),
  img: (props: ComponentPropsWithoutRef<"img">) => (
    <BlogImage alt={props.alt ?? ""} src={props.src ?? ""} />
  ),
  Callout,
  BlogImage,
  Tag,
  Video,
};
