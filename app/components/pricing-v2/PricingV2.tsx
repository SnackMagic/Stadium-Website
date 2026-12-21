import type { CSSProperties } from "react";

import { brandMarkup, PRICING_V2_DARK, type PricingBrand } from "./brand";
import PricingV2Script from "./PricingV2Script";
import "./pricing-v2.css";

/* /pricing V2 — the CEO's "January version: Stadium pricing" artifact, ported 1:1
   (everything between its header and footer). Markup / CSS / calculator script are
   verbatim copies (markup.ts, pricing-v2.css, script.ts), not token-based re-authoring,
   so the page stays an exact replica. Rendered on the server (not hydrated); the
   script is run by PricingV2Script on the client.
   `brand` (from `?from_brand=`) adds the co-brand pill and the brand's dark palette — brand.ts. */
export default function PricingV2({ brand }: { brand?: PricingBrand }) {
  return (
    <>
      <div
        id="pv2"
        className="pv2"
        data-brand={brand}
        style={brand && (PRICING_V2_DARK[brand] as CSSProperties)}
        dangerouslySetInnerHTML={{ __html: brandMarkup(brand) }}
      />
      <PricingV2Script brand={brand} />
    </>
  );
}
