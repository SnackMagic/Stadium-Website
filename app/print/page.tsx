import VectorCard from "@/app/components/cards/VectorCard";
import ApproveCard from "@/app/components/cards/print/Approve";
import SectionIntro from "@/app/components/common/SectionIntro";
import TeamHero from "@/app/components/common/TeamHero";
import VariableCardGrid from "@/app/components/common/VariableCardGrid";
import ImpactPageShell from "@/app/components/impact/ImpactPageShell";
import FaqClosing, { HELP_CENTER_LINK } from "@/app/components/showcase/FaqClosing";
import { Bento, Moments, Range } from "@/app/components/showcase/Galleries";
import HeroShot from "@/app/components/showcase/HeroShot";
import { INNER, SECTION } from "@/app/components/showcase/styles";
import PhotoCardTray from "@/app/components/showcase/PhotoCardTray";
import { BusinessCards, PrintingMethods } from "@/app/components/showcase/PrintSections";
import { staticMetadata } from "@/app/lib/seo/metadata";

/* /print — Figma n9SjmDjzB1PeZAYJ5w43fr → 7973:10685. */
export const metadata = staticMetadata(
  "/print",
  "Business Cards, Brochures, Direct Mail and Posters | Stadium",
  "Business cards, brochures, direct mail, flyers, posters and stickers. Designed, printed and stocked by the team behind your swag.",
);

const img = (hash: string) => `/print/${hash}.webp`;
const mock = (name: string, alt: string) => <VectorCard src={`/cards/print/${name}.svg`} alt={alt} width={389} height={300} />;

const PRINT = [
  { image: img("ab5fbb1851"), alt: "Business cards with painted edges", title: "Business cards", body: "Six papers, six finishes, and one approved design for every name on your team." },
  { id: "brochures", image: img("5aa0013afd"), alt: "A tri-fold brochure and two booklets", title: "Brochures and booklets", body: "Bi-folds, tri-folds, and multi-page pieces for sales and events." },
  { id: "direct-mail", image: img("ea9de4cb79"), alt: "A printed card beside its envelope", title: "Direct mail", body: "Postcards, invites, and thank-you notes, in batches or as a campaign." },
  { id: "flyers", image: img("4fa7f4879e"), alt: "Stacks of printed flyers", title: "Flyers", body: "Single sheets for promotions, hiring, and in-store offers." },
  { image: img("f442cde6c4"), alt: "Three framed posters on a wall", title: "Posters", body: "Printed large for events, offices, and store windows." },
  { image: img("b6a5aa692a"), alt: "A roll of die-cut stickers", title: "Stickers", body: "Die-cut, sheets, and rolls, with vinyl that holds up outside." },
];

const SMALL = [
  { image: img("a665e29635"), alt: "A mounted board standing in an office", label: "Mounted boards" },
  { image: img("2c64ecea0d"), alt: "Decals on a closed laptop", label: "Laptop decals" },
  { image: img("2c161f63d9"), alt: "A folded thank-you card", label: "Thank-you cards" },
  { image: img("06da1777b9"), alt: "A printed hanger on a door handle", label: "Door hangers" },
  { image: img("348c9c4f29"), alt: "A desk calendar on a wooden stand", label: "Desk calendars" },
];

const WALL = [
  { image: img("d04b1e235e"), alt: "A painted office mural behind a desk", label: "Wall mural" },
  { image: img("7f7c8348ed"), alt: "Printed graphics on a shop window", label: "Window graphics" },
  { image: img("6cc6162669"), alt: "A presentation folder with an insert", label: "Presentation folder" },
  { image: img("2388e0dbd6"), alt: "Two printed notebooks and a pen", label: "Printed notebooks" },
  { image: img("73798413c1"), alt: "A stack of printed mailer boxes", label: "Printed boxes" },
  { image: img("e6dba13c57"), alt: "An event program on a chair", label: "Event program" },
  { image: img("3c21cb53b2"), alt: "A gift card in a printed holder", label: "Gift card holder" },
  { image: img("45a865807c"), alt: "Printed hang tags on folded clothing", label: "Hang tags" },
];

const SEND = [
  { image: img("2977d60cac"), alt: "A postcard on a table by a front door", title: "Mailed by itself", body: "A postcard, an invite, or a thank-you note that lands at the door with your brand on it." },
  { image: img("2b4e2466c3"), alt: "An open gift box with a shirt, tumbler, notebook and welcome card", title: "Packed with your swag", body: "Add a welcome booklet or a printed card to any swag kit. It gets packed and shipped together." },
];

