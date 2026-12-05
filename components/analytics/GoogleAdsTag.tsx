"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { EXTERNAL_SIGNUP_URL } from "@/lib/config/site";
import { GOOGLE_ADS_ID, GOOGLE_ADS_SIGNUP_LABEL } from "@/lib/tracking/config";
import { isGoogleTagCountry, isGoogleTagPath } from "@/lib/tracking/attribution";
import { visitorCountry } from "@/lib/tracking/geo";

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

/**
 * Google's standard gtag queue, set up before gtag.js loads. The automatic
 * page view is off: page views are sent by hand on allowlisted pages only, so
 * a later visit to any other page sends Google nothing.
 */
function initGtag(id: string): Gtag {
  if (window.gtag) return window.gtag;
  window.dataLayer = window.dataLayer ?? [];
  const gtag: Gtag = function () {
    // gtag.js reads the arguments object itself, not an array copy.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", id, { send_page_view: false });
  return gtag;
}

/**
 * Google Ads measurement for the Search campaign: a page view on allowlisted
 * pages and a "Start sign-up" conversion when a sign-up button is tapped.
 * Loads only for visitors in the campaign's countries. Sends no customer data.
 */
export function GoogleAdsTag() {
  const pathname = usePathname();
  const [tagOn, setTagOn] = useState(false);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      // Primary click, or middle click to open in a new tab; not right click.
      if (event.type === "auxclick" && event.button !== 1) return;
      const target = event.target instanceof Element ? event.target : null;
      const link = target?.closest<HTMLAnchorElement>("a[href]");
      if (!link || !window.gtag) return;
      if (link.href.startsWith(EXTERNAL_SIGNUP_URL) && isGoogleTagPath(window.location.pathname)) {
        window.gtag("event", "conversion", {
          send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_SIGNUP_LABEL}`,
          transport_type: "beacon",
        });
      }
      // gtag.js cannot be unloaded, and it watches the page it runs on (form
      // starts, for one). So a same-tab move to a page outside the allowlist
      // becomes a full page load, which leaves the tag behind.
      let url: URL;
      try {
        url = new URL(link.href);
      } catch {
        return;
      }
      const plain = event.type === "click" && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
      const sameTab = !link.target || link.target === "_self";
      if (plain && sameTab && url.origin === window.location.origin && !isGoogleTagPath(url.pathname)) {
        event.preventDefault();
        event.stopPropagation();
        window.location.assign(url.href);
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
    // Any other client-side route change away from the allowlist (back and
    // forward buttons, scripted navigation) reloads the page without the tag.
    if (window.gtag && !isGoogleTagPath(pathname)) {
      window.location.reload();
      return;
    }
    if (!GOOGLE_ADS_ID || !isGoogleTagPath(pathname)) return;
    let cancelled = false;
    visitorCountry().then((country) => {
      if (cancelled || !isGoogleTagCountry(country)) return;
      const gtag = initGtag(GOOGLE_ADS_ID);
      gtag("event", "page_view", { send_to: GOOGLE_ADS_ID });
      setTagOn(true);
    });
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return tagOn ? (
    <Script id="google-ads-tag" src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`} strategy="afterInteractive" />
  ) : null;
}
