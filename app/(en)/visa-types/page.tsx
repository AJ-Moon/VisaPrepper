import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VisaTypeCard } from "@/components/marketing/VisaTypeCard";
import { DestinationExplorer } from "@/components/marketing/DestinationExplorer";
import { getMarketingCatalog } from "@/lib/config/commercial-readiness";
import { SHOW_INTERNATIONAL, US_INTERVIEW_LANGUAGES } from "@/lib/config/marketing-release";
import { CTASection } from "@/components/marketing/CTASection";
import { VISA_TYPES } from "@/lib/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Visa Interview Practice by Visa Type",
  description:
    "Practice B1/B2, F1, H1B, H4, J1 and family immigrant visa interviews for the U.S., with preparation resources for supported UK and European visa routes.",
  path: "/visa-types",
});

export default function VisaTypesIndexPage() {
  const { routes } = getMarketingCatalog();
  return (
    <>
      <Container className="pt-8">
        <Breadcrumbs entries={[{ name: "Home", path: "/" }, { name: "Visa Types", path: "/visa-types" }]} />
      </Container>

      <Container className="py-10 sm:py-14">
        <SectionHeading
          titleAs="h1"
          eyebrow="Destinations"
          title="Where will your next chapter take you?"
          description={SHOW_INTERNATIONAL ? "Find U.S. interview preparation and Document Checks, or explore Application Reviews for supported UK and European routes." : "Find interview practice and Document Checks for supported U.S. visa routes worldwide."}
        />
        <h2 className="sr-only">Choose a destination</h2>
        <div className="mt-8"><DestinationExplorer routes={routes} /></div>
        <h2 className="mt-12 font-display text-2xl font-semibold">Choose your U.S. visa type</h2>
        <p className="mt-3 text-muted-foreground">These U.S. interviews support {US_INTERVIEW_LANGUAGES}. Select a visa to see its preparation topics.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VISA_TYPES.map((visaType) => (
            <VisaTypeCard key={visaType.slug} visaType={visaType} />
          ))}
        </div>
      </Container>

      <CTASection
        title="Start with the details in your application."
        description="Your first document check is free. Choose an interview package when you are ready to practice."
      />
    </>
  );
}
