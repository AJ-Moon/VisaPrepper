import { AppHandoffLink } from "./AppHandoffLink";
import { UsHandoffButton } from "@/components/marketing/UsHandoffButton";
import { PaymentTrust } from "./PaymentTrust";
import { PreviewButton } from "./PreviewButton";
import { RELEASE } from "@/lib/config/marketing-release";
import { DESTINATION_OFFERS } from "@/lib/config/destination-offers";
import BundleExplanation from "@/components/marketing/BundleExplanation";
import CheckCreditsFAQ from "@/components/marketing/CheckCreditsFAQ";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { COMPLETE_OFFER } from "@/lib/config/offer";
import { CtaButton } from "@/components/layout/CtaButton";
export function Pricing({ headingLevel = 3, showDetails = true }: { headingLevel?: 2 | 3; showDetails?: boolean } = {}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return <div data-help-clearance>
    <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
      <article className="flex flex-col rounded-3xl border bg-surface p-7 sm:p-9">
        <p className="text-sm font-semibold text-primary">Start without a purchase</p>
        <Heading className="mt-3 font-display text-2xl font-semibold">{RELEASE.handoffV2 && RELEASE.preview ? DESTINATION_OFFERS.free.name : "Free"}</Heading>
        <p className="mt-3 text-muted-foreground">Find out what needs attention before deciding whether to pay for interviews.</p>
        <p className="mt-6 text-5xl font-semibold">$0 <span className="text-base font-normal">USD</span></p>
        <ul className="my-7 flex-1 space-y-4">{["1 document check for eligible users", "Personalised document checklist", "Free preparation guides", "Selected document report examples"].map(text => <li key={text} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true"/>{text}</li>)}{RELEASE.handoffV2 && RELEASE.preview ? <li className="flex gap-3"><Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" /><span>One eligible U.S. interview preview{showDetails && ` · about ${DESTINATION_OFFERS.free.minutes} minutes and ${DESTINATION_OFFERS.free.questions} questions`}. Full interviews and detailed reports are paid.</span></li> : <li className="flex gap-3 text-muted-foreground"><Minus className="mt-1 h-4 w-4 shrink-0" aria-hidden="true"/><span>No AI video interview</span></li>}</ul>
        {RELEASE.handoffV2 && RELEASE.preview && <div className="mb-3 grid"><PreviewButton /></div>}
        <UsHandoffButton intent="documents" label="Check my documents free" variant="primary" size="lg" />
        <Link href="/#sample-report" className="mt-4 text-center text-sm underline underline-offset-4">See the sample document report</Link>
      </article>
      <article className="pricing-featured flex flex-col rounded-3xl border border-primary bg-sage-soft p-7 sm:p-9">
        <p className="pricing-featured-eyebrow text-sm font-semibold text-primary">Six chances to learn and improve</p>
        <Heading className="mt-3 font-display text-2xl font-semibold">{COMPLETE_OFFER.name}</Heading>
        <p className="mt-3 text-muted-foreground">Your first attempt is a starting point. Use each report to work on the next one.</p>
        <p className="mt-6 text-5xl font-semibold">$44 <span className="text-base font-normal">USD · one time</span></p>
        <ul className="my-7 flex-1 space-y-3">{["6 complete AI video interviews", "Questions based on your form and personal details", "Follow-up questions based on your answers", "10 document checks, including revised documents", "Personalised practice tips", "Results for answer clarity and consistency problems", "Supported routes and their available interview languages", "90 days from purchase to use the package"].map(text => <li key={text} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 pricing-check" aria-hidden="true"/>{text}</li>)}</ul>
        {RELEASE.handoffV2 && !RELEASE.localReview
          ? <AppHandoffLink suggestion={{ destination: "US", intent: "interview", package: "launch" }} localReview={false} variant="accent" size="lg">Continue to the app · $44 package</AppHandoffLink>
          : <CtaButton variant="accent" label="Continue to the app · $44 package" size="lg"/>}
        <p className="mt-4 text-center text-sm">One payment. No subscription. 90 days from purchase.</p>
      </article>
    </div>
    <PaymentTrust className="mx-auto mt-5 max-w-4xl" />
    <p className="mx-auto mt-5 max-w-3xl text-center text-sm font-medium text-primary">Purchase the $44 USD package in the app after signing in. Payments processed by Stripe. Eligible U.S. visa applicants worldwide can purchase; choose “Another country”, then select your actual nationality. UK and European routes have country-specific eligibility. Payment methods and authorization depend on Stripe and your card issuer.</p>
    {showDetails && <div className="mx-auto mt-6 max-w-3xl"><BundleExplanation /><CheckCreditsFAQ /></div>}
    <p className="mx-auto mt-6 max-w-3xl text-center text-base">Need more practice? You can purchase the package again. Each package includes six interviews total.</p>
    <p className="mx-auto mt-3 max-w-3xl text-center text-sm text-muted-foreground">Document checks find missing or different details. They do not certify documents. Final currency and total are shown at checkout. <Link href="/terms" className="underline">Read the terms</Link>.</p>
    <p className="mx-auto mt-3 max-w-3xl text-center text-sm text-muted-foreground">Something genuinely failed? Contact us so we can put it right. Refunds apply to verified service or billing failures under our <Link href="/refund-policy" className="underline">Refund Policy</Link>. A change of mind or simply disliking the product does not qualify, except where applicable law requires otherwise.</p>
  </div>;
}
