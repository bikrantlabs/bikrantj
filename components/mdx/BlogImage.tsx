import Image from "next/image";

type BlogImageProps = {
  src: string;
  alt: string;
  caption?: string;
};

export function BlogImage({ src, alt, caption }: BlogImageProps) {
  return (
    <figure className="my-10 space-y-3">
      <div className="overflow-hidden rounded-[2rem] border border-border bg-surface shadow-glow">
        <Image
          alt={alt}
          className="h-auto w-full object-cover"
          height={1200}
          src={src}
          width={1800}
        />
      </div>
      {caption ? (
        <figcaption className="text-sm leading-7 text-muted">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
