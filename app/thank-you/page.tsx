import type { Metadata } from "next";

import BookingConfirmed from "../components/post-booking/BookingConfirmed";
import PostBooking from "../components/PostBooking";

/* /thank-you — recreated from https://www.bystadium.com/thank-you (measured
   live 2026-10-01). BookACallForm redirects here
   (ENV_CONFIG.THANK_YOU_PAGE_URL) once a call is booked in ChiliPiper.
   Layout: components/PostBooking.tsx. */

export const metadata: Metadata = {
  title: "Thanks for booking your call | Stadium",
  description:
    "Your call is on the calendar. While you wait, get started with recognition, swag, and gifting on Stadium.",
  /* post-conversion page — keep it out of search results */
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <PostBooking fullNav>
      <BookingConfirmed />
    </PostBooking>
  );
}
