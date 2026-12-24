/* "Perks / Photo tile" (Figma 7940:9573): a photo moment with the deal on it.
   Used by the /perks hero collage and the "One pass, all year" row. */

import Image, { type StaticImageData } from "next/image";

export type PhotoTileProps = {
  image: StaticImageData | string;
  alt: string;
  moment: string;
  offer: string;
  where: string;
  /* height classes */
  className: string;
  sizes: string;
  /* above the fold (hero) */
  eager?: boolean;
  /* when set, the tile plays the hero entrance after this many ms */
  enterDelay?: number;
};

export default function PhotoTile({ image, alt, moment, offer, where, className, sizes, eager = false, enterDelay }: PhotoTileProps) {
  return (
    <div
      className={`relative flex flex-col justify-end gap-1 overflow-hidden rounded-3xl p-4 text-white md:p-5 ${enterDelay === undefined ? "" : "hero-card-in"} ${className}`}
      style={enterDelay === undefined ? undefined : { animationDelay: `${enterDelay}ms` }}
    >
      <Image src={image} alt={alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"} className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-[image:var(--gradient-perks-photo)]" />
      <p className="relative font-sans text-[0.75rem] font-semibold leading-4">{moment}</p>
      <p className="relative font-display text-[1.125rem] font-bold leading-6 md:text-pass-title">{offer}</p>
      <p className="relative font-sans text-small font-semibold md:text-[1rem] md:leading-6">{where}</p>
    </div>
  );
}
