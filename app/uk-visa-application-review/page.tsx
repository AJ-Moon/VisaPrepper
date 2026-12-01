import { notFound } from "next/navigation";
import { ReviewLanding } from "@/components/marketing/ReviewLanding";
import { RELEASE, SHOW_INTERNATIONAL } from "@/lib/config/marketing-release";
import { DESTINATION_LINKS } from "@/lib/config/destination-offers";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = {
  ...buildPageMetadata({
    title: "UK Visa Application Review",
    description: "Compare a supported UK visa application with its supporting documents and see which details to confirm before you submit.",
    path: DESTINATION_LINKS.uk,
  }),
  ...(!RELEASE.international || RELEASE.localReview ? { robots: { index: false, follow: false } } : {}),
};

export default function Page() {
  if (!SHOW_INTERNATIONAL) notFound();
  return <ReviewLanding route="uk" />;
}
