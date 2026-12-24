/* ChiliPiper scheduling calendar. Only call openScheduler AFTER the lead has
   been saved: every way out of here ends in onBooked or onNotBooked. */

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
  onBooked,
  onNotBooked,
}: {
  domain: string;
  router: string;
  lead: Record<string, unknown>;
  debug: boolean;
  onBooked: () => void;
  onNotBooked: () => void;
}) {
  if (!(await loadChiliPiper())) {
    console.error("ChiliPiper did not load; the lead is saved but no calendar can open.");
    onNotBooked();
    return;
  }

  let booked = false;
  let left = false;
  let routed = false;

  const notBooked = () => {
    clearTimeout(watchdog);
    clearTimeout(routeTimer);
    if (booked || left) return;
    left = true;
    onNotBooked();
  };

  const confirmBooked = () => {
    clearTimeout(watchdog);
    clearTimeout(routeTimer);
    if (booked) return;
    booked = true;
    onBooked();
  };

  const watchdog = setTimeout(() => notBooked(), OPEN_TIMEOUT_MS);
  const routeTimer = setTimeout(() => {
    if (!routed) notBooked();
  }, ROUTE_TIMEOUT_MS);

  /* The router does not call onClose: on close (and possibly after booking) it
     posts a REDIRECT that ChiliPiper's script follows to another site. A
     capture listener runs first, so the visitor stays on this one. */
  window.addEventListener(
    "message",
    (event: MessageEvent) => {
      if (!CHILIPIPER_ORIGIN.test(event.origin)) return;
      clearTimeout(watchdog);
      const data = event.data as { action?: unknown; url?: unknown } | null;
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
        notBooked();
      }
    },
    true
  );

  try {
    chiliPiper()!.submit!(domain, router, {
      titleStyle: "Thanks! What time works best for a quick call?",
      debug,
      map: true,
      trigger: "ThirdPartyForm",
      lead,
      onSuccess: confirmBooked,
      onClose: notBooked,
      onError: (err: unknown) => {
        console.error("ChiliPiper error:", err);
        // With time slots on screen the visitor can carry on; before that, leave
        if (!routed) notBooked();
      },
    });
  } catch (err) {
    console.error("ChiliPiper could not open:", err);
    notBooked();
  }
}
