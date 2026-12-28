"use client";

import { useSyncExternalStore } from "react";
import { CalendarDays, Clock } from "lucide-react";

import { readBooking, type Booking } from "@/app/lib/booking";

const subscribe = () => () => {};

/* /thank-you: what was just booked, in the visitor's own time zone. Without a
   time from the calendar (a direct visit, or blocked storage) it points at the
   invite instead. */
export default function BookingDetails() {
  const raw = useSyncExternalStore(subscribe, readBooking, () => null);
  let booking: Booking | null = null;
  try {
    booking = raw ? (JSON.parse(raw) as Booking) : null;
  } catch {}

  const start = booking ? new Date(booking.start) : null;
  const end = booking?.end ? new Date(booking.end) : null;
  const day = start?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  const clock = (date: Date, zone = false) =>
    date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", ...(zone ? { timeZoneName: "short" } : {}) });
  const time = start && (end ? `${clock(start)} – ${clock(end, true)}` : clock(start, true));

  return (
    <div className="mt-6 flex w-full flex-col gap-3 rounded-2xl border border-grey-200 p-5 text-left">
      <h2 className="font-sans text-body-lg font-bold text-grey-700">Your Stadium demo call</h2>
      {start && (
        <dl className="flex flex-col gap-2 font-sans text-body-md text-grey-700">
          <div className="flex items-center gap-2.5">
            <dt>
              <CalendarDays aria-hidden className="size-4" />
              <span className="sr-only">Date</span>
            </dt>
            <dd>{day}</dd>
          </div>
          <div className="flex items-center gap-2.5">
            <dt>
              <Clock aria-hidden className="size-4" />
              <span className="sr-only">Time</span>
            </dt>
            <dd>{time}</dd>
          </div>
        </dl>
      )}
      <p className="font-sans text-body-md text-grey-600">
        We’ll walk through your goals and show you how Stadium can help.{" "}
        {start ? "Your calendar invite has the joining link." : "The date, time and joining link are in your calendar invite."}
      </p>
    </div>
  );
}
