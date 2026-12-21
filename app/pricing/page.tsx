import type { Metadata } from "next";

import PageClose from "../components/PageClose";
import PricingV2 from "../components/pricing-v2/PricingV2";
import SiteHeader from "../components/SiteHeader";

export const metadata: Metadata = {
  title: "Pricing — One annual price. Free shipping. | Stadium",
  description:
    "Enter your employee count and see exactly what each Stadium pass costs. One annual license, free shipping on every order, no surprise fees and cash back on committed spend.",
};

/* /pricing — V2, the CEO's January pricing page (components/pricing-v2).
   The previous page is kept as a backup at /pricing-classic (app/pricing-classic). */
export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex flex-1 flex-col overflow-x-clip bg-white outline-none">
        <PricingV2 />
      </main>
      <PageClose />
    </>
  );
}
