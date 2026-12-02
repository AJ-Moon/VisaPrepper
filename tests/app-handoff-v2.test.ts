import assert from "node:assert/strict";
import test from "node:test";
import { handoffUrl, parseSuggestion, REVIEW_ROUTES } from "../lib/config/handoff";
import { packageMatches } from "../lib/config/commercial-readiness";
import { DESTINATION_OFFERS } from "../lib/config/destination-offers";
import { addHandoffContext, captureMarketingContext } from "../lib/tracking/handoff-context";

test("v2 links are signup suggestions with exact route and package codes", () => {
  const url = new URL(handoffUrl({
    destination: "GB", category: "GB_STUDENT", intent: "review", package: "review_3", promo: "partner-10",
  }, { from: "/pricing", utm: { utm_source: "newsletter" } }));
  assert.equal(url.origin, "https://app.visaprepper.com");
  assert.equal(url.pathname, "/signup");
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    destination: "GB", category: "GB_STUDENT", intent: "review", package: "review_3", promo: "PARTNER-10",
    from: "/pricing", utm_source: "newsletter",
  });
  assert.equal(handoffUrl({ destination: "US", category: "F1", intent: "preview" }, { localReview: true }),
    "/start?destination=US&intent=preview&category=F1");
  assert.throws(() => handoffUrl({ destination: "GB", category: "FR_STUDENT", intent: "review" }));
  assert.equal(parseSuggestion(new URLSearchParams("destination=US&intent=interview&package=review_3")), null);
});

test("all 31 international pairs hand off to app signup with exact category and package", () => {
  const context = captureMarketingContext("?utm_source=launch", "/pricing", null);
  assert.equal(REVIEW_ROUTES.length, 31);
  assert.equal(new Set(REVIEW_ROUTES.map(r => `${r.destination}:${r.category}`)).size, 31);
  for (const route of REVIEW_ROUTES) {
    for (const plan of ["review_1", "review_3"] as const) {
      const suggestion = { destination: route.destination, category: route.category, intent: "review" as const, package: plan };
      const href = handoffUrl(suggestion);
      const url = new URL(addHandoffContext(href, context));
      assert.equal(url.origin, "https://app.visaprepper.com");
      assert.equal(url.pathname, "/signup");
      assert.equal(url.searchParams.get("utm_source"), "launch");
      assert.deepEqual(parseSuggestion(url.searchParams), { ...suggestion, promo: undefined });
    }
  }
  assert.equal(parseSuggestion(new URLSearchParams("destination=GB&category=SCHENGEN_TOURISM&intent=review")), null);
});

test("the published app offering fails verification when checkout disagrees with any approved terms", () => {
  const plan = DESTINATION_OFFERS.essential;
  const published = { enabled: true, price_cents: 1999, interviews: 2, documents: 3, reviews: 0, validity_days: 90 };
  assert.ok(packageMatches({ checkout_available: true, packages: { essential: published } }, plan));
  assert.ok(!packageMatches({ checkout_available: false, packages: { essential: published } }, plan));
  for (const override of [{ interviews: 3 }, { documents: 4 }, { price_cents: 2000 }, { validity_days: 60 }, { enabled: false }]) {
    assert.ok(!packageMatches({ checkout_available: true, packages: { essential: { ...published, ...override } } }, plan));
  }
});

test("v2 attribution carries first and latest UTM without legacy click IDs, arbitrary URLs or private data", () => {
  const first = captureMarketingContext("?utm_source=google&utm_campaign=launch&email=a%40b.test", "/visa-types/f1", null, 1);
  const next = captureMarketingContext("?utm_source=newsletter&promo=welcome25&fbclid=abc&utm_term=not%20a%20token", "/pricing", first, 2);
  const a = new URL(addHandoffContext(handoffUrl({ destination: "US", intent: "interview", package: "launch" }), next));
  assert.equal(a.searchParams.get("utm_source"), "newsletter");
  assert.equal(a.searchParams.get("first_utm_source"), "google");
  assert.equal(a.searchParams.get("from"), "/pricing");
  assert.equal(a.searchParams.get("promo"), "WELCOME25");
  for (const key of ["email", "fbclid", "utm_term", "returnTo"]) assert.equal(a.searchParams.has(key), false);
  const essential = addHandoffContext(handoffUrl({ destination: "US", intent: "interview", package: "essential" }), next);
  assert.doesNotMatch(essential, /promo=/);
  assert.equal(addHandoffContext("https://other.example/signup?destination=US&intent=preview", next), "https://other.example/signup?destination=US&intent=preview");
});
