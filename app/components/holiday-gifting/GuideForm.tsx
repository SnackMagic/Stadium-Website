"use client";

import { useState, type FormEvent } from "react";
import { LoaderCircle } from "lucide-react";

import { ENV_CONFIG, getCookie } from "../BookACallForm";
import { trackEvent } from "@/app/lib/tracking/dataLayer";

/* The live page's HubSpot form (one email field). HubSpot sends the emailed copy. */
const FORM_GUID =
  process.env.NEXT_PUBLIC_HUBSPOT_HOLIDAY_GUIDE_FORM_GUID || "0e573a63-b06b-4185-b70d-f42f89144184";
const REPORT_URL = "https://go.bystadium.com/hubfs/2026%20Holiday%20Gifting%20Report.pdf";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function GuideForm() {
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
      if (!ENV_CONFIG.IS_SIMULATED) {
        const hutk = getCookie("hubspotutk");
        const res = await fetch(
          `https://api.hsforms.com/submissions/v3/integration/submit/${ENV_CONFIG.HUBSPOT_PORTAL_ID}/${FORM_GUID}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              fields: [{ objectTypeId: "0-1", name: "email", value }],
              context: {
                pageUri: window.location.href,
                pageName: "Holiday Gifting",
                ...(hutk ? { hutk } : {}),
              },
            }),
            signal: AbortSignal.timeout(20000),
          },
        );
        if (!res.ok) throw new Error(`HubSpot answered ${res.status}`);
      }
      trackEvent("holiday_guide_download", { form_name: "2026 Holiday Gift Guide" });
      setStatus("done");
    } catch (err) {
      console.error("Holiday guide form:", err);
      setError("Something went wrong. Please try again in a few minutes.");
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="flex flex-col gap-3">
        <p className="font-display text-[1.5625rem] leading-[1.04] text-pricing-ink">Your report is ready!</p>
        <a
          href={REPORT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit font-sans text-body-lg font-bold text-pricing-ink underline underline-offset-2"
        >
          Holiday Gifting Report
        </a>
        <p className="font-sans text-small text-[#6b6c71]">
          We’ve also emailed you a copy so you can access it anytime.
        </p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-3">
      <label htmlFor="guide-email" className="sr-only">
        Work email
      </label>
      <input
        id="guide-email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com*"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "guide-email-error" : undefined}
        className="h-12 w-full rounded-lg border border-[#d4d5d9] bg-white px-4 font-sans text-base text-pricing-ink placeholder:text-[#6b6c71] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pricing-ink aria-invalid:border-[#c4162a]"
      />
      {error && (
        <p id="guide-email-error" role="alert" className="font-sans text-small text-[#c4162a]">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex h-button-h w-full items-center justify-center gap-2 rounded-full bg-pricing-ink px-button-x font-sans text-button-primary uppercase text-white shadow-button inset-shadow-button-dark transition-all duration-200 hover:bg-[#2a2b30] active:scale-[0.98] disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pricing-ink"
      >
        {status === "sending" && <LoaderCircle aria-hidden className="size-4 animate-spin" />}
        Download report
      </button>
    </form>
  );
}
