export const SITE_URL = "https://visaprepper.com";
export const SITE_NAME = "VisaPrepper";
export const SITE_ALTERNATE_NAMES = ["Visa Prepper", "visaprepper.com"];

// The external Visa Prepper application (mock interview product itself).
// Every "Start Practicing" / "Log In" CTA on the marketing site should read
// from these two constants rather than hardcoding a URL.
export const EXTERNAL_APP_URL = "https://app.visaprepper.com";
export const EXTERNAL_LOGIN_URL = EXTERNAL_APP_URL;
// New visitors create an account; the app's sign-up page links to sign in for
// existing users, and signed-in users are sent on to their dashboard.
// Verified 2026-11-19: app.visaprepper.com/signup serves the sign-up page.
export const EXTERNAL_SIGNUP_URL = `${EXTERNAL_APP_URL}/signup`;

export const CONTACT_EMAIL = "hello@visaprepper.com";

export const CTA_PRIMARY_LABEL = "Start Preparing";
export const CTA_SECONDARY_LABEL = "See prices";

export type NavLink = {
  label: string;
  href: string;
};

export const PRIMARY_NAV: NavLink[] = [
  { label: "How It Helps", href: "/features" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Visa Types", href: "/visa-types" },
  { label: "Pricing", href: "/pricing" },
  { label: "Partners", href: "/partners" },
];

export const FOOTER_PRODUCT_LINKS: NavLink[] = [
  { label: "US Visa Interview Practice", href: "/visa-interview-practice" },
  { label: "US Visa Mock Interview", href: "/us-visa-mock-interview" },
  { label: "AI Visa Interview", href: "/ai-visa-interview" },
  { label: "Document Checks", href: "/document-checks" },
  { label: "DS-160 Check", href: "/ds-160-check" },
  { label: "Practice in India", href: "/visa-interview-practice/india" },
  { label: "Practice in Pakistan", href: "/visa-interview-practice/pakistan" },
  { label: "Partners", href: "/partners" },
  { label: "Prices", href: "/#pricing" },
  { label: "What you get", href: "/features" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Visa Types", href: "/visa-types" },
  { label: "Languages", href: "/languages" },
  { label: "Blog", href: "/blog" },
  { label: "How to Fill the DS-160", href: "/blog/how-to-fill-ds-160-form" },
  { label: "UK Visa Documents Checklist", href: "/blog/uk-visa-documents-checklist" },
  { label: "Schengen Visa Documents Checklist", href: "/blog/schengen-visa-documents-checklist" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LEGAL_LINKS: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Terms", href: "/terms" },
];

export type Locale = {
  code: string;
  label: string;
  nativeLabel: string;
  status: "live" | "coming-soon";
};

// Interview language availability; the website uses English routes with
// short native-language introductions, not full translated pages.
export const LOCALES: Locale[] = [
  { code: "en", label: "English", nativeLabel: "English", status: "live" },
  { code: "ur", label: "Urdu", nativeLabel: "اردو", status: "live" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी", status: "live" },
  { code: "bn", label: "Bengali", nativeLabel: "বাংলা", status: "coming-soon" },
];

export type VisaTypeSummary = {
  slug: string;
  code: string;
  name: string;
  shortLabel: string;
};

export const VISA_TYPES: VisaTypeSummary[] = [
  { slug: "b1-b2", code: "B1/B2", name: "Tourist & Business Visa", shortLabel: "Tourism & Business" },
  { slug: "f1", code: "F1", name: "Student Visa", shortLabel: "Students" },
  { slug: "h1b", code: "H1B", name: "Work Visa", shortLabel: "Professionals & Workers" },
  { slug: "h4", code: "H4", name: "Dependent Visa", shortLabel: "Dependents" },
  { slug: "j1", code: "J1", name: "Exchange Visitor Visa", shortLabel: "Exchange Visitors" },
  { slug: "family-immigrant", code: "Family / Immigrant", name: "Family-Based Immigrant Visa", shortLabel: "Family-Based Applicants" },
];

// Owner-supplied click-to-chat link; registration has not been independently verified.
export const WHATSAPP_URL = "https://wa.me/17325188581";
export const WHATSAPP_NUMBER = "+1 732 518 8581";
export const CONTACT_PHONE_URL = "tel:+17325188581";
// /signup now serves the app's sign-up page (see EXTERNAL_SIGNUP_URL); /documents
// still needs a session, so document CTAs keep the root entry.
export const DOCUMENT_APP_URL = EXTERNAL_APP_URL;
