"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ENV_CONFIG, gtagEvent } from "@/app/components/BookACallForm";
import CalendarNotice from "@/app/components/book-a-call/CalendarNotice";
import { openScheduler, type CalendarIssue } from "@/app/components/book-a-call/scheduler";
import { getPendingLead, setPendingLead } from "@/app/lib/pending-lead";

import { useAccountLink } from "./account";

const CALENDAR_ID = "not-booked-calendar";

/* The same calendar the form opened, shown inside the page. It needs the lead,
   which is only in memory after a client-side arrival from the form; on a
   reload or direct visit the page sends people back to the form instead. */
export default function NotBooked() {
  const router = useRouter();
  const account = useAccountLink();
  /* "none" until the effect knows better, so server and client first paint match */
  const [state, setState] = useState<"none" | "calendar" | "failed" | "booked">("none");
  const [issue, setIssue] = useState<CalendarIssue | null>(null);
  const [lead, setLead] = useState<Record<string, unknown> | null>(null);

  /* read after hydration, a tick later so a remount (React strict mode) can't
     submit the lead twice */
  useEffect(() => {
    const read = setTimeout(() => {
      const pending = getPendingLead();
      if (!pending || ENV_CONFIG.IS_SIMULATED) return;
      setLead(pending);
      setState("calendar");
    }, 0);
    return () => clearTimeout(read);
  }, []);

  /* runs once the calendar's box is on the page: ChiliPiper needs it to exist */
  useEffect(() => {
    if (!lead) return;
    const attempt = new AbortController();
    let redirect: ReturnType<typeof setTimeout> | undefined;
    const start = setTimeout(() => {
      void openScheduler({
        domain: ENV_CONFIG.CHILI_PIPER_DOMAIN,
        router: ENV_CONFIG.CHILI_PIPER_ROUTER,
        debug: ENV_CONFIG.ENVIRONMENT !== "production",
        lead,
        domElement: `#${CALENDAR_ID}`,
        signal: attempt.signal,
        onBooked: () => {
          gtagEvent("call-booked");
          setState("booked");
          const gmail = String(lead.email ?? "").toLowerCase().includes("@gmail");
          redirect = setTimeout(
            () => {
              setPendingLead(null);
              router.push(ENV_CONFIG.THANK_YOU_PAGE_URL);
            },
            gmail ? 10000 : 3000,
          );
        },
        onNotBooked: () => {},
        onFailed: (problem) => {
          setState("failed");
          setIssue(problem);
        },
      });
    }, 0);
    return () => {
      clearTimeout(start);
      clearTimeout(redirect);
      attempt.abort();
    };
  }, [lead, router]);

  return (
    <>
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
        {state === "calendar" || state === "booked"
          ? "No worries, we’ll email you shortly. Or pick a time now."
          : "No worries, we’ll email you shortly to pick a time."}
      </p>
      <p role="status" className="sr-only">
        {state === "booked" ? "Your call is booked. Taking you to your booking details…" : ""}
      </p>

      {state === "calendar" || state === "booked" ? (
        <div className="mt-4 w-full max-w-[40rem] rounded-[2rem] bg-grey-100 p-2 md:p-4">
          <div
            id={CALENDAR_ID}
            className="min-h-[35rem] w-full overflow-hidden rounded-3xl border border-grey-200 bg-white"
          />
        </div>
      ) : (
        state === "none" && (
          <Link
            href="/book-a-call"
            className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-pricing-ink px-7 font-sans text-button-primary uppercase text-white transition-all duration-200 hover:bg-grey-700 active:scale-[0.98]"
          >
            Choose a time
          </Link>
        )
      )}

      <a
        href={account.href}
        className="mt-6 inline-flex items-center gap-2 font-sans text-body-md font-semibold text-pricing-ink hover:underline"
      >
        Get started without a call
        <ArrowRight aria-hidden className="size-4" />
      </a>
      {issue && <CalendarNotice issue={issue} onClose={() => setIssue(null)} />}
    </>
  );
}
