/* Grey tray of white photo cards (photo, title, one line of copy). */

import Image from "next/image";

import { CARD, TRAY } from "./styles";

export type PhotoCard = { id?: string; image: string; alt: string; title: string; body: string };

const COLUMNS = { 2: "md:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3" };

export default function PhotoCardTray({
  items,
  columns = 3,
  ratio = "aspect-[389/300]",
  bare = false,
}: {
  items: PhotoCard[];
  columns?: keyof typeof COLUMNS;
  /* aspect class of the photo slot */
  ratio?: string;
  /* true: just the card grid, for a tray that holds more than this row */
  bare?: boolean;
}) {
  return (
    <ul className={`grid grid-cols-1 gap-2 md:gap-4 ${COLUMNS[columns]} ${bare ? "" : TRAY}`}>
      {items.map((item, i) => (
        <li key={item.title} id={item.id} data-animation="reveal" data-reveal-delay={(i % columns) * 90} className={`card-motion flex scroll-mt-28 flex-col p-2 ${CARD}`}>
          <div className={`card-media relative overflow-hidden rounded-xl md:rounded-2xl ${ratio}`}>
            <Image src={item.image} alt={item.alt} fill sizes={columns === 2 ? "(min-width: 768px) 38rem, 92vw" : "(min-width: 1024px) 25rem, (min-width: 640px) 46vw, 92vw"} className="object-cover" />
          </div>
          <div className="flex flex-col gap-2 px-3 pb-4 pt-4 md:px-5 md:pb-5">
            <h3 className="font-display text-pass-title text-pricing-ink">{item.title}</h3>
            <p className="font-sans text-small text-swag-grey">{item.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
