"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Check } from "lucide-react";
import { AppHandoffLink } from "./AppHandoffLink";
import { cn } from "@/lib/utils/cn";
import { DESTINATION_OFFERS } from "@/lib/config/destination-offers";
import type { UsCategory } from "@/lib/config/handoff";

const offer = DESTINATION_OFFERS.complete;
const expiryTime = Date.parse(offer.promoUntil);

function PlanItems({ items }: { items: string[] }) {
  return (
    <ul className="my-6 flex-1 space-y-3 text-sm">
      {items.map(item => <li key={item} className="flex gap-2.5">
        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />{item}
      </li>)}
      </ul>
  );
}

type WelcomeOffer = { checkedAt: number; category?: UsCategory; localReview: boolean; spotlightEndsAt: number | null };

function WelcomePrice({ checkedAt, category, localReview, spotlightEndsAt, items }: WelcomeOffer & { items: string[] }) {
  const [now, setNow] = useState(checkedAt);
  useEffect(() => {
    const timer = window.setInterval(() => {
      const currentTime = Date.now();
      setNow(currentTime);
      if (currentTime > expiryTime) window.clearInterval(timer);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const active = now <= expiryTime;
  const spotlightActive = spotlightEndsAt !== null && now < spotlightEndsAt;
  const seconds = spotlightActive ? Math.ceil((spotlightEndsAt - now) / 1000) : 0;
  const units = [
    ["Days", Math.floor(seconds / 86400)], ["Hours", Math.floor(seconds / 3600) % 24],
    ["Minutes", Math.floor(seconds / 60) % 60], ["Seconds", seconds % 60],
  ] as const;

  return <>
    {active && <p className="mt-5 text-sm font-semibold text-primary">25% welcome offer</p>}
    <p className="mt-2 flex flex-wrap items-baseline gap-x-2 text-4xl font-semibold tracking-tight text-primary">
      {active && <del className="text-xl font-medium text-muted-foreground">${offer.price}</del>}
      <span>${active ? offer.eligiblePrice : offer.price}</span><span className="text-sm font-medium tracking-normal">USD</span>
    </p>
    {active && <div className="mt-4 rounded-xl border border-marigold bg-marigold p-3 text-primary-hover">
      <p className="text-xs font-semibold">Eligible discount available through <time dateTime={offer.promoUntil}>31 December 2026, 11:59 PM Pakistan time</time>.</p>
      {spotlightActive && <>
        <p className="mt-2 text-xs">Website spotlight ends in</p>
        <div aria-label="Time remaining in the website spotlight" role="timer" className="mt-2 grid grid-cols-4 gap-1 text-center">
          {units.map(([label, value]) => <div key={label} className="min-w-0 rounded-lg bg-marigold-soft py-1.5">
            <span className="block font-semibold tabular-nums">{String(value).padStart(2, "0")}</span><span className="block text-[10px]">{label}</span>
          </div>)}
        </div>
      </>}
    </div>}
    {active && <p className="mt-3 text-xs leading-relaxed text-muted-foreground">WELCOME25 applies to Complete for eligible verified accounts making their first paid U.S. package purchase. Earlier international purchases do not affect eligibility. At the eligible ${offer.eligiblePrice} price, that’s ${(offer.eligiblePrice / offer.interviews).toFixed(2)} per included interview, with {offer.checks} Document Checks included. The app confirms the final price.</p>}
    <PlanItems items={items} />
    <AppHandoffLink suggestion={{ destination: "US", category, intent: "interview", package: "launch", promo: active ? offer.promotion : undefined }} localReview={localReview} variant="accent">Choose Complete</AppHandoffLink>
  </>;
}

export function PlanCard({ name, price, description, items, action, featured = false, id, welcome }: {
  name: string;
  price: number;
  description: string;
  items: string[];
  action?: ReactNode;
  featured?: boolean;
  id?: string;
  welcome?: WelcomeOffer;
}) {
  return (
    <article id={id} className={cn(
      "flex min-w-0 scroll-mt-28 flex-col rounded-3xl border bg-surface p-6 shadow-sm sm:p-7",
      featured && "pricing-featured border-primary/60 bg-sage-soft",
    )}>
      <h3 className="font-display text-2xl font-semibold text-primary">{name}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
      {welcome ? <WelcomePrice {...welcome} items={items}/> : <>
        <p className="mt-5 text-4xl font-semibold tracking-tight">${price} <span className="text-sm font-medium tracking-normal">USD</span></p>
        <PlanItems items={items} />
        {action && <div className="grid gap-3">{action}</div>}
      </>}
    </article>
  );
}
