import type { Metadata } from "next";

import FaqAccordion from "@/app/components/common/FaqAccordion";
import IntegrationDetail from "@/app/components/common/IntegrationDetail";
import WhiteBox from "@/app/components/common/WhiteBox";
import { LINKS } from "@/app/components/impact/shared";
import PerkPass from "@/app/components/perks/PerkPass";
import {
  PerksApp,
  PerksLeak,
  PerksOwners,
  PerksPass,
  PerksPlatform,
  PerksSteps,
  PerksUnlocks,
} from "@/app/components/perks/PerksSections";
import TrustBand from "@/app/components/TrustBand";

/* UNPUBLISHED (not routed: private `_perks` folder, so /ways-to-engage/perks is a 404).
   To publish: git mv app/ways-to-engage/_perks app/ways-to-engage/perks and restore the "Perks" group
   in EngageMenu.tsx COLUMNS (+ its GROUP_WIPE entry). */
export const metadata: Metadata = {
  title: "Stadium Perks — Rewards that keep paying out all year | Stadium",
  description:
    "Stadium Perks turns the points left after a redemption into up to 12 months of savings on travel, dining, theme parks and more. Nothing new for your team to set up.",
};

/* /ways-to-engage/perks — Figma n9SjmDjzB1PeZAYJ5w43fr → 7868:8638 ("Stadium Perks · Final
   page"). Hero visual = animated Remotion scene (PerkPass, frame 96 = Figma 7868:8679);
   brand strip = the shared TrustBand marquee with the Perks logo set; mock-ups are SVG cards. */

const BRAND_LOGOS = [
  {
    src: "/perks/logos/walt-disney-world.svg",
    alt: "Walt Disney World",
    width: 138,
    height: 26,
  },
  {
    src: "/perks/logos/six-flags.svg",
    alt: "Six Flags",
    width: 120,
    height: 34,
  },
  { src: "/perks/logos/seaworld.svg", alt: "SeaWorld", width: 87, height: 44 },
  { src: "/perks/logos/avis.svg", alt: "Avis", width: 72, height: 28 },
  { src: "/perks/logos/target.svg", alt: "Target", width: 32, height: 32 },
  { src: "/perks/logos/ford.svg", alt: "Ford", width: 46, height: 46 },
];

const FAQ = [
  {
    question: "What is Stadium Perks?",
    answer:
      "A pass recipients add at checkout with their leftover points. It unlocks 3, 6 or 12 months of savings on travel, dining, theme parks, shopping and more.",
  },
  {
    question: "Who can add a Perk Pass?",
    answer:
      "Anyone checking out in a Stadium shop where Perks is on. They can use leftover points, their own payment method, or both.",
  },
  {
    question: "What if their points don’t cover a pass?",
    answer: "They put their points toward it and pay the difference.",
  },
  {
    question: "How do recipients activate a pass?",
    answer:
      "Stadium emails a unique code after checkout. They register it to start the pass.",
  },
  {
    question: "When does a pass expire?",
    answer:
      "3, 6 or 12 months after they register the code, not after they buy it.",
  },
  {
    question: "Do admins need to set anything up?",
    answer: "No. Perks is built into checkout.",
  },
  {
    question: "Can we turn Perks off for a shop?",
    answer: "Yes. It can be switched off for any shop.",
  },
  {
    question: "Can a recipient hold two passes?",
    answer: "One active pass per email address at a time.",
  },
  {
    question: "Who provides the deals?",
    answer:
      "Stadium’s discount partner network, covering travel, dining, entertainment, shopping and more.",
  },
  {
    question: "Who do recipients contact for help?",
    answer:
      "Stadium supports the pass and the code. Questions about a specific deal go to the partner’s support team.",
  },
];

export default function PerksPage() {
  return (
    <IntegrationDetail
      hero={{
        eyebrow: "Stadium Perks",
        title: "Rewards that keep paying out all year",
        description:
          "Stadium Perks turns the points left after a redemption into up to 12 months of savings on travel, dining, theme parks and more. Nothing new for your team to set up.",
        primaryCta: { label: "See how Perks works", href: "#how-it-works" },
        secondaryCta: { label: "Talk to sales", href: LINKS.sales },
      }}
      heroVisual={<PerkPass />}
      heroVisualWidth="33.125rem"
      afterHero={
        <div className="min-w-0">
          <TrustBand
            caption="Deals from brands your team knows"
            logos={BRAND_LOGOS}
            logoClassName=""
            stripClassName="h-[3rem]"
            trackAlign="items-center"
          />
        </div>
      }
      closingSections={
        <WhiteBox>
          <FaqAccordion
            flush
            caption="Perks FAQ"
            title="Questions, answered"
            items={FAQ}
          />
        </WhiteBox>
      }
      cta={{
        caption: "Ready when you are",
        title: "Put every point your team earns to work.",
        description:
          "Add Perks to your Stadium shops and give every leftover balance a second life.",
        primary: { label: "Book a demo", href: LINKS.sales },
        secondary: { label: "See Recognition", href: LINKS.recognition },
      }}
    >
      <PerksLeak />
      <PerksPass />
      <PerksSteps />
      <PerksUnlocks />
      <PerksApp />
      <PerksOwners />
      <PerksPlatform />
    </IntegrationDetail>
  );
}
