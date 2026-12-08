import test from "node:test";
import assert from "node:assert/strict";
import { getAllPosts } from "../lib/content/posts";
import { marketingRelease } from "../lib/config/marketing-release";
import { buildArticleJsonLd, buildPricingCatalog } from "../lib/seo/json-ld";
import sitemap from "../app/sitemap";

test("the Spanish guides have distinct intent, canonical schema and official sources", () => {
  const en = getAllPosts();
  const es = getAllPosts("es");
  assert.equal(en.length, 38);
  assert.equal(es.length, 8);
  assert.equal(new Set(es.map(post => post.primaryKeyword)).size, es.length);
  for (const post of es) {
    assert.ok(post.content.split(/\s+/).length > 185, post.slug);
    assert.match(post.content, /https:\/\/(travel\.state\.gov|mx\.usembassy\.gov)\//);
    const path = `/es/blog/${post.slug}`;
    const article = buildArticleJsonLd({ ...post, language: "es", path });
    assert.equal(article.url, `https://visaprepper.com${path}`);
    assert.equal(article.inLanguage, "es");
  }
});

test("defaults keep Spanish acquisition and unverified checkout out of the published offer state", () => {
  assert.equal(marketingRelease({ MARKETING_LOCAL_REVIEW: "true", CI: "true" }).localReview, false);
  assert.equal(sitemap().some(item => item.url.includes("/es/")), false);
  const catalog = buildPricingCatalog({ essential: false, complete: false, single: false, three: false, routes: [] });
  assert.deepEqual(catalog.itemListElement.map(offer => offer.price), [0, 44]);
  assert.ok(catalog.itemListElement.every(offer => offer.availability === undefined));
});
