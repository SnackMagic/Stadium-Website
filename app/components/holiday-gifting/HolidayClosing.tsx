/* Closing band — like ImpactClosing: the white → #111111 ramp behind the last
   section and the CTA. The CTA is the shared ClosingCTA's dark panel and
   hairline, with the live page's gift stack beside the copy. */

import Image from "next/image";
import type { ReactNode } from "react";

import gifts from "@/public/holiday-gifting/closing.webp";

const SHOP = "font-sans text-button-primary uppercase text-white underline underline-offset-4 focus-visible:outline-white";

export default function HolidayClosing({ children }: { children: ReactNode }) {
  return (
    <div className="bg-[image:var(--gradient-impact-closing)]">
      {children}
    <section aria-labelledby="holiday-closing-title" className="px-section-x-sm pt-14 md:px-section-x-md md:pt-24 lg:px-section-x-lg lg:pt-40">
      <div className="mx-auto grid w-full max-w-content grid-cols-1 items-end gap-10 overflow-hidden rounded-t-4xl bg-linear-to-b from-black to-[#16171b] px-6 pt-14 md:px-12 lg:grid-cols-2 lg:px-[3.75rem]">
        <div data-animation="reveal" className="flex flex-col items-start gap-6 lg:self-center lg:pb-14">
          <h2 id="holiday-closing-title" className="max-w-[28rem] font-display text-display-sm text-white md:text-display-md">
            Ready to skip the holiday scramble for good?
          </h2>
          <a
            href="/book-a-call"
            className="inline-flex h-button-h items-center justify-center rounded-button bg-white px-button-x font-sans text-button-primary uppercase text-brand-hero transition-all duration-200 hover:bg-grey-100 active:scale-[0.98] focus-visible:outline-white"
          >
            Plan with us
          </a>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-small font-bold text-white">
            For instant sends:
            <a href="https://www.snackmagic.com" className={SHOP}>
              Shop snacks
            </a>
            <a href="https://www.swagmagic.com" className={SHOP}>
              Shop swag
            </a>
          </p>
        </div>
        <Image
          src={gifts}
          alt="A stack of Stadium holiday gifts and branded swag"
          sizes="(min-width:1024px) 32rem, 85vw"
          className="mx-auto h-auto w-full max-w-[32rem]"
        />
      </div>
      <div
        aria-hidden
        className="mx-auto h-[2px] w-[80.5%] max-w-[72.5rem] bg-linear-to-r from-[#171717] via-[#959595] to-[#171717]"
      />
    </section>
    </div>
  );
}
