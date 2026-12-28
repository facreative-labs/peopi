import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { personas, contact } from "../lib/example.ts";

const output = ".next/server/app/";
const routes = ["/", "/about", "/privacy", "/terms", "/report"];
const pages = new Map(
  routes.map((route) => [
    route,
    readFileSync(output + (route.slice(1) || "index") + ".html", "utf8").split(
      "<script>self.__next_f",
    )[0],
  ]),
);
test("all built pages use English, have a title, one heading and a contact link", () => {
  for (const [path, page] of pages) {
    assert.match(page, /<html lang="en"/, path);
    assert.match(page, /<title>[^<]+<\/title>/, path);
    assert.equal(page.match(/<h1[ >]/g)?.length, 1, path);
    assert.ok(page.includes("mailto:" + contact + "?subject="), path);
    assert.ok(!page.includes("developer@"), path);
    assert.ok(!page.includes("<iframe"), path);
  }
});
test("internal navigation targets real pages and section IDs", () => {
  for (const [path, page] of pages) {
    for (const [, href] of page.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
      if (!/^[#/]/.test(href)) continue;
      const [to, fragment] = href.split("#");
      const target = pages.get(to || path);
      assert.ok(target, href);
      if (fragment) assert.ok(target.includes('id="' + fragment + '"'), href);
    }
  }
});
test("the report covers each scripted session and its outcomes", () => {
  const report = pages.get("/report");
  assert.match(pages.get("/"), /Simulated demo/);
  assert.equal(personas.filter((p) => p.result === "Blocked").length, 2);
  personas.forEach((p) => assert.ok(report.includes(p.finding)));
});
test("sitemap and social preview are generated at build time", () => {
  const xml = readFileSync(output + "sitemap.xml.body", "utf8");
  for (const path of routes) assert.ok(xml.includes("https://peopi.com" + path));
  const png = readFileSync(output + "opengraph-image.body");
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
});
