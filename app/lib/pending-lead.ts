/* The lead whose visitor closed the calendar, so /call-not-booked can offer it
   again. Held in memory ONLY (it is personal data): it survives a client-side
   navigation and is gone on reload or a direct visit. */

type Lead = Record<string, unknown>;

let pending: Lead | null = null;

export const setPendingLead = (lead: Lead | null) => {
  pending = lead;
};
export const getPendingLead = () => pending;
