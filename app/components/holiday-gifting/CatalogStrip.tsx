/* "Shop for everyone without shopping everywhere" — four product photos and the
   catalog link. */

import Image from "next/image";

import shop1 from "@/public/holiday-gifting/shop-1.webp";
import shop2 from "@/public/holiday-gifting/shop-2.webp";
import shop3 from "@/public/holiday-gifting/shop-3.webp";
import shop4 from "@/public/holiday-gifting/shop-4.webp";

import PillLink from "../common/PillLink";
import SectionIntro from "../common/SectionIntro";

const PHOTOS = [
  { image: shop1, alt: "A black insulated bottle and mug with a branded speaker" },
  { image: shop2, alt: "A sleep wellness kit beside a candle" },
  { image: shop3, alt: "A pack of caramel stroopwafels" },
  { image: shop4, alt: "A gift box filled with assorted snacks" },
];

export default function CatalogStrip() {
  return (
    <section className="px-section-x-sm md:px-section-x-md lg:px-section-x-lg">
      <div className="mx-auto flex w-full max-w-content flex-col items-center gap-10">
        <SectionIntro
          title="Shop for everyone without shopping everywhere"
          description="With 25,000+ gifts from brands like YETI, Nike, and Carhartt, there’s something for every recipient on your list."
        />
        <ul data-animation="reveal" className="grid w-full grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {PHOTOS.map((p) => (
            <li key={p.alt} className="overflow-hidden rounded-[1.25rem] bg-[#f2f2f2]">
              <Image src={p.image} alt={p.alt} sizes="(min-width:1024px) 18rem, 46vw" className="h-auto w-full" />
            </li>
          ))}
        </ul>
        <PillLink label="Browse the full catalog" href="/catalog" />
      </div>
    </section>
  );
}
