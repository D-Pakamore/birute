# Multilingual SEO implementation report

**Branch:** `cursor/multilingual-seo-ee65`  
**Dates:** 2026-12-06 (initial), 2026-12-06 (review 01), 2026-12-06 (review 02)  
**Spec:** [MULTILINGUAL_SEO_IMPLEMENTATION.md](MULTILINGUAL_SEO_IMPLEMENTATION.md)  
**Reviews:** [MULTILINGUAL_SEO_REVIEW_01.md](MULTILINGUAL_SEO_REVIEW_01.md), [MULTILINGUAL_SEO_REVIEW_02.md](MULTILINGUAL_SEO_REVIEW_02.md)  
**Strategy:** [MULTILINGUAL_SEO_STRATEGY.md](MULTILINGUAL_SEO_STRATEGY.md)  
**Baseline reviewed:** `e4e7de0b43fdb3d1d04fd83d696c8b7d34f749c2`  
**Initial implementation commit:** `e4b8b27395a18292617b627a55ca8a5716877e89`  
**Review 01 commit:** `4a5121252b6acdf9e94a654842303c11cd402440`  
**Scope:** Static generation + crawlable locales. No merge or production deployment by the agent.

## Summary

Three fully rendered static pages (`/`, `/lt/`, `/en/`) are generated from `templates/index.html` + `content/site-content.js` via `npm ci && npm run build`. Language controls are real anchors. Same-document section scrolling without hash/history writes remains. Runtime dictionary switching was removed.

Review 01 corrections address Nginx routing safety, public-root denials, JSON-LD/address validation hardening, and Nginx-backed acceptance evidence.

Review 02 corrections address HTML Cache-Control placement, development/reference directory denials (with `tokens.css` preserved), query preservation on `index.html` redirects, a reproducible harness for the proposed rules, and binding/schema evidence.

## Route and hreflang decisions

| UI | Path | `html lang` | hreflang | Notes |
| --- | --- | --- | --- | --- |
| SE | `/` | `sv` | `sv-SE` | Swedish root retained as canonical |
| LT | `/lt/` | `lt` | `lt` | Owner-confirmed language-only code |
| EN | `/en/` | `en` | `en` | International English |
| — | — | — | `x-default` → `/` | Same alternate set on every page |

**Canonical origin in markup:** `https://beriforsredovisning.se` (owner-confirmed; no www).

`og:locale` only on Swedish (`sv_SE`). OG image: `berifors-assets/assets/social/og-cover.png` (1200×630).

### Legacy `?lang=` policy (owner-accepted)

Redirects apply **only** to root `/` when the query string is exactly one allowlisted `lang` value (`sv|se|lt|en`, case-insensitive). Mixed queries (`/?utm=x&lang=lt`), duplicates, invalid codes, non-root paths and assets do **not** redirect. Owner accepted this sole-parameter simplification.

## Confirmed owner decisions

| Decision | Value |
| --- | --- |
| Canonical domain | `https://beriforsredovisning.se` |
| Swedish canonical path | `/` |
| Lithuanian hreflang | `lt` |
| Legacy `?lang=` | Accept existing sole-parameter root policy |
| Hosting | Static Nginx; no production Node/build dependency |

## Build

- **Install:** `npm ci` (lockfile committed; `cheerio@1.0.0` build-time only)
- **Command:** `npm run build` → `node scripts/build.mjs`
- **Outputs:** `index.html`, `lt/index.html`, `en/index.html`, `sitemap.xml`, `robots.txt`
- **Validation:** nonempty (trim) strings; complete locale keysets; shared structured address fields must match `contact.addressLines`; missing key fails before mutating outputs (verified)
- **JSON-LD:** `AccountingService` without `inLanguage`; address from shared structured fields; `<` escaped as `\u003c` in serialized JSON
- **Asset version:** `20261206-seo1` (unchanged; no runtime CSS/JS behavior change for review 02)

## Review 01 corrections

