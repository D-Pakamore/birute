#!/usr/bin/env node
/**
 * Deterministic static generator for Berifors multilingual pages.
 * Edit templates/index.html + content/site-content.js, then run:
 *   npm ci && npm run build
 * Commit generated HTML, sitemap.xml and robots.txt.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import * as cheerio from "cheerio";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const ORIGIN = "https://beriforsredovisning.se";
const ASSET_VERSION = "20261206-seo1";
const COPYRIGHT_YEAR = "2026";

const LOCALES = [
  { code: "sv", path: "/", dir: ".", hreflang: "sv-SE", ogLocale: "sv_SE" },
  { code: "lt", path: "/lt/", dir: "lt", hreflang: "lt", ogLocale: null },
  { code: "en", path: "/en/", dir: "en", hreflang: "en", ogLocale: null }
];

const LANG_ORDER = ["lt", "en", "sv"];
const DISPLAY = { lt: "LT", en: "EN", sv: "SE" };

const SHARED_STRING_KEYS = [
  "company.name",
  "founder.name",
  "contact.phoneDisplay",
  "contact.phoneHref",
  "contact.email",
  "contact.emailHref",
  "contact.streetAddress",
  "contact.addressArea",
  "contact.postalCode",
  "contact.addressLocality",
  "contact.addressCountry"
];

function loadContent() {
  const require = createRequire(import.meta.url);
  const contentPath = join(ROOT, "content/site-content.js");
  delete require.cache[require.resolve(contentPath)];
  delete globalThis.BERIFORS_CONTENT;
  require(contentPath);
  const content = globalThis.BERIFORS_CONTENT;
  if (!content) {
    throw new Error("BERIFORS_CONTENT was not exported by content/site-content.js");
  }
  return content;
}

function assertNonEmptyString(value, label) {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`Invalid string: ${label}`);
  }
}

function derivedAddressLines(shared) {
  return [
    shared["contact.streetAddress"],
    shared["contact.addressArea"],
    `${shared["contact.postalCode"]} ${shared["contact.addressLocality"]}`
  ];
}

function validateContent(content, templateHtml) {
  if (!content.shared || !content.locales) {
    throw new Error("Content missing shared/locales roots");
  }

  for (const key of SHARED_STRING_KEYS) {
    if (!Object.prototype.hasOwnProperty.call(content.shared, key)) {
      throw new Error(`Missing shared.${key}`);
    }
    assertNonEmptyString(content.shared[key], `shared.${key}`);
  }

  if (!Array.isArray(content.shared["contact.addressLines"]) || content.shared["contact.addressLines"].length === 0) {
    throw new Error("shared.contact.addressLines must be a nonempty array");
  }
  for (let i = 0; i < content.shared["contact.addressLines"].length; i += 1) {
    assertNonEmptyString(content.shared["contact.addressLines"][i], `shared.contact.addressLines[${i}]`);
  }

  const expectedLines = derivedAddressLines(content.shared);
  const actualLines = content.shared["contact.addressLines"];
  if (
    actualLines.length !== expectedLines.length ||
    expectedLines.some((line, i) => line !== actualLines[i])
  ) {
    throw new Error(
      `shared.contact.addressLines must match structured address fields: expected ${JSON.stringify(expectedLines)}`
    );
  }

  if (!Array.isArray(content.shared["software.names"]) || content.shared["software.names"].length === 0) {
    throw new Error("shared.software.names must be a nonempty array");
  }
  for (let i = 0; i < content.shared["software.names"].length; i += 1) {
    assertNonEmptyString(content.shared["software.names"][i], `shared.software.names[${i}]`);
  }

  if (!content.shared.languages) {
    throw new Error("shared.languages missing");
  }
  for (const code of ["sv", "lt", "en"]) {
    assertNonEmptyString(content.shared.languages[code], `shared.languages.${code}`);
  }

  const $ = cheerio.load(templateHtml);
  const required = new Set();
  $("[data-i18n]").each((_, el) => required.add($(el).attr("data-i18n")));
  $("[data-i18n-aria-label]").each((_, el) => required.add($(el).attr("data-i18n-aria-label")));
  $("[data-i18n-content]").each((_, el) => required.add($(el).attr("data-i18n-content")));
  required.add("meta.title");
  required.add("meta.description");
  required.add("a11y.menuOpen");
  required.add("a11y.menuClose");
  required.add("values.trust");
  required.add("values.care");
  required.add("values.quality");

  let previousKeys = null;
  for (const code of ["sv", "lt", "en"]) {
    const locale = content.locales[code];
    if (!locale) {
      throw new Error(`Missing locale ${code}`);
    }
    const keys = Object.keys(locale).sort();
    if (previousKeys && keys.join("\0") !== previousKeys.join("\0")) {
      throw new Error(`Locale keysets differ between locales (checked at ${code})`);
    }
    previousKeys = keys;

    for (const key of required) {
      if (!Object.prototype.hasOwnProperty.call(locale, key)) {
        throw new Error(`${code} missing ${key}`);
      }
      assertNonEmptyString(locale[key], `${code}.${key}`);
    }
  }

  return [...required];
}

function rootRelative(href) {
  if (!href || href.startsWith("#") || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http")) {
    return href;
  }
  if (href.startsWith("/")) {
    return href;
  }
  return `/${href}`;
}

function withVersion(href) {
  if (!href) return href;
  if (href.includes("css/style.css") || href.includes("js/main.js")) {
    const base = href.split("?")[0];
    return `${base}?v=${ASSET_VERSION}`;
  }
  return href;
}

function absoluteUrl(path) {
  return `${ORIGIN}${path}`;
}

/** Serialize JSON for embedding in <script type="application/ld+json"> safely. */
function escapeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function cheerioAttr(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

function renderLocale(content, templateHtml, localeCfg) {
  const locale = content.locales[localeCfg.code];
  const shared = content.shared;
  const $ = cheerio.load(templateHtml, { decodeEntities: false });

  $("html").attr("lang", localeCfg.code).removeClass("no-js").addClass("no-js");

  $("[href]").each((_, el) => {
    const href = $(el).attr("href");
    if (!href) return;
    if (href.startsWith("#") || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http")) {
      return;
    }
    $(el).attr("href", withVersion(rootRelative(href)));
  });
  $("[src]").each((_, el) => {
    const src = $(el).attr("src");
    if (!src || src.startsWith("http") || src.startsWith("data:")) return;
    $(el).attr("src", withVersion(rootRelative(src)));
  });

  $("[data-shared]").each((_, el) => {
    const key = $(el).attr("data-shared");
    const value = shared[key];
    assertNonEmptyString(value, `shared.${key}`);
    $(el).text(value);
  });
  $("[data-shared-alt]").each((_, el) => {
    const key = $(el).attr("data-shared-alt");
    assertNonEmptyString(shared[key], `shared.${key}`);
    $(el).attr("alt", shared[key]);
  });
  $("[data-shared-href]").each((_, el) => {
    const key = $(el).attr("data-shared-href");
    assertNonEmptyString(shared[key], `shared.${key}`);
    $(el).attr("href", shared[key]);
  });
  $("[data-shared-list]").each((_, el) => {
    const key = $(el).attr("data-shared-list");
    const items = shared[key];
    if (!Array.isArray(items)) throw new Error(`shared.${key} not array`);
    $(el).empty();
    for (const name of items) {
      assertNonEmptyString(name, `shared.${key} item`);
      $(el).append($("<li></li>").text(name));
    }
  });
  $("[data-shared-address]").each((_, el) => {
    const key = $(el).attr("data-shared-address");
    const lines = shared[key];
    if (!Array.isArray(lines)) throw new Error(`shared.${key} not array`);
    $(el).empty();
    for (const line of lines) {
      assertNonEmptyString(line, `shared.${key} line`);
      $(el).append($("<span></span>").text(line));
    }
  });

  $("[data-i18n]").each((_, el) => {
    const key = $(el).attr("data-i18n");
    $(el).text(locale[key]);
  });
  $("[data-i18n-aria-label]").each((_, el) => {
    const key = $(el).attr("data-i18n-aria-label");
    $(el).attr("aria-label", locale[key]);
  });
  $("[data-i18n-content]").each((_, el) => {
    const key = $(el).attr("data-i18n-content");
    $(el).attr("content", locale[key]);
  });

  $("title").text(locale["meta.title"]);
  $('meta[name="description"]').attr("content", locale["meta.description"]);

  const slogan = [locale["values.trust"], locale["values.care"], locale["values.quality"]].join(" · ");
  $("[data-footer-slogan]").text(slogan);

  $("[data-copyright-year]").text(COPYRIGHT_YEAR);
  const menuLabel = $("[data-menu-label]");
  menuLabel
    .attr("data-menu-open", locale["a11y.menuOpen"])
    .attr("data-menu-close", locale["a11y.menuClose"])
    .text(locale["a11y.menuOpen"]);

  const $switch = $("#lang-switch");
  $switch.removeAttr("hidden");
  $switch.empty();
  for (const code of LANG_ORDER) {
    const cfg = LOCALES.find((l) => l.code === code);
    const active = code === localeCfg.code;
    const $a = $("<a></a>")
      .addClass("lang-switch__btn")
      .attr("href", cfg.path)
      .attr("hreflang", code)
      .attr("lang", code)
      .attr("aria-label", shared.languages[code])
      .text(DISPLAY[code]);
    if (active) {
      $a.addClass("is-active").attr("aria-current", "page");
    }
    $switch.append($a);
  }

  $("link[rel='canonical']").remove();
  $('link[rel="alternate"][hreflang]').remove();
  $("meta[property^='og:']").remove();
  $("meta[name='twitter:card']").remove();
  $("script[type='application/ld+json']").remove();

  const head = $("head");
  head.append(`<link rel="canonical" href="${absoluteUrl(localeCfg.path)}" />`);
  for (const loc of LOCALES) {
    head.append(
      `<link rel="alternate" hreflang="${loc.hreflang}" href="${absoluteUrl(loc.path)}" />`
    );
  }
  head.append(`<link rel="alternate" hreflang="x-default" href="${absoluteUrl("/")}" />`);

  head.append(`<meta property="og:type" content="website" />`);
  head.append(`<meta property="og:site_name" content="${cheerioAttr(shared["company.name"])}" />`);
  head.append(`<meta property="og:title" content="${cheerioAttr(locale["meta.title"])}" />`);
  head.append(`<meta property="og:description" content="${cheerioAttr(locale["meta.description"])}" />`);
  head.append(`<meta property="og:url" content="${absoluteUrl(localeCfg.path)}" />`);
  head.append(
    `<meta property="og:image" content="${absoluteUrl("/berifors-assets/assets/social/og-cover.png")}" />`
  );
  if (localeCfg.ogLocale) {
    head.append(`<meta property="og:locale" content="${localeCfg.ogLocale}" />`);
  }
  head.append(`<meta name="twitter:card" content="summary_large_image" />`);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "@id": `${ORIGIN}/#business`,
    name: shared["company.name"],
    url: ORIGIN + "/",
    image: absoluteUrl("/berifors-assets/assets/social/og-cover.png"),
    telephone: shared["contact.phoneHref"].replace(/^tel:/, ""),
    email: shared["contact.email"],
    address: {
      "@type": "PostalAddress",
      streetAddress: shared["contact.streetAddress"],
      addressLocality: shared["contact.addressLocality"],
      postalCode: shared["contact.postalCode"],
      addressCountry: shared["contact.addressCountry"]
    },
    description: locale["meta.description"]
  };
  // addressArea (Hackefors) is retained in display lines; PostalAddress has no standard sublocality requirement here.
  head.append(`<script type="application/ld+json">${escapeJsonLd(jsonLd)}</script>`);

  $('script[src*="site-content.js"]').remove();
  $('script[src*="main.js"]').attr("src", `/js/main.js?v=${ASSET_VERSION}`);

  const stripAttrs = [
    "data-i18n",
    "data-i18n-aria-label",
    "data-i18n-content",
    "data-shared",
    "data-shared-alt",
    "data-shared-href",
    "data-shared-list",
    "data-shared-address",
    "data-footer-slogan"
  ];
  for (const attr of stripAttrs) {
    $(`[${attr}]`).removeAttr(attr);
  }

  const html = $.html();
  const marked = html.replace(
    "<!DOCTYPE html>",
    `<!DOCTYPE html>\n<!-- Generated by scripts/build.mjs — do not edit directly; edit templates/index.html and the content dictionary, then run npm run build. -->`
  );
  return marked.endsWith("\n") ? marked : `${marked}\n`;
}

