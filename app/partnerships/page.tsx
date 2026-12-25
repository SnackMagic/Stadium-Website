import type { Metadata } from "next";

import NumberedCardGrid from "@/app/components/common/NumberedCardGrid";
import TeamHero from "@/app/components/common/TeamHero";
import VariableCardGrid from "@/app/components/common/VariableCardGrid";
import VerticalTestimonials from "@/app/components/common/VerticalTestimonials";
import ImpactPageShell from "@/app/components/impact/ImpactPageShell";
import ChannelPartners from "@/app/components/partnerships/ChannelPartners";
import HeroCollage from "@/app/components/partnerships/HeroCollage";

export const metadata: Metadata = {
  title: "Partnerships | Stadium",
  description: "Partner with us to enrich your offerings and unlock new revenue streams.",
};

/* /partnerships — copy verbatim from the live partnerships page (2026-12-25), on the
   shared page system (no Figma frame exists for this page). The live page has no
   buttons and no closing CTA, so none are added. Its hidden blocks (the "white-labeled
   rewards catalog" band) are not carried over. */
export default function PartnershipsPage() {
  return (
    <ImpactPageShell
      hero={
        <TeamHero
          title="Give your customers better global gifts, rewards, and swag"
          description="Partner with us to enrich your offerings and unlock new revenue streams."
          background="charcoal"
          visual={<HeroCollage />}
          visualLayout="aligned"
          visualMaxWidth="36.25rem"
        />
      }
      closing={null}
    >
      <NumberedCardGrid
        caption="Our expertise"
        title="What We Offer"
        cards={[
          {
            title: "Global Swag Distribution",
            description:
              "Dive into a vast selection of on-demand and pre-purchased branded merchandise available globally. Or, send us swag to store and distribute as your logistics partner.",
          },
          {
            title: "Exclusive Benefits",
            description:
              "Every time you introduce Stadium to a customer, you benefit from a rewarding commission structure and exclusive partner discounts.",
          },
          {
            title: "Global Gifting Catalog",
            description:
              "Browse a diverse selection of gourmet snack boxes, premium swag, wellness products, gift cards, and more. Get unique items for everyone without holding inventory.",
          },
          {
            title: "Seamless Integration",
            description:
              "Embed our expansive catalog directly onto your platform or allow your customer to generate a gift order. We provide flexible integration options to supercharge your operations.",
          },
        ]}
      />

      <VariableCardGrid
        caption="Types of partnerships"
        title="Let’s Work Together"
        media={false}
        gridColumns={3}
        items={[
          {
            title: "Referral Partnership",
            description:
              "Are your products complementary to Stadium? Let's co-market and co-sell our solutions—you'll earn for referrals that convert.",
          },
          {
            title: "Integration Partnership",
            description:
              "Integrate our rewards catalog onto your platform. Leverage our fulfillment expertise for initiatives involving gifts, rewards, recognition, and incentives.",
          },
          {
            title: "Swag Distributor Partnership",
            description:
              "Enhance your offerings with a global gifting catalog and on-demand swag. Inventory management, storage and global fulfillment all available when partnering with us.",
          },
        ]}
      />

      <VerticalTestimonials
        caption="Hear from our partners"
        captionColor="#0e8850"
        title="Testimonials"
        showRating={false}
        items={[
          {
            title: "Jen Treat",
            subtitle: "LMH Experiences | Operations Manager",
            text: "LMH Experiences loves working with Stadium + Snackmagic! Their platform is so easy to use, offers DELICIOUS choices for recipients, and an amazing choice of curated selections as well!",
          },
          {
            title: "From customers at our partner Fringe",
            subtitle: "The Lifestyle Benefits Marketplace",
            text: "The variety is amazing. Because of Stadium, I now have new, healthier favorite snacks!\n----\nIt was good experiencing new kinds of snacks.",
          },
          {
            title: "Perry Katz",
            subtitle: "ThrivePass | Marketplace Manager",
            text: "Our users love to use funds from their employer-funded Lifestyle Spending Accounts on Stadium. Whether our users are looking for pre-curated snack boxes or a custom arrangement of gourmet foods, they get it all.",
          },
        ]}
      />

      <ChannelPartners />
    </ImpactPageShell>
  );
}
