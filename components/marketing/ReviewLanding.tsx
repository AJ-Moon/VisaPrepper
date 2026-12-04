import DocumentSamples from "./DocumentSamples";
import { ReviewRoutePicker } from "./ReviewRoutePicker";
import type { ReviewRoute } from "@/lib/config/handoff";
import Link from "next/link";
import { ArrowRight, FileCheck2 } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { LinkButton } from "@/components/ui/Button";
import { PaymentTrust } from "./PaymentTrust";
import { DESTINATION_LINKS } from "@/lib/config/destination-offers";
import { RELEASE } from "@/lib/config/marketing-release";
import { REPORT_SAMPLES } from "@/lib/content/report-samples";

const reviews = {
  uk: {
    name: "UK application review",
    title: "You’ve gathered the documents. Do they tell the same story?",
    intro: "Compare your UK visa application form and supporting documents. See which details differ, what remains unclear and what to check next.",
    guides: [["UK visa documents checklist", "/blog/uk-visa-documents-checklist"], ["UK visa bank statement and funds", "/blog/uk-visa-bank-statement-requirements"]],
    scope: "For supported UK routes. Compare information that appears across your form and relevant records, such as a sponsor or employer letter and supporting financial evidence. The app must confirm your exact route and eligibility.",
    sample: REPORT_SAMPLES.find(sample => sample.id === "uk")!,
  },
  schengen: {
    name: "Schengen short-stay application review",
    title: "One application. Many documents. Make the details consistent.",
    intro: "Compare your Schengen visa form with your itinerary, accommodation, travel insurance and other evidence for a supported short-stay application.",
    guides: [["Schengen visa documents checklist", "/blog/schengen-visa-documents-checklist"], ["Schengen visa bank statement guide", "/blog/schengen-visa-bank-statement-requirements"]],
    scope: "Choose the relevant destination and route using your actual application facts. If you are applying for a national visa, use the separate national-route guidance below.",
    sample: REPORT_SAMPLES.find(sample => sample.id === "schengen")!,
  },
} as const;

const nationalRoutes = [
  {
    country: "France",
    detail: "For a supported national study route, a review could compare the course and enrolment dates on the application with the school’s records.",
  },
  {
    country: "Germany",
    detail: "For a supported national study route, a review could check that the institution, course and start date agree across the admission letter and application.",
  },
  {
    country: "Italy",
    detail: "For a supported national study route, a review could surface gaps between the departure plan, course dates and the supporting funding explanation.",
  },
];

const steps = [
  ["Confirm the route and your evidence", "Use the route checklist to gather your form and supporting records. Confirm the details extracted from your documents before review."],
  ["Read the findings", "See what differs, what the submitted set does not establish and where to check before making a change."],
  ["Revise and review again", "Return to a saved report under its retention terms. A new review of a revised set uses another applicable allowance."],
];

