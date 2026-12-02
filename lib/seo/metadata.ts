import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/config/site";

export function buildPageMetadata({
  title,
  description,
  path,
  ogImage = "/opengraph-image",
  languages,
}: {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  languages?: Record<string, string>;
}): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
