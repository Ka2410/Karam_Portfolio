import { access, readFile, readdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const BASE_URL = "https://ka2410.github.io/Karam_Portfolio/";
const failures = [];

function fail(message) {
  failures.push(message);
}

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function read(path) {
  return readFile(resolve(ROOT, path), "utf8");
}

async function listFiles(dir) {
  const entries = await readdir(resolve(ROOT, dir), { withFileTypes: true });
  const result = [];
  for (const entry of entries) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const child = dir ? dir + "/" + entry.name : entry.name;
    if (entry.isDirectory()) result.push(...await listFiles(child));
    else result.push(child);
  }
  return result;
}

function isExternal(value) {
  return /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(value) || value.trim() === "";
}

function localTarget(fromFile, rawValue) {
  const clean = rawValue.split(/[?#]/, 1)[0];
  if (!clean) return null;
  if (clean.startsWith("/")) return resolve(ROOT, clean.slice(1));
  return resolve(ROOT, dirname(fromFile), clean);
}

async function checkHtml(file) {
  const html = await read(file);
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  for (const id of duplicates) fail(file + ": duplicate id " + id);

  const fragmentLinks = [...html.matchAll(/<a\b[^>]*\bhref=["']#([^"']+)["'][^>]*>/gi)];
  for (const [, targetId] of fragmentLinks) {
    if (!ids.includes(targetId)) fail(file + ": anchor points to missing id #" + targetId);
  }

  const tags = [...html.matchAll(/<(?:a|img|script|link|source|iframe|video|audio)\b[^>]*>/gi)];
  for (const [tag] of tags) {
    const src = tag.match(/\bsrc=["']([^"']+)["']/i);
    const href = tag.match(/\bhref=["']([^"']+)["']/i);
    const poster = tag.match(/\bposter=["']([^"']+)["']/i);
    const attr = src || href || poster;
    if (!attr || isExternal(attr[1])) continue;
    const target = localTarget(file, attr[1]);
    if (target && !(await exists(target))) {
      fail(file + ": missing local file referenced by " + attr[1]);
    }
  }

  if (file !== "404.html") {
    const required = [
      /<title>[^<]+<\/title>/i,
      /<meta\s+name=["']description["']/i,
      /<link\s+rel=["']canonical["']/i
    ];
    for (const pattern of required) {
      if (!pattern.test(html)) fail(file + ": missing SEO metadata " + pattern);
    }
  }

  if (file === "index.html" || file.startsWith("projects/")) {
    for (const pattern of [/<meta\s+property=["']og:image["']/i, /<meta\s+name=["']twitter:card["']/i]) {
      if (!pattern.test(html)) fail(file + ": missing social preview metadata " + pattern);
    }
  }

  const jsonLd = [...html.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const [, json] of jsonLd) {
    try {
      JSON.parse(json);
    } catch {
      fail(file + ": invalid JSON-LD structured data");
    }
  }

  if (file === "index.html") {
    for (const [tag] of html.matchAll(/<img\b[^>]*>/gi)) {
      if (!/\balt=["'][^"']*["']/i.test(tag)) {
        fail("index.html: image is missing an alt attribute: " + tag.slice(0, 100));
      }
    }

    if (!html.includes('href="#main-content"') || !html.includes('class="skip-link"') || !/<main\b[^>]*id=["']main-content["'][^>]*tabindex=["']-1["']/.test(html)) {
      fail("index.html: keyboard skip link target is missing or not focusable");
    }
  }
}

async function checkCssAssets() {
  const cssFiles = ["css/style.css", "css/work.css", "css/case-study.css", "css/component.css", "css/styleswitcher.css", "css/font-awesome.min.css", "css/bootstrap.min.css"];
  for (const file of cssFiles) {
    const css = await read(file);
    const urls = [...css.matchAll(/url\(\s*['"]?([^)'"]+)['"]?\s*\)/gi)].map((match) => match[1]);
    for (const url of urls) {
      if (isExternal(url) || url.startsWith("data:")) continue;
      const target = localTarget(file, url);
      if (target && !(await exists(target))) fail(file + ": missing local CSS asset " + url);
    }
  }
}

async function checkWorkPreviews() {
  const work = await read("js/work.js");
  const projects = [...work.matchAll(/\{n:'([^']+)',ty:[\s\S]*?\bs:'([a-z0-9-]+)'([\s\S]*?)(?=\n\{n:|\];)/g)];
  if (projects.length < 3) fail("js/work.js: expected at least three configured projects");

  // Projects may provide a hosted desktop preview (imgD) and may intentionally
  // omit a mobile preview. Only require local files for previews they use.
  const mobileKeys = new Set(["mega", "hm", "alz", "ego", "tt", "off", "kova", "dz"]);
  for (const [, name, key, config] of projects) {
    const variants = [];
    if (!/\bimgD\s*:/.test(config)) variants.push("d");
    if (mobileKeys.has(key)) variants.push("m");

    for (const variant of variants) {
      const file = "img/work/" + key + "-" + variant + ".webp";
      if (!(await exists(resolve(ROOT, file)))) fail('Project "' + name + '" is missing ' + file);
    }
  }
}

async function checkJavaScriptSyntax() {
  const files = [
    "js/contact.js", "js/custom.js", "js/mobile-ui.js",
    "js/work.js", "js/menu.js", "js/main.js", "js/styleswitcher.js"
  ];
  for (const file of files) {
    const result = spawnSync(process.execPath, ["--check", resolve(ROOT, file)], { encoding: "utf8" });
    if (result.status !== 0) fail(file + ": JavaScript syntax check failed\n" + result.stderr);
  }
}

async function main() {
  const allFiles = await listFiles("");
  const htmlFiles = allFiles.filter((file) => file.endsWith(".html") && (file === "index.html" || file === "404.html" || file.startsWith("projects/")));
  for (const file of htmlFiles) await checkHtml(file);
  await checkCssAssets();
  await checkWorkPreviews();
  await checkJavaScriptSyntax();

  const robots = await read("robots.txt");
  if (!robots.includes("Sitemap: " + BASE_URL + "sitemap.xml")) fail("robots.txt: sitemap URL is incorrect");

  const sitemap = await read("sitemap.xml");
  if (!sitemap.includes("<loc>" + BASE_URL + "</loc>")) fail("sitemap.xml: canonical portfolio URL is missing");
  for (const slug of ["iq-academy", "yagi-logistics", "ego", "off-plan", "alzamiliah", "tower-top", "derma-zone", "kova-cafe", "be-nobel", "megawrat", "human-machines"]) {
    if (!sitemap.includes("<loc>" + BASE_URL + "projects/" + slug + "/</loc>")) fail("sitemap.xml: missing project URL " + slug);
  }

  if (!(await exists(resolve(ROOT, "img/og-image.png")))) fail("Social preview image img/og-image.png is missing");
  if (!(await exists(resolve(ROOT, "README.md")))) fail("README.md is missing");
  if (!(await exists(resolve(ROOT, "ATTRIBUTIONS.md")))) fail("ATTRIBUTIONS.md is missing");

  if (failures.length) {
    console.error("Site checks failed (" + failures.length + "):");
    for (const item of failures) console.error("- " + item);
    process.exitCode = 1;
    return;
  }

  console.log("Site checks passed. Checked " + htmlFiles.length + " HTML pages, " + allFiles.length + " repository files, local CSS assets, project previews, SEO metadata, sitemap coverage, and JavaScript syntax.");
}

await main();
