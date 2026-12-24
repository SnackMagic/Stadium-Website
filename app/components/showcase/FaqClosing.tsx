/* Page close for the product-line pages: FAQ (with its FAQPage JSON-LD and the
   links under it) on the white sheet, then the dark CTA and footer. */

import type { ComponentProps } from "react";

import FaqAccordion, { type FaqItem } from "@/app/components/common/FaqAccordion";
import ImpactClosing from "@/app/components/common/ImpactClosing";
import WhiteBox from "@/app/components/common/WhiteBox";
import { externalLinkProps } from "@/app/lib/links";

export const HELP_CENTER_LINK = { label: "More questions? Visit the help center", href: "https://help.bystadium.com/hc/en-us" };

export default function FaqClosing({
  caption,
  faq,
  links,
  cta,
}: {
  caption: string;
  faq: FaqItem[];
  links: { label: string; href: string }[];
  cta: ComponentProps<typeof ImpactClosing>["cta"];
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
  return (
    <ImpactClosing cta={cta}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <WhiteBox>
        <FaqAccordion
          flush
          caption={caption}
          title="Questions, answered"
          items={faq}
          footer={
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-center">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} {...externalLinkProps(l.href)} className="font-sans text-small font-semibold text-pricing-ink underline underline-offset-4 hover:opacity-70">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          }
        />
      </WhiteBox>
    </ImpactClosing>
  );
}
