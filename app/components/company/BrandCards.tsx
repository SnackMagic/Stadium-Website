import SectionIntro from "../common/SectionIntro";

/* /about "Our brands" — four brand cards in one row (as on the live page), reskinned:
   #f7f7f7 r24 cards with the colour brand logo (same artwork as the /pricing co-brand
   pill, public/pricing/brands), the brand's one-liner and a "Click here" text link.
   The whole card is the link (stretched anchor). 1 col → 2 (md) → 4 (lg). */
export type BrandCard = {
  name: string;
  logo: { src: string; width: number; height: number };
  description: string;
  href: string;
};

export default function BrandCards({
  caption,
  title,
  description,
  brands,
}: {
  caption: string;
  title: string;
  description: string;
  brands: BrandCard[];
}) {
  return (
    <section className="mx-auto w-full max-w-section px-section-x-sm md:px-section-x-md lg:px-section-x-lg">
      <div className="flex flex-col gap-10 lg:gap-14">
        <SectionIntro caption={caption} title={title} description={description} />
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {brands.map((b) => (
            <li
              key={b.name}
              data-animation="reveal"
              className="group relative flex flex-col gap-6 rounded-3xl bg-[#f7f7f7] p-6 transition-shadow duration-200 hover:shadow-[0_0.75rem_2rem_rgba(22,23,27,0.10)] md:p-8"
            >
              <div className="flex h-16 items-center rounded-2xl bg-white px-5">
                <img
                  src={b.logo.src}
                  alt={b.name}
                  width={b.logo.width}
                  height={b.logo.height}
                  loading="lazy"
                  className="h-[1.5rem] w-auto"
                />
              </div>
              <p className="flex-1 font-sans text-[1.0625rem] leading-[1.5] text-[#6b6c71]">{b.description}</p>
              <a
                href={b.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit font-sans text-[0.75rem] font-bold uppercase tracking-[0.0625rem] text-[#16171b] underline underline-offset-4 after:absolute after:inset-0 after:rounded-3xl after:content-[''] group-hover:opacity-70"
              >
                Click here<span className="sr-only"> — visit {b.name} (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
