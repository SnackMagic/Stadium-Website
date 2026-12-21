/* /pricing V2 — `?from_brand=<brand>` theming. Same param, same brands and same co-brand
   pill as the classic page (components/pricing/brand.ts — the single source for the brand
   list, parser and logos). Difference: V2's base is DARK purple, so instead of a lighter tint
   each brand swaps every purple surface for a DARK version of its own colour.
   No param, `stadium` or any unknown value = the default (purple) page. */
import { PRICING_BRAND_THEMES, STADIUM_BRAND_LOGO, type PricingBrand } from "../pricing/brand";
import { MARKUP } from "./markup";

export { parsePricingBrand } from "../pricing/brand";
export type { PricingBrand };

/* CSS custom properties consumed by the `.pv2[data-brand]` rules in pricing-v2.css.
   Each mirrors the default's structure (hero: near-black → dark brand at 104°; estimate
   panel: brand dark → near-black at 160°; --hero: solid near-black for selected states).
   Built from the brand-guideline dark backgrounds (Parsley, Sapphire, Plum/Indigo). */
export const PRICING_V2_DARK: Record<PricingBrand, Record<string, string>> = {
  /* Confetti — dark take on its lilac → blush → periwinkle gradient */
  confetti: {
    "--pv2-hero-bg": "linear-gradient(104.14deg,#1A0629 0%,#5A0B2A 45%,#0A2A5A 86.957%)",
    "--pv2-panel-bg": "linear-gradient(160deg,#7D102E,#2A0A3F 55%,#083467)",
    "--pv2-ink": "#1F0A2E",
    "--pv2-line": "#FF5B77",
  },
  /* Swagmagic — green (Lime → Parsley) */
  swagmagic: {
    "--pv2-hero-bg": "linear-gradient(104.14deg,#061501 0%,#1B4E03 86.957%)",
    "--pv2-panel-bg": "linear-gradient(160deg,#226104,#081A01)",
    "--pv2-ink": "#0A1F03",
    "--pv2-line": "#00C036",
  },
  /* Snackmagic — blue (Morocco → Sapphire) */
  snackmagic: {
    "--pv2-hero-bg": "linear-gradient(104.14deg,#010B18 0%,#062A55 86.957%)",
    "--pv2-panel-bg": "linear-gradient(160deg,#083467,#021226)",
    "--pv2-ink": "#04172E",
    "--pv2-line": "#0B7AFC",
  },
};

/** "Stadium | <Brand>" pill, same look as the classic page, injected above the hero eyebrow. */
function pillHtml(brand: PricingBrand): string {
  const { label, logo } = PRICING_BRAND_THEMES[brand];
  const img = (l: typeof logo) => `<img src="${l.src}" alt="" class="${l.widthClass} ${l.heightClass}">`;
  return `<div class="cobrand" role="img" aria-label="${label}">${img(STADIUM_BRAND_LOGO)}<span aria-hidden="true"></span>${img(logo)}</div>`;
}

const EYEBROW = '<p class="eyebrow">Pricing</p>';

/** The page markup for a brand (shared by the server render and the client reset). */
export function brandMarkup(brand?: PricingBrand): string {
  if (!brand) return MARKUP;
  if (!MARKUP.includes(EYEBROW)) throw new Error("pricing-v2: eyebrow anchor missing");
  return MARKUP.replace(EYEBROW, pillHtml(brand) + EYEBROW);
}
