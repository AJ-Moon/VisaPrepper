import { COMPLETE_OFFER } from "./offer";

export const DESTINATION_LINKS = {
  us: "/visa-interview-practice",
  uk: "/uk-visa-application-review",
  schengen: "/schengen-visa-application-review",
  national: "/schengen-visa-application-review#national-routes",
  internationalPricing: "/pricing#international",
} as const;

// Display proposals for the local review. These are not app package identifiers or checkout prices.
export const DESTINATION_OFFERS = {
  free: { name: "Free Experience", price: 0, questions: 2, minutes: 2, checks: 1 },
  essential: { name: "Essential", price: 19.99, interviews: 3, checks: 4 },
  complete: { ...COMPLETE_OFFER, name: "Complete", eligiblePrice: 33, promotion: "WELCOME25" },
  single: { name: "Single Application Review", price: 8.99, reviews: 1 },
  three: { name: "Three Application Reviews", price: 16.99, reviews: 3 },
} as const;
