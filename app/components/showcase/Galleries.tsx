/* Titled photo rows shared by /trade-shows and /print: the five-up "bento"
   (one large, four small), the four-across range grid and the four tall
   "where / who" tiles. */

import type { StaticImageData } from "next/image";

import SectionIntro from "@/app/components/common/SectionIntro";
import PhotoTile from "@/app/components/perks/PhotoTile";

import LabelTile from "./LabelTile";
import { INNER, SECTION } from "./styles";

export type Shot = { image: string; label: string; alt: string };
type Intro = { caption: string; title: string; description?: string };

export function Bento({ items, ...intro }: Intro & { items: Shot[] }) {
  return (
    <section className={SECTION}>
      <div className={INNER}>
        <SectionIntro {...intro} />
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-[656fr_296fr_296fr] lg:gap-4">
          {items.map((item, i) => (
            <LabelTile
              key={item.label}
              {...item}
              delay={i * 80}
              className={i === 0 ? "col-span-2 aspect-square sm:aspect-[3/2] lg:col-span-1 lg:row-span-2 lg:aspect-auto" : "aspect-[296/300]"}
              sizes={i === 0 ? "(min-width: 1024px) 42rem, 92vw" : "(min-width: 1024px) 19rem, 46vw"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Range({ items, ...intro }: Intro & { items: Shot[] }) {
  return (
    <section className={SECTION}>
      <div className={INNER}>
        <SectionIntro {...intro} />
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {items.map((item, i) => (
            <LabelTile key={item.label} {...item} delay={(i % 4) * 80} className="aspect-[308/296]" sizes="(min-width: 1024px) 19rem, 46vw" />
          ))}
        </div>
      </div>
    </section>
  );
}

export type Moment = { image: string | StaticImageData; alt: string; moment: string; offer: string; where: string; href?: string };

export function Moments({ items, ...intro }: Intro & { items: Moment[] }) {
  return (
    <section className={SECTION}>
      <div className={INNER}>
        <SectionIntro {...intro} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <PhotoTile key={item.offer} {...item} delay={i * 90} className="h-[20rem] lg:h-[26.25rem]" sizes="(min-width: 1024px) 19rem, (min-width: 640px) 46vw, 92vw" />
          ))}
        </div>
      </div>
    </section>
  );
}
