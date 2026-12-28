"use client";

import { useSyncExternalStore } from "react";
import { Check } from "lucide-react";

import { readBooking, type Booking } from "@/app/lib/booking";

import { useAccountLink } from "./account";

const subscribe = () => () => {};

const STEPS = [
  "Check your inbox for the invite",
  "We walk through your goals",
  "You see how Stadium can help",
];

/* What was just booked, in the visitor's own time zone. Without a time from the
   calendar (a direct visit, or blocked storage) it points at the invite. */
export default function BookingConfirmed() {
  const raw = useSyncExternalStore(subscribe, readBooking, () => null);
  const account = useAccountLink();
  let booking: Booking | null = null;
  try {
    booking = raw ? (JSON.parse(raw) as Booking) : null;
  } catch {}

  const start = booking ? new Date(booking.start) : null;
  const end = booking?.end ? new Date(booking.end) : null;
  const clock = (date: Date, zone = false) =>
    date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", ...(zone ? { timeZoneName: "short" } : {}) });
  const time = start && (end ? `${clock(start)} – ${clock(end, true)}` : clock(start, true));
  const weekday = start?.toLocaleDateString("en-US", { weekday: "long" });

  return (
    <>
      <span
        aria-hidden
        className="flex size-16 items-center justify-center rounded-full bg-accent-lime text-white"
      >
        <Check className="size-8" strokeWidth={3} />
      </span>
      <h1
        id="post-booking-title"
        className="mt-5 text-balance font-display text-heading-md text-pricing-ink md:text-display-confirm"
      >
        Thanks for booking your call
      </h1>
      <p className="mt-5 max-w-[27.5rem] text-balance font-sans text-body-md text-grey-500 md:text-body-lg">
        While you wait, get started to see how easy recognition, swag, and gifting can be.
      </p>

      <div className="mt-5 w-full max-w-[32.5rem] rounded-3xl bg-grey-100 p-4 text-left md:p-6">
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-grey-200 bg-white p-4 md:flex-nowrap md:gap-4 md:p-5">
          {start && (
            <div aria-hidden className="flex size-14 shrink-0 flex-col md:size-16 items-center justify-center rounded-xl bg-grey-100">
              <span className="font-sans text-eyebrow-sm uppercase text-grey-500">
                {start.toLocaleDateString("en-US", { month: "short" })}
              </span>
              <span className="mt-1 font-display text-heading-sm text-pricing-ink">{start.getDate()}</span>
            </div>
          )}
          <div className="min-w-[12.5rem] flex-1 md:min-w-0">
            <h2 className="font-display text-body-lg text-pricing-ink">Your Stadium demo call</h2>
            <p className="font-sans text-field-label font-normal normal-case text-grey-500 md:text-body-sm">
              {start ? (
                <>
                  <span className="sr-only">
                    {start.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })},{" "}
                  </span>
                  {weekday} · {time}
                </>
              ) : (
                "The date, time and joining link are in your calendar invite."
              )}
            </p>
          </div>
          {start && (
            <span className="rounded-full bg-status-success-tint px-3 py-1 font-sans text-field-hint font-semibold text-status-success-text">
              Confirmed
            </span>
          )}
        </div>

        <h2 className="mt-6 px-2 font-sans text-body-sm font-bold text-pricing-ink">What happens next</h2>
        <ol className="mt-4 flex flex-col gap-4 px-2">
          {STEPS.map((step, i) => (
            <li key={step} className="flex items-center gap-3 font-sans text-feature text-pricing-ink">
              <span
                aria-hidden
                className="flex size-7 shrink-0 items-center justify-center rounded-full border border-grey-200 bg-white text-field-hint font-bold"
              >
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <a
        href={account.href}
        className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-pricing-ink px-7 font-sans text-button-primary uppercase text-white transition-all duration-200 hover:bg-grey-700 active:scale-[0.98]"
      >
        {account.label}
      </a>
    </>
  );
}
