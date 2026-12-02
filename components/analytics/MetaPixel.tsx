"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { EXTERNAL_APP_URL, EXTERNAL_SIGNUP_URL } from "@/lib/config/site";
import { addHandoffContext, captureMarketingContext, type MarketingContext } from "@/lib/tracking/handoff-context";
import { META_PIXEL_ID } from "@/lib/tracking/config";
import {
  type Attribution,
  isLandingPath,
  isPixelCountry,
  isTrackedPath,
  pickAttribution,
  toQueryString,
  withAttribution,
} from "@/lib/tracking/attribution";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  push?: Fbq;
  loaded?: boolean;
  version?: string;
  disablePushState?: boolean;
  allowDuplicatePageViews?: boolean;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

const STORAGE_KEY = "vp_attribution";

/** Campaign fields from this URL, or from earlier in the same tab session. */
function rememberAttribution(): Attribution {
  const fromUrl = pickAttribution(window.location.search);
  try {
    const query = toQueryString(fromUrl);
    if (query) {
      window.sessionStorage.setItem(STORAGE_KEY, query);
      return fromUrl;
    }
    return pickAttribution(window.sessionStorage.getItem(STORAGE_KEY) ?? "");
  } catch {
    return fromUrl;
  }
}

function decorateAppLinks(attribution: Attribution) {
  if (!toQueryString(attribution)) return;
  for (const link of document.querySelectorAll<HTMLAnchorElement>(`a[href^="${EXTERNAL_APP_URL}"]:not([data-v2-handoff])`)) {
    link.href = withAttribution(link.href, attribution);
  }
}

/**
 * Meta's standard pixel queue, set up before fbevents.js loads. Automatic
 * events (button clicks, page metadata) and automatic page views on client
 * navigation are switched off, so only the events below are ever sent.
 */
function initPixel(pixelId: string): Fbq {
  if (window.fbq) return window.fbq;
  const fbq = function (this: unknown) {
    // eslint-disable-next-line prefer-rest-params
    const args = arguments;
    if (fbq.callMethod) fbq.callMethod(...Array.from(args));
    else fbq.queue?.push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  fbq.disablePushState = true;
  // Page views are sent by hand on each tracked route change, so Meta must
  // not drop the second and later ones as duplicates of the first load.
  fbq.allowDuplicatePageViews = true;
  window.fbq = fbq;
  window._fbq = fbq;
  fbq("set", "autoConfig", false, pixelId);
  fbq("init", pixelId);
  return fbq;
}

function contextualizeLink(link: HTMLAnchorElement, context: MarketingContext) {
  const initial = link.dataset.v2Handoff;
  if (initial) link.href = addHandoffContext(initial, context);
}

function rememberHandoffContext(pathname: string): MarketingContext {
  const key = "vp_marketing_handoff_v2";
  let previous: MarketingContext | null = null;
  try { previous = JSON.parse(window.sessionStorage.getItem(key) ?? "null"); } catch { /* Optional. */ }
  const context = captureMarketingContext(window.location.search, pathname, previous);
  try { window.sessionStorage.setItem(key, JSON.stringify(context)); } catch { /* Optional. */ }
  return context;
}

export function MetaPixel({ handoffV2 = false }: { handoffV2?: boolean }) {
  const pathname = usePathname();
  const [pixelOn, setPixelOn] = useState(false);
  const attribution = useRef<Attribution>({});
  const handoff = useRef<MarketingContext | null>(null);
  const eligible = useRef<Promise<boolean> | null>(null);

  // Campaign tags travel to the app on every page; this involves no Meta code.
  useEffect(() => {
    attribution.current = rememberAttribution();
    decorateAppLinks(attribution.current);
    if (handoffV2) {
      const context = rememberHandoffContext(pathname);
      handoff.current = context;
      for (const link of document.querySelectorAll<HTMLAnchorElement>("a[data-v2-handoff]")) contextualizeLink(link, context);
    }
  }, [pathname, handoffV2]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const link = target?.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      if (link.dataset.v2Handoff && handoff.current) contextualizeLink(link, handoff.current);
      if (!link.href.startsWith(EXTERNAL_APP_URL)) return;
      if (!link.dataset.v2Handoff) link.href = withAttribution(link.href, attribution.current);
      if (window.fbq && link.href.startsWith(EXTERNAL_SIGNUP_URL) && isTrackedPath(window.location.pathname)) {
        window.fbq("trackCustom", "StartSignup");
      }
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);

  useEffect(() => {
    if (!META_PIXEL_ID || !isTrackedPath(pathname)) return;
    let cancelled = false;
    eligible.current ??= fetch("/api/geo", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { country?: unknown } | null) => isPixelCountry(data?.country))
      .catch(() => false);
    eligible.current.then((ok) => {
      if (!ok || cancelled) return;
      const fbq = initPixel(META_PIXEL_ID);
      fbq("track", "PageView");
      if (isLandingPath(pathname)) fbq("track", "ViewContent");
      setPixelOn(true);
    });
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return pixelOn ? (
    <Script id="meta-pixel" src="https://connect.facebook.net/en_US/fbevents.js" strategy="afterInteractive" />
  ) : null;
}
