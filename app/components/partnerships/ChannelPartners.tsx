/* /partnerships "Our Channel Partners": centred title, the partner categories as
   static chips (not links on the live page either), then the partner logos in
   full colour on white cells inside the site's grey tray. */

import Image from "next/image";

import SectionIntro from "@/app/components/common/SectionIntro";

const CATEGORIES = [
  "HR Tech",
  "Branding/design platforms",
  "Branding/design agencies",
  "Swag distributors",
  "Marketing affiliates",
  "Colleges & universities",
  "Team building experience providers",
  "Corporate wellness platforms",
  "Event tech",
  "Gamification platforms",
  "Event planning agencies",
];

/* width/height = each file's own viewBox; `className` sets the rendered height so
   the marks carry similar visual weight (stacked marks taller than wordmarks) */
const LOGOS = [
  { file: "thrivepass", name: "ThrivePass", width: 204, height: 24, className: "h-5" },
  { file: "cvent", name: "Cvent", width: 178, height: 50, className: "h-12" },
  { file: "fringe", name: "Fringe", width: 160, height: 45, className: "h-9" },
  { file: "kern-lead", name: "Kern + Lead", width: 640, height: 147, className: "h-8" },
  { file: "meetings-incentives", name: "Meetings & Incentives Worldwide", width: 128, height: 128, className: "h-22" },
  { file: "american-advco", name: "American AdvCo", width: 129, height: 128, className: "h-22" },
  { file: "breakoutiq", name: "BreakoutIQ", width: 154, height: 101, className: "h-18" },
  { file: "amex-gbt", name: "American Express Global Business Travel", width: 209, height: 82, className: "h-18" },
];

export default function ChannelPartners() {
  return (
    <section className="px-section-x-sm md:px-section-x-md lg:px-section-x-lg">
      <div className="mx-auto flex w-full max-w-content flex-col items-center gap-10">
        <SectionIntro title="Our Channel Partners" />

        <ul data-animation="reveal" className="flex max-w-[60rem] flex-wrap justify-center gap-2">
          {CATEGORIES.map((category) => (
            <li
              key={category}
              className="rounded-full bg-pricing-cell px-4 py-2 font-sans text-eyebrow-sm uppercase leading-4 text-pricing-ink"
            >
              {category}
            </li>
          ))}
        </ul>

        <div data-animation="reveal" className="w-full rounded-[2rem] bg-pricing-cell p-4">
          <ul role="list" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {LOGOS.map(({ file, name, width, height, className }) => (
              <li
                key={file}
                className="flex h-32 items-center justify-center rounded-3xl bg-white p-4 shadow-[0px_3px_6px_0px_rgba(0,0,0,0.06)]"
              >
                <Image
                  src={`/partnerships/logos/${file}.svg`}
                  alt={name}
                  width={width}
                  height={height}
                  unoptimized
                  className={`${className} w-auto max-w-full object-contain`}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
