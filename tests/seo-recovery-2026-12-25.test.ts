import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import nextConfig from "../next.config";
import { getAllPosts } from "../lib/content/posts";

const posts = [...getAllPosts(), ...getAllPosts("es")];

test("merged guides redirect permanently to a live article and nothing links to the old address", async () => {
  const redirects = await nextConfig.redirects!();
  const list = Array.isArray(redirects) ? redirects : [];
  assert.equal(list.length, 2);
  const sources = ["content", "app", "lib", "components", "public"].flatMap((dir) =>
    (fs.readdirSync(dir, { recursive: true }) as string[])
      .filter((name) => /\.(mdx|tsx?|txt|xml)$/.test(name))
      .map((name) => fs.readFileSync(`${dir}/${name}`, "utf8")));
  for (const { source, destination, ...rest } of list) {
    assert.equal("permanent" in rest && rest.permanent, true);
    assert.ok(getAllPosts().some((post) => `/blog/${post.slug}` === destination), destination);
    assert.ok(!getAllPosts().some((post) => `/blog/${post.slug}` === source), source);
    assert.ok(!sources.some((text) => text.includes(source + ")") || text.includes(source + '"')), source);
  }
});

test("articles never print raw HTML code or repeat a section heading", () => {
  for (const post of posts) {
    assert.doesNotMatch(post.content, /\\</, post.slug);
    const h2 = post.toc.filter((item) => item.depth === 2).map((item) => item.value);
    assert.equal(new Set(h2).size, h2.length, post.slug);
  }
});

test("long search phrases are answered on one existing page each", () => {
  const headings: [string, string][] = [
    ["214b-visa-refusal-guide", "How do you overcome a 214(b) visa rejection?"],
    ["us-visa-interview-documents-checklist", "How to carry documents for a US visa interview"],
    ["ds-160-mistakes-and-corrections", "Can you change your DS-160 after scheduling the interview?"],
    ["b1-b2-visa-interview-questions", "B1/B2 visa interview questions and answers"],
    ["h4-visa-interview-questions", "H4 visa interview documents checklist"],
    ["documentos-visa-americana", "Qué documentos llevar a la cita de la visa americana: CAS y consulado"],
  ];
  for (const [slug, heading] of headings) {
    assert.deepEqual(posts.filter((post) => post.toc.some((item) => item.value === heading)).map((post) => post.slug), [slug]);
  }
});
