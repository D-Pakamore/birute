# Berifors Redovisning AB

Static multilingual one-page website for Berifors Redovisning AB (Swedish, Lithuanian, English). Pages are generated at build time from a shared template and content dictionary, then served as plain HTML/CSS/JS — no backend, database or permanently running build service in production.

## Current status

Three independently crawlable locales:

| UI | Path | `html lang` | hreflang |
| --- | --- | --- | --- |
| SE | `/` | `sv` | `sv-SE` |
| LT | `/lt/` | `lt` | `lt` |
| EN | `/en/` | `en` | `en` |

Language controls are real links (**LT | EN | SE**). Same-document section navigation still scrolls without writing hash/query/history when JavaScript is available. See [docs/MULTILINGUAL_SEO_IMPLEMENTATION.md](docs/MULTILINGUAL_SEO_IMPLEMENTATION.md). Owner review is required before production deployment.

## Edit → build → commit

1. Edit `templates/index.html` and/or `content/site-content.js` (never edit generated HTML by hand).
2. Install locked build dependency: `npm ci`
3. Generate outputs: `npm run build`
4. Confirm a clean deterministic result (`git diff` should only reflect intentional edits). Prefer building twice in separate invocations and comparing tracked outputs.
5. Commit template, content, scripts, lockfile **and** generated `index.html`, `lt/index.html`, `en/index.html`, `sitemap.xml`, `robots.txt`.

Production hosts only need a static file server (Nginx). Node is not required at runtime.

## Run locally

```bash
npm ci
npm run build
```

Serve the repository root with Nginx (preferred for redirect checks) or any static server. Canonical paths:

- Swedish: `/`
- Lithuanian: `/lt/`
- English: `/en/`

Production redirects (`/sv/` → `/`, sole-parameter legacy `?lang=`, host canonicalization, source-path denials) belong in Nginx — see `docs/deploy/nginx-multilingual-seo.conf.example`.

## Design / docs reference

1. [Multilingual SEO implementation](docs/MULTILINGUAL_SEO_IMPLEMENTATION.md)
2. [Multilingual SEO strategy](docs/MULTILINGUAL_SEO_STRATEGY.md)
3. [Clean URL navigation](docs/CLEAN_URL_NAVIGATION.md) (section scrolling; language URL rule superseded)
4. [Landing page / hero / design](docs/LANDING_PAGE_IMPLEMENTATION.md) briefs and [DESIGN.md](docs/DESIGN.md)
5. [Design tokens](berifors-assets/design/tokens.css)

## Structure

- `templates/index.html` — editable source template
- `content/site-content.js` — authoritative SV/LT/EN + shared facts
- `scripts/build.mjs` — deterministic generator (`npm run build`)
- `index.html`, `lt/index.html`, `en/index.html` — generated pages
- `sitemap.xml`, `robots.txt` — generated discovery files
- `css/style.css`, `js/main.js` — shared styles and progressive nav enhancement
- `fonts/`, `berifors-assets/` — typography and brand assets
- `docs/` — specs, reports, Nginx example
