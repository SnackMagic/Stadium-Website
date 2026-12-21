/* Page frame shared by /impact and every /impact/<team> page: transparent
   SiteHeader over the dark TeamHero, then the content sections on Figma's
   uniform 160 desktop rhythm (64 / 96 / 160), then the closing band
   (case studies or proof + CTA on the closing gradient) and the footer. */

import type { ReactNode } from "react";

import PageClose from "../PageClose";
import SiteHeader from "../SiteHeader";

export default function ImpactPageShell({
  hero,
  afterHero,
  children,
  closing,
}: {
  hero: ReactNode;
  /* band between the hero and the 160-rhythm sections (e.g. the TrustBand logo strip, as on the home page) */
  afterHero?: ReactNode;
  children: ReactNode;
  closing: ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex flex-1 flex-col overflow-x-clip bg-white outline-none">
        {hero}
        {afterHero}
        <div
          className={`grid grid-cols-[minmax(0,1fr)] gap-16 md:gap-24 lg:gap-40 ${
            afterHero ? "pb-16 pt-6 md:pb-24 md:pt-10 lg:pb-40 lg:pt-16" : "py-16 md:py-24 lg:py-40"
          }`}
        >
          {children}
        </div>
        {closing}
      </main>
      <PageClose />
    </>
  );
}

/* Figma "divider" (e.g. 3998:9339): a hairline across the content box.
   `thick`: /the-proof's 4px #f2f2f2 rule (3815:4634). */
export function TeamDivider({ thick = false }: { thick?: boolean }) {
  return (
    <div aria-hidden className="px-section-x-sm md:px-section-x-md lg:px-section-x-lg">
      <div
        className={`mx-auto w-full max-w-content ${thick ? "h-1 bg-pricing-cell" : "h-px bg-[#e0e0e0]"}`}
      />
    </div>
  );
}
