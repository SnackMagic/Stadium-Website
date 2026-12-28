"use client";

import { useSyncExternalStore } from "react";

import { readSignupRequired } from "@/app/lib/booking";
import { appUrl } from "@/app/lib/env-urls";

const subscribe = () => () => {};

/* Where the after-booking button goes: sign up or log in, as the lead API
   answered when the form was sent. Unknown (a direct visit) stays neutral. */
export function useAccountLink() {
  const required = useSyncExternalStore(subscribe, readSignupRequired, () => null);
  if (required === "true") return { label: "Create account", href: appUrl("/dashboard?signUp=true") };
  if (required === "false") return { label: "Log in", href: appUrl("/dashboard") };
  return { label: "Get started", href: appUrl("/dashboard") };
}
