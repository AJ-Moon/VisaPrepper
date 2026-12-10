import type { UsCategory } from "@/lib/config/handoff";
import Link from "next/link";
import { Pricing } from "./Pricing";
import { PricingSelector } from "./PricingSelector";
import { PaymentTrust } from "./PaymentTrust";
import { PreviewButton } from "./PreviewButton";
import { AppHandoffLink } from "./AppHandoffLink";
import { UsHandoffButton } from "./UsHandoffButton";
import { ReviewRoutePicker } from "./ReviewRoutePicker";
import { getMarketingCatalog } from "@/lib/config/commercial-readiness";
import { SHOW_PACKAGES, SHOW_PREVIEW, SHOW_WELCOME25, welcomeSpotlightEnd } from "@/lib/config/marketing-release";
import { DESTINATION_LINKS, DESTINATION_OFFERS as offers } from "@/lib/config/destination-offers";
import { RELEASE } from "@/lib/config/marketing-release";
import { PlanCard } from "./PlanCard";

function UsV2Pricing({ essential, complete, offerCheckedAt, category }: { essential: boolean; complete: boolean; offerCheckedAt: number; category?: UsCategory }) {
  return (
    <>
      <h2 className="mb-2 font-display text-2xl font-semibold">United States preparation</h2>
      <p className="mb-6 max-w-xl text-muted-foreground">Practice complete AI interviews and use detailed feedback to prepare your next answer. All paid packages last 90 days.</p>
      <div className="grid gap-4 md:grid-cols-3">
        <PlanCard
          id="free-experience" name={offers.free.name} price={offers.free.price}
          description={SHOW_PREVIEW ? "Hear your first follow-up before you pay." : "Start with your documents."}
          items={[
            ...(SHOW_PREVIEW ? [`One short AI interview preview per eligible account · about ${offers.free.minutes} minutes and ${offers.free.questions} questions`, "Brief personalised preview feedback. Full paid interviews include detailed reports."] : []),
            "One separate free U.S. Document Check for eligible applicants",
          ]}
          action={<><PreviewButton category={category} label="Try My Free Interview" /><UsHandoffButton intent="documents" category={category} label="Check my documents free" variant="secondary" /></>}
        />
        {essential && <PlanCard
          name={offers.essential.name} price={offers.essential.price}
          description="For focused practice: rehearse once, work on your feedback, then try again."
          items={[`${offers.essential.interviews} complete AI interviews, typically 10–15 minutes each`, `${offers.essential.checks} U.S. Document Checks`, "Detailed personalised reports", `${offers.essential.validityDays}-day validity`]}
          action={<AppHandoffLink suggestion={{ destination: "US", category, intent: "interview", package: "essential" }} localReview={RELEASE.localReview} variant="secondary">Choose Essential</AppHandoffLink>}
        />}
        {complete && <PlanCard
          featured name={offers.complete.name} price={offers.complete.price}
          description="Six chances to practise, learn and improve."
          items={[
            `${offers.complete.interviews} complete AI interviews, typically 10–15 minutes each`, `${offers.complete.checks} U.S. Document Checks`,
            "Detailed personalised reports", `${offers.complete.validityDays}-day validity`,
          ]}
          welcome={SHOW_WELCOME25 ? { checkedAt: offerCheckedAt, category, localReview: RELEASE.localReview, spotlightEndsAt: welcomeSpotlightEnd() } : undefined}
          action={!SHOW_WELCOME25 && <AppHandoffLink suggestion={{ destination: "US", category, intent: "interview", package: "launch" }} localReview={RELEASE.localReview} variant="accent">Choose Complete</AppHandoffLink>}
        />}
      </div>
      {(essential || complete) ? <PaymentTrust className="mt-5" /> : <p className="mt-4 text-sm text-muted-foreground">Check the app for current package availability.</p>}
    </>
  );
}

function InternationalPricing({ readiness, selectedRoute }: { readiness: ReturnType<typeof getMarketingCatalog>; selectedRoute?: string }) {
  const plans = readiness.routes.length > 0 ? [
    ...(readiness.single ? [{
      ...offers.single,
      description: "For a first review of one application set.",
      items: [`${offers.single.reviews} review of relevant documents together`, "Consistency and completeness findings with next steps", `${offers.single.validityDays}-day validity`],
    }] : []),
    ...(readiness.three ? [{
      ...offers.three,
      description: "Room to revise your documents and request another review.",
      items: [`${offers.three.reviews} review allowances`, "Recheck an updated document set using another review", `${offers.three.validityDays}-day validity`],
    }] : []),
  ] : [];
  return (
    <>
      <h2 className="font-display text-2xl font-semibold">UK and European application reviews</h2>
      <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
        For Pakistani and Indian nationals who live in and apply from their own country. One paid review covers a set of relevant documents for one supported application. The route checklist and sample report are free.
      </p>
      <nav aria-label="Review scope by destination" className="my-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-primary">
        <Link className="underline underline-offset-4" href={DESTINATION_LINKS.uk}>UK review scope</Link>
        <Link className="underline underline-offset-4" href={DESTINATION_LINKS.schengen}>Schengen short stay</Link>
        <Link className="underline underline-offset-4" href={DESTINATION_LINKS.national}>European national routes</Link>
      </nav>
      <ReviewRoutePicker key={selectedRoute ?? "review"} initialRoute={selectedRoute} routes={readiness.routes} localReview={RELEASE.localReview} plans={plans} />
      {plans.length > 0 && <PaymentTrust className="mt-5" />}
    </>
  );
}

export function DestinationPricing({ international, usCategory, reviewRoute }: { international: boolean; usCategory?: UsCategory; reviewRoute?: string }) {
  const readiness = getMarketingCatalog();
  const us = SHOW_PACKAGES
    ? <UsV2Pricing essential={readiness.essential} complete={readiness.complete} offerCheckedAt={readiness.offerCheckedAt} category={usCategory} /> : <Pricing headingLevel={3} />;
  if (!international) return us;
  return <div data-help-clearance><PricingSelector us={us} international={<InternationalPricing readiness={readiness} selectedRoute={reviewRoute} />} /></div>;
}
