import { getCommercialReadiness } from "@/lib/config/commercial-readiness";
import { notFound } from "next/navigation";
import { ReviewLanding } from "@/components/marketing/ReviewLanding";
import { RELEASE, SHOW_INTERNATIONAL } from "@/lib/config/marketing-release";
import { DESTINATION_LINKS } from "@/lib/config/destination-offers";
import { buildPageMetadata } from "@/lib/seo/metadata";

const pageMetadata = {
  ...buildPageMetadata({
    title: "UK Visa Application Review",
    description: "Compare a supported UK visa application with its supporting documents and see which details to confirm before you submit.",
    path: DESTINATION_LINKS.uk,
  }),
};

async function routesForPage() {
  return (await getCommercialReadiness()).routes.filter(route => route.destination === "GB");
}

export async function generateMetadata() {
  const routes = await routesForPage();
  return { ...pageMetadata, ...(RELEASE.localReview || routes.length === 0 ? { robots: { index: false, follow: false } } : {}) };
}

export default async function Page() {
  if (!SHOW_INTERNATIONAL) notFound();
  return <ReviewLanding route="uk" releasedRoutes={await routesForPage()} />;
}
