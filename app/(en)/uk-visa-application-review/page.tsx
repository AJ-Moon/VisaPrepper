import { getMarketingCatalog } from "@/lib/config/commercial-readiness";
import { notFound } from "next/navigation";
import { ReviewLanding } from "@/components/marketing/ReviewLanding";
import { RELEASE, SHOW_INTERNATIONAL } from "@/lib/config/marketing-release";
import { DESTINATION_LINKS } from "@/lib/config/destination-offers";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildReviewServiceJsonLd, JsonLd } from "@/lib/seo/json-ld";

const PAGE = {
  title: "UK Visa Document Check and Application Review",
  description: "Check your UK visa form against bank statements, payslips and sponsor or employer letters before you submit. For Indian and Pakistani applicants.",
  path: DESTINATION_LINKS.uk,
};
const pageMetadata = buildPageMetadata(PAGE);

async function routesForPage() {
  return (getMarketingCatalog()).routes.filter(route => route.destination === "GB");
}

export async function generateMetadata() {
  const routes = await routesForPage();
  return { ...pageMetadata, ...(RELEASE.localReview || routes.length === 0 ? { robots: { index: false, follow: false } } : {}) };
}

export default async function Page() {
  if (!SHOW_INTERNATIONAL) notFound();
  return <>
    <JsonLd data={buildReviewServiceJsonLd({ path: PAGE.path, name: PAGE.title, description: PAGE.description })} />
    <ReviewLanding route="uk" releasedRoutes={await routesForPage()} />
  </>;
}
