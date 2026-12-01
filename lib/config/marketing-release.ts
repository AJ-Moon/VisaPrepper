import { LOCALES, type Locale } from "./site";

type ReleaseEnvironment = Readonly<Record<string, string | undefined>>;

export function marketingRelease(env: ReleaseEnvironment) {
  // Review mode is for the loopback preview, never the hosted marketing build.
  const localReview = env.MARKETING_LOCAL_REVIEW === "true" && !env.VERCEL && !env.CI;
  return {
    localReview,
    preview: env.MARKETING_PREVIEW_ENABLED === "true",
    spanish: env.MARKETING_SPANISH_ENABLED === "true",
    international: env.MARKETING_INTERNATIONAL_ENABLED === "true",
  };
}

// Read only in server modules. Local review can show designs without enabling an app handoff.
export const RELEASE = marketingRelease(process.env);
export const SHOW_INTERNATIONAL = RELEASE.localReview || RELEASE.international;
export const SHOW_PREVIEW = RELEASE.localReview || RELEASE.preview;
export const US_INTERVIEW_LANGUAGES = RELEASE.spanish
  ? "English, Urdu, Hindi and Spanish"
  : "English, Urdu and Hindi";

export const SITE_INTERVIEW_LOCALES: Locale[] = RELEASE.spanish
  ? [...LOCALES.filter(locale => locale.status === "live"),
    { code: "es", label: "Spanish", nativeLabel: "Español", status: "live" },
    ...LOCALES.filter(locale => locale.status !== "live")]
  : LOCALES;
