/* The meeting a visitor just picked, carried from the calendar on the form to
   /thank-you. Only the times are kept: no names or contact details. */

export type Booking = { start: string; end?: string };

const KEY = "stadium:booking";
const START = /^(date|start|start_?time|start_?date(_?time)?|meeting_?start(_?time)?|slot_?start|date_?time|from)$/i;
const END = /^(end|end_?time|end_?date(_?time)?|meeting_?end(_?time)?|slot_?end|to)$/i;

/* An instant as ISO text, from ISO text or epoch seconds / milliseconds */
function instant(value: unknown): string | undefined {
  const date =
    typeof value === "number" && value > 1e9
      ? new Date(value < 1e11 ? value * 1000 : value)
      : typeof value === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(value)
        ? new Date(value)
        : null;
  return date && !Number.isNaN(date.getTime()) ? date.toISOString() : undefined;
}

/* The calendar's payload isn't documented, so the first object that holds a
   start time wins, however deeply it sits. */
function find(node: unknown, depth = 0): Booking | null {
  if (!node || typeof node !== "object" || depth > 5) return null;
  const entries = Object.entries(node);
  const pick = (pattern: RegExp) =>
    entries.map(([key, value]) => (pattern.test(key) ? instant(value) : undefined)).find(Boolean);
  const start = pick(START);
  if (start) return { start, end: pick(END) };
  for (const [, value] of entries) {
    const found = find(value, depth + 1);
    if (found) return found;
  }
  return null;
}

/* False when the payload held no start time */
export function saveBooking(payload: unknown): boolean {
  const booking = find(payload);
  if (!booking) return false;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(booking));
  } catch {
    // storage blocked: the thank-you page points at the invite instead
  }
  return true;
}

export function clearBooking() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {}
}

/* The raw string, so useSyncExternalStore gets a stable snapshot */
export function readBooking(): string | null {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

/* Whether the person who just sent the form still needs an account (from the
   lead API): picks "Create account" or "Log in". A yes/no only. */
const SIGNUP_KEY = "stadium:signup-required";

export function saveSignupRequired(value: boolean | undefined) {
  try {
    if (typeof value === "boolean") sessionStorage.setItem(SIGNUP_KEY, String(value));
    else sessionStorage.removeItem(SIGNUP_KEY);
  } catch {}
}

/* "true" | "false" | null (unknown: a direct visit, or blocked storage) */
export function readSignupRequired(): string | null {
  try {
    return sessionStorage.getItem(SIGNUP_KEY);
  } catch {
    return null;
  }
}
