import type { Metadata } from "next";

import NotBooked from "../components/post-booking/NotBooked";
import PostBooking from "../components/PostBooking";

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
      <NotBooked />
    </PostBooking>
  );
}
