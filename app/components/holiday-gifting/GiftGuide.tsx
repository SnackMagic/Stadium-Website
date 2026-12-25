/* "Gift boldly this season" — the product flat-lay band, then the dark indigo
   panel with the 2026 Holiday Gift Guide form. The id matches the live page's
   anchor, so existing campaign links keep landing on the form. */

import Image from "next/image";

import band from "@/public/holiday-gifting/guide-band.webp";
import bandMobile from "@/public/holiday-gifting/guide-band-mobile.webp";

import GuideForm from "./GuideForm";

const REPORT_URL = "https://go.bystadium.com/hubfs/2026%20Holiday%20Gifting%20Report.pdf";

export default function GiftGuide() {
  return (
    <section
      id="download-holiday-gifting-guide-2026"
      aria-labelledby="gift-guide-title"
      className="scroll-mt-20 px-section-x-sm md:px-section-x-md lg:px-section-x-lg"
    >
      <div className="mx-auto w-full max-w-content overflow-hidden rounded-[2rem] bg-brand-indigo">
        <Image src={bandMobile} alt="" sizes="92vw" className="h-auto max-h-[20rem] w-full object-cover md:hidden" />
        <Image src={band} alt="" sizes="(min-width:1024px) 75rem, 92vw" className="hidden h-auto w-full md:block" />
        <div className="grid grid-cols-1 items-center gap-10 px-6 py-12 md:px-12 lg:grid-cols-[minmax(0,1fr)_28rem] lg:gap-20 lg:px-16 lg:py-20">
          <div data-animation="reveal" className="flex flex-col gap-5 text-white">
            <h2 id="gift-guide-title" className="font-display text-display-sm md:text-display-md">
              Gift boldly this season
            </h2>
            <p className="max-w-[30rem] font-sans text-body-lg">
              The picks your team and clients actually want. Everything you need to run your holiday season.
            </p>
            <p className="pt-4 font-sans text-small text-white/80">
              Want holiday gifting data?
              <br />
              Explore last year’s trends and insights in our{" "}
              <a
                href={REPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-white underline underline-offset-2 focus-visible:outline-white"
              >
                Holiday Report
              </a>
            </p>
          </div>
          <div data-animation="reveal" className="flex flex-col gap-5 rounded-3xl bg-white p-6 md:p-8">
            <div className="flex flex-col gap-2">
              <h3 className="font-display text-[1.5625rem] leading-[1.04] text-pricing-ink">
                2026 Holiday Gift Guide
              </h3>
              <p className="font-sans text-[0.9375rem] leading-[1.5] text-[#6b6c71]">
                Our top holiday picks across gifts, swag, snacks, recognition, and experiences.
              </p>
            </div>
            <GuideForm />
          </div>
        </div>
      </div>
    </section>
  );
}
