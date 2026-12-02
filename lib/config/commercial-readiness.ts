import { cache } from "react";
import { DESTINATION_OFFERS as offers } from "./destination-offers";
import { REVIEW_ROUTES, type ReviewRoute } from "./handoff";
import { RELEASE, SHOW_INTERNATIONAL, SHOW_PACKAGES } from "./marketing-release";

type Offering = {
  packages?: Record<string, unknown>;
  enabled_visas?: unknown;
  documents_available?: boolean;
  checkout_available?: boolean;
};
export type CommercialPackage = typeof offers.essential | typeof offers.complete | typeof offers.single | typeof offers.three;

export function packageMatches(offering: Offering, plan: CommercialPackage) {
  const candidate = offering.packages?.[plan.id];
  if (offering.checkout_available !== true || !candidate || typeof candidate !== "object") return false;
  const value = candidate as Record<string, unknown>;
  return value.enabled === true && value.price_cents === plan.priceCents &&
    (value.currency === undefined || value.currency === "USD") &&
    value.interviews === plan.interviews && value.documents === plan.checks &&
    (value.reviews === plan.reviews || (plan.reviews === 0 && value.reviews === undefined)) &&
    value.validity_days === plan.validityDays;
}

export function releasedReviewRoutes(offering: Offering, routes: string): ReviewRoute[] {
  if (offering.documents_available !== true || !Array.isArray(offering.enabled_visas)) return [];
  const requested = new Set(routes.split(",").map(pair => pair.trim().toUpperCase()));
  const enabled = new Set(offering.enabled_visas);
  return REVIEW_ROUTES.filter(route => !route.appBlocked &&
    requested.has(`${route.destination}:${route.category}`) && enabled.has(route.category));
}

export function offeringUrl(origin = process.env.MARKETING_APP_API_ORIGIN) {
  if (!origin) return undefined;
  try {
    const url = new URL(origin);
    if (url.protocol === "https:" && url.href === `${url.origin}/`) return `${url.origin}/api/public/offering`;
  } catch { /* An unconfigured or malformed origin does not release anything. */ }
}

export const getCommercialReadiness = cache(async () => {
  let offering: Offering = {};
  const url = offeringUrl();
  if (!RELEASE.localReview && url && (SHOW_INTERNATIONAL || SHOW_PACKAGES)) {
    try {
      const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(2500), redirect: "error" });
      if (response.ok) offering = (await response.json()) ?? {};
    } catch { /* Checkout or route availability could not be verified. */ }
  }
  return {
    promotionCurrent: Date.now() <= Date.parse(offers.complete.promoUntil),
    routes: RELEASE.localReview ? REVIEW_ROUTES.filter(route => !route.appBlocked) :
      SHOW_INTERNATIONAL ? releasedReviewRoutes(offering, process.env.MARKETING_INTERNATIONAL_ROUTES ?? "") : [],
    essential: RELEASE.localReview || (SHOW_PACKAGES && packageMatches(offering, offers.essential)),
    complete: RELEASE.localReview || (SHOW_PACKAGES && packageMatches(offering, offers.complete)),
    single: RELEASE.localReview || (SHOW_PACKAGES && packageMatches(offering, offers.single)),
    three: RELEASE.localReview || (SHOW_PACKAGES && packageMatches(offering, offers.three)),
  };
});
