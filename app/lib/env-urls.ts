/* Per-environment outbound URLs — the rules live in the "Environments" tab of the
   URL sheet. ONE variable picks the row; everything below follows it.

     NEXT_PUBLIC_STADIUM_ENV   login domain (Login/Sign up, app links)     blog + case studies host
     staging                   https://app.staging.bystadium.com           dev.bystadium.com
     automation                https://app.automation.bystadium.com        dev.bystadium.com
     preprod                   https://app.preprod.bystadium.com           dev.bystadium.com
     production (default)      https://app.bystadium.com                   www.bystadium.com

   Unset / unknown = production, so a build that forgets the variable keeps today's live links.
   Optional per-value overrides (full origin, no trailing slash): NEXT_PUBLIC_APP_URL, NEXT_PUBLIC_BLOG_URL.
   NEXT_PUBLIC_* values are inlined at build time → changing the variable needs a redeploy.
   No "use client": imported by server components, client components and hooks alike. */

export type StadiumEnv = "staging" | "automation" | "preprod" | "production";

const TABLE: Record<StadiumEnv, { app: string; blog: string }> = {
  staging: { app: "https://app.staging.bystadium.com", blog: "https://dev.bystadium.com" },
  automation: { app: "https://app.automation.bystadium.com", blog: "https://dev.bystadium.com" },
  preprod: { app: "https://app.preprod.bystadium.com", blog: "https://dev.bystadium.com" },
  production: { app: "https://app.bystadium.com", blog: "https://www.bystadium.com" },
};

const raw = process.env.NEXT_PUBLIC_STADIUM_ENV?.trim().toLowerCase();
export const STADIUM_ENV: StadiumEnv = raw && raw in TABLE ? (raw as StadiumEnv) : "production";

const strip = (u: string) => u.replace(/\/+$/, "");

/** Login domain: Login / Sign up, the account menu, app deep links. */
export const APP_URL = strip(process.env.NEXT_PUBLIC_APP_URL || TABLE[STADIUM_ENV].app);
/** Host that serves the blog and the case studies. */
export const BLOG_URL = strip(process.env.NEXT_PUBLIC_BLOG_URL || TABLE[STADIUM_ENV].blog);

/** `appUrl("/shops/login")` → https://app.<env>.bystadium.com/shops/login */
export const appUrl = (path = "") => `${APP_URL}${path}`;
/** `blogUrl("/blog/x")`, `blogUrl("/case-overview/x")` → <blog host>/… */
export const blogUrl = (path = "") => `${BLOG_URL}${path}`;
