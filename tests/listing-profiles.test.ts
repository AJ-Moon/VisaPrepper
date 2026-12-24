import test from "node:test";
import assert from "node:assert/strict";
import { LISTING_PROFILES, SOCIAL_LINKS } from "../lib/config/offering";
import { buildOrganizationJsonLd } from "../lib/seo/json-ld";

test("organization markup names every official profile once", () => {
  const { sameAs } = buildOrganizationJsonLd();
  assert.deepEqual(sameAs, [...SOCIAL_LINKS.map((link) => link.href), ...LISTING_PROFILES]);
  assert.equal(new Set(sameAs).size, sameAs.length);
  for (const url of sameAs) assert.match(url, /^https:\/\//);
});
