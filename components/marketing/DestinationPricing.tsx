import type { ReactNode } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { Pricing } from "./Pricing";
import { PricingSelector } from "./PricingSelector";
import { PaymentTrust } from "./PaymentTrust";
import { PreviewButton } from "./PreviewButton";
import { LinkButton } from "@/components/ui/Button";
import { CtaButton } from "@/components/layout/CtaButton";
import { DESTINATION_LINKS, DESTINATION_OFFERS as offers } from "@/lib/config/destination-offers";
import { RELEASE } from "@/lib/config/marketing-release";
import { cn } from "@/lib/utils/cn";

function PlanCard({ name, price, description, items, action, featured = false, id }: {
  name: string;
  price: number;
  description: string;
  items: string[];
  action: ReactNode;
  featured?: boolean;
  id?: string;
}) {
  return (
    <article id={id} className={cn(
      "flex min-w-0 scroll-mt-28 flex-col rounded-3xl border bg-surface p-6 shadow-sm sm:p-7",
      featured && "pricing-featured border-primary/60 bg-sage-soft",
    )}>
      <h3 className="font-display text-2xl font-semibold text-primary">{name}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
      <p className="mt-5 text-4xl font-semibold tracking-tight">${price} <span className="text-sm font-medium tracking-normal">USD</span></p>
      <ul className="my-6 flex-1 space-y-3 text-sm">
        {items.map(item => <li key={item} className="flex gap-2.5">
          <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />{item}
        </li>)}
      </ul>
      <div className="grid gap-3">{action}</div>
    </article>
  );
}

function ReviewNotice({ id }: { id: string }) {
  return (
    <p id={id} className="mt-4 scroll-mt-28 rounded-xl border bg-sage-soft px-4 py-3 text-sm leading-relaxed text-primary">
      Local design review. Proposed offers will require app-side eligibility, allowances and final pricing before purchase.
    </p>
  );
}

function UsReviewPricing() {
  return (
    <>
      <h2 className="mb-2 font-display text-2xl font-semibold">United States preparation</h2>
      <p className="mb-6 max-w-xl text-muted-foreground">Practice complete AI interviews and use detailed feedback to prepare your next answer.</p>
      <div className="grid gap-4 md:grid-cols-3">
        <PlanCard
          id="free-experience" name={offers.free.name} price={offers.free.price}
          description="Try the interviewer before you commit, or start with your documents."
          items={[
            `One short AI interview preview per eligible account · about ${offers.free.minutes} minutes and ${offers.free.questions} questions`,
            "One separate free U.S. Document Check for eligible applicants",
            "Brief coaching in the preview. Detailed reports come with full paid interviews.",
          ]}
          action={<><PreviewButton /><CtaButton intent="free" label="Check my documents free" className="border bg-surface text-primary hover:bg-sage-soft" /></>}
        />
        <PlanCard
          name={offers.essential.name} price={offers.essential.price}
          description="A smaller package for focused preparation."
          items={[`${offers.essential.interviews} complete AI interviews`, `${offers.essential.checks} U.S. Document Checks`, "Detailed personalised reports"]}
          action={<LinkButton href="#us-handoff" external variant="secondary">Choose Essential</LinkButton>}
        />
        <PlanCard
          featured name={offers.complete.name} price={offers.complete.price}
          description="More time to rehearse, revise and practice again."
          items={[
            `${offers.complete.interviews} complete AI interviews`, `${offers.complete.checks} U.S. Document Checks`,
            "Detailed personalised reports", `${offers.complete.validityDays}-day validity`,
            `$${offers.complete.eligiblePrice} only when the app verifies ${offers.complete.promotion} eligibility`,
          ]}
          action={<LinkButton href="#us-handoff" external variant="accent">Choose Complete</LinkButton>}
        />
      </div>
      <PaymentTrust className="mt-5" />
      <ReviewNotice id="us-handoff" />
    </>
  );
}

function InternationalPricing() {
  return (
    <>
      <h2 className="font-display text-2xl font-semibold">UK and European application reviews</h2>
      <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
        One review covers a set of relevant documents for one supported application. Full reviews are paid.
      </p>
      <nav aria-label="Review scope by destination" className="my-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-primary">
        <Link className="underline underline-offset-4" href={DESTINATION_LINKS.uk}>UK review scope</Link>
        <Link className="underline underline-offset-4" href={DESTINATION_LINKS.schengen}>Schengen short stay</Link>
        <Link className="underline underline-offset-4" href={DESTINATION_LINKS.national}>European national routes</Link>
      </nav>
      {RELEASE.localReview ? (
        <>
          <div className="grid gap-4 md:grid-cols-2">
            <PlanCard
              name={offers.single.name} price={offers.single.price}
              description="For a first review of one application set."
              items={[ `${offers.single.reviews} review of relevant documents together`, "Evidence-based findings and actionable recommendations" ]}
              action={<LinkButton href="#international-handoff" external variant="secondary">Choose one review</LinkButton>}
            />
            <PlanCard
              featured name={offers.three.name} price={offers.three.price}
              description="Room to revise your documents and request another review."
              items={[ `${offers.three.reviews} review allowances`, "Recheck revised documents subject to the final package terms" ]}
              action={<LinkButton href="#international-handoff" external variant="accent">Choose three reviews</LinkButton>}
            />
          </div>
          <PaymentTrust className="mt-5" />
          <ReviewNotice id="international-handoff" />
        </>
      ) : (
        <p className="rounded-xl border bg-sage-soft p-4 text-sm">Review packages and purchase options will appear once they are confirmed.</p>
      )}
    </>
  );
}

export function DestinationPricing() {
  return (
    <div data-help-clearance>
      <PricingSelector
        us={RELEASE.localReview ? <UsReviewPricing /> : <Pricing headingLevel={3} />}
        international={<InternationalPricing />}
      />
    </div>
  );
}
