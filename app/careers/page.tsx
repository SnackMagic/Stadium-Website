import type { Metadata } from "next";

import IntegrationDetail from "@/app/components/common/IntegrationDetail";
import NumberedCardGrid from "@/app/components/common/NumberedCardGrid";
import SplitFeature from "@/app/components/common/SplitFeature";
import VariableCardGrid from "@/app/components/common/VariableCardGrid";
import VerticalTestimonials from "@/app/components/common/VerticalTestimonials";
import CountryFlags from "@/app/components/company/CountryFlags";
import EpisodeCarousel from "@/app/components/company/EpisodeCarousel";
import {
  COMPANY_LINKS,
  LIFE_AT_STADIUM,
  SNACKMAGIC_STORY,
  SNACKMAGIC_STORY_COPY,
  VIDEO_SERIES,
} from "@/app/components/company/data";

import renata from "@/public/company/person-renata.webp";
import PhotoVisual from "@/app/components/company/PhotoVisual";
import rushi from "@/public/company/person-rushi.webp";
import sydnie from "@/public/company/person-sydnie.webp";
import team from "@/public/careers/hero-team.webp";

export const metadata: Metadata = {
  title: "Careers — Join our team as we transform recognition | Stadium",
  description:
    "We’re a fully remote team that’s passionate about connection. We value collaboration, transparency, and authenticity!",
};

const JOIN = { label: "Join us", href: COMPANY_LINKS.openings };

/* /careers — copy verbatim from the live bystadium.com/careers (2026-12-21), reskinned
   onto the site's IntegrationDetail system (no Figma frame exists for this page). Values
   and perks use the system's numbered / text cards instead of the legacy icon set.
   Openings link: Workable (same URL as the footer "Careers" link). */
export default function CareersPage() {
  return (
    <IntegrationDetail
      hero={{
        eyebrow: "Careers",
        title: "Join our team as we transform recognition",
        description:
          "We’re a fully remote team that’s passionate about connection. We value collaboration, transparency, and authenticity! Come join us as we power relationships with gifting!",
        primaryCta: { label: "See all openings", href: COMPANY_LINKS.openings },
      }}
      heroVisual={<PhotoVisual image={team} alt="The Stadium team together in the warehouse" priority />}
      heroVisualWidth="36.25rem"
      cta={{
        title: "Come join a robust and distributed team",
        description: "We’re a fully remote team that’s passionate about connection.",
        primary: { label: "See all openings", href: COMPANY_LINKS.openings },
      }}
    >
      <NumberedCardGrid
        caption="Our team"
        title="Values we live by"
        cards={[
          {
            title: "Be a Problem Solver",
            description:
              "When there’s a cow in a ditch, we get it out–fast. Then we figure out how the cow got there in the first place. Then we decide what to do so the cow never gets into the ditch again. Because nobody likes a cow in a ditch.",
          },
          {
            title: "Welcome Change",
            description:
              "We aren’t afraid of change. In fact, it’s built into our business model. We’re nimble and malleable. If we wake up tomorrow and the world is different, we'll simply adapt. (See 2020 for proof).",
          },
          {
            title: "Take Initiative",
            description: "If something should be better, make it better. If something is important, make it happen.",
          },
          {
            title: "Team First",
            description:
              "We work as one team with zero ego. No one is above any task, and we value every voice. We recognize we can always be better, so we admit our mistakes, learn from each other, and grow together. We stay humble, work hard, and win as a team.",
          },
        ]}
      />

      <EpisodeCarousel id="life" caption="Our culture" title="Life at Stadium" items={LIFE_AT_STADIUM} />

      <SplitFeature
        caption="A world of opportunities"
        title="Find us all over the globe"
        description="Come join a robust and distributed team that spans the entire globe."
        cta={JOIN}
        graphic={<CountryFlags />}
      />

      <VariableCardGrid
        caption="Perks & benefits"
        title="Perks & Benefits"
        media={false}
        gridColumns={3}
        cta={JOIN}
        items={[
          { title: "Remote First", description: "Work from wherever you feel is best." },
          { title: "Flexible Time Off", description: "Everyone needs a rest from the grind." },
          { title: "Medical Insurance", description: "75% contribution for health, dental, and vision insurance." },
          { title: "Parental Leave", description: "Spend quality time with the newest member of your fam." },
          { title: "401k", description: "Up to 6% match with no vesting schedule." },
          { title: "Endless Fun", description: "Free snacks and swag with virtual and in-person events." },
        ]}
      />

      <VerticalTestimonials
        caption="Our culture"
        captionColor="#0e8850"
        title="Work with us & be yourself"
        showRating={false}
        items={[
          {
            image: rushi,
            title: "Rushi",
            subtitle: "Work & Play Curation",
            text: "I love working at Stadium because we hire people from all corners of the world. One great benefit of this is getting to learn about new people and cultures, and alongside that, being exposed to new outlooks and ways of thinking. Truly amazing 😉",
          },
          {
            image: sydnie,
            title: "Sydnie",
            subtitle: "Warehouse Operations",
            text: "Stadium is family from the beginning when it was a startup doing food delivery in NYC. It’s great to be a part of its growth, becoming the only services of its type in NYC and the US. To reinvent itself again, starting from the basement on 27th street to what it is today.",
          },
          {
            image: renata,
            title: "Renata",
            subtitle: "Sales",
            text: "I love the fact we have people all over the world. It's amazing to have a meeting with people from different countries and backgrounds, I'm able to learn so much! The culture at Stadium is just like the products we have: enthusiastic, fun, and easygoing.",
          },
        ]}
      />

      <EpisodeCarousel
        id="series"
        caption="Life at Stadium"
        title="The future of work"
        description="Watch our employees live out the future of work every day! In this 14-part series, we discuss culture, values, and more."
        cta={{ label: "Watch video series", href: COMPANY_LINKS.videoSeries }}
        items={VIDEO_SERIES}
      />

      <EpisodeCarousel id="story" {...SNACKMAGIC_STORY_COPY} items={SNACKMAGIC_STORY} />
    </IntegrationDetail>
  );
}
