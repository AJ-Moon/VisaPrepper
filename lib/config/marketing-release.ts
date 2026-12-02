import { LOCALES, type Locale } from "./site";

type ReleaseEnvironment = Readonly<Record<string, string | undefined>>;

export function marketingRelease(env: ReleaseEnvironment) {
  // Review mode is for the loopback preview, never the hosted marketing build.
  const localReview = env.MARKETING_LOCAL_REVIEW === "true" && !env.VERCEL && !env.CI;
  return {
    localReview,
    handoffV2: env.MARKETING_HANDOFF_V2_ENABLED === "true",
    packagesV2: env.MARKETING_PACKAGES_V2_ENABLED === "true",
    preview: env.MARKETING_PREVIEW_ENABLED === "true",
    spanish: env.MARKETING_SPANISH_ENABLED === "true",
    international: env.MARKETING_INTERNATIONAL_ENABLED === "true",
  };
}

// Read only in server modules. Local review can show designs without enabling an app handoff.
export const RELEASE = marketingRelease(process.env);
export const SHOW_INTERNATIONAL = RELEASE.localReview || (RELEASE.handoffV2 && RELEASE.international);
export const SHOW_PREVIEW = RELEASE.localReview || (RELEASE.handoffV2 && RELEASE.preview);
// Acquisition content can be reviewed locally and approved independently of live app features.
export const PUBLISH_SPANISH_CONTENT = process.env.MARKETING_SPANISH_CONTENT_ENABLED === "true";
export const SHOW_SPANISH_CONTENT = RELEASE.localReview || PUBLISH_SPANISH_CONTENT;

export const SHOW_WELCOME25 = RELEASE.localReview || (RELEASE.handoffV2 && RELEASE.packagesV2 && process.env.MARKETING_WELCOME25_ENABLED === "true");
export const SHOW_PACKAGES = RELEASE.localReview || (RELEASE.handoffV2 && RELEASE.packagesV2);

export const US_INTERVIEW_LANGUAGES = RELEASE.spanish
  ? "English, Urdu, Hindi and Spanish"
  : "English, Urdu and Hindi";

export const SITE_INTERVIEW_LOCALES: Locale[] = RELEASE.spanish
  ? [...LOCALES.filter(locale => locale.status === "live"),
    { code: "es", label: "Spanish", nativeLabel: "Español", status: "live" }]
  : LOCALES.filter(locale => locale.status === "live");
