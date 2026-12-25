/* "Gifts that give back" — photo beside three icon rows. */

import Image from "next/image";
import { Heart, Leaf, Store } from "lucide-react";

import photo from "@/public/holiday-gifting/give-back.webp";

import SectionIntro from "../common/SectionIntro";

const ROWS = [
  {
    Icon: Store,
    title: "Support Small Businesses",
    text: "Every product from a small business in our catalog means your gift helps the people behind it, too.",
  },
  {
    Icon: Heart,
    title: "Help Communities in Need",
    text: "Through our Snack & Give Back program, each holiday gift puts food in the hands of people who need it.",
  },
  { Icon: Leaf, title: "Sustainable Packaging", text: "Recycled materials, packaged thoughtfully and sent responsibly." },
];

export default function GiveBack() {
  return (
    <section className="px-section-x-sm md:px-section-x-md lg:px-section-x-lg">
      <div className="mx-auto grid w-full max-w-content grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div data-animation="reveal" className="overflow-hidden rounded-[1.5rem] bg-[#f2f2f2]">
          <Image
            src={photo}
            alt="Two people holding a Stadium gift box tied with a ribbon"
            sizes="(min-width:1024px) 36rem, 92vw"
            className="h-auto w-full"
          />
        </div>
        <div className="flex flex-col gap-10">
          <SectionIntro
            align="left"
            title="Gifts that give back"
            description="Giving back isn’t a feature — it’s built into how we work."
          />
          <ul data-animation="reveal" data-reveal-stagger="80" className="flex flex-col gap-8">
            {ROWS.map(({ Icon, title, text }) => (
              <li key={title} data-animation="reveal" className="flex gap-5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#f2f2f2]">
                  <Icon aria-hidden className="size-5 text-brand-lilac" />
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-[1.1875rem] leading-[1.22] text-pricing-ink">{title}</h3>
                  <p className="font-sans text-[0.9375rem] leading-[1.5] text-[#6b6c71]">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
