/* "See how Stadium compares" — same table language as the /gifting comparison
   (highlighted Stadium column, grey row labels), with the live page's four
   groups. Scrolls sideways below lg. */

import { Fragment } from "react";
import { Check, Minus } from "lucide-react";

import SectionIntro from "../common/SectionIntro";

const COLS = ["Stadium", "Gifting Platforms", "Swag Vendors", "DIY / In-House"];

/* y = included, n = not included */
type Cell = "y" | "n" | "Limited";

const GROUPS: { name: string; rows: [string, Cell, Cell, Cell, Cell][] }[] = [
  {
    name: "What you can send",
    rows: [
      ["Snacks & food boxes", "y", "Limited", "n", "Limited"],
      ["Branded swag & merch", "y", "n", "y", "Limited"],
      ["Gift cards, rewards, & recognition", "y", "Limited", "n", "n"],
    ],
  },
  {
    name: "Recipient’s choice",
    rows: [
      ["Branded gift stores they can explore", "y", "Limited", "Limited", "n"],
      ["25,000+ gifts to choose from", "y", "n", "Limited", "n"],
    ],
  },
  { name: "Global delivery", rows: [["170+ countries with duties handled", "y", "Limited", "Limited", "n"]] },
  {
    name: "Less manual work",
    rows: [
      ["One platform, one invoice", "y", "Limited", "Limited", "n"],
      ["Automations & 100+ integrations with HRIS/CRM sync", "y", "n", "n", "n"],
      ["Built for year-round programs", "y", "Limited", "Limited", "n"],
    ],
  },
];

function Value({ v }: { v: Cell }) {
  if (v === "y") return <Check role="img" aria-label="Included" className="size-6 text-pricing-ink" />;
  if (v === "n") return <Minus role="img" aria-label="Not included" className="size-6 text-pricing-ink" />;
  return <span className="font-sans text-small font-semibold text-pricing-ink">{v}</span>;
}

export default function HolidayComparison() {
  return (
    <section className="px-section-x-sm md:px-section-x-md lg:px-section-x-lg">
      <div className="mx-auto flex w-full max-w-content flex-col items-center gap-10">
        <SectionIntro
          title="See how Stadium compares"
          description="Other platforms solve one piece of the program. Stadium covers recognition, swag, gifting, and global delivery–in one place."
        />
        <div
          data-animation="reveal"
          tabIndex={0}
          role="region"
          aria-label="Comparison table (scrollable)"
          className="w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <table className="w-full min-w-[34rem] md:min-w-[46rem] table-fixed border-separate border-spacing-1">
            <caption className="sr-only">
              Stadium compared with gifting platforms, swag vendors and doing it in-house
            </caption>
            <thead>
              <tr>
                <td className="sticky left-0 z-10 w-[34%] bg-white md:w-[36%]" />
                {COLS.map((c, i) => (
                  <th
                    key={c}
                    scope="col"
                    className={`px-2 py-4 md:px-3 font-sans text-small text-pricing-ink ${
                      i === 0 ? "rounded-t-3xl bg-[#f6eefd] font-bold" : "font-semibold"
                    }`}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {GROUPS.map((g) => (
                <Fragment key={g.name}>
                  <tr>
                    <th
                      scope="colgroup"
                      colSpan={5}
                      className="px-4 pb-2 pt-6 text-left font-sans text-eyebrow-sm uppercase leading-4 text-brand-lilac"
                    >
                      <span className="sticky left-4">{g.name}</span>
                    </th>
                  </tr>
                  {g.rows.map(([label, ...vals]) => (
                    <tr key={label}>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 rounded-lg bg-[#f2f2f2] px-3 py-4 md:px-4 text-left font-sans text-small font-semibold text-pricing-ink"
                      >
                        {label}
                      </th>
                      {vals.map((v, i) => (
                        <td
                          key={COLS[i]}
                          className={`rounded-lg border border-[#f2f2f2] px-2 py-4 md:px-3 ${i === 0 ? "bg-[#f6eefd]" : ""}`}
                        >
                          <span className="flex justify-center">
                            <Value v={v} />
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
