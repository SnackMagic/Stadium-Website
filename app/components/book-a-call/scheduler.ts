/* ChiliPiper scheduling calendar. Only call openScheduler AFTER the lead has
   been saved: every way out of here ends in onBooked (meeting picked),
   onNotBooked (visitor closed it) or onFailed (it couldn't be offered). */

const SCRIPT_URL = "https://snackmagic.chilipiper.com/concierge-js/cjs/concierge.js";
const CHILIPIPER_ORIGIN = /^https:\/\/([a-z0-9-]+\.)*chilipiper\.com$/;
/* The router's own "closed without booking" redirect (set in ChiliPiper admin) */
const NOT_BOOKED_PATH = /\/call-not-booked\/?(\?|#|$)/;
const BOOKED_PATH = /\/thank-you\/?(\?|#|$)/;

const SCRIPT_TIMEOUT_MS = 8000;
/* No word from the calendar this long after submit = it never opened */
const OPEN_TIMEOUT_MS = 15000;
/* Started but never reached time slots (or a "not eligible" screen). Its close
   button lives inside its own frame, so a stuck one has no way out. */
const ROUTE_TIMEOUT_MS = 45000;

import { clearBooking, saveBooking } from "@/app/lib/booking";

export type CalendarIssue = "already-booked" | "unavailable";

/* The router refuses a second meeting for the same guest ("Guest already has a
   meeting booked on this router…"). The wording arrives in different shapes. */
const ALREADY_BOOKED = /already\s+(has\s+a\s+meeting\s+)?(booked|scheduled)|duplicated booking/i;
const isAlreadyBooked = (detail: unknown) => {
  try {
    return ALREADY_BOOKED.test(JSON.stringify(detail) ?? "");
  } catch {
    return false;
  }
};

/* One listener for the page, pointed at the latest calendar, so an earlier
   attempt can't swallow the next one's messages. */
let current: ((event: MessageEvent) => void) | null = null;
let listening = false;
function listen(handler: (event: MessageEvent) => void) {
  current = handler;
  if (listening) return;
  listening = true;
  window.addEventListener("message", (event) => current?.(event), true);
}

/* Takes ChiliPiper's overlay down the way its own close button does. */
function closeCalendar() {
  document.querySelectorAll<HTMLIFrameElement>("iframe.chilipiper-frame").forEach((frame) => {
    const layout = frame.parentElement;
    if (!layout || frame.style.height === "0px") return; // not on screen
    window.dispatchEvent(
      new MessageEvent("message", {
        data: { action: "close" },
        origin: "https://snackmagic.chilipiper.com",
        source: frame.contentWindow,
      })
    );
    if (layout.isConnected && layout !== document.body) layout.style.display = "none";
  });
}

type ChiliPiperWindow = Window & {
  ChiliPiper?: { submit?: (domain: string, router: string, options: unknown) => void };
};
const chiliPiper = () => (window as ChiliPiperWindow).ChiliPiper;

let loading: Promise<boolean> | null = null;

/* Resolves false (never rejects) when the script is blocked or slow. A failed
   load is forgotten so the next call tries again. */
export function loadChiliPiper(): Promise<boolean> {
  if (chiliPiper()?.submit) return Promise.resolve(true);
  loading ??= new Promise<boolean>((resolve) => {
    const script = document.createElement("script");
    const done = () => {
      clearTimeout(timer);
      const ready = !!chiliPiper()?.submit;
      if (!ready) {
        script.remove();
        loading = null;
      }
      resolve(ready);
    };
    const timer = setTimeout(done, SCRIPT_TIMEOUT_MS);
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = done;
    script.onerror = done;
    document.body.appendChild(script);
  });
  return loading;
}

export async function openScheduler({
  domain,
  router,
  lead,
  debug,
  domElement,
  signal,
  onBooked,
  onNotBooked,
  onFailed,
}: {
  domain: string;
  router: string;
  lead: Record<string, unknown>;
  debug: boolean;
  /* selector: show the calendar inside the page instead of as a popup */
  domElement?: string;
  /* abandons the attempt (the inline calendar's page was left) */
  signal?: AbortSignal;
  onBooked: () => void;
  onNotBooked: () => void;
  onFailed: (issue: CalendarIssue) => void;
}) {
  const ready = await loadChiliPiper();
  if (signal?.aborted) return;
  if (!ready) {
    console.error("ChiliPiper did not load; the lead is saved but no calendar can open.");
    onFailed("unavailable");
    return;
  }

  clearBooking();
  let booked = false;
  let left = false;
  let routed = false;

  /* Ends the attempt without a booking. True the first time only. */
  const leave = () => {
    clearTimeout(watchdog);
    clearTimeout(routeTimer);
    if (booked || left) return false;
    left = true;
    return true;
  };

  const notBooked = () => {
    if (!leave()) return;
    onNotBooked();
    /* the next page arrives without a reload, so the popup has to go by hand */
    if (!domElement) closeCalendar();
  };

  const fail = (issue: CalendarIssue) => {
    if (!leave()) return;
    onFailed(issue); // first, so closing the overlay can't count as "not booked"
    closeCalendar();
  };

  const confirmBooked = () => {
    clearTimeout(watchdog);
    clearTimeout(routeTimer);
    if (booked) return;
    booked = true;
    onBooked();
  };

  const watchdog = setTimeout(() => fail("unavailable"), OPEN_TIMEOUT_MS);
  const routeTimer = setTimeout(() => {
    if (!routed) fail("unavailable");
  }, ROUTE_TIMEOUT_MS);

  signal?.addEventListener("abort", () => void leave(), { once: true });

  /* The router does not call onClose. Its close button posts "close", acted on
     at once; it can also post a REDIRECT (on close or after booking) that
     ChiliPiper's script follows to another site. A capture listener runs first,
     so the visitor stays on this one. */
  listen((event) => {
    if (!CHILIPIPER_ORIGIN.test(event.origin)) return;
    clearTimeout(watchdog);
    const data = event.data as { action?: unknown; url?: unknown } | null;
    /* The picked time, for the thank-you page */
    if (data?.action === "booking-confirmed" || data?.action === "booked") {
      const { args } = event.data as { args?: unknown };
      if (!saveBooking(args ?? data) && debug) {
        console.info("ChiliPiper booking: no start time found in", Object.keys((args ?? data) as object));
      }
      confirmBooked(); // so closing the confirmation screen can't read as "not booked"
    }
    if (data?.action === "close") notBooked(); // does nothing once booked or failed
    if (data?.action === "error" && isAlreadyBooked(data)) fail("already-booked");
    if (data?.action === "prospect-routed" || data?.action === "prospect-disqualified") {
      routed = true;
    }
    if (data?.action !== "REDIRECT") return;
    const url = String(data.url);
    if (booked || BOOKED_PATH.test(url)) {
      event.stopImmediatePropagation();
      confirmBooked();
    } else if (NOT_BOOKED_PATH.test(url)) {
      event.stopImmediatePropagation();
      notBooked(); // does nothing after a failure: the visitor stays here
    }
  });

  try {
    chiliPiper()!.submit!(domain, router, {
      titleStyle: "Thanks! What time works best for a quick call?",
      debug,
      map: true,
      trigger: "ThirdPartyForm",
      lead,
      ...(domElement ? { domElement } : {}),
      onSuccess: confirmBooked,
      onClose: notBooked,
      onError: (err: unknown) => {
        console.error("ChiliPiper error:", err);
        const detail = err as { message?: unknown; error?: unknown } | null;
        if (isAlreadyBooked([detail?.message, detail?.error, String(err)])) fail("already-booked");
        // With time slots on screen the visitor can carry on; before that, give up
        else if (!routed) fail("unavailable");
      },
    });
  } catch (err) {
    console.error("ChiliPiper could not open:", err);
    fail("unavailable");
  }
}
