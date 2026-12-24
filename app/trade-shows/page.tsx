import VectorCard from "@/app/components/cards/VectorCard";
import ApproveCard from "@/app/components/cards/trade-shows/Approve";
import SectionIntro from "@/app/components/common/SectionIntro";
import TeamHero from "@/app/components/common/TeamHero";
import VariableCardGrid from "@/app/components/common/VariableCardGrid";
import ImpactPageShell from "@/app/components/impact/ImpactPageShell";
import FaqClosing, { HELP_CENTER_LINK } from "@/app/components/showcase/FaqClosing";
import { Bento, Moments, Range } from "@/app/components/showcase/Galleries";
import HeroShot from "@/app/components/showcase/HeroShot";
import LabelTile from "@/app/components/showcase/LabelTile";
import { INNER, SECTION } from "@/app/components/showcase/styles";
import PhotoCardTray from "@/app/components/showcase/PhotoCardTray";
import StatBand from "@/app/components/showcase/StatBand";
import { staticMetadata } from "@/app/lib/seo/metadata";

/* /trade-shows — Figma n9SjmDjzB1PeZAYJ5w43fr → 7973:10069. */
export const metadata = staticMetadata(
  "/trade-shows",
  "Trade Show Booths, Banners, Tents and Giveaways | Stadium",
  "Booth displays, banners, tents, table throws and giveaways. Designed, made and shipped to the venue, in 170+ countries.",
);

const img = (hash: string) => `/trade-shows/${hash}.webp`;
const mock = (name: string, alt: string) => <VectorCard src={`/cards/trade-shows/${name}.svg`} alt={alt} width={389} height={300} />;

const MAKE = [
  { id: "booth-displays", image: img("b47a206a9e"), alt: "A curved pop-up booth wall with a branded counter", title: "Booth displays", body: "Backdrops, pop-up walls, counters, and full booth systems." },
  { id: "banners-signage", image: img("08cd4a2753"), alt: "Three retractable banners in a lobby", title: "Banners and signage", body: "Retractables, step and repeats, hanging banners, and wayfinding." },
  { id: "tents", image: img("3f13b8b56a"), alt: "A branded pop-up canopy tent on a lawn", title: "Event tents", body: "Pop-up canopies with branded walls and valances." },
  { id: "flags", image: img("61c2efbe3d"), alt: "Three feather flags against a blue sky", title: "Flags", body: "Feather, teardrop, and blade flags for inside and out." },
  { id: "table-throws", image: img("3738033aec"), alt: "A table with a printed table throw", title: "Table throws", body: "Fitted, stretch, or open back, sized to the venue's table." },
  { id: "giveaways", image: img("b0f1d81246"), alt: "A branded pullover, tote, tumbler and notebook", title: "Giveaways and team apparel", body: "Totes, tees, drinkware, and lanyards from our swag catalog." },
];

const BEHIND = [
  { image: img("98a67e698a"), alt: "A large-format printer running a booth graphic", label: "Printed to your artwork" },
  { image: img("417cc91279"), alt: "Labeled crates and boxes beside a truck", label: "Packed by booth number" },
  { image: img("6ac3ef9e2f"), alt: "A booth frame being assembled on an empty show floor", label: "Ready to build on site" },
];

const DETAILS = [
  { image: img("605e2388ec"), alt: "A circular banner hanging from a glass roof", label: "Hanging banners" },
  { image: img("e8afcb7680"), alt: "A tall lit tower sign in a dark hall", label: "Lightbox towers" },
  { image: img("7a116422ad"), alt: "Three printed name badges on lanyards", label: "Lanyards and badges" },
  { image: img("4d83d7d72d"), alt: "A repeating-logo photo backdrop", label: "Step and repeats" },
  { image: img("cc157bf565"), alt: "A stack of folded polo shirts", label: "Team polos" },
];

const FLOOR = [
  { image: img("889f5414e8"), alt: "A branded arch over a venue entrance", label: "Entrance arch" },
  { image: img("d9b36b5174"), alt: "A backlit display wall", label: "Backlit wall" },
  { image: img("2f94a05d0b"), alt: "Armchairs and a low table in front of a branded wall", label: "Lounge set" },
  { image: img("43710fbeaf"), alt: "A round standing table with phone chargers", label: "Charging table" },
  { image: img("a2b0031f7f"), alt: "A round floor decal pointing to a booth", label: "Floor graphics" },
  { image: img("38fec2e08d"), alt: "A wooden lectern with a printed front", label: "Lectern" },
  { image: img("8effb6dac7"), alt: "A drawstring bag, bottle and notebooks", label: "Welcome kit" },
  { image: img("a4f870d794"), alt: "A row of branded caps on a shelf", label: "Team caps" },
];

