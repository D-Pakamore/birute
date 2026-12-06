# Multilingual SEO — coding-agent implementation brief

**Baseline:** main at e4e7de0b43fdb3d1d04fd83d696c8b7d34f749c2  
**Strategy:** [MULTILINGUAL_SEO_STRATEGY.md](MULTILINGUAL_SEO_STRATEGY.md)  
**Status:** implementation specification, pending owner review; no production deployment authorized.

## 1. Objective and source review

Deliver three independently crawlable, fully localized static one-page experiences for Berifors Redovisning AB. Preserve the approved design, existing content and uncomplicated Nginx deployment.

Verified in the baseline:
- index.html contains the complete Swedish fallback, semantic header/hero/services/about/contact/footer, stable section IDs, relative assets and data-i18n/data-shared bindings. Its head has title/description but no canonical, hreflang, or social metadata.
- content/site-content.js is a frozen shared + locales (sv/lt/en) dictionary exposed as BERIFORS_CONTENT through window or globalThis. It includes business/contact facts, software lists, accessible labels and metadata. Reuse it as the single authoritative source.
- js/main.js currently applies shared values and translations at runtime; initial language depends on legacy query/storage, and language buttons mutate the DOM without navigation. It separately enhances section navigation and mobile disclosure.
- css/style.css references local Inter/Playfair fonts and brand tokens, uses 1099/1100px mobile/desktop nav breakpoint, hides language controls in no-JS mode and styles active buttons using class/aria-pressed. Preserve these visuals while adapting semantics.
- Assets and OG cover already exist under berifors-assets/assets. No package manifest, framework, backend, sitemap, robots.txt or build system exists.
- README and CLEAN_URL_NAVIGATION.md describe old behavior; preserve ordinary section navigation, explicitly supersede language-switch URL invariance and storage-driven rendering only. Latest owner mobile revision in LANGUAGE_SWITCH_CORRECTION.md overrides its older conflicting visibility requirements.

## 2. URL and market decisions

Use https://beriforsredovisning.se as canonical origin (confirm actual production host/HTTPS and www policy with owner before deployment). Preserve existing root as Swedish canonical rather than migrating it to /sv/; this is a planning choice expressly allowed by strategy, to retain existing links/search signals and keep current deployment simple.

| UI | Locale / html lang | Canonical path | hreflang |
|---|---|---|---|
| SE | sv | / | sv-SE |
| LT | lt | /lt/ | lt (provisional) |
| EN | en | /en/ | en |

x-default points to /. Use lt initially because source describes a Swedish accounting business in Linköping and there is no verified Lithuania-specific service coverage. If owner confirms Lithuania-targeted service/marketing, use lt-LT consistently instead. Do not fabricate coverage or translate Swedish regulatory claims into Lithuanian equivalents. The .se domain remains Swedish; language URLs do not guarantee foreign rankings. No country domains, additional pages or IP/browser-language redirect.

Route contract:
- /, /lt/, /en/ return 200 and correct HTML regardless of JS, cookies, browser language, referrer or old berifors.language storage.
- /sv and /sv/ permanently redirect to /; /lt and /en redirect to trailing slash variants (preserve ordinary query parameters where appropriate).
- /index.html, /lt/index.html, /en/index.html redirect to their canonical paths at production edge; avoid redirecting internal Nginx index processing (match original request, not internally rewritten URI).
- Legacy root ?lang=lt/en/sv/se: explicit allowlisted single value permanently redirects to corresponding canonical path, removing lang; normalize supported case variants if practical. Preserve unrelated query parameters if feasible without complexity; document any intentional discard for legacy redirects only. Invalid/duplicate values must not redirect to arbitrary input, break the page, or produce an extra canonical locale; root serves Swedish. Explicit /lt/ and /en/ paths take precedence over conflicting legacy query/storage. No broad query removal for tracking links. No redirect loops. Unknown paths return genuine 404, never SPA fallback.
- Canonical tags always clean absolute URLs without query or fragment. HTTP and noncanonical www host redirect to canonical HTTPS origin; coordinate existing Certbot rules rather than overwrite blindly.

## 3. Minimal static generation

Recommended: one small Node.js build script (build-time only) and a single HTML template. Node can read existing dictionary through its globalThis export; no need to migrate translations into a second file format. Use a small established HTML parser/template mechanism if necessary for safe DOM manipulation (pin dependency and lockfile); avoid regex-based general HTML parsing, framework, bundler, SSR, database, Docker or persistent build service. An equally small explicit escaped template renderer is acceptable if robust; report chosen approach. No new runtime dependency.

