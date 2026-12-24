"use client";

import { CircleAlert, X } from "lucide-react";
import { useEffect, useEffectEvent } from "react";
import { createPortal } from "react-dom";

const VISIBLE_MS = 10000;

/* Error toast, bottom centre of the screen. Mount it to show it (client only:
   it renders into <body> so no card or transform can clip it). */
export default function ErrorToast({ message, onClose }: { message: string; onClose: () => void }) {
  const close = useEffectEvent(onClose);
  useEffect(() => {
    const timer = setTimeout(() => close(), VISIBLE_MS);
    return () => clearTimeout(timer);
  }, []);

  return createPortal(
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[10000] flex justify-center px-4">
      <div
        role="alert"
        className="field-menu-in pointer-events-auto flex max-w-[30rem] items-start gap-2.5 rounded-xl border border-field-error bg-field-error-tint px-4 py-3 font-sans text-field text-field-error shadow-dropdown"
      >
        <CircleAlert aria-hidden className="mt-px size-4 shrink-0" strokeWidth={2} />
        <p>{message}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss"
          className="-mr-1 inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-black/5"
        >
          <X aria-hidden className="size-3.5" strokeWidth={2} />
        </button>
      </div>
    </div>,
    document.body
  );
}
