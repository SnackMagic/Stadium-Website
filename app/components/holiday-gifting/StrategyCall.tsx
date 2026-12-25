/* "Build your holiday program in 30 minutes" — copy beside the shared
   BookACallForm, laid out like the /book-a-call hero (5:8). */

import { Check } from "lucide-react";

import BookACallForm from "../BookACallForm";

const BENEFITS = [
  "Built around your team—HR, Marketing, or Sales",
  "Every send in one place across 170+ countries",
  "Self-serve or fully guided—no lock-in",
];

export default function StrategyCall() {
  return (
    <section id="book-a-call" aria-labelledby="strategy-call-title" className="scroll-mt-20 px-section-x-sm md:px-section-x-md lg:px-section-x-lg">
      <div className="mx-auto grid w-full max-w-content grid-cols-1 items-start gap-8 rounded-[2rem] bg-[#f2f2f2] p-4 md:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-12">
        <div data-animation="reveal" className="flex flex-col gap-6 px-2 pt-4 md:px-0 lg:pt-8">
          <p className="font-sans text-eyebrow-sm uppercase leading-4 text-brand-lilac">Book a strategy call</p>
          <h2 id="strategy-call-title" className="font-display text-display-sm text-pricing-ink md:text-display-md">
            Build your holiday program in 30 minutes
          </h2>
          <p className="font-sans text-body-lg text-[#6b6c71]">
            Lock in your sends, budget, and timeline with our team, and walk away with a plan, not a pitch.
          </p>
          <ul className="flex flex-col gap-3">
            {BENEFITS.map((b) => (
              <li key={b} className="flex items-start gap-2.5 font-sans text-feature text-pricing-ink">
                <Check aria-hidden className="mt-[0.1875rem] size-3.5 shrink-0 text-brand-lilac" strokeWidth={3} />
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex min-w-0 justify-center">
          <BookACallForm />
        </div>
      </div>
    </section>
  );
}