Suggested layout:
- templates/index.html: single editable template derived from current index.html, maintaining DOM and class names.
- content/site-content.js: authoritative existing dictionary plus new localized SEO fields if needed.
- scripts/build.mjs: deterministic generator; a documented single command (e.g. node scripts/build.mjs, or npm run build if a parser dependency is used).
- Generated tracked index.html, lt/index.html, en/index.html, sitemap.xml, robots.txt in existing root. Keep current css/, js/, fonts/, assets paths shared; no per-language copies. This intentionally supports existing git pull deployment without Node on production.
- Generated HTML must be marked generated; never edit outputs directly. README describes edit → build → verify → commit all generated files. Do not embed timestamps that cause nondeterministic builds; copyright year may be enhanced client-side as before, with a coherent static baseline.
- Build validates all required keys in all locales and shared data (nonempty strings/arrays, allowed locale codes, complete bindings). Fail loudly before publishing outputs if a key missing; no per-key Swedish fallback. Escape text and attributes properly; preserve UTF-8, nested emphasis in hero H1 and semantic lists/address. Never inject untrusted raw HTML. Build twice and confirm byte-identical results; verify generated files are up to date using git diff after build. No CI infrastructure required for this milestone.

Render all existing binding types: data-i18n text, data-i18n-aria-label, data-i18n-content, data-shared text/href/alt/list/address, footer slogan from localized values, menu open/close labels, language accessible names and current state. Preserve shared contact links and facts exactly. Remove obsolete runtime bindings where unnecessary; any retained markers must not cause duplicate rendering. Generate root-relative HTML asset URLs including styles/scripts/favicon/logos/hero/icons (preserve meaningful cache versioning). CSS URLs remain relative to css/style.css, already correct. No base tag hack. Update asset version consistently if JS/CSS changed, HTML revalidated.

## 4. Interaction and design

- Replace language buttons with real anchors to canonical paths; retain existing LT | EN | SE order, class names or minimal CSS adjustments, visible active state and native-language accessible names/lang. Use aria-current="page" on exactly one link rather than aria-pressed on links. Links must work with JS disabled, including on mobile; remove hidden attribute and no-js selector hiding language group. No duplicate switchers or dropdown.
- Desktop >=1100px selector stays beside nav; mobile <=1099px compact wordmark + hamburger, selector inside expanded nav after CTA. Without JS, show expanded usable nav and language links; hide inactive hamburger toggle only. Maintain touch areas >=44px, focus indication, existing colors, typography, artwork, layout, spacing and responsive behavior.
- Language navigation is a normal document load; different language URL creates normal history entry. Back/Forward works, copy/share works, modifier clicks/open new tab remain native. Current locale link may be a harmless same-page link or prevent redundant ordinary reload; never change URL for same locale. On cross-language navigation allow normal top-of-page and closed mobile menu; this deliberately supersedes old scroll/focus/menu-open preservation for language changes. No custom history or scroll-state persistence required.
- Remove old resolveInitialLang, storage/query language selection, applyLocale/applyShared runtime rendering and language click handlers when obsolete. Do not keep two competing locale systems. Use generated menu label data (open/close from dictionary) or minimal page-local config for dynamic labels; no dependency on full dictionary at runtime. Remove unused content script reference if no longer needed. Preserve js-nav progressive enhancement, Escape/resize handling, icons, focus restoration, reduced motion and same-document scroll helper.
- Header/footer/hero/skip links retain native # targets and stable section IDs; with JS ordinary unmodified clicks scroll/focus without hash/query/history changes or reload. With JS disabled native anchor fragments are acceptable. Do not intercept cross-language, mailto/tel, modifier or external clicks. Existing contact links remain functional.

## 5. SEO outputs

Every generated page, in raw HTML:
- Unique localized title, description and correct html lang; preserve one semantic H1, ordered headings, translated visible copy and accessible labels. Use existing metadata as baseline, improve natural relevance to accounting/bookkeeping in Swedish business context only after reviewing locale-specific search intent; document suggested copy changes and evidence, no ranking promises. Avoid keyword stuffing. Do not alter approved visible marketing copy without owner approval; report proposed substantive changes separately.
- One self canonical, reciprocal self-inclusive hreflang set sv-SE=/, lt=/lt/, en=/en/, x-default=/ (all absolute HTTPS). Same full set on each page. Never canonicalize translations to Swedish.
- Open Graph title, description, url, type=website, site_name and absolute existing /berifors-assets/assets/social/og-cover.png; verify actual image dimensions/content, do not invent dimensions. og:locale uses correct underscore region form (sv_SE; only use lt_LT/en_US etc when justified, otherwise omit unconfirmed locale metadata). Optional social card metadata consistent with OG. Decorative images keep alt empty; meaningful imagery gets accurate localized alt if appropriate, brand names unchanged.
- Optional minimal JSON-LD AccountingService (if included, reuse verified shared company name, root URL, actual telephone/email/address and country SE; stable common business @id; localized page identity/description if relevant). No invented reviews, hours, prices, coordinates, service areas or credentials. Safely serialize JSON. Validate syntax; structured data does not guarantee rich results.
- sitemap.xml UTF-8 valid sitemap namespace, exactly three canonical URLs, no redirect/duplicate/query URLs. Hreflang in HTML is sufficient; do not duplicate in XML unless generated from same mapping. No fabricated lastmod.
- robots.txt permits canonical HTML and required CSS/JS/assets, includes absolute Sitemap URL. Do not use robots.txt to protect confidential files or fix canonicalization. No noindex on canonical pages, including HTTP headers.

