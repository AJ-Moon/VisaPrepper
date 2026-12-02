import assert from "node:assert/strict";
import test from "node:test";
import { handoffUrl, parseSuggestion, REVIEW_ROUTES } from "../lib/config/handoff";
import { packageMatches, releasedReviewRoutes } from "../lib/config/commercial-readiness";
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

test("all 31 exact pairs are modeled and release requires the pair and current app availability", () => {
  assert.equal(REVIEW_ROUTES.length, 31);
  assert.equal(new Set(REVIEW_ROUTES.map(r => `${r.destination}:${r.category}`)).size, 31);
  assert.equal(REVIEW_ROUTES.filter(r => r.appBlocked).length, 9);
  const rows = { documents_available: true, enabled_visas: ["GB_STUDENT", "FR_STUDENT", "SCHENGEN_TOURISM"] };
  const allowed = "GB:GB_STUDENT,FR:FR_WORK,ES:SCHENGEN_TOURISM";
  assert.deepEqual(releasedReviewRoutes(rows, allowed).map(r => r.category), ["GB_STUDENT"]);
  assert.deepEqual(releasedReviewRoutes({ ...rows, documents_available: false }, allowed), []);
  assert.deepEqual(releasedReviewRoutes(rows, ""), []);
});

test("blocked destination codes can be inspected on loopback but cannot become app links", () => {
  for (const route of REVIEW_ROUTES.filter(route => route.appBlocked)) {
    const suggestion = { destination: route.destination, category: route.category, intent: "review" as const };
    const local = handoffUrl(suggestion, { localReview: true });
    const params = new URL(local, "http://localhost:3022").searchParams;
    assert.equal(parseSuggestion(params), null);
    assert.deepEqual(parseSuggestion(params, { includeStagedRoutes: true }), { ...suggestion, package: undefined, promo: undefined });
    assert.throws(() => handoffUrl(suggestion));
    const tracked = new URL(addHandoffContext(local, captureMarketingContext("?utm_source=review", "/pricing", null)), "http://localhost:3022");
    assert.equal(tracked.pathname, "/start");
    assert.equal(tracked.searchParams.get("utm_source"), "review");
  }
});

test("package links fail closed when public checkout disagrees with any approved terms", () => {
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
