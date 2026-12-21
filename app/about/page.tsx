import type { Metadata } from "next";

import CalloutCard from "@/app/components/common/CalloutCard";
import IntegrationDetail from "@/app/components/common/IntegrationDetail";
import NumberedCardGrid from "@/app/components/common/NumberedCardGrid";
import SplitFeature from "@/app/components/common/SplitFeature";
import BrandCards from "@/app/components/company/BrandCards";
import EpisodeCarousel from "@/app/components/company/EpisodeCarousel";
import PhotoVisual from "@/app/components/company/PhotoVisual";
import {
  COMPANY_LINKS,
  LIFE_AT_STADIUM,
  SNACKMAGIC_STORY,
  SNACKMAGIC_STORY_COPY,
  VIDEO_SERIES,
} from "@/app/components/company/data";
import { LINKS } from "@/app/components/impact/shared";

import fulfillment from "@/public/infra-operations.jpg";
import team from "@/public/map-faces.jpg";

export const metadata: Metadata = {
  title: "About Stadium — The top destination for recognition, swag, and gifting | Stadium",
  description:
    "We’re a single platform to power your global recognition programs with premium swag, snack boxes, and gifts.",
};

/* /about — copy verbatim from the live bystadium.com/about (2026-12-21), reskinned onto
   the site's IntegrationDetail system (no Figma frame exists for this page). Brand cards
   use the colour brand logos (as on /pricing) instead of the legacy illustrations; Confetti added as
   the fourth brand. Shared episode / life copy: components/company/data.ts. */
export default function AboutPage() {
  return (
    <IntegrationDetail
      hero={{
        eyebrow: "Powered by Stadium",
        title: "The top destination for recognition, swag, and gifting",
        description:
          "We’re a single platform to power your global recognition programs with premium swag, snack boxes, and gifts.",
        primaryCta: { label: "Talk to sales", href: LINKS.sales },
        secondaryCta: { label: "Go to careers", href: COMPANY_LINKS.careers },
      }}
      heroVisual={<PhotoVisual image={team} alt="A large, diverse group of colleagues smiling together" priority />}
      heroVisualWidth="36.25rem"
      closingSections={
        <CalloutCard
          caption="Our culture"
          title="Powered by our fully remote team"
          description="We’re a fully remote team that’s passionate about connection."
          cta={{ label: "Go to careers", href: COMPANY_LINKS.careers }}
          image={team}
          imageAlt="A large, diverse group of colleagues smiling together"
        />
      }
      cta={{
        title: "Ready to get started?",
        description: "One powerful platform for all your engagement needs.",
        primary: { label: "Talk to sales", href: LINKS.sales },
        secondary: { label: "Browse the catalog", href: "/catalog" },
      }}
    >
      <BrandCards
        caption="Our brands"
        title="With one Stadium account, you’ll have access to all of our brands"
        description="Our transparent pricing gives you the flexibility you need with no surprises."
        brands={[
          {
            name: "Stadium",
            logo: { src: "/pricing/brands/stadium.svg", width: 91, height: 22 },
            description:
              "Power your global recognition programs with premium swag, snack boxes, and gifts—all fulfilled locally in 170+ countries.",
            href: "https://www.bystadium.com",
          },
          {
            name: "Swagmagic",
            logo: { src: "/pricing/brands/swagmagic.svg", width: 122, height: 24 },
            description: "Make, give, and sell branded merch.",
            href: "https://www.swagmagic.com/",
          },
          {
            name: "Snackmagic",
            logo: { src: "/pricing/brands/snackmagic.svg", width: 132, height: 25 },
            description: "Treat anyone, anywhere, with our customizable snack box solution.",
            href: "https://www.snackmagic.com",
          },
          {
            name: "Confetti",
            logo: { src: "/pricing/brands/confetti.svg", width: 90, height: 22 },
            /* NEW (not on the live page) — draft copy, pending sign-off */
            description: "Bring your team together with unforgettable hosted experiences, virtual and in person.",
            href: "https://www.withconfetti.com",
          },
        ]}
      />

      <NumberedCardGrid
        caption="Brand pillars"
        title="Why Us"
        cards={[
          { title: "Scalable", description: "Whether you’re gifting to 1 or 1,000+, our platform is designed for scale." },
          { title: "Customizable", description: "Get creative and impactful with your gifting! We offer full customization." },
          { title: "Power of Choice", description: "We let recipients choose their gifts, guaranteeing the perfect gift every time." },
        ]}
      />

      <SplitFeature
        caption="Fully global"
        title="Local fulfillment in 170+ countries"
        description="Whether they’re near or miles away, we don’t let distance get in the way of gifting."
        graphic={<PhotoVisual image={fulfillment} alt="Stadium boxes moving along a conveyor in a fulfillment center" />}
      />

      <EpisodeCarousel id="life" caption="Future of work" title="Life at Stadium" items={LIFE_AT_STADIUM} />

      <EpisodeCarousel
        id="series"
        caption="Remote Work Life"
        title="Our Working Model"
        description="Watch our employees live out the future of work every day! In this 13-part series, we discuss culture, values, and more."
        cta={{ label: "Watch video series", href: COMPANY_LINKS.videoSeries }}
        items={VIDEO_SERIES}
      />

      <EpisodeCarousel id="story" {...SNACKMAGIC_STORY_COPY} items={SNACKMAGIC_STORY} />
    </IntegrationDetail>
  );
}