## 6. Nginx and release

Current owner deployment assumption /srv/birute with static root/index/try_files. Production config was not inspected; agent provides a reviewable Nginx snippet or deployment appendix in report, not live changes. Keep root /srv/birute; index index.html; try_files $uri $uri/ =404; place root at server level if needed for exact locations. Implement route redirects above with safe explicit locations/maps (map only in http context) and original-request guards; test with Nginx, not only Python http.server. Preserve Certbot/SSL, existing domain and unrelated sites. Never use a catch-all 200. No proxy_pass required.

Because repository root is served, explicitly prevent direct HTTP access to .git and other dotfiles (preserve ACME exception if required), docs/, templates/, scripts/, source-only content, README/package files and original ZIP/reference/design materials not needed publicly; do not block css dependencies such as berifors-assets/design/tokens.css or fonts/assets used by site. Prefer simple exact/prefix rules, verify precedence and real HTTP status; don't blanket block required assets. No secrets in repo. HTML revalidation and consistent local asset versioning. Document nginx -t and reload commands for owner, plus git pull --ff-only origin main after approved merge. No backend process. No changes to DNS, SSL, Nginx, production files or Search Console by agent without approval.

## 7. Mandatory acceptance evidence

A. Generation/source: all dictionary keys/bindings validated in three outputs; missing-key build fails without partial publication; deterministic build and clean generated diff; UTF-8 and safe escaping; shared facts identical. Inspect raw HTML with JS off or curl, not just rendered DOM.
B. SEO: all three direct canonical URLs 200, exact one canonical each, exact identical alternate sets including self/x-default, valid sitemap XML with exactly three URLs and robots sitemap reachable. Verify metadata and language-specific text in response, headings, no accidental noindex, no missing assets. Compare every localized field against dictionary, including menu labels and slogan. Validate JSON-LD if added.
C. Routing: Nginx test for slash aliases, /sv/, all index.html aliases, valid/invalid/duplicate legacy queries, conflicting explicit locale, arbitrary tracking query, unknown path 404, protected source files denied, assets 200 with correct MIME. Check redirects terminate and no loops; production-only checks clearly marked pending if unavailable.
D. Browser: all six directed locale transitions by clicking links, reload/direct access, Back/Forward, new tabs and JS disabled. Old stored language, blocked storage, differing browser language and missing JS must not change requested locale. Header/footer/hero/skip link clean URL scrolling, contact links, reduced motion, Escape/menu focus and resize.
E. Visual: compare existing baseline screenshots and fresh browser captures at 390px and 1440px for all locales, mobile open menu, plus check 320, 768, 1024, 1099, 1100 and 200% zoom. No horizontal overflow, unexpected logo/hero/font/spacing change or missing assets; no new visible selector below mobile logo. Record actual browser/network console results and screenshot paths. Do not claim tests not run. No large test framework for this scope; use repeatable checks with temporary tooling or minimal scripts.
F. Owner release checklist: review actual service geography/hreflang, localized metadata, canonical host and Nginx rules. After authorized deployment, test live HTTPS using curl/browser; submit sitemap in verified Google Search Console property, inspect each canonical URL, request indexing if appropriate, monitor indexing/canonical selection and performance by page/country/query. No promise of indexing dates or rankings.

## 8. Handoff and boundaries

Implement in a development branch; no merge or deployment. Update README with new architecture, build instructions, static deployment and URL behavior; add a short supersession note to CLEAN_URL_NAVIGATION.md and relevant language docs, preserving historical reports. Do not rewrite strategy or design docs. Add docs/MULTILINGUAL_SEO_IMPLEMENTATION_REPORT.md with commit/files, route and hreflang decisions, build command/dependencies, metadata changes, Nginx proposal, test matrix with actual outcomes, visual evidence, owner decisions and outstanding blockers. Keep implementation focused; avoid unrelated logo/branding refactoring, new sections, dependencies, SEO plugins or analytics/tracking. Stop for owner review.

Definition of done: three complete static localized canonical pages, native language navigation, preserved design and clean in-page interactions, validated metadata/discovery, reproducible single-source generation and existing static git-pull hosting intact.
