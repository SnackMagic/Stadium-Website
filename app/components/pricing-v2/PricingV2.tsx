import { MARKUP } from "./markup";
import PricingV2Script from "./PricingV2Script";
import "./pricing-v2.css";

/* /pricing V2 — the CEO's "January version: Stadium pricing" artifact, ported 1:1
   (everything between its header and footer). Markup / CSS / calculator script are
   verbatim copies (markup.ts, pricing-v2.css, script.ts), not token-based re-authoring,
   so the page stays an exact replica. Rendered on the server (not hydrated); the
   script is run by PricingV2Script on the client. */
export default function PricingV2() {
  return (
    <>
      <div id="pv2" className="pv2" dangerouslySetInnerHTML={{ __html: MARKUP }} />
      <PricingV2Script />
    </>
  );
}
