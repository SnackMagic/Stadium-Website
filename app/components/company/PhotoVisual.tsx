import Image, { type StaticImageData } from "next/image";

/* Rounded photo panel for the /about + /careers hero visual slot and SplitFeature
   graphic slot (those slots expect a framed graphic, so plain photos get the r24 frame
   + soft shadow here). */
export default function PhotoVisual({
  image,
  alt,
  ratio = "16 / 10",
  priority = false,
}: {
  image: StaticImageData;
  alt: string;
  ratio?: string;
  priority?: boolean;
}) {
  return (
    <div
      style={{ aspectRatio: ratio }}
      className="relative w-full overflow-hidden rounded-3xl bg-[#e0e0e0] shadow-[0_0.75rem_2rem_rgba(22,23,27,0.12)]"
    >
      <Image
        src={image}
        alt={alt}
        fill
        priority={priority}
        quality={85}
        sizes="(min-width: 1024px) 36.25rem, 92vw"
        className="object-cover"
      />
    </div>
  );
}
