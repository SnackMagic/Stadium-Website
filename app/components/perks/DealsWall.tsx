"use client";

/* /perks "The deals" — Figma 7963:9861 + one listing per category (7963:10295).
   Chips swap the grid; `#<category>` deep-links a chip. Every panel is in the
   HTML; hidden ones never load their lazy photos. Below md the grid starts at 8
   cards with a "Show all" button. */

import Image from "next/image";
import { useRef, useState } from "react";

import SectionIntro from "@/app/components/common/SectionIntro";
import PillLink from "@/app/components/common/PillLink";
import { useHashTabs } from "@/hooks/useHashTabs";

import { ALL_DEALS, CATEGORIES, type DealCategory } from "./deals";
import { useSlideImages } from "@/hooks/useSlideImages";

const TABS: DealCategory[] = [{ id: "all-deals", label: "All deals", deals: ALL_DEALS }, ...CATEGORIES];
const MOBILE_COUNT = 8;

export default function DealsWall() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const { loading } = useSlideImages();
  const sectionRef = useRef<HTMLElement>(null);

  const show = (index: number) => {
    setActive(index);
    setExpanded(false);
  };
  const { writeHash } = useHashTabs({ ids: TABS.map((t) => t.id), select: show, sectionRef });
  const select = (index: number) => {
    if (index === active) return;
    show(index);
    writeHash(index);
  };

  return (
    <section ref={sectionRef} id="deals" className="scroll-mt-24 px-section-x-sm md:px-section-x-md lg:px-section-x-lg">
      <div className="mx-auto flex w-full max-w-content flex-col gap-8 lg:gap-12">
        <SectionIntro caption="The deals" title="A deal for almost everything they do" description="A hand-picked look at what one pass unlocks, all year." />

        <ul aria-label="Deal categories" className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:justify-center md:px-0 lg:gap-1.5 [&::-webkit-scrollbar]:hidden">
          {TABS.map((tab, i) => (
            <li key={tab.id} className="shrink-0">
              <button
                type="button"
                aria-pressed={i === active}
                aria-controls={`deals-${tab.id}`}
                onClick={() => select(i)}
                className={`cursor-pointer whitespace-nowrap rounded-full px-[0.9375rem] py-2 font-sans text-label transition-colors duration-200 ${
                  i === active ? "bg-ink text-white" : "bg-pricing-cell text-pricing-ink hover:bg-[#e8e9ed]"
                }`}
              >
                {tab.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-4">
          {TABS.map((tab, i) => (
            <div key={tab.id} id={`deals-${tab.id}`} hidden={i !== active} className="teams-panel-in rounded-3xl bg-pricing-cell p-2 md:rounded-[2rem] md:p-4">
              <ul aria-label={`${tab.label} deals`} className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
                {tab.deals.map((deal, n) => (
                  <li
                    /* className stays constant: React rewriting it would drop .is-revealed */
                    key={deal.brand}
                    data-animation="reveal"
                    data-reveal-delay={(n % 4) * 70}
                    data-extra={n >= MOBILE_COUNT && !expanded ? "" : undefined}
                    className="card-motion flex min-w-0 flex-col rounded-2xl bg-white p-1.5 max-md:data-extra:hidden md:rounded-3xl md:p-2"
                  >
                    <div className="card-media relative aspect-[284/176] overflow-hidden rounded-xl md:rounded-2xl">
                      <Image src={deal.image} alt="" fill loading={loading(i === 0 && n < 6)} fetchPriority="low" sizes="(min-width: 1024px) 19rem, (min-width: 768px) 30vw, 46vw" className="object-cover" />
                    </div>
                    <div className="flex flex-col gap-2 px-2 pt-3 pb-3 md:px-4 md:pt-4">
                      <h3 className="font-display text-[1.0625rem] font-bold leading-[1.375rem] text-pricing-ink md:text-pass-title md:leading-[1.875rem]">{deal.brand}</h3>
                      <div className="flex flex-col gap-1">
                        <p className="font-sans text-small font-semibold text-pricing-muted md:text-[1rem] md:leading-6">{deal.offer}</p>
                        <p className="font-sans text-[0.75rem] leading-[1.125rem] text-canvas-muted md:text-small">{deal.detail}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {!expanded && TABS[active].deals.length > MOBILE_COUNT && (
            <button type="button" onClick={() => setExpanded(true)} className="h-button-h cursor-pointer self-center rounded-full bg-pricing-cell px-6 font-sans text-button-primary uppercase text-pricing-ink md:hidden">
              Show all {TABS[active].deals.length} deals
            </button>
          )}
        </div>

        <div className="flex flex-col items-start gap-6 rounded-[2rem] bg-ink p-6 md:flex-row md:items-center md:justify-between md:gap-10 md:p-10">
          <div className="flex flex-col gap-2">
            <h3 className="font-display text-perks-title text-white">See what your team could save</h3>
            <p className="font-sans text-[1rem] leading-6 text-white">
              Book a call and we&apos;ll walk you through the deals that fit your people and where they live.
            </p>
          </div>
          <PillLink label="Book a call" href="/book-a-call" tone="light" />
        </div>

        <p className="-mt-2 text-center font-sans text-small text-swag-grey lg:-mt-6">
          Example offers, checked December 24, 2026. Terms and exclusions apply. Offers change and vary by partner, location, and date.
        </p>
      </div>
    </section>
  );
}
