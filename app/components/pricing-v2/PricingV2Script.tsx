"use client";

import { useEffect } from "react";

import { brandMarkup, type PricingBrand } from "./brand";
import { SCRIPT } from "./script";

/* /pricing V2 — the CEO's "January version: Stadium pricing" artifact, ported 1:1
   (everything between its header and footer). The markup, CSS and calculator script
   are carried over verbatim (see markup.ts / script.ts / pricing-v2.css) rather than
   re-authored with design tokens, so the page stays an exact replica.

   PricingV2.tsx (server) renders the markup for SEO without hydrating it; this client
   half resets it on mount and the original
   vanilla-JS script runs against it. Every listener the script registers is
   recorded and removed on unmount (client navigation / Strict Mode remounts). */
export default function PricingV2Script({ brand }: { brand?: PricingBrand }) {
  useEffect(() => {
    const el = document.getElementById("pv2");
    if (!el) return;
    el.innerHTML = brandMarkup(brand);

    const added: [EventTarget, string, EventListenerOrEventListenerObject, unknown][] = [];
    const observers: MutationObserver[] = [];
    const proto = EventTarget.prototype;
    const origAdd = proto.addEventListener;
    const OrigMO = window.MutationObserver;
    proto.addEventListener = function (
      this: EventTarget,
      type: string,
      fn: EventListenerOrEventListenerObject | null,
      opts?: boolean | AddEventListenerOptions,
    ) {
      if (fn && (this === document || this === window)) added.push([this, type, fn, opts]);
      return origAdd.call(this, type, fn, opts);
    };
    window.MutationObserver = class extends OrigMO {
      constructor(cb: MutationCallback) {
        super(cb);
        observers.push(this);
      }
    };
    try {
      new Function(SCRIPT)();
    } catch (err) {
      console.error("[pricing-v2] script failed", err);
    } finally {
      proto.addEventListener = origAdd;
      window.MutationObserver = OrigMO;
    }

    return () => {
      added.forEach(([t, type, fn, opts]) =>
        t.removeEventListener(type, fn, opts as boolean | EventListenerOptions),
      );
      observers.forEach((o) => o.disconnect());
      el.innerHTML = "";
    };
  }, [brand]);

  return null;
}