| ID | Change |
| --- | --- |
| R1 | Nginx example: serve `/`, `/lt/`, `/en/` via `try_files` to index; redirect `*/index.html` only when `$request_uri` is the client path; sole-parameter root `?lang=` map; slash aliases preserve `$is_args$args` |
| R2 | Deny `content/`, dotfiles, ZIP, README/package, preview/reference extras; keep tokens/fonts/logos/OG/css/js; HTML `Cache-Control: no-cache` note |
| R3 | JSON-LD escaping; structured address keys; remove `inLanguage`; stronger validation; README `npm ci` |
| R4 | Local Nginx on `127.0.0.1:8766` with curl matrix + browser evidence below |

## Review 02 corrections

| ID | Change |
| --- | --- |
| C1 | Removed broad `~* \.html$` Cache-Control location. Set `Cache-Control: no-cache` on exact `location = /`, `= /lt/`, `= /en/` only. Generic `location ~ /\.` remains for nested hidden paths. |
| C2 | Exact allow `location = /berifors-assets/design/tokens.css`; deny `^~ /berifors-assets/design` and `^~ /berifors-assets/assets/reference` (directory aliases without trailing slash). Other public assets unchanged. |
| C3 | `index.html` / `lt/index.html` / `en/index.html` redirects now use `return 301 …$is_args$args` so tracking queries are preserved; HTML canonical tags stay query-free. |
| C4 | Reproducible harness: [deploy/nginx-local-harness.conf](deploy/nginx-local-harness.conf) + [deploy/run-nginx-harness.sh](deploy/run-nginx-harness.sh). Example synced in [deploy/nginx-multilingual-seo.conf.example](deploy/nginx-multilingual-seo.conf.example). |

## Nginx proposal

See [deploy/nginx-multilingual-seo.conf.example](deploy/nginx-multilingual-seo.conf.example). Merge into the existing HTTPS `server` block; keep Certbot/ACME locations and coordinate security headers with `add_header Cache-Control`.

### Reproducible harness

From repository root (requires local `nginx`):

```bash
./docs/deploy/run-nginx-harness.sh start   # http://127.0.0.1:8766
# … curl checks …
./docs/deploy/run-nginx-harness.sh stop
./docs/deploy/run-nginx-harness.sh test    # nginx -t only
```

Generated runtime config: `/tmp/berifors-nginx-harness.conf` (document root = repo root). Do not deploy the harness file.

### Review 02 Nginx curl matrix (actual proposed rules)

`nginx -t -c /tmp/berifors-nginx-harness.conf` → syntax ok / test successful.  
Harness: `./docs/deploy/run-nginx-harness.sh start` → `127.0.0.1:8766`.

| Case | Status | Notes |
| --- | --- | --- |
| `/`, `/lt/`, `/en/` | 200 | `Cache-Control: no-cache`; localized HTML |
| `/?utm=x` | 200 | Tracking retained on Swedish root; `Cache-Control: no-cache` |
| `/index.html?utm=x` | 301 | → `/?utm=x` |
| `/lt/index.html?utm=x` | 301 | → `/lt/?utm=x` |
| `/en/index.html?utm=x` | 301 | → `/en/?utm=x` |
| Follow those three with `-L` | 200 final | Canonical tags remain `https://beriforsredovisning.se/`, `/lt/`, `/en/` (no query) |
| `/berifors-assets/design/tokens.css` | 200 | `text/css` |
| `/berifors-assets/design/tokens.json`, `…/asset-inventory.md` | 404 | Unused design denied |
| `/berifors-assets/assets/reference/original-brand-illustration.jpg` | 404 | Reference denied |
| Nested `css/.hidden-test/page.html` (temporary probe) | 404 | Hidden-path regex not bypassed |
| `/.gitignore` | 404 | Dotfile denied |

### Regression matrix (sample, same harness)

