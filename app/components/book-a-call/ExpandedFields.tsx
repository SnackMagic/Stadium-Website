/* Fields for BookACallForm: segmented
   choices, always-visible demo topics and Lucide checkboxes. Presentation only —
   values, validation and submission stay in BookACallForm.
   `optical-text` (globals.css) drops Overpass onto the optical centre. */

import React, { FC, InputHTMLAttributes } from "react";
import { Check, Square, SquareCheck } from "lucide-react";

/* Native checkbox (keeps checked/onChange semantics) drawn with Lucide icons */
export const LucideCheckbox: FC<InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <span className="relative -mx-0.5 inline-flex size-5 shrink-0">
    <input type="checkbox" {...props} className="peer absolute inset-0 cursor-pointer appearance-none rounded" />
    <Square aria-hidden className="pointer-events-none size-5 text-field-placeholder peer-checked:hidden" strokeWidth={2} />
    <SquareCheck
      aria-hidden
      className="pointer-events-none hidden size-5 text-pricing-ink peer-checked:block [&>path]:stroke-white [&>rect]:fill-pricing-ink"
      strokeWidth={2}
    />
  </span>
);

export const Segmented: FC<{
  labelId: string;
  describedBy?: string;
  error: boolean;
  options: Array<{ value: string; label: string }>;
  value: string;
  onSelect: (value: string) => void;
  other?: { active: boolean; onSelect: () => void };
  className: string;
}> = ({ labelId, describedBy, error, options, value, onSelect, other, className }) => {
  const segment = (key: string, label: string, pressed: boolean, onClick: () => void) => (
    <button
      key={key}
      type="button"
      title={key}
      aria-pressed={pressed}
      onClick={onClick}
      className={`min-h-[2.375rem] cursor-pointer px-0.5 py-1 font-sans text-field-hint transition-colors duration-150 -outline-offset-2 ${pressed ? "bg-pricing-ink font-bold text-white" : "bg-white text-pricing-ink hover:bg-grey-100"
        }`}
    >
      <span className="optical-text">{label}</span>
    </button>
  );
  return (
    <div
      role="group"
      aria-labelledby={labelId}
      aria-describedby={describedBy}
      className={`grid gap-px overflow-hidden rounded-lg border ${error ? "border-field-error bg-field-error" : "border-field-border bg-field-border"
        } ${className}`}
    >
      {options.map((o) => segment(o.value, o.label, !other?.active && value === o.value, () => onSelect(o.value)))}
      {other && segment("Other", "Other", other.active, other.onSelect)}
    </div>
  );
};

type Offering = { key: string; title: string; options: Array<{ key: string; title: string; subTitle?: string }> };

const HeadCheck: FC<{ title: string; checked: boolean; onChange: () => void }> = ({ title, checked, onChange }) => (
  <label className="flex cursor-pointer items-center gap-2.5 py-1 font-sans text-field font-bold text-pricing-ink">
    <LucideCheckbox checked={checked} onChange={onChange} />
    <span className="optical-text">{title}</span>
  </label>
);

export const DemoTopics: FC<{
  offerings: Offering[];
  selected: string[];
  otherValue: string;
  error: boolean;
  onChange: (selected: string[], otherValue: string) => void;
  otherInputClassName: string;
}> = ({ offerings, selected, otherValue, error, onChange, otherInputClassName }) => {
  const toggle = (title: string) =>
    onChange(
      selected.includes(title) ? selected.filter((v) => v !== title) : [...selected, title],
      otherValue
    );

  return (
    <div className={`field-menu-in @container rounded-xl border px-3 ${error ? "border-field-error" : "border-field-border"}`}>
      {offerings
        .filter((g) => g.options.length > 0)
        .map((g) => {
          const titles = g.options.map((o) => o.title);
          const all = titles.every((t) => selected.includes(t));
          return (
            <div
              key={g.key}
              className="grid gap-x-2 gap-y-1.5 border-b border-grey-200 py-2 @min-[38.75rem]:grid-cols-[6.5rem_1fr] @min-[38.75rem]:items-center"
            >
              {/* the category box picks (or clears) every topic in the row */}
              <HeadCheck
                title={g.title}
                checked={all}
                onChange={() => {
                  const rest = selected.filter((v) => !titles.includes(v));
                  onChange(all ? rest : [...rest, ...titles], otherValue);
                }}
              />
              <div role="group" aria-label={g.title} className="flex flex-wrap gap-1 pl-7 md:pl-0">
                {g.options.map((o) => {
                  const on = selected.includes(o.title);
                  return (
                    <button
                      key={o.key}
                      type="button"
                      aria-pressed={on}
                      title={o.subTitle ? `${o.title} ${o.subTitle}` : undefined}
                      onClick={() => toggle(o.title)}
                      className={`flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border py-1 font-sans text-field-hint transition-colors duration-150 ${on
                        ? "border-pricing-ink bg-pricing-ink pl-1.5 pr-2.5 font-semibold text-white"
                        : "border-field-border px-4 bg-white text-pricing-ink hover:border-pricing-ink"
                        }`}
                    >
                      {on && <Check aria-hidden className="size-3 shrink-0" strokeWidth={2} />}
                      <span className="optical-text">{o.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 py-2">
        {offerings
          .filter((g) => g.options.length === 0)
          .map((g) => (
            <HeadCheck key={g.key} title={g.title} checked={selected.includes(g.title)} onChange={() => toggle(g.title)} />
          ))}
        {selected.includes("Other") && (
          <input
            type="text"
            autoFocus
            placeholder="Please specify"
            aria-label="Other offering"
            maxLength={200}
            value={otherValue}
            onChange={(e) => onChange(selected, e.target.value)}
            className={otherInputClassName}
          />
        )}
      </div>
    </div>
  );
};
