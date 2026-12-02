"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { DESTINATION_NAMES, type ReviewPackage, type ReviewRoute } from "@/lib/config/handoff";
import { AppHandoffLink } from "./AppHandoffLink";
import { Button } from "@/components/ui/Button";
import { PlanCard } from "./PlanCard";

type ReviewPlan = {
  id: ReviewPackage;
  name: string;
  price: number;
  description: string;
  items: string[];
};

export function ReviewRoutePicker({ routes, localReview, plans = [], initialRoute, initialDestination, linkToPricing = false }: {
  routes: ReviewRoute[];
  localReview: boolean;
  initialRoute?: string;
  initialDestination?: string;
  linkToPricing?: boolean;
  plans?: ReviewPlan[];
}) {
  const selectId = useId();
  const picker = useRef<HTMLSelectElement>(null);
  const [selected, select] = useState(initialRoute ?? "");
  const [selectedPackage, selectPackage] = useState<ReviewPackage>();
  const route = routes.find(item => `${item.destination}:${item.category}` === selected);
  const countries = [...new Set(routes.map(item => item.destination))];
  const preferred = countries.find(country => country === initialDestination);
  if (preferred) countries.sort((a, b) => Number(b === preferred) - Number(a === preferred));
  const suggestion = route ? { destination: route.destination, category: route.category, intent: "review" as const } : null;
  const selectedPlan = plans.find(plan => plan.id === selectedPackage);

  function choosePackage(plan: ReviewPackage) {
    selectPackage(plan);
    picker.current?.focus({ preventScroll: true });
    picker.current?.scrollIntoView({ block: "center" });
  }

  return (
    <div className="mt-5" data-help-clearance>
      {routes.length > 0 ? (
        <div className="rounded-2xl border bg-sage-soft p-4 sm:p-5">
          <p id={`${selectId}-plan`} aria-live="polite" className={selectedPlan ? "mb-2 text-sm font-semibold text-primary" : "sr-only"}>
            {selectedPlan && `Selected plan: ${selectedPlan.name}`}
          </p>
          <label htmlFor={selectId} className="block text-sm font-semibold text-primary">Which destination and visa category?</label>
          <select ref={picker} id={selectId} aria-describedby={`${selectId}-plan ${selectId}-hint`} value={route ? selected : ""} onChange={event => select(event.target.value)} className="mt-2 min-h-11 w-full max-w-lg rounded-xl border bg-surface px-3 py-2 text-base text-primary">
            <option value="">Choose a visa route</option>
            {countries.map(country => <optgroup key={country} label={DESTINATION_NAMES[country]}>
              {routes.filter(item => item.destination === country).map(item => (
                <option key={item.category} value={`${country}:${item.category}`}>
                  {item.label}{localReview && item.appBlocked ? " · preview only" : ""}{item.kind === "national" ? " · national visa" : item.kind === "short-stay" ? " · short stay" : ""}
                </option>
              ))}
            </optgroup>)}
          </select>
          <p id={`${selectId}-hint`} className="mt-2 text-sm text-muted-foreground">
            {localReview ? "Local review catalog. Routes marked preview only cannot open in the app." : "Confirm your destination and category in the app before continuing."}
          </p>
          {suggestion && <div className="mt-3 flex flex-wrap items-center gap-4">
            {selectedPlan && <AppHandoffLink suggestion={{ ...suggestion, package: selectedPlan.id }} localReview={localReview} variant="accent">Continue with {selectedPlan.name}</AppHandoffLink>}
            <AppHandoffLink suggestion={suggestion} localReview={localReview} variant="secondary">Open route checklist</AppHandoffLink>
            {linkToPricing && <Link className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4" href={`/pricing?destination=${suggestion.destination}&category=${suggestion.category}#international`}>See packages for this route</Link>}
          </div>}
        </div>
      ) : (
        <p className="rounded-xl border bg-sage-soft p-4 text-sm">Application Reviews aren&apos;t available for this destination yet.</p>
      )}
      {plans.length > 0 && <div className="mt-5 grid gap-4 md:grid-cols-2">
        {plans.map(plan => {
          const featured = plan.id === "review_3";
          const action = `Choose ${plan.name}`;
          return <PlanCard key={plan.id} name={plan.name} price={plan.price} description={plan.description} items={plan.items} featured={featured} action={suggestion
            ? <AppHandoffLink suggestion={{ ...suggestion, package: plan.id }} localReview={localReview} variant={featured ? "accent" : "secondary"}>{action}</AppHandoffLink>
            : <Button variant={featured ? "accent" : "secondary"} aria-controls={selectId} aria-pressed={selectedPackage === plan.id} onClick={() => choosePackage(plan.id)}>{action}</Button>
          }/>;
        })}
      </div>}
    </div>
  );
}
