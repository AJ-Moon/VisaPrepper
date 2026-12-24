import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { getAllPosts } from "../lib/content/posts";
import { SPANISH_RELATED } from "../lib/seo/spanish";
import { buildReviewServiceJsonLd, buildWebPageJsonLd } from "../lib/seo/json-ld";

test("every Spanish guide links to three others and is linked from at least two", () => {
  const slugs = getAllPosts("es").map((post) => post.slug).sort();
  assert.deepEqual(Object.keys(SPANISH_RELATED).sort(), slugs, "a new Spanish guide needs an entry in SPANISH_RELATED");
  for (const [slug, related] of Object.entries(SPANISH_RELATED)) {
    assert.equal(new Set(related).size, 3, slug);
    assert.ok(!related.includes(slug), `${slug} links to itself`);
    for (const item of related) assert.ok(slugs.includes(item), `${slug} links to missing guide ${item}`);
  }
  for (const slug of slugs) {
    const inbound = Object.values(SPANISH_RELATED).filter((related) => related.includes(slug)).length;
    assert.ok(inbound >= 2, `${slug} has only ${inbound} related links pointing to it`);
  }
});

test("Spanish search titles fit in results", () => {
  for (const post of getAllPosts("es")) {
    const title = `${post.seoTitle ?? post.title} | VisaPrepper`;
    assert.ok(title.length <= 65, `${post.slug}: ${title.length}`);
  }
});

test("page and service markup point at the site and brand entities", () => {
  const page = buildWebPageJsonLd({ type: "AboutPage", path: "/about", name: "About", description: "d" });
  assert.equal(page["@id"], "https://visaprepper.com/about#webpage");
  assert.deepEqual(page.isPartOf, { "@id": "https://visaprepper.com/#website" });
  assert.equal(page.inLanguage, "en");
  const service = buildReviewServiceJsonLd({ path: "/uk-visa-application-review", name: "UK", description: "d" });
  assert.deepEqual(service.areaServed.map((area) => area.name), ["India", "Pakistan"]);
  assert.deepEqual(service.provider, { "@id": "https://visaprepper.com/#organization" });
});

test("the favicon stays small", () => {
  assert.ok(fs.statSync("app/icon.jpg").size < 20_000);
});
