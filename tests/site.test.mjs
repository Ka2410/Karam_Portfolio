import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFile(resolve(ROOT, file), "utf8");

test("homepage includes title, description and canonical URL", async () => {
  const html = await read("index.html");
  assert.match(html, /<title>[^<]+<\/title>/i);
  assert.match(html, /<meta\s+name=["']description["']/i);
  assert.match(html, /<link\s+rel=["']canonical["']\s+href=["']https:\/\/ka2410\.github\.io\/Karam_Portfolio\/["']/i);
});

test("skip navigation points to a focusable main landmark", async () => {
  const html = await read("index.html");
  assert.match(html, /class=["']skip-link["']\s+href=["']#main-content["']/i);
  assert.match(html, /<main[^>]+id=["']main-content["'][^>]+tabindex=["']-1["']/i);
});

test("social preview uses a real screenshot of the published portfolio", async () => {
  const html = await read("index.html");
  const screenshotUrl = "https://image.thum.io/get/width/1200/crop/630/noanimate/https://ka2410.github.io/Karam_Portfolio/";
  assert.match(html, /property=["']og:image["']/i);
  assert.ok(html.includes(screenshotUrl), "Open Graph image should be a screenshot of the live portfolio");
  assert.match(html, /name=["\']twitter:image["\'] content=["\']https:\/\/image\.thum\.io\/get\/width\/1200\/crop\/630\/noanimate\/https:\/\/ka2410\.github\.io\/Karam_Portfolio\//i);
  assert.match(html, /name=["']twitter:card["']\s+content=["']summary_large_image["']/i);
  assert.match(html, /og:image:alt["'] content=["']Real website screenshot/i);
  const fallback = await readFile(resolve(ROOT, "img/og-image.png"));
  assert.ok(fallback.length > 1000, "Keep the local preview asset available as a fallback");
  assert.equal(fallback.subarray(1, 4).toString("ascii"), "PNG");
  assert.equal(fallback.readUInt32BE(16), 1200);
  assert.equal(fallback.readUInt32BE(20), 630);
});

test("Person structured data is valid JSON", async () => {
  const html = await read("index.html");
  const match = html.match(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i);
  assert.ok(match, "Person structured data should exist");
  const value = JSON.parse(match[1]);
  assert.equal(value.name, "Karam Rabie");
  assert.equal(value.jobTitle, "Full-Stack Developer");
});

test("desktop and mobile navigation expose four keyboard-operable destinations", async () => {
  const html = await read("index.html");
  const menu = await read("js/menu.js");
  assert.equal((html.match(/class="[^"]*desktop-nav-element/g) || []).length, 4);
  assert.equal((html.match(/class="[^"]*mobile-nav-element/g) || []).length, 4);
  assert.match(html, /id=["']desktop-nav["'][^>]*aria-label=["']Main navigation["']/i);
  assert.match(html, /id=["']mobile-nav["'][^>]*aria-label=["']Main navigation["']/i);
  assert.match(menu, /event\.key === "Enter" \|\| event\.key === " "/);
  assert.match(menu, /aria-current/);
  assert.match(menu, /aria-hidden/);
});

test("404 page is excluded from indexing and links home", async () => {
  const html = await read("404.html");
  assert.match(html, /name=["']robots["']\s+content=["']noindex,follow["']/i);
  assert.match(html, /https:\/\/ka2410\.github\.io\/Karam_Portfolio\//);
});

test("robots and sitemap reference the published portfolio without blocking 404", async () => {
  const robots = await read("robots.txt");
  const sitemap = await read("sitemap.xml");
  assert.match(robots, /Sitemap:\s*https:\/\/ka2410\.github\.io\/Karam_Portfolio\/sitemap\.xml/);
  assert.doesNotMatch(robots, /Disallow:\s*\/404\.html/i);
  assert.match(sitemap, /<loc>https:\/\/ka2410\.github\.io\/Karam_Portfolio\/<\/loc>/);
});

test("contact flow targets the intended WhatsApp number", async () => {
  const html = await read("index.html");
  const script = await read("js/contact.js");
  assert.match(html, /wa\.me\/201211659075/);
  assert.match(script, /201211659075/);
  assert.match(html, /Continue to WhatsApp/);
});

test("portfolio-style README and third-party attribution guide are present", async () => {
  const readme = await read("README.md");
  const attribution = await read("ATTRIBUTIONS.md");
  assert.match(readme, /<a id="selected-work"><\/a>/);
  assert.match(readme, /### Run locally/);
  assert.match(readme, /### Verify/);
  assert.match(readme, /href="ATTRIBUTIONS\.md"/);
  assert.match(attribution, /ThemeForest/);
  assert.match(attribution, /no top-level MIT/i);
});

test("all selected projects have crawlable case-study pages and sitemap entries", async () => {
  const slugs = [
    "iq-academy", "yagi-logistics", "ego", "off-plan", "alzamiliah",
    "tower-top", "derma-zone", "kova-cafe", "be-nobel", "megawrat", "human-machines"
  ];
  const sitemap = await read("sitemap.xml");
  assert.equal((sitemap.match(/<loc>/g) || []).length, slugs.length + 1);
  for (const slug of slugs) {
    const html = await read("projects/" + slug + "/index.html");
    assert.match(html, /<title>[^<]+<\/title>/i);
    assert.match(html, /name=["']description["']/i);
    assert.match(html, /rel=["']canonical["']/i);
    assert.match(html, /property=["']og:image["']/i);
    assert.match(html, /name=["']twitter:card["'][^>]*summary_large_image/i);
    assert.ok(sitemap.includes("https://ka2410.github.io/Karam_Portfolio/projects/" + slug + "/"));
    const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
    assert.ok(match, slug + " should expose structured data");
    const data = JSON.parse(match[1]);
    assert.equal(data.creator.name, "Karam Rabie");
  }
});

test("portfolio project rail links to its crawlable case-study pages", async () => {
  const work = await read("js/work.js");
  assert.match(work, /Read project case study/);
  for (const slug of ["iq-academy", "yagi-logistics", "ego", "off-plan", "alzamiliah", "tower-top", "derma-zone", "kova-cafe", "be-nobel", "megawrat", "human-machines"]) {
    assert.ok(work.includes("'" + slug + "'"), "Project slug " + slug + " should be mapped from its card");
  }
});
