import Image from "next/image";

import PageClose from "./PageClose";
import SiteHeader from "./SiteHeader";
import illustration from "@/public/thank-you/call-booked.png";
import { appUrl } from "@/app/lib/env-urls";

/* The page shown after the scheduling calendar: /thank-you (booked) and
   /call-not-booked (closed without picking a time). Same layout on both —
   recreated from the live site (measured at 1440; no Figma frame).

   Live desktop stack (white page, centred 960 row):
     illustration 300×270  ·  gap 160  ·  copy column 500
       eyebrow  12 Bold +1px, accent
       → 15 → heading 32/40 Satoshi Bold, grey-700
       → 11 → body 18/28 +0.25, grey-700
       → 27 → GET STARTED pill 40h, grey-700 fill, grey-100 label
   ~165 above / below the row. Below lg it stacks centred, image first. */

type Props = {
  eyebrow: string;
  eyebrowClassName: string;
  title: string;
  body: string;
  /* sits between the body and the button */
  children?: React.ReactNode;
};

export default function PostBooking({ eyebrow, eyebrowClassName, title, body, children }: Props) {
  return (
    <>
      <SiteHeader lightHero />
      <main
        id="main"
        tabIndex={-1}
        className="flex flex-1 flex-col overflow-x-clip bg-white outline-none"
      >
        <section
          aria-labelledby="post-booking-title"
          className="px-section-x-sm pb-16 pt-28 md:px-section-x-md md:pb-24 md:pt-36 lg:px-section-x-lg lg:pb-40 lg:pt-56"
        >
          <div className="mx-auto flex w-full max-w-[60rem] flex-col items-center gap-10 text-center md:gap-12 lg:flex-row lg:items-start lg:gap-40 lg:text-left">
            <Image
              src={illustration}
              alt="Illustration of three smiling people on a video call"
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 768px) 18.75rem, 15rem"
              quality={90}
              className="h-auto w-60 shrink-0 md:w-[18.75rem]"
            />

            <div className="flex max-w-[31.25rem] flex-col items-center lg:items-start">
              <p
                data-animation="reveal"
                className={`font-sans text-eyebrow-sm leading-4 uppercase ${eyebrowClassName}`}
              >
                {eyebrow}
              </p>
              <h1
                id="post-booking-title"
                data-animation="reveal"
                className="mt-4 text-balance font-display text-heading-md text-grey-700"
              >
                {title}
              </h1>
              <p
                data-animation="reveal"
                className="mt-3 font-sans text-body-md tracking-[0.015625rem] text-grey-700 md:text-body-lg"
              >
                {body}
              </p>
              {children}
              <a
                href={appUrl("/dashboard")}
                data-animation="reveal"
                className="mt-7 inline-flex h-button-h items-center justify-center rounded-button bg-grey-700 px-button-x font-sans text-button-primary uppercase text-grey-100 transition-all duration-200 hover:bg-grey-800 active:scale-[0.98]"
              >
                <span className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both]">
                  Get started
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <PageClose />
    </>
  );
}
