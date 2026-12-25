import type { Metadata } from "next";
import Image from "next/image";

import ImageShowcase from "@/app/components/common/ImageShowcase";
import TeamHero from "@/app/components/common/TeamHero";
import VariableCardGrid from "@/app/components/common/VariableCardGrid";
import { BRANDS } from "@/app/components/common/customerBrands";
import CatalogStrip from "@/app/components/holiday-gifting/CatalogStrip";
import GiftGuide from "@/app/components/holiday-gifting/GiftGuide";
import GiftingRoutes from "@/app/components/holiday-gifting/GiftingRoutes";
import GiveBack from "@/app/components/holiday-gifting/GiveBack";
import HolidayClosing from "@/app/components/holiday-gifting/HolidayClosing";
import HolidayComparison from "@/app/components/holiday-gifting/HolidayComparison";
import StrategyCall from "@/app/components/holiday-gifting/StrategyCall";
import ImpactPageShell from "@/app/components/impact/ImpactPageShell";
import TrustBand from "@/app/components/TrustBand";
import { blogUrl } from "@/app/lib/env-urls";

import hero from "@/public/holiday-gifting/hero.webp";
import experiences from "@/public/holiday-gifting/experiences.webp";
import storeCreate from "@/public/holiday-gifting/store-create.webp";
import storeChoose from "@/public/holiday-gifting/store-choose.webp";
import storeDeliver from "@/public/holiday-gifting/store-deliver.webp";
import blogCorporate from "@/public/holiday-gifting/blog-corporate.webp";
import blogChristmas from "@/public/holiday-gifting/blog-christmas.webp";
import blogHalloween from "@/public/holiday-gifting/blog-halloween.webp";

export const metadata: Metadata = {
  alternates: { canonical: "/holiday-gifting" },
  title: "Holiday Gifting | Stadium",
  description:
    "Stadium manages fulfillment and shipping worldwide, with the platform and infrastructure to run your entire holiday program.",
};

const LOGOS = [
  { src: "/logos/solved.svg", alt: "isolved", width: 77, height: 20 },
  { src: "/logos/microsoft.svg", alt: "Microsoft", width: 90, height: 24 },
  { src: "/trust-netflix.svg", alt: "Netflix", width: 89, height: 24 },
  { src: "/trust-pinterest.svg", alt: "Pinterest", width: 95, height: 24 },
  { src: "/logos/western-union.svg", alt: "Western Union", width: 87, height: 25 },
  { src: "/trust-accenture.svg", alt: "Accenture", width: 99, height: 26 },
  { src: "/logos/amazon.svg", alt: "Amazon", width: 75, height: 30 },
  { src: "/logos/figma.svg", alt: "Figma", width: 91, height: 24 },
];

const CASES = [
  {
    brand: BRANDS.constructconnect,
    name: "ConstructConnect",
    result: "850+ Recipients Gifted",
    quote: "“Letting employees choose what they actually want made it something people genuinely look forward to.”",
  },
  {
    brand: BRANDS.kentro,
    name: "Kentro",
    result: "67% Faster Gifting",
    quote: "“On-demand is the best feature—it doesn’t lock us into inventory we don’t need or can’t use.”",
  },
  {
    brand: BRANDS.workato,
    name: "Workato",
    result: "25+ Countries",
    quote: "“Before Stadium, including all global employees felt impossible. Now we reach the entire company.”",
  },
];

/* /holiday-gifting — copy verbatim from the live holiday gifting page
   (2026-12-25), on the shared page system (no Figma frame exists for it). The
   live page's placeholder "Tab 1/2/3" strip is not carried over. */
