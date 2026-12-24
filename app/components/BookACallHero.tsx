/* /book-a-call · HERO (Figma n9SjmDjzB1PeZAYJ5w43fr → 3998:4049 "hero").
   Copy left, BookACallForm right in a 5:8 split. The form is the shared
   component in its `expanded` variant; top padding is kept small so most of
   the form is visible on load (/pricing keeps the default form).

   Left column (Figma 3998:4050):
     top     headline 54/1.02/−1.5 → 32 → intro 19/1.52 (w 439) → 32 →
             eyebrow 12 Bold +1 → 32 → 3 check rows (15/1.4, gap 12)
     gap 110 (min — the bottom block pins to the column foot so it lines up
             with the form's bottom edge)
     bottom  rating row (stars 180 · "2700+ Reviews" 14 · G2/Capterra/Google
             40px, gap 24/16) → 40 → HeroLogoWall marquee (inline, h 40) →
             32 → Help Center line 13/1.4 #eee
   At lg the glass panel starts midway between the benefits list and the rating
   row, and the form stretches to the height of the left column.

   Below lg the order is copy → form → rating/marquee, so the form stays near
   the top on phones. */

import Image from "next/image";
import { Check } from "lucide-react";

import BookACallForm from "./BookACallForm";
import { HeroLogoWall } from "./common/HeroLogoWall";

const BENEFITS = [
  "Engage people across 170+ countries",
  "Automate programs with integrations",
  "Manage gifting, swag, recognition, hosted experiences, and more in one place",
];

/* review-site marks — G2 reuses the site's existing /g2-logo.svg; stars,
   Capterra and Google are the Figma vectors (3998:4074 / 4086 / 4087) */
const REVIEW_SITES = [
  { src: "/g2-logo.svg", alt: "G2", width: 40, height: 40 },
  { src: "/book-a-call/review-capterra.svg", alt: "Capterra", width: 39.27, height: 40 },
  { src: "/book-a-call/review-google.svg", alt: "Google", width: 39.15, height: 40 },
];

export default function BookACallHero() {
  return (
    <section
      aria-labelledby="book-a-call-title"
      className="px-section-x-sm pb-12 pt-[5.5rem] md:px-section-x-md md:pb-16 lg:px-section-x-lg lg:pb-[7.5rem] lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-content grid-cols-1 gap-10 md:gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12 xl:gap-x-20 lg:gap-y-0">
        {/* copy */}
        <div className="flex flex-col gap-8 lg:col-start-1 lg:row-start-1">
          <div className="flex flex-col gap-6 lg:gap-8">
            <h1
              id="book-a-call-title"
              data-animation="reveal"
              className="text-balance font-display text-display-sm text-white md:text-display-md lg:text-display-demo"
            >
              Let’s find the right fit for your team
            </h1>
            <p
              data-animation="reveal"
              className="max-w-[27.4375rem] font-sans text-body-lg text-white md:text-body-xl"
            >
              Tell us about your goals and challenges. We’ll show you how Stadium can help.
            </p>
          </div>

          <div data-animation="reveal" className="flex flex-col gap-6 lg:gap-8">
            <p className="font-sans text-eyebrow-sm leading-4 uppercase text-white">
              Talk to sales and learn how to:
            </p>
            <ul className="flex flex-col gap-3 pb-2">
              {BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <Check
                    aria-hidden
                    className="mt-[0.1875rem] size-3.5 shrink-0 text-white"
                    strokeWidth={2}
                  />
                  <span className="font-sans text-feature text-white">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* form — spans both left rows at lg */}
        {/* stretches to the left column's height */}
        <div className="flex flex-col items-center lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:items-stretch">
          <BookACallForm className="lg:flex-1" />
        </div>

        {/* proof — sits a fixed gap under the copy at lg */}
        <div className="min-w-0 lg:col-start-1 lg:row-start-2 lg:mt-24 lg:self-start">
          {/* glass panel at lg (Figma 3998:4028). It starts midway between the
              last benefit and the stars: no `top`, so it keeps its place in
              the flow and is pulled up half that gap; the page wrapper clips
              its foot. Below lg the panel is drawn in page.tsx. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -z-10 -mt-[3.25rem] hidden h-[200rem] rounded-t-[2rem] bg-linear-to-b from-white/20 to-white/0 bg-size-[100%_62rem] bg-no-repeat lg:block"
          />
          <div data-animation="reveal" className="flex flex-col gap-8 lg:gap-0">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Image
                src="/book-a-call/review-stars.svg"
                alt="Rated 5 out of 5 stars"
                width={180}
                height={28}
                className="h-auto w-[9.375rem] md:w-[11.25rem]"
              />
              <p className="font-sans text-body-sm text-white">2700+ Reviews</p>
              <ul className="flex items-center gap-4" aria-label="Review sites">
                {REVIEW_SITES.map((r) => (
                  <li key={r.alt}>
                    <Image
                      src={r.src}
                      alt={r.alt}
                      width={r.width}
                      height={r.height}
                      className="h-9 w-auto md:h-10"
                    />
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:mt-10 lg:max-w-[32.125rem]">
              <HeroLogoWall variant="inline" />
            </div>

            <p className="font-sans text-field text-grey-200 lg:mt-8">
              For technical or product support, please visit our{" "}
              <a
                href="https://intercom.help/bystadium/en-us/"
                className="font-bold underline underline-offset-2 transition-opacity hover:opacity-80 focus-visible:outline-white"
              >
                Help Center
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
