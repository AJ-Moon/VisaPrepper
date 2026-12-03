import { JsonLd, buildPricingCatalog } from "@/lib/seo/json-ld";
import { getMarketingCatalog } from "@/lib/config/commercial-readiness";
import { US_CATEGORIES } from "@/lib/config/handoff";
import { DestinationPricing } from "@/components/marketing/DestinationPricing";
import { SHOW_INTERNATIONAL, SHOW_PACKAGES } from "@/lib/config/marketing-release";
import { Container } from "@/components/layout/Container";
import { Pricing } from "@/components/marketing/Pricing";
import { buildPageMetadata } from "@/lib/seo/metadata";
export const metadata = buildPageMetadata({title:SHOW_PACKAGES ? "Visa Preparation Plans and Pricing" : "Pricing: Six Interviews for $44 USD",description:SHOW_PACKAGES ? "Compare one-time U.S. interview and document check plans. Start with free preparation and choose a paid plan when you need more practice." : "One free document check, or six AI interviews and ten document checks for $44 USD. One payment. 90 days to practice. No subscription.",path:"/pricing"});
export default async function PricingPage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const readiness = getMarketingCatalog();
  if (SHOW_INTERNATIONAL || SHOW_PACKAGES) {
    const context = await searchParams;
    const usCategory = Object.values(US_CATEGORIES).find(code => code === context.category);
    const reviewRoute = typeof context.destination === "string" && typeof context.category === "string"
      ? `${context.destination}:${context.category}` : undefined;
    return (
      <Container className="py-12 sm:py-16">
        <JsonLd data={buildPricingCatalog(readiness)}/>
        <h1 className="font-display text-4xl font-semibold text-primary sm:text-5xl">Choose how you want to prepare.</h1>
        <p className="mb-8 mt-4 max-w-2xl text-lg text-muted-foreground">
          {SHOW_INTERNATIONAL ? "Give yourself time to practise and try again. Choose a U.S. interview plan or review your documents for a UK or European application." : "Compare complete U.S. interview preparation plans."}
        </p>
        <DestinationPricing international={SHOW_INTERNATIONAL} usCategory={usCategory} reviewRoute={reviewRoute} />
      </Container>
    );
  }
  return (
    <Container className="py-14">
      <JsonLd data={buildPricingCatalog(readiness)}/>
      <h1 className="font-display text-4xl font-semibold">Start free. Choose more when you are ready.</h1>
      <p className="mt-4 mb-10 max-w-3xl text-lg">Take one free document check first. For $44, get six complete AI video interviews with feedback after each one. One payment, 90 days to practice and no monthly subscription.</p>
      <Pricing headingLevel={2} />
    </Container>
  );
}
