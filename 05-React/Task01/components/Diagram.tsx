import Image from "next/image";

interface DiagramProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export default function Diagram({
  src,
  alt,
  width,
  height,
  caption,
}: DiagramProps) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
      <div className="bg-zinc-50/60 p-4 md:p-8">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="h-auto w-full"
        />
      </div>
      {caption && (
        <figcaption className="border-t border-zinc-200 px-5 py-3 text-xs leading-relaxed text-zinc-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
