import createMDX from '@next/mdx'
import type { NextConfig } from "next";

/* Script/connection allow-list, REPORT-ONLY for now: browsers log what it would block (in the console)
   and block nothing. Add any missing vendor, verify on a production build, then move these directives
   into the enforced Content-Security-Policy below. Tags added inside GTM need their hosts listed here. */
const REPORT_ONLY_CSP = Object.entries({
  "default-src": ["'self'"],
  "script-src": [
    "'self'", "'unsafe-inline'",
    "https://*.googletagmanager.com", "https://*.osano.com", "https://widget.intercom.io", "https://js.intercomcdn.com",
    "https://js.hs-scripts.com", "https://*.hubspot.com", "https://*.hs-analytics.net", "https://*.hs-banner.com",
    "https://*.hscollectedforms.net", "https://*.hsadspixel.net", "https://*.usemessages.com", "https://*.clarity.ms",
    "https://snackmagic.chilipiper.com", "https://acsbapp.com", "https://*.acsbapp.com",
    "https://www.google.com", "https://www.gstatic.com", "https://www.googleadservices.com",
    "https://*.doubleclick.net", "https://snap.licdn.com", "https://www.redditstatic.com", "https://bat.bing.com",
  ],
  "connect-src": [
    "'self'",
    "https://*.bystadium.com", "https://api.snackmagic.com", "https://test-api.snackmagic.com",
    "https://*.googletagmanager.com", "https://*.google-analytics.com", "https://*.analytics.google.com",
    "https://www.google.com", "https://*.doubleclick.net", "https://*.osano.com", "https://*.intercom.io",
    "wss://*.intercom.io", "https://*.intercomcdn.com", "https://*.intercom-messenger.com",
    "wss://*.intercom-messenger.com", "https://*.hubspot.com",
    "https://*.hsforms.com", "https://*.hubapi.com", "https://*.hs-banner.com", "https://*.hscollectedforms.net",
    "https://*.clarity.ms", "https://*.chilipiper.com", "https://*.acsbapp.com",
    "https://*.linkedin.com", "https://*.reddit.com", "https://bat.bing.com",
  ],
  "frame-src": [
    "'self'",
    "https://www.youtube-nocookie.com", "https://www.youtube.com", "https://www.google.com",
    "https://*.googletagmanager.com", "https://*.chilipiper.com", "https://*.osano.com", "https://*.hubspot.com",
    "https://*.doubleclick.net", "https://intercom-sheets.com",
  ],
  "style-src": ["'self'", "'unsafe-inline'", "https:"],
  "img-src": ["'self'", "data:", "blob:", "https:"],
  "font-src": ["'self'", "data:", "https:"],
  "media-src": ["'self'", "blob:", "https:"],
  "worker-src": ["'self'", "blob:"],
})
  .map(([directive, sources]) => `${directive} ${sources.join(" ")}`)
  .join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  images: {
    /* Vercel's image optimizer is over its plan quota, so every /_next/image
       request on the deployed site returns 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED
       and images render blank. Serve the files from public/ as-is instead.
       Remove this line (or raise the Vercel image-optimization limit) to go
       back to resized WebP/AVIF. */
    unoptimized: true,
    /* Next 16 allow-lists image qualities (default [75] only). Photos use 90,
       UI mockups with fine text use 100 (near-lossless WebP) — see
       design.md "Image quality". */
    qualities: [75, 90, 100],
  },
  /* Old URLs → their pages on this site (permanent, 308). Sources match exactly (nothing below
     them), and query strings (utm_* etc.) are carried over to the destination. */
  async redirects() {
    const moved: [string, string][] = [
      ["/recognition-platform", "/recognition"],
      ["/snackmagic", "/snacks"],
      ["/wallet", "/wallets-and-budgets"],
      ["/solutions/teams/human-resources", "/impact/hr"],
      ["/kudos-program", "/recognition#kudos"],
      ["/automated-gifting", "/gifting#automated-gifting"],
      ["/bulk-swag", "/swag#bulk-swag"],
      ["/on-demand-swag", "/swag#on-demand-swag"],
      ["/shops", "/swag#branded-stores"],
    ];
    return moved.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  /* Hero / infrastructure clips are 4–7 MB each and the hero rotates through
     all five forever. public/ files default to `max-age=0`, so every rotation
     re-requested (or revalidated) them — a media request was in flight at
     almost every moment. Let the browser keep them. */
  async headers() {
    return [
      /* Security headers — mirrors what www.bystadium.com serves (securityheaders.com).
         The ENFORCED CSP is limited to directives that cannot break scripts/styles/media:
         frame-ancestors + form-action (clickjacking and form hijacking), base-uri, and
         object-src 'self' (card graphics are same-origin SVGs shown through <object>).
         Scripts and connections are covered by REPORT_ONLY_CSP above. The contact form
         submits to HubSpot with fetch(), which form-action does not govern. */
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'self'; form-action 'self' https://forms.hsforms.com https://forms-eu1.hsforms.com; base-uri 'self'; object-src 'self'",
          },
          { key: "Content-Security-Policy-Report-Only", value: REPORT_ONLY_CSP },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), usb=(), bluetooth=(), serial=(), display-capture=()",
          },
          /* 0 = off: the legacy browser XSS filter is deprecated and was itself exploitable. */
          { key: "X-XSS-Protection", value: "0" },
          /* Keep staging out of search results. Staging only, so a production build that forgets
             NEXT_PUBLIC_APP_ENV is never de-indexed. */
          ...(process.env.NEXT_PUBLIC_APP_ENV === "staging"
            ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]
            : []),
        ],
      },
      {
        source: "/videos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
};

const withMDX = createMDX({
  // Add markdown plugins here, as desired
})

// Merge MDX config with Next.js config
export default withMDX(nextConfig)
