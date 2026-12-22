import type { Metadata } from "next";

import PageClose from "../components/PageClose";
import { parsePricingBrand } from "../components/pricing-v2/brand";
import PricingV2 from "../components/pricing-v2/PricingV2";
import SiteHeader from "../components/SiteHeader";

export const metadata: Metadata = {
  title: "Pricing — One annual price. Free shipping. | Stadium",
  description:
    "Enter your employee count and see exactly what each Stadium pass costs. One annual license, free shipping on every order, no surprise fees and cash back on committed spend.",
};

/* PARKED (not routed: the leading underscore makes this a private folder). V2 = the CEO's January
   pricing page (components/pricing-v2). To publish it again, move this file to app/pricing/page.tsx.
   `?from_brand=confetti|swagmagic|snackmagic` = co-brand pill + the brand's dark palette
   (pricing-v2/brand.ts). Reading searchParams makes the route dynamic (no theme flash). */
export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const brand = parsePricingBrand((await searchParams).from_brand);

  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex flex-1 flex-col overflow-x-clip bg-white outline-none">
        <PricingV2 brand={brand} />
      </main>
      <PageClose />
    </>
  );
}
