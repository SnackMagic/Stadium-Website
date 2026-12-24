/* /print-only sections: business cards in depth (Figma 8024:13505) and printing
   methods and finishes (8027:13856). */

import Image from "next/image";

import SectionIntro from "@/app/components/common/SectionIntro";

import LabelTile from "./LabelTile";
import { CARD, INNER, SECTION, TRAY } from "./styles";
import PhotoCardTray from "./PhotoCardTray";

const card = (hash: string) => `/print/cards/${hash}.webp`;

const STRIPS = [
  {
    title: "Paper",
    body: "Smooth, velvety, layered, or natural. The first thing people notice.",
    items: [
      ["7bd06b4640", "Classic"],
      ["1010bc5b6b", "Soft touch"],
      ["d6cdb1dc77", "Extra thick"],
      ["4c3ef88eb4", "Cotton"],
      ["ea1a6b21a9", "Recycled"],
      ["fecea8b26f", "Textured"],
    ],
  },
  {
    title: "Finish",
    body: "One detail they can see and feel.",
    items: [
      ["39abd92c44", "Gold foil"],
      ["46831ee558", "Silver foil"],
      ["f58bb870d8", "Raised gloss"],
      ["13d18f2544", "Letterpress"],
      ["ab5fbb1851", "Painted edges"],
      ["f55169f3a8", "Rounded corners"],
    ],
  },
];

/* drawn to scale: 2.25rem to the inch */
const SIZES = [
  { name: "Standard", size: "3.5 x 2 in", brand: "ARCADE", swatch: "h-[4.5rem] w-[7.875rem] bg-[#1b3fd6]" },
  { name: "Square", size: "2.5 x 2.5 in", brand: "HALDEN", swatch: "size-[5.625rem] bg-[#114a3a]" },
  { name: "Mini", size: "2.75 x 1.1 in", brand: "TESSARO", swatch: "h-[2.5rem] w-[6.1875rem] bg-[#4a1d42]" },
  { name: "Folded", size: "3.5 x 4 in, folded", brand: "VOLTERRE", swatch: "h-[4.5rem] w-[7.875rem] bg-[#10424e] shadow-[0_-0.625rem_0_-0.125rem_#0a2c34]" },
];

function Heading({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-display text-pass-title text-pricing-ink">{title}</h3>
      <p className="font-sans text-small text-swag-grey">{body}</p>
    </div>
  );
}

export function BusinessCards() {
  return (
    <section id="business-cards" className={SECTION}>
      <div className={INNER}>
        <SectionIntro caption="Business cards" title="Business cards worth keeping" description="Choose the paper, the finish, and the size. We add every name." />
        <div data-animation="reveal" className={`flex flex-col gap-2 md:gap-4 ${TRAY}`}>
          {STRIPS.map((strip) => (
            <div key={strip.title} className={`flex flex-col gap-4 p-4 md:p-4 ${CARD}`}>
              <Heading title={strip.title} body={strip.body} />
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6 lg:gap-3">
                {strip.items.map(([hash, label]) => (
                  <li key={label}>
                    <LabelTile image={card(hash)} alt={`${label} business cards`} label={label} className="aspect-[190/200]" sizes="(min-width: 1024px) 12rem, (min-width: 640px) 30vw, 44vw" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="grid grid-cols-1 gap-2 md:gap-4 lg:grid-cols-2">
            <div className={`flex flex-col justify-between gap-6 p-4 ${CARD}`}>
              <Heading title="Size" body="Shown to scale." />
              <ul className="grid grid-cols-2 gap-6 pb-2 sm:grid-cols-4 sm:gap-2">
                {SIZES.map((s) => (
                  <li key={s.name} className="flex flex-col items-center gap-3 text-center">
                    <span className="flex h-24 items-center justify-center">
                      <span aria-hidden className={`flex items-center justify-center rounded font-sans text-[0.625rem] font-bold tracking-[0.1rem] text-white ${s.swatch}`}>{s.brand}</span>
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="font-display text-[1rem] font-bold leading-5 text-pricing-ink">{s.name}</span>
                      <span className="font-sans text-[0.75rem] leading-4 text-swag-grey">{s.size}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={`flex flex-col gap-4 p-4 ${CARD}`}>
              <Heading title="One design, every name" body="Send your list of names and titles. Your design stays on file for the next new hire." />
              <div className="relative mt-auto aspect-[568/200] overflow-hidden rounded-2xl">
                <Image src={card("2c5ca95ee0")} alt="Boxes of business cards, one for each person" fill sizes="(min-width: 1024px) 36rem, 92vw" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const img = (hash: string) => `/print/${hash}.webp`;

const METHODS = [
  { image: img("16ba4eb9e2"), alt: "A fan of paper samples over a printed sheet", title: "Digital", body: "Short runs and quick turnarounds, with every piece able to carry a different name." },
  { image: img("720fdf4b42"), alt: "A stack of printed sheets on an offset press", title: "Offset", body: "Large runs with exact brand color from the first sheet to the last." },
  { image: img("98a67e698a"), alt: "A large-format printer running a graphic", title: "Large format", body: "Posters, mounted boards, and window graphics, printed to size." },
];

const FINISHES = [
  ["32b87065f4", "Foil stamping", "Metallic shine on a logo or title"],
  ["3a389a5f7d", "Embossing", "A raised shape you can feel"],
  ["3fdbff1e7d", "Spot gloss", "Shine only where you want it"],
  ["69e1be3858", "Painted edges", "Color on the side of the stack"],
];

export function PrintingMethods() {
  return (
    <section className={SECTION}>
      <div className={INNER}>
        <SectionIntro caption="How we print" title="The right method, the right finish" description="Tell us the quantity and the look. We'll match it to the press." />
        <div className={`flex flex-col gap-2 md:gap-4 ${TRAY}`}>
          <PhotoCardTray items={METHODS} ratio="aspect-[341/180]" bare />
          <ul data-animation="reveal" className="grid grid-cols-2 gap-2 md:gap-4 lg:grid-cols-4">
            {FINISHES.map(([hash, label, note]) => (
              <li key={label}>
                <LabelTile image={img(hash)} alt={`Close-up of ${label.toLowerCase()}`} label={label} note={note} className="aspect-[300/340]" sizes="(min-width: 1024px) 19rem, 46vw" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
