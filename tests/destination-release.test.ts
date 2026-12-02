import assert from "node:assert/strict";
import test from "node:test";
import { marketingRelease, welcomeSpotlightEnd } from "../lib/config/marketing-release";
import { DESTINATION_OFFERS } from "../lib/config/destination-offers";

test("preview, Spanish and international each have an independent default-off release control", () => {
  const fields = [
    ["handoffV2", "MARKETING_HANDOFF_V2_ENABLED"],
    ["packagesV2", "MARKETING_PACKAGES_V2_ENABLED"],
    ["preview", "MARKETING_PREVIEW_ENABLED"],
    ["spanish", "MARKETING_SPANISH_ENABLED"],
    ["international", "MARKETING_INTERNATIONAL_ENABLED"],
  ] as const;
  for (let combination = 0; combination < 2 ** fields.length; combination++) {
    const env = Object.fromEntries(fields.map(([, variable], bit) => [variable, combination & (1 << bit) ? "true" : "false"]));
    const actual = marketingRelease(env);
    for (const [bit, [name]] of fields.entries()) assert.equal(actual[name], Boolean(combination & (1 << bit)));
    assert.equal(actual.localReview, false);
  }
  assert.deepEqual(marketingRelease({}), { localReview: false, handoffV2: false, packagesV2: false, preview: false, spanish: false, international: false });
});

test("provisional prices cannot be surfaced by the local review switch in hosting or CI", () => {
  const review = { MARKETING_LOCAL_REVIEW: "true" };
  assert.deepEqual(marketingRelease(review), { localReview: true, handoffV2: false, packagesV2: false, preview: false, spanish: false, international: false });
  assert.equal(marketingRelease({ ...review, VERCEL: "1" }).localReview, false);
  assert.equal(marketingRelease({ ...review, CI: "true" }).localReview, false);
  assert.equal(marketingRelease({ MARKETING_LOCAL_REVIEW: "yes" }).localReview, false);
});

test("proposed review data preserves the approved v2 comparison and conditional discount", () => {
  const { free, essential, complete, single, three } = DESTINATION_OFFERS;
  assert.deepEqual([free.questions, free.minutes, free.checks], [2, 2, 1]);
  assert.deepEqual([essential.price, essential.interviews, essential.checks], [19.99, 2, 3]);
  assert.deepEqual([complete.price, complete.interviews, complete.checks, complete.validityDays], [44, 6, 10, 90]);
  assert.deepEqual([complete.eligiblePrice, complete.promotion], [33, "WELCOME25"]);
  assert.deepEqual([[single.price, single.reviews], [three.price, three.reviews]], [[8.99, 1], [16.99, 3]]);
  assert.deepEqual([essential.id, complete.id, single.id, three.id], ["essential", "launch", "review_1", "review_3"]);
  assert.ok([essential, complete, single, three].every(plan => plan.validityDays === 90));
});

test("the website spotlight can be extended independently of the WELCOME25 deadline", () => {
  const expiry = Date.parse(DESTINATION_OFFERS.complete.promoUntil);
  const first = welcomeSpotlightEnd("2026-12-10T23:59:59+05:00");
  const extended = welcomeSpotlightEnd("2026-12-17T23:59:59+05:00");
  assert.equal(first, Date.parse("2026-12-10T18:59:59Z"));
  assert.equal(extended, Date.parse("2026-12-17T18:59:59Z"));
  assert.equal(welcomeSpotlightEnd("2027-01-07T18:59:59Z"), expiry);
  assert.equal(welcomeSpotlightEnd("2026-12-17T23:59:59"), null);
  assert.equal(welcomeSpotlightEnd("invalid"), null);
});
