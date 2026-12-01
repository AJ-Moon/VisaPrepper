import { RELEASE } from "@/lib/config/marketing-release";
import { DESTINATION_LINKS } from "@/lib/config/destination-offers";
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config/site";
import { PAGE_UPDATED } from "@/lib/seo/content-dates";
import { getAllVisaTypeSlugs } from "@/lib/content/visa-types";
import { getAllPosts } from "@/lib/content/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/pricing`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/partners`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/partners/apply`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/how-it-works`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/features`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/document-checks`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/visa-interview-practice`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/us-visa-mock-interview`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/ai-visa-interview`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/visa-interview-practice/india`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/visa-interview-practice/pakistan`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/visa-types`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/languages`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/refund-policy`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const visaTypeRoutes: MetadataRoute.Sitemap = getAllVisaTypeSlugs().map((slug) => ({
    url: `${SITE_URL}/visa-types/${slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const blogRoutes: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.updatedDate ?? post.publishDate,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    ...[...staticRoutes, ...visaTypeRoutes].map((route) => {
      const date = PAGE_UPDATED[new URL(route.url).pathname];
      return date ? { ...route, lastModified: date } : route;
    }),
    ...blogRoutes,
    ...(RELEASE.international && !RELEASE.localReview ? [
      { url: SITE_URL + DESTINATION_LINKS.uk },
      { url: SITE_URL + DESTINATION_LINKS.schengen },
    ] : []),
  ];
}
