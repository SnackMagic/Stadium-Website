"use client";

/* Shown when the lead is saved but no meeting can be picked, instead of sending
   the visitor to another page. Native <dialog> + showModal(), as the packages
   modal: top layer (above the calendar's overlay), focus trap, Escape. */

import { CalendarCheck, CalendarClock } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";

import type { CalendarIssue } from "./scheduler";

const COPY = {
  "already-booked": {
    icon: CalendarCheck,
    title: "You’re already booked!",
    body: "There’s already a meeting on the calendar for this email. Check your inbox for the invite, where you can reschedule or cancel. We’ve saved your new details too.",
  },
  unavailable: {
    icon: CalendarClock,
    title: "We’ve got your details",
    body: "Our calendar didn’t open this time. No worries, we’ll email you shortly to pick a time.",
  },
};

/* Mount it to show it (client only: it renders into <body>). */
export default function CalendarNotice({ issue, onClose }: { issue: CalendarIssue; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const bodyId = useId();
  const { icon: Icon, title, body } = COPY[issue];

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return createPortal(
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={bodyId}
      onClose={onClose}
      className="modal-in m-auto w-[calc(100%-2rem)] max-w-[28rem] rounded-2xl border-0 bg-white p-8 text-center shadow-form backdrop:bg-modal-scrim"
    >
      <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-grey-100 text-pricing-ink">
        <Icon aria-hidden className="size-6" strokeWidth={2} />
      </span>
      <h2 id={titleId} className="mt-5 font-display text-heading-sm text-pricing-ink">
        {title}
      </h2>
      <p id={bodyId} className="mt-3 font-sans text-body-md text-grey-600">
        {body}
      </p>
      <button
        type="button"
        onClick={() => ref.current?.close()}
        className="mt-7 inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-full bg-pricing-ink font-sans text-button-primary uppercase text-white transition-colors duration-200 hover:bg-black"
      >
        Got it
      </button>
    </dialog>,
    document.body
  );
}
