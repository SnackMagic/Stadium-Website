/* Intercom messenger — the floating chat widget, the same workspace the help
   centre (help.bystadium.com) uses. Loads under the gate the support widget has
   always had: analytics-capable deployments on an allowed host, or anywhere with
   NEXT_PUBLIC_WIDGETS_PREVIEW=true. No visitor data is passed to it. */

import { TRACKING, isTrackingActive } from "./config";

const SCRIPT_ID = "intercom-widget";

/* set when the script is blocked (ad blocker, network), so "Need Help?" can fall back */
let failed = false;

export const chatAvailable = () => !failed && (isTrackingActive() || TRACKING.widgetsPreview);

export function loadIntercom() {
  if (!chatAvailable() || document.getElementById(SCRIPT_ID)) return;

  window.intercomSettings = { app_id: TRACKING.intercomAppId, api_base: "https://api-iam.intercom.io" };

  /* Intercom's standard stub: calls made before the script arrives are queued */
  if (typeof window.Intercom !== "function") {
    const queue: unknown[] = [];
    window.Intercom = Object.assign((...args: unknown[]) => void queue.push(args), {
      q: queue,
      c: (args: unknown) => void queue.push(args),
    });
  }

  const script = document.createElement("script");
  script.id = SCRIPT_ID;
  script.async = true;
  script.src = `https://widget.intercom.io/widget/${encodeURIComponent(TRACKING.intercomAppId)}`;
  script.onerror = () => {
    failed = true;
    script.remove();
  };
  document.head.appendChild(script);
}
