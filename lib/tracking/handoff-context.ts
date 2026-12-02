import { handoffUrl, parseSuggestion, cleanPromo, V2_UTM_KEYS, V2_TOKEN, FROM_PATH, type V2Utm } from "@/lib/config/handoff";
import { EXTERNAL_APP_URL } from "@/lib/config/site";

export type MarketingContext = {
  utm: V2Utm;
  firstUtm: V2Utm;
  from?: string;
  promo?: string;
  at: number;
};

const MAX_AGE = 7 * 24 * 60 * 60 * 1000;

function validUtm(source: Partial<Record<string, unknown>>): V2Utm {
  return Object.fromEntries(V2_UTM_KEYS.flatMap(key => {
    const value = source[key];
    return typeof value === "string" && V2_TOKEN.test(value) ? [[key, value]] : [];
  }));
}

export function captureMarketingContext(search: string, pathname: string, previous: MarketingContext | null, now = Date.now()): MarketingContext {
  const params = new URLSearchParams(search);
  const retained = previous && Number.isFinite(previous.at) && previous.at <= now && now - previous.at < MAX_AGE ? previous : null;
  const fresh = validUtm(Object.fromEntries(V2_UTM_KEYS.map(key => [key, params.get(key)])));
  const hasFresh = Object.keys(fresh).length > 0;
  const old = validUtm(retained?.utm ?? {});
  const first = validUtm(retained?.firstUtm ?? {});
  const from = retained?.from && FROM_PATH.test(retained.from) ? retained.from : undefined;
  return {
    utm: hasFresh ? fresh : old,
    firstUtm: Object.keys(first).length ? first : hasFresh ? fresh : old,
    from: hasFresh && FROM_PATH.test(pathname) ? pathname : from ?? (FROM_PATH.test(pathname) ? pathname : undefined),
    promo: cleanPromo(params.get("promo")) ?? cleanPromo(typeof retained?.promo === "string" ? retained.promo : null),
    at: retained?.at ?? now,
  };
}

export function addHandoffContext(href: string, context: MarketingContext) {
  let url: URL;
  try {
    url = new URL(href, EXTERNAL_APP_URL);
  } catch {
    return href;
  }
  if (url.origin !== EXTERNAL_APP_URL || (url.pathname !== "/signup" && !href.startsWith("/start?"))) return href;
  const suggestion = parseSuggestion(url.searchParams, { includeStagedRoutes: url.pathname === "/start" });
  if (!suggestion) return href;
  // Explicit codes on individual buttons take precedence. The app still requires Apply.
  const packageId = suggestion.package ?? (suggestion.intent === "interview" ? "launch" : undefined);
  if (packageId && !suggestion.promo && context.promo &&
    (context.promo !== "WELCOME25" || packageId === "launch")) suggestion.promo = context.promo;
  return handoffUrl(suggestion, {
    localReview: url.pathname === "/start", from: context.from, utm: context.utm, firstUtm: context.firstUtm,
  });
}
