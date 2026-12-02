import { COMPLETE_OFFER } from "./offer";

export const DESTINATION_LINKS = {
  us: "/visa-interview-practice",
  uk: "/uk-visa-application-review",
  schengen: "/schengen-visa-application-review",
  national: "/schengen-visa-application-review#national-routes",
  internationalPricing: "/pricing#international",
} as const;

// App contract v2. The app remains authoritative for checkout and entitlements.
export const PACKAGE_VALIDITY_DAYS = 90;

export const DESTINATION_OFFERS = {
  free: { name: "Free Experience", price: 0, questions: 2, minutes: 2, checks: 1 },
  essential: { id: "essential", name: "US Essential", price: 19.99, priceCents: 1999, interviews: 2, checks: 3, reviews: 0, validityDays: PACKAGE_VALIDITY_DAYS },
  complete: { ...COMPLETE_OFFER, name: "US Complete", reviews: 0, eligiblePrice: 33, promotion: "WELCOME25", promoUntil: "2026-12-31T18:59:59Z" },
  single: { id: "review_1", name: "International Single Review", price: 8.99, priceCents: 899, interviews: 0, checks: 0, reviews: 1, validityDays: PACKAGE_VALIDITY_DAYS },
  three: { id: "review_3", name: "International Three Reviews", price: 16.99, priceCents: 1699, interviews: 0, checks: 0, reviews: 3, validityDays: PACKAGE_VALIDITY_DAYS },
} as const;
