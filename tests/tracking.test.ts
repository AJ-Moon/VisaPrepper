import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import sitemap from "../app/sitemap";
import {
  ATTRIBUTION_KEYS,
  GOOGLE_ADS_ID,
  GOOGLE_ADS_SIGNUP_LABEL,
  GOOGLE_TAG_COUNTRIES,
  GOOGLE_TAG_PATHS,
  LANDING_PATHS,
  PIXEL_COUNTRIES,
  TRACKED_PATHS,
} from "../lib/tracking/config";
import {
  isGoogleTagCountry,
  isGoogleTagPath,
  isLandingPath,
  isPixelCountry,
  isTrackedPath,
  pickAttribution,
  withAttribution,
} from "../lib/tracking/attribution";

test("only allowlisted campaign fields with plain values are kept", () => {
  const picked = pickAttribution(
    "?utm_source=meta&utm_medium=paid_social&utm_campaign=vp_test1&utm_content=doccheck_feed_v1&utm_term=120210000000000&fbclid=IwAR0abc-DEF_123" +
      "&email=a%40b.com&nationality=PK&visa=f1&utm_extra=x",
  );
  assert.deepEqual(picked, {
    utm_source: "meta",
    utm_medium: "paid_social",
    utm_campaign: "vp_test1",
    utm_content: "doccheck_feed_v1",
    utm_term: "120210000000000",
    fbclid: "IwAR0abc-DEF_123",
  });
  assert.deepEqual(pickAttribution("?utm_source=meta%20ads&utm_campaign=%3Cscript%3E&utm_content=a%40b.com"), {});
  assert.deepEqual(pickAttribution("?utm_source=" + "x".repeat(501)), {});
  assert.deepEqual([...ATTRIBUTION_KEYS].sort(), ["fbclid", "utm_campaign", "utm_content", "utm_medium", "utm_source", "utm_term"]);
});

test("campaign fields are added to app links only", () => {
  const tags = { utm_source: "meta", utm_campaign: "vp_test1" };
  assert.equal(withAttribution("https://app.visaprepper.com/signup", tags), "https://app.visaprepper.com/signup?utm_source=meta&utm_campaign=vp_test1");
  assert.equal(withAttribution("https://app.visaprepper.com/signup?utm_source=email", tags), "https://app.visaprepper.com/signup?utm_source=email&utm_campaign=vp_test1");
  assert.equal(withAttribution("https://visaprepper.com/pricing", tags), "https://visaprepper.com/pricing");
  assert.equal(withAttribution("https://wa.me/17325188581", tags), "https://wa.me/17325188581");
  assert.equal(withAttribution("https://app.visaprepper.com", {}), "https://app.visaprepper.com");
  assert.equal(withAttribution("not a url", tags), "not a url");
});

test("the pixel is limited to the ad markets and to pages that reveal nothing personal", () => {
  assert.deepEqual([...PIXEL_COUNTRIES], ["PK", "IN"]);
  assert.ok(isPixelCountry("pk") && isPixelCountry("IN"));
  for (const code of ["US", "GB", "DE", "BD", "", null, undefined, 42]) assert.equal(isPixelCountry(code), false, String(code));

  const sitemapPaths = new Set(sitemap().map((entry) => new URL(entry.url).pathname));
  for (const path of TRACKED_PATHS) {
    assert.ok(sitemapPaths.has(path), `tracked path ${path} is a public page`);
    assert.doesNotMatch(path, /214b|refus|reject|spouse|ir1|cr1|second-attempt|hindi|urdu|pakistan|india|bangladesh|philippines/i, path);
  }
  for (const path of LANDING_PATHS) assert.ok(TRACKED_PATHS.includes(path), `${path} must also be tracked`);
  assert.ok(isTrackedPath("/document-checks/") && isLandingPath("/document-checks"));
  assert.equal(isTrackedPath("/blog/f1-visa-second-attempt-after-214b"), false);
  assert.equal(isTrackedPath("/privacy"), false);
});

test("pixel code sends no customer data and stays off the app", () => {
  const source = fs.readFileSync("components/analytics/MetaPixel.tsx", "utf8");
  assert.match(source, /fbq\("set", "autoConfig", false, pixelId\)/, "automatic events off");
  assert.match(source, /disablePushState = true/, "no automatic page views on client navigation");
  assert.match(source, /allowDuplicatePageViews = true/, "hand-sent page views on later tracked routes are not dropped");
  assert.match(source, /fbq\("init", pixelId\);/, "init without advanced-matching data");
  const calls = [...source.matchAll(/fbq\("(?:track|trackCustom)", "([A-Za-z]+)"\)/g)].map((m) => m[1]);
  assert.deepEqual(calls.sort(), ["PageView", "StartSignup", "ViewContent"]);
  assert.doesNotMatch(source, /\bem\b|email|phone|external_id|nationality/i);
  assert.match(fs.readFileSync("app/(en)/layout.tsx", "utf8"), /<MetaPixel\b[^>]*\/>/);
});

