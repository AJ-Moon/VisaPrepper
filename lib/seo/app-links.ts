import { EXTERNAL_APP_URL } from "@/lib/config/site";

const APP_ORIGIN = new URL(EXTERNAL_APP_URL).origin;

/** True for links into the signed-in app (app.visaprepper.com). */
export function isAppLink(href: string): boolean {
  try {
    return new URL(href).origin === APP_ORIGIN;
  } catch {
    return false;
  }
}

/**
 * rel for an outbound link. Links into the app also get nofollow: the app is a
 * signed-in product whose sign-up URLs vary by plan, route and promo, and
 * crawlers that follow them find the same empty app shell under many URLs
 * (Search Console: "Duplicate without user-selected canonical").
 */
export function externalLinkRel(href: string): string {
  return isAppLink(href) ? "nofollow noopener noreferrer" : "noopener noreferrer";
}