const TEAMS = [
  { image: img("09e52174ea"), alt: "A brochure left on a meeting table", href: "/impact/sales", moment: "SALES", offer: "The leave-behind", where: "Brochures and one-sheets" },
  { image: img("fbbeda2712"), alt: "Someone opening a printed invitation", href: "/impact/marketing", moment: "MARKETING", offer: "The mail they open", where: "Postcards and invites" },
  { image: img("9015b32edc"), alt: "A welcome card held over a desk", href: "/impact/hr", moment: "HR", offer: "The first-day guide", where: "Booklets and welcome cards" },
  { image: img("97e6847e88"), alt: "A flyer in a stand at a busy event", href: "/trade-shows", moment: "EVENTS", offer: "The table handout", where: "Flyers and programs" },
];

const FAQ = [
  { question: "What can Stadium print?", answer: "Business cards, brochures, direct mail, flyers, posters, stickers, and booklets, in a range of papers and finishes. Order a single run or keep a full set in stock." },
  { question: "Can you design it for us?", answer: "Yes. Send a finished file or a rough idea, and our design team will get it ready to print." },
  { question: "Do we see a proof before it prints?", answer: "Yes. You approve a proof first. Nothing goes to print until you do." },
  { question: "Can you keep our print in stock?", answer: "Yes. We print a batch, store it, and send it out as your team needs it." },
  { question: "Do you handle direct mail?", answer: "Yes. We print postcards, invites, and thank-you notes, and mail them in batches or as a campaign within the US." },
  { question: "What sizes and papers can we choose?", answer: "Most common sizes, with a choice of papers from everyday to premium. Tell us how it will be used and we'll suggest one." },
  { question: "Can print go inside our swag kits?", answer: "Yes. Add a card, a booklet, or stickers to any kit, and it all ships as one box." },
  { question: "Do you print booth signage too?", answer: "Yes. Banners, displays, and event signs live on the Trade Shows & Events page." },
];

export default function PrintPage() {
  return (
    <ImpactPageShell
      hero={
        <TeamHero
          eyebrow="Print"
          title="Print that looks like the rest of your brand"
          description="Business cards, brochures, direct mail, flyers, posters, and stickers. Designed, printed, and stocked by the team behind your swag."
          primaryCta={{ label: "Talk to sales", href: "/book-a-call" }}
          secondaryCta={{ label: "See what we print", href: "#what-we-print" }}
          background="charcoal"
          visualLayout="aligned"
          visualMaxWidth="36.25rem"
          visual={
            <HeroShot
              image="/print/hero/a820ceca8a.webp"
              alt="Four printed brochures fanned out on a wooden table"
              card={{ src: "/cards/print/Status.svg", alt: "Spring brochure: proof approved, now printing", width: 327, height: 77 }}
            />
          }
        />
      }
      closing={
        <FaqClosing
          caption="Print FAQ"
          faq={FAQ}
          links={[{ label: "Need booth signage? See Trade Shows & Events", href: "/trade-shows" }, HELP_CENTER_LINK]}
          cta={{
            caption: "Get started",
            title: "What do you need printed?",
            description: "Send us the piece, the quantity, and the date. We'll take it from there.",
            primary: { label: "Talk to sales", href: "/book-a-call" },
            secondary: { label: "See what we print", href: "#what-we-print" },
          }}
        />
      }
    >
      <section id="what-we-print" className={SECTION}>
        <div className={INNER}>
          <SectionIntro caption="What we print" title="Everything you put on paper" description="Pick one piece or the full set. It all comes out matching." />
          <PhotoCardTray items={PRINT} />
        </div>
      </section>

      <BusinessCards />
      <PrintingMethods />

      <VariableCardGrid
        caption="How it works"
        captionColor="#16171b"
        title="From your file to their hands"
        gridColumns={3}
        lively
        items={[
          { graphic: <ApproveCard alt="Spring brochure proof marked approved" />, title: "Approve the proof", description: "Send a finished file or a rough idea. Nothing prints until you sign off." },
          { graphic: mock("Stock", "Print in stock: brochures, thank-you cards and welcome booklets"), title: "Print some, stock the rest", description: "We store what you don't need yet, so your team never runs out mid-quarter." },
          { graphic: mock("Send", "A brochure order split between two offices and people at home"), title: "Send it anywhere", description: "One box to the office, or one piece to every person on your list." },
        ]}
      />

      <Bento caption="More to print" title="Small pieces, big impression" description="From the desk to the front door." items={SMALL} />
      <Range caption="The full range" title="From your desk to the whole wall" description="Folders, boxes, windows, and walls." items={WALL} />

      <section className={SECTION}>
        <div className={INNER}>
          <SectionIntro caption="Two ways to send it" title="On its own, or inside the box" />
          <PhotoCardTray items={SEND} columns={2} ratio="aspect-[3/2]" />
        </div>
      </section>

      <Moments caption="Who uses it" title="Something for every team" items={TEAMS} />
    </ImpactPageShell>
  );
}
