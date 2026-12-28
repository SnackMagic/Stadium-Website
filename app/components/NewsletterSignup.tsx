"use client";

import { useId, useState, type FormEvent } from "react";
import { LoaderCircle } from "lucide-react";

/* Footer signup: HubSpot's "Subscribe to Stadium Newsletter" form (one email
   field), posted directly rather than through HubSpot's embed script. Every
   environment subscribes to the real list unless the GUID is overridden. */
const PORTAL_ID = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID || "8084862";
const FORM_GUID =
  process.env.NEXT_PUBLIC_HUBSPOT_NEWSLETTER_FORM_GUID || "ad7c569a-20ff-4df3-a096-9bd07657e01e";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function NewsletterSignup() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    const value = email.trim();
    if (!EMAIL.test(value)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setStatus("sending");
    try {
      if (process.env.NEXT_PUBLIC_APP_MODE !== "mock") {
        const hutk = document.cookie.match(/(?:^|; )hubspotutk=([^;]+)/)?.[1];
        const res = await fetch(
          `https://api.hsforms.com/submissions/v3/integration/submit/${PORTAL_ID}/${FORM_GUID}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              fields: [{ objectTypeId: "0-1", name: "email", value }],
              context: { pageUri: window.location.href, pageName: "Newsletter", ...(hutk ? { hutk } : {}) },
            }),
            signal: AbortSignal.timeout(20000),
          },
        );
        if (!res.ok) throw new Error(`HubSpot answered ${res.status}`);
      }
      setStatus("done");
    } catch (err) {
      console.error("Newsletter signup:", err);
      setError("Something went wrong. Please try again.");
      setStatus("idle");
    }
  }

  return (
    <div className="flex w-full max-w-[24rem] flex-col gap-3">
      <p id={`${id}-title`} className="font-sans text-[1rem] font-semibold text-white">
        Subscribe to the Stadium newsletter
      </p>
      {status === "done" ? (
        <p role="status" className="font-sans text-body-md text-grey-400">
          Thank you for subscribing!
        </p>
      ) : (
        <form noValidate onSubmit={submit} aria-labelledby={`${id}-title`} className="flex gap-2">
          <label htmlFor={id} className="sr-only">
            Email address
          </label>
          <input
            id={id}
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            className="h-button-h min-w-0 flex-1 rounded-full border border-white/30 bg-transparent px-4 font-sans text-body-md text-white placeholder:text-grey-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex h-button-h shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-button-x font-sans text-button-primary uppercase text-black transition-colors duration-200 hover:bg-grey-100 disabled:opacity-70 focus-visible:outline-white"
          >
            {status === "sending" && <LoaderCircle aria-hidden className="size-4 animate-spin" />}
            Subscribe
          </button>
        </form>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="font-sans text-body-md text-[#ff8a9e]">
          {error}
        </p>
      )}
    </div>
  );
}
