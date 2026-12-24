/* Dark band with three large figures (/perks, /trade-shows). */

import { SECTION } from "./styles";

export default function StatBand({
  eyebrow,
  title,
  stats,
}: {
  eyebrow: string;
  title: string;
  stats: { value: string; label: string }[];
}) {
  return (
    <section className={SECTION}>
      <div data-animation="reveal" className="mx-auto flex w-full max-w-content flex-col items-center gap-10 rounded-[2rem] bg-ink px-6 py-14 text-center md:gap-16 md:px-16 md:py-20">
        <div className="flex flex-col gap-3">
          <p className="font-sans text-eyebrow-sm uppercase leading-4 tracking-[0.1rem] text-perks-muted">{eyebrow}</p>
          <h2 className="text-balance font-display text-[1.75rem] font-bold leading-[1.08] tracking-[-0.03125rem] text-white md:text-[2.25rem] lg:text-heading-xl">{title}</h2>
        </div>
        <ul className="grid w-full grid-cols-1 gap-8 md:grid-cols-3">
          {stats.map((s) => (
            <li key={s.label} className="flex flex-col gap-2">
              <span className="font-display text-display-lg text-white lg:text-perks-stat">{s.value}</span>
              <span className="font-sans text-body-lg text-perks-muted">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
