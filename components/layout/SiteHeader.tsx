"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { CtaButton } from "@/components/layout/CtaButton";
import { Logo } from "@/components/ui/Logo";
import { DESTINATION_LINKS } from "@/lib/config/destination-offers";
import { PRIMARY_NAV, EXTERNAL_LOGIN_URL } from "@/lib/config/site";
import { trapModalFocus } from "@/lib/utils/dialog";

const destinations = [
  { label: "United States", detail: "Interview preparation and Document Checks", href: DESTINATION_LINKS.us },
  { label: "United Kingdom", detail: "Application review", href: DESTINATION_LINKS.uk },
  { label: "Schengen & Europe", detail: "Application review · short-stay and national visas", href: DESTINATION_LINKS.schengen },
];

const reviewNav = [
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Free Guides", href: "/blog" },
  { label: "Partners", href: "/partners" },
];

function DestinationLinks({ close }: { close: () => void }) {
  return (
    <ul className="space-y-1">
      {destinations.map(({ label, detail, href }) => (
        <li key={label}>
          <Link href={href} onClick={close} className="group flex min-h-11 items-start justify-between gap-3 rounded-xl p-3 text-primary hover:bg-sage-soft">
            <span><span className="block font-semibold">{label}</span><span className="block text-sm text-muted-foreground">{detail}</span></span>
            <ArrowUpRight className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          </Link>
        </li>
      ))}
      <li><Link href="/visa-types" onClick={close} className="flex min-h-11 items-center rounded-xl px-3 text-sm font-semibold text-primary underline underline-offset-4 hover:bg-sage-soft">All destinations and visa types</Link></li>
    </ul>
  );
}

export function SiteHeader({ destinationNavigation = false }: { destinationNavigation?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const disclosure = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  const nav = destinationNavigation ? reviewNav : PRIMARY_NAV;
  const close = () => dialog.current?.close();
  const closeDisclosure = () => { if (disclosure.current) disclosure.current.open = false; };

  return (
    <header className="sticky top-0 z-50 border-b border-primary/10 bg-background/95 backdrop-blur">
      <Container className="flex min-h-16 items-center justify-between gap-2 py-2 sm:min-h-18 sm:gap-4">
        <Link href="/" aria-label="VisaPrepper home"><Logo className="max-[355px]:[&>span:last-child]:hidden" /></Link>
        <nav aria-label="Primary" className="hidden items-center gap-5 xl:flex">
          {destinationNavigation && (
            <details ref={disclosure} className="relative" onKeyDown={event => {
              if (event.key === "Escape") { closeDisclosure(); summary.current?.focus(); }
            }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) closeDisclosure(); }}>
              <summary ref={summary} className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-primary hover:bg-sage-soft">
                Explore Destinations <ChevronDown className="size-4" aria-hidden="true" />
              </summary>
              <div className="absolute start-0 top-[calc(100%+0.5rem)] w-72 rounded-2xl border bg-surface p-2 shadow-xl shadow-primary/10">
                <DestinationLinks close={closeDisclosure} />
              </div>
            </details>
          )}
          {nav.map(link => <Link key={link.href} href={link.href} className="inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline">{link.label}</Link>)}
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2 xl:gap-4">
          <a href={EXTERNAL_LOGIN_URL} rel="nofollow" className="hidden min-h-11 items-center text-sm font-medium xl:inline-flex">Log In</a>
          <CtaButton intent="free" variant="accent" label="Start Free" className="max-[560px]:px-3" />
          <button ref={menuButton} type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()} className="grid size-11 shrink-0 place-items-center rounded-full text-primary hover:bg-sage-soft xl:hidden">
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </Container>
      <dialog
        onKeyDown={trapModalFocus} onClose={() => menuButton.current?.focus()} ref={dialog} aria-label="Main navigation"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-background p-5 text-foreground sm:p-8"
        onClick={event => { if ((event.target as HTMLElement).closest("a")) close(); }}
      >
        <div className="flex items-center justify-between"><Logo /><button autoFocus onClick={close} aria-label="Close menu" className="grid size-11 place-items-center rounded-full hover:bg-sage-soft"><X aria-hidden="true" /></button></div>
        <nav aria-label="Mobile primary" className="mt-6 flex flex-col gap-1">
          {destinationNavigation && <div className="mb-3 rounded-2xl border bg-surface p-2">
            <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Explore Destinations</p>
            <DestinationLinks close={close} />
          </div>}
          {nav.map(link => <Link key={link.href} href={link.href} className="flex min-h-11 items-center rounded-xl px-3 font-semibold text-primary hover:bg-marigold-soft">{link.label}</Link>)}
          <a href={EXTERNAL_LOGIN_URL} rel="nofollow" className="flex min-h-11 items-center rounded-xl px-3 font-semibold text-primary hover:bg-marigold-soft">Log In</a>
          {!destinationNavigation && <Link href="/blog" className="flex min-h-11 items-center rounded-xl px-3 font-semibold text-primary hover:bg-marigold-soft">Free guides</Link>}
        </nav>
        {!destinationNavigation && <div className="mt-6"><CtaButton intent="free" variant="accent" label="Start Free" size="lg" /></div>}
      </dialog>
    </header>
  );
}
