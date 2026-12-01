"use client";

import { useSyncExternalStore, type ReactNode } from "react";

function subscribe(listener: () => void) {
  window.addEventListener("hashchange", listener);
  window.addEventListener("popstate", listener);
  return () => {
    window.removeEventListener("hashchange", listener);
    window.removeEventListener("popstate", listener);
  };
}

function internationalSelected() {
  return ["#international", "#international-handoff"].includes(window.location.hash);
}

export function PricingSelector({ us, international }: { us: ReactNode; international: ReactNode }) {
  const showInternational = useSyncExternalStore(subscribe, internationalSelected, () => false);
  const links = [
    { id: "united-states", label: "United States", active: !showInternational },
    { id: "international", label: "UK & Europe", active: showInternational },
  ];
  return (
    <div>
      <nav aria-label="Pricing by destination" className="mb-8 inline-flex max-w-full flex-wrap gap-1 rounded-2xl border bg-sage-soft p-1.5">
        {links.map(({ id, label, active }) => (
          <a
            id={id}
            href={`#${id}`}
            key={id}
            aria-current={active ? "location" : undefined}
            aria-controls={`${id}-plans`}
            className={`inline-flex min-h-11 scroll-mt-28 items-center rounded-xl px-4 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${active ? "bg-primary text-primary-foreground shadow-sm" : "text-primary hover:bg-surface"}`}
          >{label}</a>
        ))}
      </nav>
      <section id="united-states-plans" aria-label="United States plans" hidden={showInternational}>
        {us}
      </section>
      <section id="international-plans" aria-label="UK and Europe plans" hidden={!showInternational}>
        {international}
      </section>
    </div>
  );
}
