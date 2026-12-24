/* /trade-shows and /print hero visual (Figma "visual" 7973:10110 / 10726): one
   photo with a status card lifted over its lower left. The photo slides, zooms
   and fades in first, the card follows. */

import Image from "next/image";

import VectorCard from "@/app/components/cards/VectorCard";

export default function HeroShot({
  image,
  alt,
  card,
}: {
  image: string;
  alt: string;
  card: { src: string; alt: string; width: number; height: number };
}) {
  return (
    <div className="relative aspect-[580/516] w-full">
      <div className="hero-card-in absolute inset-0 overflow-hidden rounded-3xl" style={{ animationDelay: "150ms" }}>
        <Image src={image} alt={alt} fill loading="eager" sizes="(min-width: 1280px) 36rem, 92vw" className="object-cover" />
      </div>
      <div className="hero-card-in absolute bottom-[4.5%] left-[4%] w-[66%] sm:w-[56%]" style={{ animationDelay: "450ms" }}>
        <VectorCard {...card} />
      </div>
    </div>
  );
}
