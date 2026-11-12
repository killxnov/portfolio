import test from "node:test";
import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3000";
const articles = JSON.parse(
  await readFile(new URL("../src/data/articles.json", import.meta.url), "utf8"),
);
const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");
const paths = [
  "/",
  "/platform",
  "/insights",
  "/glossary",
  "/legal",
  "/legal/privacy",
  "/legal/cookies",
  "/portal",
  ...articles.map((a) => "/insights/" + a.slug),
  ...[...new Set(articles.map((a) => slug(a.category)))].map(
    (c) => "/insights/category/" + c,
  ),
];
const pages = new Map();
const results = [];
for (const path of paths) {
  const response = await fetch(base + path);
  const body = await response.text();
  pages.set(path, { response, body });
  results.push({ path, status: response.status, bytes: body.length });
}
test("Every public route renders an English document with one main and one h1", () => {
  for (const [path, { response, body }] of pages) {
    assert.equal(response.status, 200, path);
    assert.equal((body.match(/<main\b/g) || []).length, 1, path);
    assert.equal((body.match(/<h1\b/g) || []).length, 1, path);
    assert.match(body, /<html[^>]+lang="en"/, path);
    assert.match(body, /noindex/, path);
  }
});
test("All local links resolve and all in-page anchors exist", async () => {
  const checked = new Set();
  for (const [path, { body }] of pages) {
    for (const match of body.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
      const href = match[1].replaceAll("&amp;", "&");
      if (!href.startsWith("/") && !href.startsWith("#")) continue;
      const url = new URL(href, base + path);
      if (url.pathname.startsWith("/fonts/")) {
        assert.equal((await fetch(url)).status, 200, href);
        continue;
      }
      const target = pages.get(url.pathname);
      assert.ok(target, `${path} links to an untested route ${url.pathname}`);
      if (url.hash) {
        const id = decodeURIComponent(url.hash.slice(1));
        assert.ok(
          target.body.includes(`id="${id}"`),
          `${path} broken anchor ${href}`,
        );
      }
      checked.add(url.pathname);
    }
  }
  assert.ok(checked.size >= 25);
});
test("Portal excludes authentication and financial collection", () => {
  const { body } = pages.get("/portal");
  assert.match(body, /Demonstration only/);
  assert.doesNotMatch(body, /<form\b|<input\b|type="password"/);
  assert.doesNotMatch(body, /portal\.paligan\.com\/app\/login/);
});
test("Local media and fonts are available", async () => {
  for (const path of [
    "/models/david-body.bin",
    "/models/veil-body.bin",
    "/models/veil-head.bin",
    "/models/veil-head-left.bin",
    "/models/veil-head-right.bin",
    "/models/CREDITS.txt",
    "/fonts/inter-latin.woff2",
    "/fonts/plex-mono-latin.woff2",
    "/fonts/Inter-LICENSE.txt",
    "/fonts/Plex-LICENSE.txt",
  ]) {
    const r = await fetch(base + path);
    assert.equal(r.status, 200, path);
    assert.ok((await r.arrayBuffer()).byteLength > 100, path);
  }
});
test("Unknown content returns 404 and convenience legal routes redirect", async () => {
  for (const path of [
    "/insights/not-a-real-article",
    "/insights/category/no-such-category",
    "/missing-page",
  ])
    assert.equal((await fetch(base + path)).status, 404, path);
  for (const [path, target] of [
    ["/privacy", "/legal/privacy"],
    ["/cookies", "/legal/cookies"],
  ]) {
    const r = await fetch(base + path, { redirect: "manual" });
    assert.equal(r.status, 307);
    assert.equal(r.headers.get("location"), target);
  }
});
test("No third-party scripts or remote image/font dependencies are emitted", () => {
  for (const [path, { body }] of pages) {
    assert.doesNotMatch(body, /<script[^>]+src="https?:/i, path);
    assert.doesNotMatch(body, /<img[^>]+src="https?:/i, path);
    assert.doesNotMatch(
      body,
      /fonts\.googleapis\.com|googletagmanager\.com|google-analytics\.com/,
      path,
    );
  }
});
await writeFile(
  new URL("../qa/http-results.json", import.meta.url),
  JSON.stringify({ base, results }, null, 2),
);
