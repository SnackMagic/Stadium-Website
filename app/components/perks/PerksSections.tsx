/* /perks body sections below the deals wall — Figma n9SjmDjzB1PeZAYJ5w43fr
   7963:9790: all year (9930) · scale (7968:10032) · mobile app (9939) · two
   ways (10009) · for HR (7967:10670). UI mock-ups are SVG cards exported from
   Figma (public/cards/perks, scripts/svg-cards.mjs). */

import Image from "next/image";

import VectorCard from "@/app/components/cards/VectorCard";
import AppDeals from "@/app/components/cards/perks/AppDeals";
import PassPicker from "@/app/components/cards/perks/PassPicker";
import PillLink from "@/app/components/common/PillLink";
import { CARD, INNER, SECTION, TRAY } from "@/app/components/showcase/styles";
import StatBand from "@/app/components/showcase/StatBand";
import SectionIntro from "@/app/components/common/SectionIntro";
import VariableCardGrid from "@/app/components/common/VariableCardGrid";
import { appUrl } from "@/app/lib/env-urls";
import winter from "@/public/perks/tiles/season-4.webp";
import fall from "@/public/perks/tiles/season-3.webp";
import summer from "@/public/perks/tiles/season-2.webp";
import spring from "@/public/perks/tiles/season-1.webp";
import team from "@/public/perks/team.webp";

import PhotoTile from "./PhotoTile";

/* ───────── One pass, all year ───────── */
const SEASONS = [
  { image: spring, alt: "A hotel pool framed by trees", moment: "SPRING · A long weekend", offer: "Save per night", where: "A night in an Orlando hotel" },
  { image: summer, alt: "A roller coaster against a blue sky", moment: "SUMMER · The park trip", offer: "$13 off", where: "One-day Dollywood tickets" },
  { image: fall, alt: "Autumn trees seen from a car window", moment: "FALL · The foliage drive", offer: "Up to 35% off", where: "Budget car rental" },
  { image: winter, alt: "Friends eating together at home", moment: "WINTER · Game day at home", offer: "$20 off $100", where: "A first Goldbelly order" },
];