| Case | Status | Location / notes |
| --- | --- | --- |
| `/index.html`, `/lt/index.html`, `/en/index.html` | 301 | → `/`, `/lt/`, `/en/` |
| `/sv`, `/sv/` | 301 | → `/` |
| `/?lang=lt\|en\|sv\|se\|SE` | 301 | → matching canonical |
| `/?lang=xx`, `/?utm=x&lang=lt` | 200 | No redirect (Swedish root) |
| `/lt/?lang=en` | 200 | Stays LT |
| `/missing?lang=lt`, `/nope` | 404 | Real 404 |
| `/css/style.css`, font/OG/`js/main.js`/sitemap/robots | 200 | Correct MIME |
| `/content/…`, `/docs/`, `/templates/…`, `/scripts/…`, `/README.md`, `/package.json` | 404 | Denied |

Redirect chains tested with `--max-redirs 5`; no loops observed.

## Acceptance evidence

### Generation

- `npm ci` then `npm run build` twice (separate invocations): tracked outputs byte-identical.
- Missing-key build exits nonzero; `index.html` / `lt/` / `en/` unchanged vs pre-failure copies.
- No runtime `site-content.js` script tags; JSON-LD parses; no `inLanguage`.

### All-binding comparison (executed review 02)

Node check against `templates/index.html` `data-i18n*` keys plus build-injected meta/a11y/values keys (48 locale keys × SV/LT/EN) and shared company/founder/contact/address/software strings: **PASS**. Every required string appears in the corresponding generated HTML.

### Schema / JSON-LD validation (executed review 02)

Per-page JSON-LD parse: `@type` is `AccountingService`; structured `address` matches shared `streetAddress` / `postalCode` / `addressLocality` / `addressCountry`; `inLanguage` absent: **PASS** on `index.html`, `lt/index.html`, `en/index.html`.

### Browser (against local Nginx `:8766` — review 01; not re-run in review 02)

| Check | Result |
| --- | --- |
| Six directed locale hops (prior suite) + Forward after Back | Pass |
| New-tab / middle-open EN | Pass |
| Reload keeps EN | Pass |
| Storage + `en-US` browser locale cannot override `/lt/` | Pass |
| no-JS `/`, `/lt/`, `/en/` (lang + 3 links + H1) | Pass |
| Menu open/close labels; Escape restores focus to toggle | Pass |
| Contact `tel:` / `mailto:` | Pass |
| Reduced-motion: scrolls to contact, URL unchanged (`scrollY` 0→1739) | Pass |
| Overflow @1024; 200% zoom no crash | Pass |

Review 02 did not re-execute the browser suite; application HTML/CSS/JS were not changed. Evidence above remains review-01 agent-reported (not independently re-verified by the reviewer).

### Screenshots

- `docs/references/seo-desktop-sv.png`, `seo-desktop-lt.png`, `seo-desktop-en.png`
- `docs/references/seo-mobile-sv.png`, `seo-mobile-sv-menu.png`
- `docs/references/seo-mobile-lt.png`, `seo-mobile-en.png` (added in review 01)

Visual: design/layout matches prior landing baselines; language controls remain LT\|EN\|SE anchors with active `aria-current`. No new mobile language row under the logo.

### Production-only (not run)

Live HTTPS on `beriforsredovisning.se`, Certbot coordination, Search Console sitemap submit, and production Nginx reload remain owner actions after merge approval. Local harness is not a substitute for production header/TLS verification.

## Outstanding limitations

1. Production Nginx merge (Certbot SSL block, existing security headers + new `Cache-Control`, ACME challenge retention) still required on the live host after approval.
2. Browser/visual suite was not re-run in review 02 (no app surface changes); treat as prior agent evidence.
3. Reviewer has not independently re-executed the harness; instructions above are provided for that check.
4. Sole-parameter legacy policy intentionally does not preserve tracking when `lang` is the only query — mixed `utm`+`lang` stays Swedish root by design.

## Definition of done

Review 02 blocking Nginx configuration items addressed in the proposed example + validated via the reproducible harness. Binding comparison and JSON-LD checks recorded. Static generation architecture, visual identity, and centralized translations preserved. No merge or production deployment by the agent — stopped for owner review.
