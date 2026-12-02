import { DESTINATION_OFFERS as offers } from "./destination-offers";
import { REVIEW_ROUTES } from "./handoff";
import { SHOW_INTERNATIONAL, SHOW_PACKAGES } from "./marketing-release";

type Offering = {
  packages?: Record<string, unknown>;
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

export function offeringUrl(origin = process.env.MARKETING_APP_API_ORIGIN) {
  if (!origin) return undefined;
  try {
    const url = new URL(origin);
    if (url.protocol === "https:" && url.href === `${url.origin}/`) return `${url.origin}/api/public/offering`;
  } catch { /* An unconfigured or malformed origin does not release anything. */ }
}

// Display the contracted catalog. The application verifies access and purchases.
export function getMarketingCatalog() {
  return {
    offerCheckedAt: Date.now(),
    routes: SHOW_INTERNATIONAL ? [...REVIEW_ROUTES] : [],
    essential: SHOW_PACKAGES,
    complete: SHOW_PACKAGES,
    single: SHOW_INTERNATIONAL,
    three: SHOW_INTERNATIONAL,
  };
}