function buildSitemap() {
  const urls = LOCALES.map(
    (loc) => `  <url>\n    <loc>${absoluteUrl(loc.path)}</loc>\n  </url>`
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function buildRobots() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl("/sitemap.xml")}\n`;
}

function writeGenerated(relPath, contents) {
  const abs = join(ROOT, relPath);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, contents, "utf8");
}

function main() {
  const templateHtml = readFileSync(join(ROOT, "templates/index.html"), "utf8");
  const content = loadContent();
  validateContent(content, templateHtml);

  const outputs = {};
  for (const loc of LOCALES) {
    const html = renderLocale(content, templateHtml, loc);
    const rel = loc.dir === "." ? "index.html" : join(loc.dir, "index.html");
    outputs[rel] = html;
  }
  outputs["sitemap.xml"] = buildSitemap();
  outputs["robots.txt"] = buildRobots();

  // All validation/rendering/determinism completed before writes.
  for (const loc of LOCALES) {
    const again = renderLocale(content, templateHtml, loc);
    const rel = loc.dir === "." ? "index.html" : join(loc.dir, "index.html");
    if (again !== outputs[rel]) {
      throw new Error(`Nondeterministic build for ${rel}`);
    }
  }

  for (const [rel, body] of Object.entries(outputs)) {
    writeGenerated(rel, body);
  }

  console.log("Built:");
  for (const rel of Object.keys(outputs)) {
    console.log(`  ${rel}`);
  }
}

main();
