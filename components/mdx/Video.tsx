type VideoProps = {
  src: string;
  title?: string;
};

export function Video({ src, title }: VideoProps) {
  return (
    <figure className="my-10 overflow-hidden rounded-[2rem] border border-border bg-surface shadow-glow">
      <video
        autoPlay={false}
        className="w-full"
        controls
        playsInline
        preload="metadata"
      >
        <source src={src} />
        {title ? `${title} video` : "Video preview"}
      </video>
    </figure>
  );
}
