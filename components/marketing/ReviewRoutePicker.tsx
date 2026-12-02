"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { DESTINATION_NAMES, type ReviewRoute } from "@/lib/config/handoff";
import { AppHandoffLink } from "./AppHandoffLink";

export function ReviewRoutePicker({ routes, localReview, renderPlans, initialRoute, initialDestination, linkToPricing = false }: {
  routes: ReviewRoute[];
  localReview: boolean;
  initialRoute?: string;
  initialDestination?: string;
  linkToPricing?: boolean;
  renderPlans?: { single: ReactNode; three: ReactNode; singleReady: boolean; threeReady: boolean };
}) {
  const selectId = useId();
  const [selected, select] = useState(() => initialRoute && routes.some(item => `${item.destination}:${item.category}` === initialRoute) ? initialRoute : "");
  const route = routes.find(item => `${item.destination}:${item.category}` === selected);
  const countries = [...new Set(routes.map(item => item.destination))];
  const preferred = countries.find(country => country === initialDestination);
  if (preferred) countries.sort((a, b) => Number(b === preferred) - Number(a === preferred));
  const suggestion = route ? { destination: route.destination, category: route.category, intent: "review" as const } : null;

  return (
    <div className="mt-5">
      {routes.length > 0 ? (
        <div className="rounded-2xl border bg-sage-soft p-4 sm:p-5">
          <label htmlFor={selectId} className="block text-sm font-semibold text-primary">Which destination and visa category?</label>
          <select id={selectId} value={selected} onChange={event => select(event.target.value)} className="mt-2 min-h-11 w-full max-w-lg rounded-xl border bg-surface px-3 py-2 text-base text-primary">
            <option value="">Choose a visa route</option>
            {countries.map(country => <optgroup key={country} label={DESTINATION_NAMES[country]}>
              {routes.filter(item => item.destination === country).map(item => (
                <option key={item.category} value={`${country}:${item.category}`}>
                  {item.label}{item.appBlocked ? " · preview only" : ""}{item.kind === "national" ? " · national visa" : item.kind === "short-stay" ? " · short stay" : ""}
                </option>
              ))}
            </optgroup>)}
          </select>
          <p className="mt-2 text-sm text-muted-foreground">
            {localReview ? "Local review catalog. Routes marked preview only cannot open in the app." : "New applicants confirm their destination and category in the app before continuing."}
          </p>
          {suggestion && <div className="mt-3 flex flex-wrap items-center gap-4"><AppHandoffLink suggestion={suggestion} localReview={localReview} variant="secondary">Open route checklist</AppHandoffLink>
            {linkToPricing && <Link className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4" href={`/pricing?destination=${suggestion.destination}&category=${suggestion.category}#international`}>See packages for this route</Link>}
          </div>}
        </div>
      ) : (
        <p className="rounded-xl border bg-sage-soft p-4 text-sm">No reviews are currently listed as available for this destination.</p>
      )}
      {renderPlans && <div className="mt-5 grid gap-4 md:grid-cols-2">
        {renderPlans.singleReady && <div className="flex min-w-0 flex-col">
          {renderPlans.single}
          {suggestion && <AppHandoffLink suggestion={{ ...suggestion, package: "review_1" }} localReview={localReview} className="mt-3" variant="secondary">Choose one review</AppHandoffLink>}
        </div>}
        {renderPlans.threeReady && <div className="flex min-w-0 flex-col">
          {renderPlans.three}
          {suggestion && <AppHandoffLink suggestion={{ ...suggestion, package: "review_3" }} localReview={localReview} className="mt-3" variant="accent">Choose three reviews</AppHandoffLink>}
        </div>}
      </div>}
    </div>
  );
}
