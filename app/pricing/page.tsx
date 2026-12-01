import { DestinationPricing } from "@/components/marketing/DestinationPricing";
import { SHOW_INTERNATIONAL } from "@/lib/config/marketing-release";
import { Container } from "@/components/layout/Container";
import { Pricing } from "@/components/marketing/Pricing";
import { buildPageMetadata } from "@/lib/seo/metadata";
export const metadata = buildPageMetadata({title:"Pricing: Six Interviews for $44 USD",description:"One free document check, or six AI interviews and ten document checks for $44 USD. One payment. 90 days to practice. No subscription.",path:"/pricing"});
export default function PricingPage(){
  if (SHOW_INTERNATIONAL) return (
    <Container className="py-12 sm:py-16">
      <h1 className="font-display text-4xl font-semibold text-primary sm:text-5xl">Choose preparation for your destination.</h1>
      <p className="mb-8 mt-4 max-w-2xl text-lg text-muted-foreground">Compare U.S. interview plans or application reviews for supported UK and European routes.</p>
      <DestinationPricing />
    </Container>
  );
  return <Container className="py-14"><h1 className="font-display text-4xl font-semibold">Start free. Choose more when you are ready.</h1><p className="mt-4 mb-10 max-w-3xl text-lg">Take one free document check first. For $44, get six complete AI video interviews with feedback after each one. One payment, 90 days to practice and no monthly subscription.</p><Pricing headingLevel={2}/></Container>;}
