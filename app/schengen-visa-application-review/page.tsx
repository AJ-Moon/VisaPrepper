import { getCommercialReadiness } from "@/lib/config/commercial-readiness";
import { notFound } from "next/navigation";
import { ReviewLanding } from "@/components/marketing/ReviewLanding";
import { RELEASE, SHOW_INTERNATIONAL } from "@/lib/config/marketing-release";
import { DESTINATION_LINKS } from "@/lib/config/destination-offers";
import { buildPageMetadata } from "@/lib/seo/metadata";

const pageMetadata = {
  ...buildPageMetadata({
    title: "Schengen Short-Stay Visa Application Review",
    description: "Compare itinerary, accommodation and insurance in a supported Schengen short-stay application. See separate national visa routes for France, Germany and Italy.",
    path: DESTINATION_LINKS.schengen,
  }),
};

async function routesForPage() {
  return (await getCommercialReadiness()).routes.filter(route => route.destination !== "GB");
}

export async function generateMetadata() {
  const routes = await routesForPage();
  return { ...pageMetadata, ...(RELEASE.localReview || routes.length === 0 ? { robots: { index: false, follow: false } } : {}) };
}

export default async function Page({ searchParams }: { searchParams: Promise<{ destination?: string; category?: string }> }) {
  if (!SHOW_INTERNATIONAL) notFound();
  const { destination, category } = await searchParams;
  return <ReviewLanding route="schengen" releasedRoutes={await routesForPage()} initialDestination={destination} initialRoute={destination && category ? `${destination}:${category}` : undefined} />;
}
