import { EXTERNAL_APP_URL } from "./site";

export const US_CATEGORIES = {
  "b1-b2": "B1B2", f1: "F1", h1b: "H1B", h4: "H4", j1: "J1", "family-immigrant": "FAMILY",
} as const;
export type UsCategory = typeof US_CATEGORIES[keyof typeof US_CATEGORIES];

const shortStay = [["TOURISM", "Tourism"], ["BUSINESS", "Business"], ["FAMILY_VISIT", "Family/Friends Visit"]] as const;
const national = [["STUDENT", "Student"], ["WORK", "Work & Employment"], ["FAMILY", "Family Reunion"]] as const;
export const INTERNATIONAL_DESTINATIONS = ["GB", "FR", "DE", "IT", "ES", "NL", "CH"] as const;
export type InternationalDestination = typeof INTERNATIONAL_DESTINATIONS[number];
export const DESTINATION_NAMES: Record<InternationalDestination, string> = {
  GB: "United Kingdom", FR: "France", IT: "Italy", DE: "Germany", ES: "Spain", NL: "Netherlands", CH: "Switzerland",
};

export type ReviewRoute = {
  destination: InternationalDestination;
  category: string;
  label: string;
  kind: "uk" | "short-stay" | "national";
  appBlocked?: true;
};

export const REVIEW_ROUTES: readonly ReviewRoute[] = [
  ...([["VISITOR", "Standard Visitor"], ["STUDENT", "Student"], ["WORK", "Skilled Worker"], ["FAMILY", "Family"]] as const).map(([code, label]): ReviewRoute => ({
    destination: "GB", category: `GB_${code}`, label, kind: "uk",
  })),
  ...(["FR", "DE", "IT"] as const).flatMap(destination => [
    ...shortStay.map(([code, label]): ReviewRoute => ({ destination, category: `${destination}_${code}`, label, kind: "short-stay" })),
    ...national.map(([code, label]): ReviewRoute => ({ destination, category: `${destination}_${code}`, label, kind: "national" })),
  ]),
  // The app contract knows the codes, but its destination screen blocks these three.
  ...(["ES", "NL", "CH"] as const).flatMap(destination => shortStay.map(([code, label]): ReviewRoute => ({
    destination, category: `SCHENGEN_${code}`, label, kind: "short-stay", appBlocked: true,
  }))),
];

export type ReviewPackage = "review_1" | "review_3";

export type Handoff =
  | { destination: "US"; category?: UsCategory; intent: "documents" | "preview"; package?: never; promo?: never }
  | { destination: "US"; category?: UsCategory; intent: "interview"; package?: "essential" | "launch"; promo?: string }
  | { destination: InternationalDestination; category: string; intent: "review"; package?: ReviewPackage; promo?: string };

export function cleanPromo(value?: string | null) {
  const code = value?.trim().toUpperCase();
  return code && /^[A-Z0-9-]{1,32}$/.test(code) ? code : undefined;
}

export function parseSuggestion(params: URLSearchParams, { includeStagedRoutes = false } = {}): Handoff | null {
  const destination = params.get("destination")?.toUpperCase();
  const category = params.get("category")?.toUpperCase();
  const intent = params.get("intent");
  const plan = params.get("package");
  const promo = cleanPromo(params.get("promo"));
  if (destination === "US") {
    const usCategory = Object.values(US_CATEGORIES).find(code => code === category);
    if (category && !usCategory) return null;
    if ((intent === "documents" || intent === "preview") && !plan) return { destination, category: usCategory, intent };
    if (intent === "interview" && (!plan || plan === "essential" || plan === "launch")) {
      return { destination, category: usCategory, intent, package: plan === "essential" || plan === "launch" ? plan : undefined, promo: promo === "WELCOME25" && plan === "essential" ? undefined : promo };
    }
    return null;
  }
  const route = REVIEW_ROUTES.find(route => (includeStagedRoutes || !route.appBlocked) && route.destination === destination && route.category === category);
  if (intent !== "review" || !route || (plan && plan !== "review_1" && plan !== "review_3")) return null;
  return { destination: route.destination, category: route.category, intent, package: plan === "review_1" || plan === "review_3" ? plan : undefined, promo: promo === "WELCOME25" ? undefined : promo };
}

export const V2_UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
export type V2Utm = Partial<Record<typeof V2_UTM_KEYS[number], string>>;
export const V2_TOKEN = /^[A-Za-z0-9._~-]{1,100}$/;
export const FROM_PATH = /^\/[A-Za-z0-9/_-]{0,200}$/;

export function handoffUrl(suggestion: Handoff, options: {
  localReview?: boolean;
  appOrigin?: string;
  from?: string;
  utm?: V2Utm;
  firstUtm?: V2Utm;
} = {}) {
  const { localReview, appOrigin = EXTERNAL_APP_URL, from, utm, firstUtm } = options;
  const params = new URLSearchParams({ destination: suggestion.destination, intent: suggestion.intent });
  if (suggestion.category) params.set("category", suggestion.category);
  if (suggestion.package) params.set("package", suggestion.package);
  if (suggestion.promo) params.set("promo", suggestion.promo);
  const clean = parseSuggestion(params, { includeStagedRoutes: localReview });
  if (!clean) throw new Error("Incompatible app handoff");
  if (clean.promo) params.set("promo", clean.promo);
  else params.delete("promo");
  if (from && FROM_PATH.test(from)) params.set("from", from);
  for (const key of V2_UTM_KEYS) {
    const latest = utm?.[key];
    const first = firstUtm?.[key];
    if (latest && V2_TOKEN.test(latest)) params.set(key, latest);
    if (first && V2_TOKEN.test(first)) params.set(`first_${key}`, first);
  }
  return `${localReview ? "/start" : new URL("/signup", appOrigin).href}?${params}`;
}
