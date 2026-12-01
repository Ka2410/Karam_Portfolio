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
  assert.match(html, /<link\s+rel=["']canonical["']\s+href=["']https:\/\/ka2410\.github\.io\/Karam_Portfolio\//i);
});

test("social preview metadata and image are present", async () => {
  const html = await read("index.html");
  assert.match(html, /og:image/);
  assert.match(html, /twitter:card["']\s+content=["']summary_large_image/i);
  const image = await readFile(resolve(ROOT, "img/og-image.png"));
  assert.ok(image.length > 1000);
  assert.equal(image.subarray(1, 4).toString("ascii"), "PNG");
});

test("JSON-LD is valid JSON", async () => {
  const html = await read("index.html");
  const match = html.match(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i);
  assert.ok(match, "Person structured data should exist");
  const value = JSON.parse(match[1]);
  assert.equal(value.name, "Karam Rabie");
  assert.equal(value.jobTitle, "Full-Stack Developer");
});

test("404 page is excluded from indexing and links home", async () => {
  const html = await read("404.html");
  assert.match(html, /name=["']robots["']\s+content=["']noindex,follow["']/i);
  assert.match(html, /https:\/\/ka2410\.github\.io\/Karam_Portfolio\//);
});

test("robots and sitemap reference the published portfolio", async () => {
  const robots = await read("robots.txt");
  const sitemap = await read("sitemap.xml");
  assert.match(robots, /Sitemap:\s*https:\/\/ka2410\.github\.io\/Karam_Portfolio\/sitemap\.xml/);
  assert.match(sitemap, /<loc>https:\/\/ka2410\.github\.io\/Karam_Portfolio\/<\/loc>/);
});

test("contact flow targets the intended WhatsApp number", async () => {
  const html = await read("index.html");
  const script = await read("js/contact.js");
  assert.match(html, /wa\.me\/201211659075/);
  assert.match(script, /201211659075/);
  assert.match(html, /Continue to WhatsApp/);
});
