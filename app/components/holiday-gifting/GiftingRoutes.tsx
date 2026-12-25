/* "The right gifting route for every team" — the Stadium platform as the large
   card, Snackmagic and Swagmagic stacked beside it, on the grey #f2f2f2 tray. */

import Image from "next/image";

import platform from "@/public/holiday-gifting/route-platform.webp";
import snacks from "@/public/holiday-gifting/route-snacks.webp";
import swag from "@/public/holiday-gifting/route-swag.webp";

import PillLink from "../common/PillLink";
import SectionIntro from "../common/SectionIntro";

const CARD = "overflow-hidden rounded-[1.5rem] bg-white p-2 shadow-[0px_3px_6px_0px_rgba(0,0,0,0.06)]";
const TITLE = "font-display text-[1.5625rem] leading-[1.04] text-pricing-ink";
const BODY = "font-sans text-[0.9375rem] leading-[1.5] text-[#6b6c71]";
const EYEBROW = "font-sans text-eyebrow-sm uppercase leading-4 text-brand-lilac";

const SELF_SERVE = [
  {
    eyebrow: "Snackmagic · Self-serve",
    title: "Snacks Everyone Wants",
    description: "Recipients build their own snack box, so you never have to guess who’s gluten-free.",
    href: "https://www.snackmagic.com",
    image: snacks,
    alt: "A spread of snacks from a build-your-own snack box",
  },
  {
    eyebrow: "Swagmagic · Self-serve",
    title: "Swag they won’t throw out",
    description: "Choose premium brands like YETI and Nike, customized with your logo.",
    href: "https://www.swagmagic.com",
    image: swag,
    alt: "Branded drinkware, a cap and a sweatshirt with a holiday gift box",
  },
];

export default function GiftingRoutes() {
  return (
    <section className="px-section-x-sm md:px-section-x-md lg:px-section-x-lg">
      <div className="mx-auto flex w-full max-w-content flex-col items-center gap-10">
        <SectionIntro
          title="The right gifting route for every team"
          description="Build a full gifting program with Stadium–recognition, swag, snacks, and gifting all in one spot. Or place a quick send with Snackmagic and Swagmagic."
        />
        <div data-animation="reveal" className="grid w-full grid-cols-1 gap-4 rounded-[2rem] bg-[#f2f2f2] p-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className={`flex flex-col ${CARD}`}>
            <div className="flex flex-1 items-center rounded-[1.25rem] bg-[#f8f8f8] p-4 md:p-6">
              <Image
                src={platform}
                alt="The Stadium dashboard showing received holiday gifts"
                sizes="(min-width:1024px) 40rem, 85vw"
                className="h-auto w-full"
              />
            </div>
            <div className="flex flex-col items-start gap-4 px-6 py-6 md:px-8 md:py-8">
              <p className={EYEBROW}>The Stadium platform</p>
              <h3 className={TITLE}>Your full holiday gifting program</h3>
              <p className={BODY}>
                Make it a season, not a deadline. Every send is on-brand and on-budget. Choose a Stadium Pass,
                customize your program, and we’ll take it from there.
              </p>
              <ul className="flex flex-wrap gap-2">
                {["Custom Stores", "Recognition", "Local Fulfillment"].map((tag) => (
                  <li key={tag} className="rounded-full bg-[#f2f2f2] px-3 py-1.5 font-sans text-small text-pricing-ink">
                    {tag}
                  </li>
                ))}
              </ul>
              <PillLink label="Learn more" href="/book-a-call" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-1">
            {SELF_SERVE.map((card) => (
              <div key={card.title} className={`flex flex-col sm:flex-row md:flex-col lg:flex-row ${CARD}`}>
                <div className="relative aspect-[392/440] shrink-0 overflow-hidden rounded-[1.25rem] sm:w-[12rem] md:w-auto lg:aspect-auto lg:w-[12rem]">
                  <Image src={card.image} alt={card.alt} fill sizes="(min-width:1024px) 12rem, 85vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col items-start justify-center gap-3 p-6">
                  <p className={EYEBROW}>{card.eyebrow}</p>
                  <h3 className={TITLE}>{card.title}</h3>
                  <p className={BODY}>{card.description}</p>
                  <PillLink label="Learn more" href={card.href} tone="muted" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