export function PerksYear() {
  return (
    <section className={SECTION}>
      <div className={INNER}>
        <SectionIntro caption="One pass, all year" title="There's always something to use it on" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SEASONS.map((s, i) => (
            <PhotoTile key={s.moment} {...s} delay={i * 90} className="h-[20rem] lg:h-[26.25rem]" sizes="(min-width: 1024px) 19rem, (min-width: 640px) 46vw, 92vw" />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Wherever they are ───────── */
export function PerksScale() {
  return (
    <StatBand
      eyebrow="Wherever they are"
      title="One pass, almost everywhere"
      stats={[
        { value: "1.5M+", label: "places to save" },
        { value: "186", label: "countries" },
        { value: "850K", label: "hotels worldwide" },
      ]}
    />
  );
}

/* ───────── The mobile app ───────── */
const APP_FEATURES = [
  { title: "Deals nearby", body: "The app shows dining, shopping, and entertainment deals close to where they are." },
  { title: "Location alerts", body: "A notification pops up when they're near a participating spot." },
  { title: "App-only offers", body: "Some deals are only available in the app." },
];

export function PerksApp() {
  return (
    <section className={SECTION}>
      <div className={`mx-auto w-full max-w-content ${TRAY}`}>
        <div className={`grid grid-cols-1 items-center gap-2 p-2 lg:grid-cols-2 ${CARD}`}>
          <div className="flex flex-col gap-8 px-4 py-8 md:px-10 lg:px-14 lg:py-14">
            <SectionIntro
              align="left"
              caption="The mobile app"
              title="Deals that show up where they are"
              description="Pass holders can use the My Deals app to find savings wherever they are, at home or on the road."
            />
            <ul data-animation="reveal" className="flex flex-col gap-4">
              {APP_FEATURES.map((f) => (
                <li key={f.title} className="flex gap-3">
                  <span aria-hidden className="flex size-5 shrink-0 items-center justify-center rounded-full bg-perks-check text-[0.8125rem] font-bold leading-none text-accent-lilac">✓</span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-sans text-[1.0625rem] font-semibold leading-5 text-pricing-ink">{f.title}</h3>
                    <p className="font-sans text-[1rem] leading-[1.45] text-swag-grey">{f.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          {/* on phones the graphic is zoomed so the screen stays readable */}
          <div data-animation="reveal" className="overflow-hidden rounded-2xl bg-[#f8f8f8]">
            <div className="max-sm:-mx-[10%]">
              <AppDeals alt="The My Deals app listing deals within 3 miles, with an alert for $20 off an oil change 1.1 miles away" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Two ways to give it ───────── */
function WayCopy({ caption, title, body, cta }: { caption: string; title: string; body: string; cta: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col items-start gap-3 px-4 pb-6 pt-4 md:px-8 md:pb-8 md:pt-6">
      <p className="font-sans text-eyebrow-sm uppercase leading-4 tracking-[0.1rem] text-swag-grey">{caption}</p>
      <h3 className="font-display text-perks-title text-pricing-ink">{title}</h3>
      <p className="font-sans text-body-md text-swag-grey md:text-body-lg">{body}</p>
      <div className="mt-auto pt-3">{cta}</div>
    </div>
  );
}

export function PerksWays() {
  return (
    <section id="passes" className={SECTION}>
      <div className={INNER}>
        <SectionIntro caption="Two ways to give it" title="Buy it for everyone, or let them choose" />
        <div className={`flex flex-col gap-2 md:gap-4 ${TRAY}`}>
          <div className="grid grid-cols-1 gap-2 md:gap-4 lg:grid-cols-2">
            <div data-animation="reveal" className={`card-motion flex flex-col p-2 ${CARD}`}>
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                <div className="card-media absolute inset-0">
                  <Image src={team} alt="Colleagues talking together in an office" fill sizes="(min-width: 1024px) 38rem, 92vw" className="object-cover" />
                </div>
                <div className="absolute bottom-[6%] left-[4%] w-[62%] md:w-[48%]">
                  <VectorCard src="/cards/perks/PassSent.svg" alt="12-month Perk Pass sent to all 240 employees" width={289} height={77} />
                </div>
              </div>
              <WayCopy
                caption="For the whole company"
                title="Give every employee a pass"
                body="Everyone starts the year with the same savings. Book a call, tell us your headcount, and we'll plan it with you."
                cta={<PillLink label="Book a call" href="/book-a-call" />}
              />
            </div>
            <div data-animation="reveal" data-reveal-delay={120} className={`card-motion flex flex-col p-2 ${CARD}`}>
              {/* on phones the picker is zoomed to fill the panel */}
              <div className="card-media relative overflow-hidden rounded-2xl bg-pricing-cell max-sm:aspect-square sm:aspect-[3/2]">
                <div className="absolute top-1/2 w-full -translate-y-1/2 max-sm:-left-1/4 max-sm:w-[150%]">
                  <PassPicker alt="Adding a 12-month Perk Pass at checkout: points are applied first and a card covers the rest" />
                </div>
              </div>
              <WayCopy
                caption="At checkout"
                title="Let people add their own"
                body="Recipients can add a year of Perks at checkout in any Stadium shop where it's on. Leftover points go first, and a card covers the rest."
                cta={<PillLink label="Log in" href={appUrl("/shops/login")} tone="muted" />}
              />
            </div>
          </div>
          <div data-animation="reveal" className={`card-motion flex flex-col items-start gap-6 p-6 md:flex-row md:items-center md:justify-between md:p-8 ${CARD}`}>
            <p className="flex shrink-0 flex-col gap-1">
              <span className="font-sans text-[1rem] font-semibold leading-6 text-pricing-ink">Starting at</span>
              <span className="font-display text-heading-xl text-pricing-ink">$5</span>
              <span className="font-sans text-small text-swag-grey">per person</span>
            </p>
            <div className="flex max-w-[40.5625rem] flex-col items-start gap-4 lg:flex-row lg:items-center lg:gap-8">
              <p className="font-sans text-body-md text-swag-grey md:text-body-lg">Every pass runs a full year. Book a call and we&apos;ll set it up for your team.</p>
              <div className="shrink-0">
                <PillLink label="Book a call" href="/book-a-call" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── For HR ───────── */
const card = (name: string, alt: string) => <VectorCard src={`/cards/perks/${name}.svg`} alt={alt} width={389} height={288} />;

export function PerksHr() {
  return (
    <VariableCardGrid
      caption="For HR"
      captionColor="#16171b"
      title="Nothing extra to run"
      gridColumns={3}
      lively
      items={[
        {
          graphic: card("Platform", "Swag, Recognition, Gifting and Perks all active in one platform"),
          title: "Already part of Stadium",
          description: "Perks lives in the platform you already use, next to your swag, gifts, and recognition.",
        },
        {
          graphic: card("ShopToggles", "Stadium Perks switched on for two shops and off for a swag-only store"),
          title: "Your call, shop by shop",
          description: "Keep Perks on where it fits, and turn it off for any shop where it doesn't.",
        },
        {
          graphic: card("CodeEmail", "A Stadium message saying your Perk Pass is ready, with an Activate now button"),
          title: "Every code sent for you",
          description: "Stadium emails each person their pass. Your team never sends or tracks a code.",
        },
      ]}
    />
  );
}
