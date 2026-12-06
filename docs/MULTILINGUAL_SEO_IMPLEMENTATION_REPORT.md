# Multilingual SEO implementation report

**Branch:** `cursor/multilingual-seo-ee65`  
**Dates:** 2026-12-06 (initial), 2026-12-06 (review 01 corrections)  
**Spec:** [MULTILINGUAL_SEO_IMPLEMENTATION.md](MULTILINGUAL_SEO_IMPLEMENTATION.md)  
**Review:** [MULTILINGUAL_SEO_REVIEW_01.md](MULTILINGUAL_SEO_REVIEW_01.md)  
**Strategy:** [MULTILINGUAL_SEO_STRATEGY.md](MULTILINGUAL_SEO_STRATEGY.md)  
**Baseline reviewed:** `e4e7de0b43fdb3d1d04fd83d696c8b7d34f749c2`  
**Initial implementation commit:** `e4b8b27395a18292617b627a55ca8a5716877e89`  
**Scope:** Static generation + crawlable locales. No merge or production deployment by the agent.

## Summary

Three fully rendered static pages (`/`, `/lt/`, `/en/`) are generated from `templates/index.html` + `content/site-content.js` via `npm ci && npm run build`. Language controls are real anchors. Same-document section scrolling without hash/history writes remains. Runtime dictionary switching was removed.

Review 01 corrections address Nginx routing safety, public-root denials, JSON-LD/address validation hardening, and Nginx-backed acceptance evidence.

## Route and hreflang decisions

| UI | Path | `html lang` | hreflang | Notes |
| --- | --- | --- | --- | --- |
| SE | `/` | `sv` | `sv-SE` | Swedish root retained as canonical |
| LT | `/lt/` | `lt` | `lt` | Language-only code pending owner LT market confirmation |
| EN | `/en/` | `en` | `en` | International English |
| — | — | — | `x-default` → `/` | Same alternate set on every page |

**Canonical origin in markup:** `https://beriforsredovisning.se` (confirm host/www/HTTPS before deploy).

`og:locale` only on Swedish (`sv_SE`). OG image: `berifors-assets/assets/social/og-cover.png` (1200×630).

### Legacy `?lang=` policy (documented simplification)

Redirects apply **only** to root `/` when the query string is exactly one allowlisted `lang` value (`sv|se|lt|en`, case-insensitive). Mixed queries (`/?utm=x&lang=lt`), duplicates, invalid codes, non-root paths and assets do **not** redirect. Owner should confirm this sole-parameter policy or request tracking-param preservation later.

## Build

- **Install:** `npm ci` (lockfile committed; `cheerio@1.0.0` build-time only)
- **Command:** `npm run build` → `node scripts/build.mjs`
- **Outputs:** `index.html`, `lt/index.html`, `en/index.html`, `sitemap.xml`, `robots.txt`
- **Validation:** nonempty (trim) strings; complete locale keysets; shared structured address fields must match `contact.addressLines`; missing key fails before mutating outputs (verified)
- **JSON-LD:** `AccountingService` without `inLanguage`; address from shared structured fields; `<` escaped as `\u003c` in serialized JSON
- **Asset version:** `20261206-seo1` (unchanged in review 01; no runtime CSS/JS behavior change required for corrections)

## Review 01 corrections

| ID | Change |
| --- | --- |
| R1 | Nginx example: serve `/`, `/lt/`, `/en/` via `try_files` to index; redirect `*/index.html` only when `$request_uri` is the client path; sole-parameter root `?lang=` map; slash aliases preserve `$is_args$args` |
| R2 | Deny `content/`, dotfiles, ZIP, README/package, preview/reference extras; keep tokens/fonts/logos/OG/css/js; HTML `Cache-Control: no-cache` note |
| R3 | JSON-LD escaping; structured address keys; remove `inLanguage`; stronger validation; README `npm ci` |
| R4 | Local Nginx on `127.0.0.1:8766` with curl matrix + browser evidence below |

## Nginx proposal

See [deploy/nginx-multilingual-seo.conf.example](deploy/nginx-multilingual-seo.conf.example). Temporary test harness used for evidence: `/tmp/berifors-nginx-test.conf` listening on `127.0.0.1:8766` with document root at the repo (not production).

### R4 Nginx curl matrix (actual)

`nginx -t -c /tmp/berifors-nginx-test.conf` → syntax ok / test successful.

| Case | Status | Location / notes |
| --- | --- | --- |
| `/`, `/lt/`, `/en/` | 200 | Localized HTML |
| `/index.html`, `/lt/index.html`, `/en/index.html` | 301 | → `/`, `/lt/`, `/en/` |
| `/sv`, `/sv/` | 301 | → `/` |
| `/lt`, `/en` | 301 | → `/lt/`, `/en/` |
| `/?lang=lt\|en\|sv\|se\|SE` | 301 | → matching canonical |
| `/?lang=xx`, `/?lang=lt&lang=en`, `/?utm=x&lang=lt` | 200 | No redirect (Swedish root) |
| `/lt/?lang=en` | 200 | Stays LT |
| `/missing?lang=lt`, `/nope` | 404 | Real 404 |
| `/css/style.css?lang=en` | 200 | `text/css` |
| `/content/…`, `/docs/`, `/templates/…`, `/scripts/…`, `/README.md`, `/package.json`, `/.gitignore`, content+`?lang=` | 404 | Denied |
| tokens.css, og-cover.png, font woff2, `js/main.js`, sitemap, robots | 200 | Correct MIME |
| Follow `/index.html`, `/?lang=lt`, `/sv/`, `/lt` | 200 final | Correct localized `<title>` |

Redirect chains tested with `--max-redirs 5`; no loops observed.

## Acceptance evidence

### Generation

- `npm ci` then `npm run build` twice (separate invocations): tracked outputs byte-identical.
- Missing-key build exits nonzero; `index.html` / `lt/` / `en/` unchanged vs pre-failure copies.
- No runtime `site-content.js` script tags; JSON-LD parses; no `inLanguage`.

### Browser (against local Nginx `:8766`)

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

### Screenshots

- `docs/references/seo-desktop-sv.png`, `seo-desktop-lt.png`, `seo-desktop-en.png`
- `docs/references/seo-mobile-sv.png`, `seo-mobile-sv-menu.png`
- `docs/references/seo-mobile-lt.png`, `seo-mobile-en.png` (added in review 01)

Visual: design/layout matches prior landing baselines; language controls remain LT\|EN\|SE anchors with active `aria-current`. No new mobile language row under the logo.

### Production-only (not run)

Live HTTPS on `beriforsredovisning.se`, Certbot coordination, Search Console sitemap submit, and production Nginx reload remain owner actions after merge approval.

## Owner confirmations still required

1. Canonical host (`beriforsredovisning.se` vs www) and HTTPS policy.
2. Keep `hreflang="lt"` vs switch to `lt-LT`.
3. Accept sole-parameter legacy `?lang=` policy or request tracking-param-preserving redirects.
4. Apply/adapt Nginx example on production after review.

## Definition of done

Review 01 blocking items addressed in source + local Nginx evidence. Static generation architecture preserved. No merge or production deployment by the agent — stopped for owner review.
