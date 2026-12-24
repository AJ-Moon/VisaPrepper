import { RELEASE, SHOW_PACKAGES, SHOW_PREVIEW } from "@/lib/config/marketing-release";
import { DESTINATION_OFFERS } from "@/lib/config/destination-offers";
import type { PublicPlan } from "@/lib/config/live-offering";
import { CONTACT_EMAIL, SITE_ALTERNATE_NAMES, SITE_NAME, SITE_URL } from "@/lib/config/site";
import { LISTING_PROFILES, PLANS, SOCIAL_LINKS } from "@/lib/config/offering";
import { APPLICANT_SCOPE, INTERVIEW_LANGUAGE_SCOPE } from "@/lib/config/product-scope";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAMES,
    url: `${SITE_URL}/`,
    "@id": `${SITE_URL}/#organization`,
    logo: `${SITE_URL}/images/brand/visaprepper.jpg`,
    sameAs: [...SOCIAL_LINKS.map((link) => link.href), ...LISTING_PROFILES],
    email: CONTACT_EMAIL,
    description:
      `VisaPrepper offers independent visa interview preparation and document checks, with free educational guides for readers worldwide. ${APPLICANT_SCOPE} ${INTERVIEW_LANGUAGE_SCOPE}`,
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAMES,
    url: `${SITE_URL}/`,
    inLanguage: "en",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function buildSoftwareApplicationJsonLd(catalog?: ReturnType<typeof buildPricingCatalog>) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#software`,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAMES,
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: `${SITE_URL}/`,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    description:
      `Application-based AI visa interview practice and document consistency checks for supported categories. ${APPLICANT_SCOPE} ${INTERVIEW_LANGUAGE_SCOPE}`,
    url: `${SITE_URL}/`,
    inLanguage: ["en", "ur", "hi", ...(RELEASE.spanish ? ["es"] : [])],
    offers: catalog?.itemListElement.filter(offer => !offer.url.endsWith("#international")) ?? PLANS.map(plan => pricingOffer(plan)),

  };
}

function pricingOffer(plan: PublicPlan, { forReview = false, verifiedCheckout = false } = {}) {
  return {
    "@type": "Offer",
    name: plan.name,
    description: plan.price === 0
      ? `${SHOW_PREVIEW
        ? "One short U.S. interview preview and one separate U.S. Document Check for eligible users. Full interviews are paid."
        : "One free U.S. Document Check and preparation resources for eligible users."} ${APPLICANT_SCOPE}`
      : forReview
        ? `${plan.description} For eligible applicants on supported UK and European routes. Valid for 90 days from purchase.`
        : `${plan.interviews} complete AI video interviews and ${plan.checks} U.S. Document Checks. Valid for 90 days from purchase. ${APPLICANT_SCOPE}`,
    price: plan.price,
    priceCurrency: "USD",
    ...(verifiedCheckout && plan.price > 0 ? { availability: "https://schema.org/InStock" } : {}),
    url: `${SITE_URL}${forReview ? "/pricing#international" : "/#pricing"}`,
    ...(!forReview ? { eligibleRegion: { "@type": "Place", name: "Worldwide" } } : {}),
  };
}

export function buildPricingCatalog(readiness: { essential: boolean; complete: boolean; single: boolean; three: boolean; routes: readonly unknown[] }) {
  const free = PLANS.find(plan => plan.price === 0);
  const offers = free ? [pricingOffer(free)] : [];
  const paid = [
    { ready: readiness.essential, plan: DESTINATION_OFFERS.essential, forReview: false },
    { ready: readiness.complete, plan: DESTINATION_OFFERS.complete, forReview: false },
    { ready: readiness.single && readiness.routes.length > 0, plan: DESTINATION_OFFERS.single, forReview: true },
    { ready: readiness.three && readiness.routes.length > 0, plan: DESTINATION_OFFERS.three, forReview: true },
  ];
  if (SHOW_PACKAGES) {
    for (const { ready, plan, forReview } of paid) {
      if (ready) offers.push(pricingOffer({
        ...plan, personalized: true,
        description: `${plan.reviews} Application Review${plan.reviews === 1 ? "" : "s"}`,
      }, { forReview, verifiedCheckout: !RELEASE.localReview }));
    }
  } else {
    offers.push(...PLANS.filter(plan => plan.price > 0).map(plan => pricingOffer(plan)));
  }
  return { "@context": "https://schema.org", "@type": "OfferCatalog", name: "VisaPrepper preparation plans", itemListElement: offers };
}

type PageJsonLd = { path: string; name: string; description: string; language?: "en" | "es" };

/** Page-level markup for pages that are not articles, services or FAQs. */
export function buildWebPageJsonLd({ type = "WebPage", path, name, description, language = "en" }: PageJsonLd & {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: language,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
  };
}

/** UK and Schengen application reviews, offered to Indian and Pakistani applicants. */
export function buildReviewServiceJsonLd({ path, name, description }: PageJsonLd) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    url,
    name,
    description,
    serviceType: "Visa application preparation",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: [{ "@type": "Country", name: "India" }, { "@type": "Country", name: "Pakistan" }],
  };
}

export type BreadcrumbEntry = {
  name: string;
  path: string;
};

export function buildBreadcrumbJsonLd(entries: BreadcrumbEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: entries.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: `${SITE_URL}${entry.path}`,
    })),
  };
}

export type FaqEntry = {
  question: string;
  answer: string;
};

export function buildFaqJsonLd(entries: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.answer,
      },
    })),
  };
}

// Bylines that name the in-house team rather than a person. The `name` in the
// markup must stay identical to the visible byline.
const ORGANIZATION_AUTHORS = new Set(["Visa Prepper Editorial Team", "Equipo editorial de VisaPrepper"]);

export function buildArticleJsonLd(post: {
  title: string;
  description: string;
  slug: string;
  publishDate: string;
  updatedDate?: string;
  author: string;
  path?: string;
  language?: string;
}) {
  const url = `${SITE_URL}${post.path ?? `/blog/${post.slug}`}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    url,
    inLanguage: post.language ?? "en",
    headline: post.title,
    description: post.description,
    image: [`${SITE_URL}/opengraph-image`],
    datePublished: post.publishDate,
    dateModified: post.updatedDate ?? post.publishDate,
    author: ORGANIZATION_AUTHORS.has(post.author)
      ? {
          "@type": "Organization",
          "@id": `${SITE_URL}/#editorial-team`,
          name: post.author,
          url: `${SITE_URL}/about`,
          parentOrganization: { "@id": `${SITE_URL}/#organization` },
        }
      : { "@type": "Person", name: post.author },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/brand/visaprepper.jpg`,
        width: 1254,
        height: 1254,
      },
    },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntityOfPage: url,
  };
}