const EVENTS = [
  { image: img("d6d652b3e9"), alt: "A busy exhibition hall seen from above", href: "/impact/marketing#event-swag", moment: "TRADE SHOWS", offer: "Stand out in the hall", where: "Displays, counters, table throws" },
  { image: img("0ed05250a8"), alt: "A conference stage with a branded backdrop", moment: "CONFERENCES", offer: "Set the stage", where: "Backdrops, signage, lanyards" },
  { image: img("e23d819935"), alt: "Guests talking at an evening event", href: "/impact/cx#customer-events", moment: "CUSTOMER EVENTS", offer: "Make the room yours", where: "Step and repeats, gifts" },
  { image: img("e8fd18e0b1"), alt: "A feather flag and canopy tent outdoors", moment: "OUTDOOR AND POP-UPS", offer: "Get spotted from afar", where: "Tents and feather flags" },
];

const FAQ = [
  { question: "What can Stadium make for a trade show?", answer: "Booth displays, banners, signage, tents, flags, table throws, and giveaways. One team handles all of it, so every piece matches and arrives together." },
  { question: "Can you ship straight to the venue?", answer: "Yes. We ship to the hall, the hotel, or the show's advance warehouse, timed to land before setup." },
  { question: "Do you help with setup on site?", answer: "We can help line up installation that meets the venue's rules. Tell us the show and we'll plan it with you." },
  { question: "Can we use the same booth at the next show?", answer: "Yes. Displays, banners, and flags are built to travel and set up fast, so one set can work a full season." },
  { question: "Can you store everything between shows?", answer: "Yes. Send it back to us and we'll hold it, ready to ship to the next venue." },
  { question: "Do you support shows outside the US?", answer: "Yes. We ship to 170+ countries, and we plan customs time in from the start." },
  { question: "Can we order giveaways and team apparel too?", answer: "Yes. Choose from the same swag catalog and we'll ship it with the booth." },
  { question: "How early should we start?", answer: "As soon as you have a date and a venue. The more time there is, the more options you have on materials and shipping." },
];

export default function TradeShowsPage() {
  return (
    <ImpactPageShell
      hero={
        <TeamHero
          eyebrow="Trade Shows & Events"
          title="Your booth gets there before your team does"
          description="Displays, banners, tents, table throws, and giveaways. Designed, made, and shipped to the venue, in 170+ countries."
          primaryCta={{ label: "Talk to sales", href: "/book-a-call" }}
          secondaryCta={{ label: "See what we make", href: "#what-we-make" }}
          background="charcoal"
          visualLayout="aligned"
          visualMaxWidth="36.25rem"
          visual={
            <HeroShot
              image="/trade-shows/hero/092855f32a.webp"
              alt="A trade show booth with a curved hanging sign, printed wall, counter and table"
              card={{ src: "/cards/trade-shows/Status.svg", alt: "Spring trade show: 6 of 6 boxes delivered to the venue", width: 311, height: 77 }}
            />
          }
        />
      }
      closing={
        <FaqClosing
          caption="Trade Show FAQ"
          faq={FAQ}
          links={[{ label: "Planning a team event instead? See Hosted Experiences", href: "/events" }, HELP_CENTER_LINK]}
          cta={{
            caption: "Get started",
            title: "Next show on the calendar?",
            description: "Tell us the date and the venue. We'll plan the booth back from there.",
            primary: { label: "Talk to sales", href: "/book-a-call" },
            secondary: { label: "See what we make", href: "#what-we-make" },
          }}
        />
      }
    >
      <section id="what-we-make" className={SECTION}>
        <div className={INNER}>
          <SectionIntro caption="What we make" title="Everything on the show floor" description="One team designs and makes all of it, so every piece matches." />
          <PhotoCardTray items={MAKE} />
        </div>
      </section>

      <VariableCardGrid
        caption="How it works"
        captionColor="#16171b"
        title="Planned back from your show date"
        gridColumns={3}
        lively
        items={[
          { graphic: <ApproveCard alt="Booth display artwork marked approved" />, title: "Approve the booth", description: "Send your artwork or just your logo. You see every piece before we make it." },
          { graphic: mock("Venue", "Booth display, banners and flags, and giveaways all at the venue"), title: "Find it at the venue", description: "Everything ships straight to the hall or hotel, timed to land before setup." },
          { graphic: mock("Storage", "Items in storage with a button to ship to the next show"), title: "Use it again", description: "What's left goes back into storage, ready for the next show on your calendar." },
        ]}
      />

      <section className={SECTION}>
        <div className={INNER}>
          <SectionIntro caption="Behind your booth" title="Ready before the doors open" description="Printed, packed, and labeled with your booth number." />
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3 lg:gap-4">
            {BEHIND.map((b, i) => (
              <LabelTile key={b.label} {...b} delay={i * 90} className="aspect-[416/340]" sizes="(min-width: 768px) 26rem, 92vw" />
            ))}
          </div>
        </div>
      </section>

      <Bento caption="More for your booth" title="The details people remember" description="Add any of these to your booth order." items={DETAILS} />
      <Range caption="The full range" title="Fill the whole floor" description="From the front entrance to the last seat in the room." items={FLOOR} />
      <Moments caption="Where you show up" title="One partner for every kind of event" items={EVENTS} />
      <StatBand
        eyebrow="Wherever the show is"
        title="Same booth, any city"
        stats={[
          { value: "170+", label: "countries we ship to" },
          { value: "26K+", label: "swag products to add" },
          { value: "10K+", label: "companies on Stadium" },
        ]}
      />
    </ImpactPageShell>
  );
}
