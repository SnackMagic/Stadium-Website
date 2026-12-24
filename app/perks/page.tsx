import { type FaqItem } from "@/app/components/common/FaqAccordion";
import TeamHero from "@/app/components/common/TeamHero";
import ImpactPageShell from "@/app/components/impact/ImpactPageShell";
import DealsWall from "@/app/components/perks/DealsWall";
import HeroCollage from "@/app/components/perks/HeroCollage";
import { PerksApp, PerksHr, PerksScale, PerksWays, PerksYear } from "@/app/components/perks/PerksSections";
import TrustBand, { type TrustLogo } from "@/app/components/TrustBand";
import FaqClosing, { HELP_CENTER_LINK } from "@/app/components/showcase/FaqClosing";
import { PERKS_ACTIVATE_URL } from "@/app/lib/links";
import { staticMetadata } from "@/app/lib/seo/metadata";

/* /perks — Stadium Perks, Figma n9SjmDjzB1PeZAYJ5w43fr → 7963:9790. */
export const metadata = staticMetadata(
  "/perks",
  "Stadium Perks — Employee discounts on hotels, flights, parks and more | Stadium",
  "Give every employee member deals on hotels, flights, theme parks, movies, dining, shopping and more. One Perk Pass, and savings they can use all year.",
);

/* sizes are the Figma "Logo sheet" (7968:10047) ones */
const BRAND_LOGOS: TrustLogo[] = (
  [
    ["avis", "Avis", 72, 28],
    ["amazon", "Amazon", 42, 37],
    ["walt-disney-world", "Walt Disney World", 138, 26],
    ["samsung", "Samsung", 120, 19],
    ["six-flags", "Six Flags", 120, 34],
    ["adidas", "adidas", 62, 42],
    ["target", "Target", 32, 32],
    ["seaworld", "SeaWorld", 87, 44],
    ["hp", "HP", 40, 40],
    ["ford", "Ford", 67, 67],
    ["t-mobile", "T-Mobile", 36, 36],
  ] as const
).map(([file, alt, width, height]) => ({ src: `/perks/logos/${file}.svg`, alt, width, height }));

const FAQ: FaqItem[] = [
  { question: "What is Stadium Perks?", answer: "Stadium Perks is an employee discount program. A Perk Pass gives each person 12 months of savings on hotels, flights, theme parks, dining, movies, shopping, and more." },
  { question: "How much does a Perk Pass cost?", answer: "Passes start at $5 per person. Each pass runs a full 12 months and does not renew automatically. Book a call and we'll confirm the price for your team." },
  { question: "Can we buy passes for the whole company?", answer: "Yes. Book a call, share your headcount, and we'll plan it with you. Everyone gets the same 12-month pass." },
  { question: "How do people activate a pass?", answer: "Stadium emails each person a unique code, usually within 72 hours. They sign up on the Perks site and enter the code as their Member ID." },
  { question: "When does a pass expire?", answer: "A pass lasts 12 months from the day the person activates their code, not the day you buy it. Codes need to be activated within 12 months of being issued, or they expire." },
  { question: "Is there a mobile app?", answer: "Yes. The My Deals app shows deals nearby, sends an alert when a participating location is close, and includes app-only offers." },
  { question: "Do the deals change?", answer: "Yes. Offers vary by partner, location, and date, so the Perks site always has the current list." },
  { question: "Can we turn Perks off for a shop?", answer: "Yes. Admins can turn Perks off for any shop in General Settings." },
  { question: "Who provides the deals?", answer: "Deals come from Access Development, a discount network with savings on travel, dining, entertainment, shopping, and more." },
  { question: "Who do people contact for help?", answer: "Stadium helps with questions about the pass and code. Access Development's support team handles questions about specific deals." },
];

export default function PerksPage() {
  return (
    <>
      <ImpactPageShell
        hero={
          <TeamHero
            eyebrow="Stadium Perks"
            title="Give every employee up to 50% off the things they love"
            description="Member deals on hotels, flights, theme parks, movies, dining, shopping, and more. One pass, and savings they can use all year."
            primaryCta={{ label: "Book a call", href: "/book-a-call" }}
            secondaryCta={{ label: "See the deals", href: "#deals" }}
            background="charcoal"
            visual={<HeroCollage />}
            visualLayout="aligned"
            visualMaxWidth="36.25rem"
          />
        }
        afterHero={
          <div className="min-w-0">
            <TrustBand caption="Deals from brands your team knows" logos={BRAND_LOGOS} logoClassName="" stripClassName="h-[4.1875rem]" trackAlign="items-center" />
          </div>
        }
        closing={
          <FaqClosing
            caption="Perks FAQ"
            faq={FAQ}
            links={[{ label: "Already have a code? Activate it", href: PERKS_ACTIVATE_URL }, HELP_CENTER_LINK]}
            cta={{
              caption: "Get started with Perks",
              title: "Give your team a year of savings",
              description: "Book a call and we'll set up passes for your whole team.",
              primary: { label: "Book a call", href: "/book-a-call" },
              secondary: { label: "See the deals", href: "#deals" },
            }}
          />
        }
      >
        <DealsWall />
        <PerksYear />
        <PerksScale />
        <PerksApp />
        <PerksWays />
        <PerksHr />
      </ImpactPageShell>
    </>
  );
}
