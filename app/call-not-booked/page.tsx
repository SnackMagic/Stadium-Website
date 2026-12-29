import type { Metadata } from "next";

import PostBooking from "../components/PostBooking";
import { appUrl } from "@/app/lib/env-urls";

/* /call-not-booked — imported from https://dev.bystadium.com/call-not-booked
   (measured 2026-12-25). BookACallForm sends visitors here when their details
   were saved and they closed the calendar without picking a time (calendar
   failures show a dialog on the form instead). Layout: components/PostBooking.tsx. */

export const metadata: Metadata = {
  title: "Call Not Booked | Stadium",
  description:
    "You haven’t selected a time yet. We’ll email you shortly to pick one.",
  robots: { index: false, follow: false },
};

export default function CallNotBookedPage() {
  return (
    <PostBooking>
      <p className="rounded-full bg-status-warning-tint px-3 py-1 font-sans text-field-hint font-semibold text-status-warning-text">
        Just one more step
      </p>
      <h1
        id="post-booking-title"
        className="mt-4 text-balance font-display text-heading-md text-pricing-ink md:text-display-confirm"
      >
        You haven’t selected a time
      </h1>
      <p className="mt-4 max-w-[32.5rem] text-balance font-sans text-body-md text-grey-500 md:text-body-lg">
        No worries, we’ll email you shortly to select a time. In the meantime, why wait? Get started to
        see how easy it is to recognize and celebrate your team in one place.
      </p>
      <a
        href={appUrl("/dashboard")}
        className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-pricing-ink px-7 font-sans text-button-primary uppercase text-white transition-all duration-200 hover:bg-grey-700 active:scale-[0.98]"
      >
        Get started
      </a>
    </PostBooking>
  );
}
