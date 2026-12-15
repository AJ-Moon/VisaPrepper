import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { externalLinkRel, isAppLink } from "../lib/seo/app-links";

test("links into the signed-in app are nofollow; other outbound links are not", () => {
  for (const href of [
    "https://app.visaprepper.com",
    "https://app.visaprepper.com/",
    "https://app.visaprepper.com/signup?destination=US&intent=interview&category=F1&package=launch&promo=WELCOME25",
  ]) {
    assert.ok(isAppLink(href), href);
    assert.equal(externalLinkRel(href), "nofollow noopener noreferrer", href);
  }
  for (const href of ["https://travel.state.gov/content/travel/en/us-visas.html", "https://wa.me/17325188581", "/pricing", "/start?destination=US", "not a url"]) {
    assert.equal(isAppLink(href), false, href);
    assert.equal(externalLinkRel(href), "noopener noreferrer", href);
  }
});

test("every component that renders an app link marks it nofollow", () => {
  assert.match(fs.readFileSync("components/ui/Button.tsx", "utf8"), /rel=\{externalLinkRel\(href\)\}/);
  assert.equal([...fs.readFileSync("components/layout/SiteHeader.tsx", "utf8").matchAll(/href=\{EXTERNAL_LOGIN_URL\} rel="nofollow"/g)].length, 2);
  assert.match(fs.readFileSync("components/marketing/MobileApps.tsx", "utf8"), /href=\{EXTERNAL_APP_URL\} rel="nofollow"/);
  const mdx = fs.readFileSync("components/blog/mdx-components.tsx", "utf8");
  assert.match(mdx, /rel=\{externalLinkRel\(target\)\}/);
  assert.match(mdx, /rel=\{externalLinkRel\(href\)\}/);
});

test("no hard-coded app link in pages or components is missing nofollow", () => {
  const files = ["app", "components"].flatMap((dir) =>
    fs.readdirSync(dir, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".tsx")).map((f) => `${dir}/${f}`),
  );
  for (const file of files) {
    for (const tag of fs.readFileSync(file, "utf8").matchAll(/<a\b[^>]*href="https:\/\/app\.visaprepper\.com[^"]*"[^>]*>/g)) {
      assert.match(tag[0], /rel="nofollow"/, `${file}: ${tag[0]}`);
    }
  }
});
