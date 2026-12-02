import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { DESTINATION_LINKS } from "@/lib/config/destination-offers";
import { DESTINATION_NAMES, type InternationalDestination, type ReviewRoute } from "@/lib/config/handoff";
import { VISA_TYPES } from "@/lib/config/site";

const us = {
  code: "US", name: "United States", flag: "🇺🇸",
  headline: "Tell a clear story about your U.S. plans.",
  description: "Practice answering questions about your travel purpose, studies, employment, funding or family circumstances.",
  href: DESTINATION_LINKS.us, action: "Explore U.S. visa preparation",
} as const;

const reviewDetails = {
  GB: ["🇬🇧", "Review your UK visa application before you submit.", "Compare your application and supporting documents for missing, unclear or conflicting information."],
  FR: ["🇫🇷", "Check that your documents tell the same story about France.", "Compare itinerary, accommodation and cover for a short stay, or review the records behind a national study, work or family application."],
  DE: ["🇩🇪", "Bring the details of your Germany application together.", "Check whether short-stay dates agree across your evidence, or review employment, enrolment or family records for a national route."],
  IT: ["🇮🇹", "Make sure your Italy application fits your plans.", "Review travel arrangements for a short stay, or compare your dates and supporting records for a national visa."],
  ES: ["🇪🇸", "Check the details of your short stay in Spain.", "Compare the purpose of your visit, itinerary, accommodation and supporting documents."],
  NL: ["🇳🇱", "Bring your Netherlands short-stay documents into agreement.", "Compare your stay dates and accommodation with the itinerary or host details in your evidence."],
  CH: ["🇨🇭", "Review your Switzerland short-stay application as a set.", "Look for differences in dates, travel plans and insurance across your supporting documents."],
} satisfies Record<InternationalDestination, [string, string, string]>;
const international = (Object.keys(reviewDetails) as InternationalDestination[]).map(code => {
  const [flag, headline, description] = reviewDetails[code];
  return { code, name: DESTINATION_NAMES[code], flag, headline, description,
    href: code === "GB" ? DESTINATION_LINKS.uk : `${DESTINATION_LINKS.schengen}?destination=${code}#review-scope`,
    action: code === "GB" ? "Explore UK Application Reviews" : `Explore Application Reviews for ${DESTINATION_NAMES[code]}` };
});
const usCategories = VISA_TYPES.map(({ slug, code }) => ({ href: `/visa-types/${slug}`, label: code }));
const groupLabels = { uk: "Supported visa categories", "short-stay": "Schengen short stay", national: "National visas" };

function CategoryPills({ label, items }: { label: string; items: { label: string; href: string }[] }) {
  return <div className="mb-3 last:mb-0">
    <p className="text-xs font-semibold uppercase tracking-wide text-sage-soft">{label}</p>
    <ul className="mt-2 flex flex-wrap gap-2">
      {items.map(item => <li key={item.href}><Link href={item.href} className="inline-flex min-h-9 items-center rounded-full border border-sage-soft/30 bg-sage-soft/10 px-3 py-1.5 text-xs font-medium hover:bg-sage-soft/20 focus-visible:outline-marigold sm:text-sm">{item.label}</Link></li>)}
    </ul>
  </div>;
}

export function DestinationExplorer({ routes }: { routes: ReviewRoute[] }) {
  const destinations = [us, ...international.filter(item => routes.some(route => route.destination === item.code))];
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 text-xs font-semibold uppercase tracking-wide text-primary">Choose a destination</legend>
      <div className="grid min-w-0 grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-x-5 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]">
        {destinations.map((destination, index) => {
          const selectorId = `destination-select-${destination.code}`;
          const panelId = `destination-panel-${destination.code}`;
          const titleId = `destination-title-${destination.code}`;

          return (
            <div key={destination.code} className="contents">
              <input
                className="peer sr-only"
                type="radio"
                name="homepage-destination"
                id={selectorId}
                defaultChecked={index === 0}
                aria-controls={panelId}
              />
              <label
                htmlFor={selectorId}
                className="destination-choice flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border bg-surface/60 px-2 py-2 text-xs sm:text-sm font-semibold transition-colors hover:bg-surface peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-teal md:col-start-1 md:px-4"
              >
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-lg bg-surface text-lg">{destination.flag}</span>
                <span className="flex-1">{destination.name}</span>
                <ChevronRight aria-hidden="true" className="hidden size-4 shrink-0 text-primary/70 md:block" />
              </label>
              <section
                id={panelId}
                aria-labelledby={titleId}
                style={{ "--destination-rows": destinations.length } as CSSProperties}
                className="home-forest destination-panel relative col-span-full row-start-5 mt-2 hidden min-w-0 flex-col items-start overflow-hidden rounded-[1.5rem] border border-primary p-5 text-primary-foreground shadow-lg shadow-primary/15 peer-checked:flex sm:row-start-3 sm:p-8 md:col-span-1 md:col-start-2 md:row-start-1 md:[grid-row-end:span_var(--destination-rows)] md:mt-0 lg:p-10"
              >
                <span aria-hidden="true" className="pointer-events-none absolute -end-36 -top-36 size-64 rounded-full border opacity-25 shadow-[0_0_0_2rem_color-mix(in_srgb,var(--vp-sage-soft)_12%,transparent)] sm:-end-24 sm:-top-32 sm:size-80" />
                <div className="relative flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-sage-soft">
                  <span aria-hidden="true" className="grid size-9 place-items-center rounded-xl border border-sage-soft/25 bg-sage-soft/10 text-xl">{destination.flag}</span>
                  {destination.name}
                </div>
                <h3 id={titleId} className="relative mt-4 max-w-[22ch] font-display text-3xl leading-tight font-semibold sm:text-4xl">{destination.headline}</h3>
                <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-sage-soft sm:text-base">{destination.description}</p>
                <div className="relative mt-5 w-full border-t border-sage-soft/20 pt-4">
                  {destination.code === "US" ? (
                    <CategoryPills label="Supported visa categories" items={usCategories} />
                  ) : (
                    (["uk", "short-stay", "national"] as const).map(kind => {
                      const items = routes.filter(route => route.destination === destination.code && route.kind === kind);
                      return items.length > 0 && <CategoryPills key={kind} label={groupLabels[kind]} items={items.map(route => ({
                        label: route.label, href: `/pricing?destination=${route.destination}&category=${route.category}#international`,
                      }))} />;
                    })
                  )}
                  {routes.some(route => route.destination === destination.code && route.appBlocked) && <p className="mt-3 text-xs text-sage-soft">Preview only. App access needs release approval.</p>}
                </div>
                <LinkButton href={destination.href} className="relative mt-6 max-w-full bg-primary-foreground text-primary hover:bg-white focus-visible:outline-white">
                  {destination.action}
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                </LinkButton>
              </section>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
