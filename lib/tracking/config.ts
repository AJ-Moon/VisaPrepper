// Paid-social measurement for the marketing site only. The app
// (app.visaprepper.com) never loads the Meta Pixel, so document,
// interview and report screens stay outside Meta's reach.

/**
 * Meta dataset (pixel) ID from Events Manager. Empty means the pixel never
 * loads. Pixel IDs are public: they ship in page code once installed.
 */
export const META_PIXEL_ID = "";

/**
 * Countries, from Vercel's visitor-country header, where the pixel may load.
 * They match the ad markets. Everywhere else the pixel stays off, which also
 * keeps it away from visitors covered by cookie-consent rules (EU, UK, US states).
 */
export const PIXEL_COUNTRIES: readonly string[] = ["PK", "IN"];

/**
 * Pages where the pixel may record events. Pages about refusals, spouses or
 * other personal circumstances stay out, so no URL sent to Meta hints at a
 * visitor's visa history or status. Add a page here before an ad links to it.
 */
export const TRACKED_PATHS: readonly string[] = [
  "/",
  "/document-checks",
  "/visa-interview-practice",
  "/pricing",
  "/blog/us-visa-interview-documents-checklist",
];

/** Ad landing pages that also send ViewContent. */
export const LANDING_PATHS: readonly string[] = [
  "/document-checks",
  "/visa-interview-practice",
  "/blog/us-visa-interview-documents-checklist",
];

/**
 * Campaign fields copied from a landing-page URL onto links to the app, so the
 * app can count sign-ups by campaign. Any other query parameter is dropped.
 */
export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
] as const;

// Paid-search measurement, kept to the same rules as the pixel: marketing
// pages only, never the app, and no customer data.

/**
 * Google Ads tag (the account's Google-only tag, not a Tag Manager container,
 * so nothing else can be published into the site through it). Public IDs.
 */
export const GOOGLE_ADS_ID = "AW-17189281494";

/** Label of the "VP site - Start sign-up" conversion action (category Sign-up). */
export const GOOGLE_ADS_SIGNUP_LABEL = "rbMrCLyz48UdENa9voRA";

/**
 * Countries where the Google Ads tag may load. They match the locations of
 * the live Search campaign ("VP | Search | LAUNCH | High-intent buyers").
 * Update both together.
 */
export const GOOGLE_TAG_COUNTRIES: readonly string[] = ["IN", "PK", "BD", "NP", "AE", "SA", "QA", "KW", "OM", "BH"];

/**
 * Pages where the Google Ads tag may load: every final URL and sitelink of the
 * Search ads, plus the pixel's pages. The tag must load on the page an ad
 * opens, or the click is never linked to a sign-up. Add a page here before an
 * ad links to it, and keep personal-circumstance pages out.
 */
export const GOOGLE_TAG_PATHS: readonly string[] = [
  ...TRACKED_PATHS,
  "/us-visa-mock-interview",
  "/ai-visa-interview",
  "/ds-160-check",
  "/how-it-works",
  "/visa-types/b1-b2",
  "/visa-types/f1",
  "/visa-types/h1b",
  "/visa-types/h4",
  "/visa-types/j1",
];
