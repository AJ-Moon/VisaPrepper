import { notFound } from "next/navigation";
import { ReviewLanding } from "@/components/marketing/ReviewLanding";
import { RELEASE, SHOW_INTERNATIONAL } from "@/lib/config/marketing-release";
import { DESTINATION_LINKS } from "@/lib/config/destination-offers";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = {
  ...buildPageMetadata({
    title: "Schengen Short-Stay Visa Application Review",
    description: "Compare itinerary, accommodation and insurance in a supported Schengen short-stay application. See separate national visa routes for France, Germany and Italy.",
    path: DESTINATION_LINKS.schengen,
  }),
  ...(!RELEASE.international || RELEASE.localReview ? { robots: { index: false, follow: false } } : {}),
};

export default function Page() {
  if (!SHOW_INTERNATIONAL) notFound();
  return <ReviewLanding route="schengen" />;
}
