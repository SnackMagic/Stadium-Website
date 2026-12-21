/* /ways-to-engage/perks body sections — Figma n9SjmDjzB1PeZAYJ5w43fr
   "Stadium Perks · Final page" 7868:8638 (S3 leak 7869:8801 · S4 pass 8802 ·
   S5 steps 8803 · S6 unlocks 8804 · S7 app 8805 · S8 owners 8806 · S9 platform
   8807). Section header = shared SectionIntro; every tray is the site's
   #f2f2f2 r32 p16 / white r24 card pattern. UI mock-ups are SVG cards exported
   from Figma (public/cards/perks, scripts/svg-cards.mjs). */

import SectionIntro from "@/app/components/common/SectionIntro";
import VectorCard from "@/app/components/cards/VectorCard";
import VariableCardGrid from "@/app/components/common/VariableCardGrid";

const SECTION = "scroll-mt-20 px-section-x-sm md:px-section-x-md lg:px-section-x-lg";
const INNER = "mx-auto flex w-full max-w-content flex-col items-center gap-10";
const TRAY = "w-full rounded-[2rem] bg-pricing-cell p-4";
const CARD = "rounded-[1.5rem] bg-white shadow-[0px_3px_6px_0px_rgba(0,0,0,0.06)]";
const CARD_TITLE =
  "font-display text-[1.5625rem] font-bold leading-[1.04] tracking-[-0.01875rem] text-swag-ink";
const CARD_BODY = "font-sans text-[1.125rem] leading-[1.48] text-swag-grey";

/* ───────── S3 · The leak ───────── */
export function PerksLeak() {
  return (
    <VariableCardGrid
      caption="Where reward value gets lost"
      captionColor="#16171b"
      title="Every redemption leaves a few points behind"
      description="A recipient picks a reward and has a small balance left. Nothing in the catalog costs that little, so the points sit in the wallet. So does the budget you funded."
      gridColumns={3}
      items={[
        {
          graphic: (
            <VectorCard
              src="/cards/perks/LeakBalance.svg"
              alt="A wallet showing a 38 point balance with every reward item out of reach"
              width={390}
              height={250}
            />
          ),
          title: "A balance too small to spend",
          description: "After a redemption a few points remain. Nothing in the shop costs that little.",
        },
        {
          graphic: (
            <VectorCard
              src="/cards/perks/LeakExpiring.svg"
              alt="A points balance of 38 pts marked expiring soon"
              width={390}
              height={250}
            />
          ),
          title: "Points that sit until they expire",
          description: "Unspent balances stay in the wallet. So does the budget behind them.",
        },
        {
          graphic: (
            <VectorCard
              src="/cards/perks/LeakCheckout.svg"
              alt="An order confirmation with 38 points left and nothing to spend them on"
              width={390}
              height={250}
            />
          ),
          title: "A checkout with nothing left to do",
          description: "The order is placed and the balance is stuck. The recipient has no next step.",
        },
      ]}
    />
  );
}

/* ───────── S4 · The pass ───────── */
const PASS_FEATURES = [
  {
    title: "Best-fit pass pre-selected",
    body: "Stadium recommends the pass their balance covers best. They can pick any of the three.",
  },
  {
    title: "Points deducted in one tap",
    body: "If their points cover part of a pass, they pay the rest. Nothing else to set up.",
  },
  {
    title: "Code delivered by email",
    body: "A unique code arrives after checkout. The pass starts when they register it.",
  },
];