test("the privacy policy describes the pixel", () => {
  const privacy = fs.readFileSync("app/(en)/privacy/page.tsx", "utf8");
  assert.match(privacy, /<h2>Advertising measurement<\/h2>/);
  assert.match(privacy, /does not run inside the Visa Prepper app/);
  assert.match(privacy, /Automatic advanced matching is turned off/);
});

test("the Google Ads tag is limited to the Search campaign's countries and to pages that reveal nothing personal", () => {
  assert.deepEqual([...GOOGLE_TAG_COUNTRIES].sort(), ["AE", "BD", "BH", "IN", "KW", "NP", "OM", "PK", "QA", "SA"]);
  assert.ok(isGoogleTagCountry("in") && isGoogleTagCountry("AE"));
  for (const code of ["US", "GB", "DE", "CA", "", null, undefined, 42]) assert.equal(isGoogleTagCountry(code), false, String(code));

  const sitemapPaths = new Set(sitemap().map((entry) => new URL(entry.url).pathname));
  for (const path of GOOGLE_TAG_PATHS) {
    assert.ok(sitemapPaths.has(path), `Google tag path ${path} is a public page`);
    assert.doesNotMatch(path, /214b|refus|reject|spouse|ir1|cr1|second-attempt|hindi|urdu|pakistan|india|bangladesh|philippines|family|immigrant/i, path);
  }
  for (const path of TRACKED_PATHS) assert.ok(GOOGLE_TAG_PATHS.includes(path), `${path} is also a Google tag path`);
  // Every final URL and sitelink of the Search ads.
  for (const path of ["/", "/us-visa-mock-interview", "/ai-visa-interview", "/visa-interview-practice", "/ds-160-check", "/pricing", "/how-it-works", "/visa-types/b1-b2", "/visa-types/f1", "/visa-types/h1b", "/visa-types/h4", "/visa-types/j1"]) {
    assert.ok(isGoogleTagPath(path), `${path} loads the tag`);
  }
  assert.ok(isGoogleTagPath("/ds-160-check/"));
  assert.equal(isGoogleTagPath("/visa-types/family-immigrant"), false);
  assert.equal(isGoogleTagPath("/blog/f1-visa-second-attempt-after-214b"), false);
  assert.equal(isGoogleTagPath("/privacy"), false);
});

test("Google Ads tag code sends no customer data and stays off the app", () => {
  assert.match(GOOGLE_ADS_ID, /^AW-\d+$/);
  assert.match(GOOGLE_ADS_SIGNUP_LABEL, /^[A-Za-z0-9_-]+$/);
  const source = fs.readFileSync("components/analytics/GoogleAdsTag.tsx", "utf8");
  assert.match(source, /gtag\("config", id, \{ send_page_view: false \}\)/, "no automatic page views");
  const events = [...source.matchAll(/gtag\("event", "([a-z_]+)"/g)].map((m) => m[1]);
  assert.deepEqual(events.sort(), ["conversion", "page_view"]);
  assert.match(source, /send_to: `\$\{GOOGLE_ADS_ID\}\/\$\{GOOGLE_ADS_SIGNUP_LABEL\}`/);
  assert.match(source, /link\.href\.startsWith\(EXTERNAL_SIGNUP_URL\) && isGoogleTagPath\(window\.location\.pathname\)/);
  assert.match(source, /googletagmanager\.com\/gtag\/js\?id=\$\{GOOGLE_ADS_ID\}/, "the Google-only tag, not a Tag Manager container");
  assert.doesNotMatch(source, /gtm\.js|GTM-/);
  assert.doesNotMatch(source, /user_data|enhanced|\bemail\b|phone|nationality|address/i);
  // gtag.js cannot be unloaded, so leaving the allowlist means a full page load.
  assert.match(source, /url\.origin === window\.location\.origin && !isGoogleTagPath\(url\.pathname\)/);
  assert.match(source, /window\.location\.assign\(url\.href\)/);
  assert.match(source, /if \(window\.gtag && !isGoogleTagPath\(pathname\)\) \{\s*window\.location\.reload\(\);/);
  assert.match(fs.readFileSync("app/(en)/layout.tsx", "utf8"), /<GoogleAdsTag \/>/);
});

test("the privacy policy describes the Google Ads tag", () => {
  const privacy = fs.readFileSync("app/(en)/privacy/page.tsx", "utf8");
  assert.match(privacy, /we use the Google Ads tag to measure our Google search ads/);
  assert.match(privacy, /The Google Ads tag does not run inside the Visa Prepper app/);
  assert.match(privacy, /Enhanced conversions are turned off/);
  assert.match(privacy, /India, Pakistan, Bangladesh, Nepal, the United Arab Emirates, Saudi Arabia, Qatar, Kuwait, Oman or Bahrain/);
});