export function ReviewLanding({ route, releasedRoutes, initialRoute, initialDestination }: { route: keyof typeof reviews; releasedRoutes: ReviewRoute[]; initialRoute?: string; initialDestination?: string }) {
  const review = reviews[route];
  const finding = review.sample.findings[0];
  return (
    <>
      <Container className="pt-7">
        <Breadcrumbs entries={[{ name: "Home", path: "/" }, { name: review.name, path: DESTINATION_LINKS[route] }]} />
      </Container>
      <section className="hero-grid border-b">
        <Container className="grid items-center gap-8 py-10 sm:py-16 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
          <div>
            <p className="section-eyebrow text-sm font-semibold text-primary">{review.name}</p>
            <h1 className="mt-4 max-w-xl font-display text-4xl font-semibold leading-tight text-primary sm:text-5xl">{review.title}</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">{review.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <LinkButton href={DESTINATION_LINKS.internationalPricing} variant="accent" size="lg">See review pricing</LinkButton>
              <LinkButton href="#review-scope" variant="secondary" size="lg">Check review scope</LinkButton>
            </div>
          </div>
          <aside className="home-forest min-w-0 rounded-3xl p-5 text-primary-foreground shadow-xl shadow-primary/15 sm:p-8" aria-label="Illustrative application review">
            <div className="flex items-center gap-2 text-sm font-semibold text-marigold">
              <FileCheck2 className="size-5 shrink-0" aria-hidden="true" /> Illustrative report finding
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold">{finding.title}</h2>
            <dl className="mt-5 grid gap-2 sm:grid-cols-2">
              {finding.values.map(value => <div key={value.label} className="rounded-xl border border-white/15 bg-white/10 p-3">
                <dt className="text-xs font-semibold text-primary-foreground/80">{value.label}</dt>
                <dd className="mt-1 text-sm font-semibold">{value.value}</dd>
              </div>)}
            </dl>
            <p className="mt-4 text-sm leading-relaxed">{finding.explanation}</p>
            <p className="mt-4 rounded-xl bg-marigold-soft p-3 text-sm leading-relaxed text-primary-hover"><strong>Next step.</strong> {finding.nextStep}</p>
          </aside>
        </Container>
      </section>
      <section id="review-scope" className="scroll-mt-28 border-b bg-surface">
        <Container className="py-10 sm:py-14">
          <h2 className="font-display text-3xl font-semibold text-primary">What the review covers</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{review.scope}</p>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">For Pakistani and Indian nationals who live in and apply from their own country. The app confirms eligibility before opening the route or package.</p>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">A review looks at a defined set of documents together. It helps you clarify discrepancies and missing or unclear information before you submit.</p>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">Still gathering documents? Start with the free {review.guides.map(([label, href], index) => <span key={href}>{index > 0 ? " and the " : ""}<Link href={href} className="font-semibold text-primary underline underline-offset-4">{label}</Link></span>)}. They summarize the official requirements and link to the government sources.</p>
          <ReviewRoutePicker linkToPricing initialRoute={initialRoute} initialDestination={initialDestination} routes={releasedRoutes} localReview={RELEASE.localReview} />
        </Container>
      </section>
      <DocumentSamples international={route} />
      {route === "schengen" && (
        <section id="national-routes" className="scroll-mt-28 border-b bg-sage-soft">
          <Container className="py-10 sm:py-14">
            <h2 className="font-display text-3xl font-semibold text-primary">National visas follow a different route.</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">Schengen short-stay scope does not determine what a national application needs. Use the relevant authority’s instructions for the route you are applying for.</p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {nationalRoutes.map(item => <article key={item.country} className="rounded-2xl border bg-surface p-5">
                <h3 className="font-display text-xl font-semibold text-primary">{item.country} national visa</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
              </article>)}
            </div>
            <p className="mt-5 text-sm text-muted-foreground">Examples illustrate possible comparisons. Exact national route eligibility and review scope must be confirmed in the app.</p>
          </Container>
        </section>
      )}
      <Container as="section" className="py-10 sm:py-14">
        <h2 className="font-display text-3xl font-semibold text-primary">Review, revise and review again.</h2>
        <ol className="mt-6 grid gap-5 md:grid-cols-3">
          {steps.map(([title, description], index) => <li className="border-t border-primary/25 pt-4" key={title}>
            <span className="inline-grid size-8 place-items-center rounded-full bg-marigold text-sm font-bold text-primary-hover" aria-hidden="true">{index + 1}</span>
            <h3 className="mt-3 font-semibold text-primary">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
          </li>)}
        </ol>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">VisaPrepper provides independent preparation. Reviews do not submit applications, offer regulated legal advice, certify completeness or guarantee approval.</p>
      </Container>
      <section className="home-forest text-primary-foreground">
        <Container className="py-10 sm:py-14">
          <h2 className="font-display text-3xl font-semibold">Choose your application review.</h2>
          <p className="mt-3 max-w-2xl leading-relaxed">Full international reviews are paid. Review the package scope and compare your options.</p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <LinkButton href={DESTINATION_LINKS.internationalPricing} variant="accent" size="lg">Compare review packages</LinkButton>
            <Link href="/#destinations" className="inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">Switch destination <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
          {(RELEASE.localReview || releasedRoutes.length > 0) && <PaymentTrust tone="dark" className="mt-5 max-w-3xl" />}
        </Container>
      </section>
    </>
  );
}