export function PerksPass() {
  return (
    <section className={SECTION}>
      <div className={INNER}>
        <SectionIntro
          caption="The Perk Pass"
          title="Leftover points become a Stadium Pass at checkout"
          description="Recipients see three passes: 3, 6 and 12 months. Stadium recommends the one their balance covers best, and they can pick any of the three. If their points cover part of a pass, they pay the rest."
        />
        <div data-animation="reveal" className={TRAY}>
          <div className="flex flex-col gap-8 rounded-[1.5rem] bg-white p-2 pb-8 shadow-[0px_3px_6px_0px_rgba(0,0,0,0.06)]">
            <div className="overflow-hidden rounded-[1.25rem]">
              <VectorCard
                src="/cards/perks/PassCheckout.svg"
                alt="The Add a Perk Pass checkout panel: 3, 6 and 12 month passes with the 6-month best fit selected and 38 leftover points applied"
                width={1232}
                height={409}
              />
            </div>
            <ul role="list" className="grid gap-8 px-5 md:grid-cols-3 md:gap-12 md:px-8">
              {PASS_FEATURES.map((f) => (
                <li key={f.title} className="flex flex-col gap-3">
                  <h3 className="font-display text-[1.25rem] font-bold leading-[1.2] text-swag-ink md:text-[1.5rem]">
                    {f.title}
                  </h3>
                  <p className="font-sans text-[1rem] leading-[1.6] text-swag-grey md:text-[1.125rem]">{f.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── S5 · How it works ───────── */
const STEPS = [
  { n: "01", title: "Earn", body: "Someone is recognized and receives points." },
  { n: "02", title: "Redeem", body: "They pick a reward from your shop." },
  { n: "03", title: "Add a pass", body: "The balance left over goes toward a Perk Pass at checkout.", active: true },
  { n: "04", title: "Save", body: "Their code arrives by email. The pass starts when they register it." },
];

export function PerksSteps() {
  return (
    <section id="how-it-works" className={SECTION}>
      <div className={INNER}>
        <SectionIntro caption="How it works" title="From kudos to a discount in four steps" />
        <div data-animation="reveal" className={TRAY}>
          <ol role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <li key={s.n} className={`flex min-h-[20.25rem] flex-col justify-between p-8 ${CARD}`}>
                <span
                  aria-hidden
                  className={`font-display text-[5rem] font-bold leading-none tracking-[-0.03em] ${s.active ? "text-accent-lilac" : "text-grey-300/70"}`}
                >
                  {s.n}
                </span>
                <div className="flex flex-col gap-3">
                  <h3 className="font-display text-[1.5rem] font-bold leading-[1.1] text-swag-ink">{s.title}</h3>
                  <p className="font-sans text-[1rem] leading-[1.6] text-swag-grey">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ───────── S6 · What it unlocks ───────── */
const STATS = [
  { value: "850,000", label: "hotels worldwide" },
  { value: "Up to 50%", label: "off hotels and travel" },
  { value: "Up to $90", label: "saved per night in top cities" },
];

const CATEGORIES: { title: string; dot: string; deals: [string, string][] }[] = [
  {
    title: "Travel",
    dot: "bg-accent-water",
    deals: [
      ["Extended Stay America", "Up to 50% off"],
      ["Cancun hotels", "Save up to $90 a night"],
      ["New York hotels", "Save up to $87 a night"],
    ],
  },
  {
    title: "Theme parks & fun",
    dot: "bg-accent-lilac",
    deals: [
      ["Dave & Buster's", "Up to 30% off"],
      ["Cinemark", "Up to 20% off"],
      ["Parks and attractions", "Offers vary by partner"],
    ],
  },
  {
    title: "Dining",
    dot: "bg-accent-punch",
    deals: [
      ["Papa John's", "20% off online"],
      ["Baked by Melissa", "Buy one, get one 50% off"],
      ["HelloFresh", "55% off a first box"],
    ],
  },
  {
    title: "Auto",
    dot: "bg-accent-turmeric",
    deals: [
      ["Take 5 Oil Change", "$20 off an oil change"],
      ["Safelite", "$50 off"],
      ["SiriusXM", "4 months free"],
    ],
  },
  {
    title: "Home & family",
    dot: "bg-accent-lime",
    deals: [
      ["Molly Maid", "$20 off"],
      ["1-800-GOT-JUNK?", "7% off"],
      ["MetLife pet insurance", "Up to 30% off"],
    ],
  },
  {
    title: "Shopping",
    dot: "bg-tier-enterprise-ink",
    deals: [
      ["Columbia", "Up to 50% off"],
      ["Monoprice", "50% off"],
      ["Hey Dude", "Extra 40% off"],
    ],
  },
];

export function PerksUnlocks() {
  return (
    <section id="unlocks" className={SECTION}>
      <div className={INNER}>
        <SectionIntro
          caption="What the pass unlocks"
          title="Where the pass pays off"
          description="Book a hotel for less. Rent a car. Get park tickets. Order dinner. Service the car. Shop the sale."
        />
        <div data-animation="reveal" className={TRAY}>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {STATS.map((s) => (
              <div key={s.value} className="flex flex-col gap-1 rounded-[1.5rem] bg-swag-ink p-8 lg:min-h-[9.4375rem] lg:justify-end">
                <p className="font-display text-[2.75rem] font-bold leading-none tracking-[-0.03em] text-white md:text-[3.5rem] lg:text-[4rem]">
                  {s.value}
                </p>
                <p className="font-sans text-[1rem] leading-[1.5] text-white/70">{s.label}</p>
              </div>
            ))}
            {CATEGORIES.map((c) => (
              <div key={c.title} className={`flex flex-col gap-5 p-8 ${CARD}`}>
                <h3 className="flex items-center gap-3 font-display text-[1.5625rem] font-bold leading-[1.04] text-swag-ink">
                  <span aria-hidden className={`size-3 rounded-full ${c.dot}`} />
                  {c.title}
                </h3>
                <ul role="list" className="flex flex-col">
                  {c.deals.map(([name, note], i) => (
                    <li key={name} className={`flex flex-col gap-0.5 py-3 ${i === 0 ? "pt-0" : "border-t border-grey-200"}`}>
                      <span className="font-sans text-[1rem] font-semibold leading-[1.3] text-swag-ink">{name}</span>
                      <span className="font-sans text-[0.9375rem] leading-[1.3] text-swag-grey">{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p data-animation="reveal" className="max-w-[40rem] text-center font-sans text-[0.8125rem] leading-[1.5] text-swag-grey">
          Example offers shown. Offers vary by partner, location and date. Discounts are “up to.”
        </p>
      </div>
    </section>
  );
}

/* ───────── S7 · In their pocket ───────── */
const APP_FEATURES = [
  { title: "Deals nearby", body: "Dining, shopping and experiences, found by location." },
  { title: "Location alerts", body: "A notification when a participating spot is close." },
  { title: "App-only offers", body: "Deals that are not on the web." },
];

function CheckDisc() {
  return (
    <span aria-hidden className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-perks-best-bg">
      <svg viewBox="0 0 16 16" className="size-3 text-accent-lilac" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3.5 8.5 3 3 6-7" />
      </svg>
    </span>
  );
}

export function PerksApp() {
  return (
    <section id="app" className={SECTION}>
      <div className="mx-auto w-full max-w-content">
        <div data-animation="reveal" className={TRAY}>
          <div className={`grid gap-8 p-2 lg:grid-cols-2 lg:items-stretch lg:gap-0 ${CARD}`}>
            <div className="flex flex-col justify-center gap-8 px-6 py-8 lg:px-[4.5rem] lg:py-12">
              <SectionIntro
                align="left"
                caption="The Perks app"
                title="Deals that show up where they are"
                description="The Perks app finds offers nearby and sends an alert when one is close. Some deals are only in the app."
                titleClassName="md:text-[2.25rem] lg:text-heading-xl"
              />
              <ul role="list" className="flex flex-col gap-5">
                {APP_FEATURES.map((f) => (
                  <li key={f.title} className="flex gap-4">
                    <CheckDisc />
                    <div className="flex flex-col gap-0.5">
                      <h3 className="font-sans text-[1.0625rem] font-semibold leading-[1.4] text-swag-ink">{f.title}</h3>
                      <p className="font-sans text-[1rem] leading-[1.5] text-swag-grey">{f.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-center overflow-hidden rounded-[1.25rem] bg-surface-subtle">
              <div className="w-full max-w-[37.5rem]">
                <VectorCard
                  src="/cards/perks/AppPhone.svg"
                  alt="The Perks app showing nearby deals from Papa John's, Take 5, Cinemark and Dave & Buster's, with a nearby-perk notification"
                  width={600}
                  height={600}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── S8 · For program owners ───────── */
const OWNER_CARDS: { title: string; body: string; src: string; alt: string }[] = [
  {
    title: "Fewer stranded points",
    body: "Small balances turn into months of savings instead of sitting in wallets.",
    src: "/cards/perks/OwnersStranded.svg",
    alt: "38 points left turns into a 6-month pass",
  },
  {
    title: "Built into checkout",
    body: "Perks appears at checkout on its own. No configuration, no launch plan.",
    src: "/cards/perks/OwnersCheckout.svg",
    alt: "Perk Pass at checkout toggle, on by default",
  },
  {
    title: "Your call per shop",
    body: "Switch it off for any shop that does not need it, like a swag-only store.",
    src: "/cards/perks/OwnersShop.svg",
    alt: "A Recognition shop with Perks on and a swag-only store with Perks off",
  },
  {
    title: "Codes delivered for you",
    body: "Recipients get their code in a Stadium-branded email. Your team never touches it.",
    src: "/cards/perks/OwnersCodes.svg",
    alt: "A Stadium email: Your Perk Pass code is ready",
  },
];

export function PerksOwners() {
  return (
    <section id="program-owners" className={SECTION}>
      <div className={INNER}>
        <SectionIntro
          caption="For program owners"
          title="Nothing to configure. Nothing new to manage."
          description="Perks extends the rewards program you already have without adding work for your team."
        />
        <div data-animation="reveal" className={TRAY}>
          <ul role="list" className="grid gap-4 md:grid-cols-2">
            {OWNER_CARDS.map((c) => (
              <li key={c.title} className={`flex flex-col gap-8 p-8 ${CARD}`}>
                <div className="flex flex-col gap-4">
                  <h3 className={CARD_TITLE}>{c.title}</h3>
                  <p className={CARD_BODY}>{c.body}</p>
                </div>
                <VectorCard src={c.src} alt={c.alt} width={536} height={74} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────── S9 · Part of Stadium ───────── */
const PLATFORM: {
  letter: string;
  badge: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  here?: boolean;
}[] = [
  {
    letter: "R",
    badge: "bg-accent-lilac text-white",
    title: "Recognition",
    body: "Kudos, points and milestones in Slack and Teams.",
    cta: "Explore Recognition",
    href: "/recognition",
  },
  {
    letter: "S",
    badge: "bg-accent-water text-white",
    title: "Swag",
    body: "Branded swag, stored, kitted and shipped.",
    cta: "Explore Swag",
    href: "/swag",
  },
  {
    letter: "G",
    badge: "bg-accent-punch text-white",
    title: "Gifting",
    body: "Gifts delivered in 170+ countries, customs covered.",
    cta: "Explore Gifting",
    href: "/gifting",
  },
  {
    letter: "P",
    badge: "bg-accent-turmeric text-swag-ink",
    title: "Perks",
    body: "Savings on leftover points for up to 12 months.",
    cta: "See how it works",
    href: "#how-it-works",
    here: true,
  },
];

export function PerksPlatform() {
  return (
    <section className={SECTION}>
      <div className={INNER}>
        <SectionIntro
          caption="The Stadium platform"
          title="Recognize. Redeem. Save."
          description="Perks picks up where Recognition ends. Points earned in Slack and Teams, redeemed in your shop, and stretched into savings for up to a year."
        />
        <div data-animation="reveal" className={TRAY}>
          <ul role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PLATFORM.map((p) => (
              <li
                key={p.title}
                className={`flex min-h-[17.5rem] flex-col gap-4 p-8 ${p.here ? "rounded-[1.5rem] bg-swag-ink" : CARD}`}
              >
                <div className="flex items-start justify-between">
                  <span
                    aria-hidden
                    className={`flex size-11 items-center justify-center rounded-xl font-sans text-[1.125rem] font-bold ${p.badge}`}
                  >
                    {p.letter}
                  </span>
                  {p.here && (
                    <span className="rounded-full bg-accent-turmeric px-2 py-1 font-sans text-[0.5625rem] font-bold uppercase leading-none tracking-[0.06em] text-swag-ink">
                      You are here
                    </span>
                  )}
                </div>
                <h3 className={`font-display text-[1.75rem] font-bold leading-[1.1] ${p.here ? "text-white" : "text-swag-ink"}`}>
                  {p.title}
                </h3>
                <p className={`flex-1 font-sans text-[1.0625rem] leading-[1.5] ${p.here ? "text-white/80" : "text-swag-grey"}`}>
                  {p.body}
                </p>
                <a
                  href={p.href}
                  className={`font-sans text-[0.875rem] font-semibold leading-none ${p.here ? "text-white" : "text-swag-ink"} hover:underline`}
                >
                  {p.cta} →
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

