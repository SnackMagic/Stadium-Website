/* A photo with its name set on a bottom scrim. */

import Image from "next/image";

export default function LabelTile({
  image,
  alt,
  label,
  note,
  className,
  sizes,
}: {
  image: string;
  alt: string;
  label: string;
  /* second, smaller line */
  note?: string;
  /* size / aspect classes */
  className: string;
  sizes: string;
}) {
  return (
    <div className={`relative flex flex-col justify-end gap-1 overflow-hidden rounded-2xl p-3 text-white md:p-4 lg:rounded-3xl ${className}`}>
      <Image src={image} alt={alt} fill sizes={sizes} className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-[image:var(--gradient-perks-photo)]" />
      <p className="relative font-display text-[0.9375rem] font-bold leading-5 md:text-[1.125rem] md:leading-6">{label}</p>
      {note && <p className="relative font-sans text-[0.75rem] leading-4 md:text-small">{note}</p>}
    </div>
  );
}
