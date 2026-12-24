/* /print-only sections: business cards in depth (Figma 8024:13505) and printing
   methods and finishes (8027:13856). */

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
            <div key={strip.title} className={`flex flex-col gap-4 p-4 ${CARD}`}>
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