export default function HolidayGiftingPage() {
  return (
    <ImpactPageShell
      hero={
        <TeamHero
          eyebrow="Built for holiday gifting at scale"
          title="Holiday Gifting, Handled."
          description="Stadium manages fulfillment and shipping worldwide, with the platform and infrastructure to run your entire holiday program."
          primaryCta={{ label: "Plan with us", href: "/book-a-call" }}
          visual={
            <Image
              src={hero}
              alt="Holiday gifts and branded swag spilling out of a ribboned Stadium box"
              loading="eager"
              sizes="(min-width:1024px) 45rem, 92vw"
              className="h-auto w-full"
            />
          }
        />
      }
      afterHero={<TrustBand caption="Trusted by thousands of teams gifting in 170+ countries" logos={LOGOS} />}
      closing={
        <HolidayClosing>
          <VariableCardGrid
            background="transparent"
            title="Skip the trial and error"
            description="Get ahead with gift ideas, planning playbooks, and the deadlines that matter most."
            gridColumns={3}
            imageFit="cover"
            items={[
              {
                image: blogCorporate,
                imageAlt: "",
                title: "Branded Corporate Holiday Gifts for Employees with Global Delivery",
                href: blogUrl("/blog/corporate-holiday-gifts"),
                hrefLabel: "Click here",
              },
              {
                image: blogChristmas,
                imageAlt: "",
                title: "Best Christmas Gifts for Employees in 2026 | Bulk, Budget and Personalized Ideas",
                href: blogUrl("/blog/christmas-gifts-for-employees"),
                hrefLabel: "Click here",
              },
              {
                image: blogHalloween,
                imageAlt: "",
                title: "Halloween Gift Ideas for Employees and Clients",
                href: blogUrl("/blog/halloween-appreciation-for-employees"),
                hrefLabel: "Click here",
              },
            ]}
          />
        </HolidayClosing>
      }
    >
      <VariableCardGrid
        caption="Why teams choose Stadium"
        captionColor="#8d12e7"
        title="Gifting without the operational drag"
        description="Budget approvals, address chasing, vendor wrangling–it adds up fast. Stadium handles all the details."
        media={false}
        gridColumns={3}
        items={[
          {
            title: "Gift Teams Globally",
            description:
              "Wherever your team celebrates, gifts arrive right at their door. Domestic or international, delivery is covered.",
            eyebrow: "Recipients enter their own addresses",
          },
          {
            title: "Everything In One Place",
            description:
              "Track budgets, approvals, and delivery in one platform. No missed orders, no surprise invoices.",
            eyebrow: "One login, every order tracked",
          },
          {
            title: "No More Guessing",
            description: "Recipients choose from 25,000+ options. They get what they want, you stay on budget.",
            eyebrow: "Gift choice, handled",
          },
        ]}
      />

      <GiftingRoutes />

      <ImageShowcase
        caption="Confetti · Hosted experiences"
        title="Bring the whole team together"
        description="From trivia showdowns to cooking classes, get teams laughing, playing, and connecting with 350+ hosted experiences."
        cta={{ label: "Explore experiences", href: "https://hubs.li/Q04xpZGb0" }}
        ctaBelow
        image={experiences}
        imageAlt="Holiday experiences: Holiday Coworker Clash, Winter Painting, Holiday Traitorous Trivia, Holiday Escape Quest and Holidays Around The World"
        framed
      />

      <GiftGuide />

      <VariableCardGrid
        caption="Stadium Shops"
        captionColor="#8d12e7"
        title="A holiday store, built for your brand"
        description="Your recipients get the fun of holiday shopping. You get none of the logistics."
        gridColumns={3}
        items={[
          {
            image: storeCreate,
            imageAlt: "A branded holiday shop with featured picks",
            eyebrow: "1",
            title: "Create Your Store",
            description:
              "Start from a template or scratch, set your budget, and be done in minutes. Products are tailored based on country.",
          },
          {
            image: storeChoose,
            imageAlt: "Featured picks with point prices",
            eyebrow: "2",
            title: "Let Them Choose",
            description: "Each recipient browses, picks, and confirms–no input needed from you.",
          },
          {
            image: storeDeliver,
            imageAlt: "Order tracking from confirmed to delivered, across 170+ countries",
            eyebrow: "3",
            title: "We Deliver",
            description: "We handle fulfillment and shipping to 170+ countries.",
          },
        ]}
      />

      <CatalogStrip />

      <HolidayComparison />

      <VariableCardGrid
        title="How teams run holiday gifting with Stadium"
        description="Real programs from teams like yours–see what’s possible before you plan."
        gridColumns={3}
        items={CASES.map(({ brand, name, result, quote }) => ({
          graphic: (
            <div className="flex h-[9rem] items-center justify-center bg-[#f8f8f8]">
              <Image src={brand.logo} alt={name} className="h-auto w-[11rem]" />
            </div>
          ),
          title: result,
          description: quote,
          href: brand.href,
          hrefLabel: "Read case study",
        }))}
      />

      <GiveBack />

      <VariableCardGrid
        caption="Go beyond the holidays"
        captionColor="#8d12e7"
        title="One platform that runs year-round"
        description="Birthdays, big wins, and milestones shouldn’t get lost in logistics. With Stadium, they never do."
        media={false}
        gridColumns={3}
        items={[
          {
            title: "Automated Gifting",
            description: "Automatically celebrate birthdays, milestones, and new hires–no calendar reminders required.",
          },
          {
            title: "Recognition & Rewards",
            description: "Rewards, kudos, and peer recognition that fit into everyday work.",
          },
          {
            title: "HRIS · CRM · Slack",
            description: "Sync HRIS, ATS, and Slack so every new hire, milestone, and celebration stays on track.",
          },
          {
            title: "Local Fulfillment",
            description: "Send globally to 170+ countries without chasing addresses or navigating customs.",
          },
          {
            title: "Budgets & One Invoice",
            description: "One place for budgets, approvals, and billing, so finance always knows where spend stands.",
          },
          {
            title: "Reporting & Analytics",
            description: "Track spend, engagement, and redemption without piecing together reports.",
          },
        ]}
      />

      <StrategyCall />
    </ImpactPageShell>
  );
}
