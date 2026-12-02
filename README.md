# Berifors Redovisning AB

Static Swedish one-page website for Berifors Redovisning AB, with Lithuanian and English language switching. Version 1 is plain HTML, CSS and vanilla JavaScript — no form, backend, database, build tooling or npm dependencies.

## Current status

The full landing page (header, hero, services, about, contact, footer) is implemented with centralized SV/LT/EN content. Language controls are **LT | EN | SE** (Swedish uses display label SE, internal code `sv`). On desktop they are visible beside the navigation; on mobile and compact layouts they appear inside the hamburger menu only. With JavaScript enabled, in-page navigation and language switching keep the browser URL unchanged (no `#section` or `?lang=` writes, no extra history entries). See [docs/CLEAN_URL_NAVIGATION.md](docs/CLEAN_URL_NAVIGATION.md) and related reports. Owner review is required before release.

## Run locally

Any static file server from the repository root works, for example:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765/`. Language preference is stored in the browser (`berifors.language`). Legacy inbound `?lang=sv|se|lt|en` may still seed the first visit when nothing is saved, but the site does not rewrite the address bar.

## Design reference

1. [Clean URL navigation](docs/CLEAN_URL_NAVIGATION.md)
2. [Landing page implementation brief](docs/LANDING_PAGE_IMPLEMENTATION.md)
3. [Hero implementation brief](docs/HERO_IMPLEMENTATION.md) and [approved hero screenshot](docs/references/hero-approved.png)
4. [Website design specification](docs/DESIGN.md)
5. [Design tokens](berifors-assets/design/tokens.css)
6. [Asset pack README](berifors-assets/README.md)

## Structure

- `index.html` — one-page site (Swedish no-JS fallback)
- `css/style.css` — website stylesheet
- `js/main.js` — mobile menu and locale switching
- `content/site-content.js` — centralized SV/LT/EN + shared facts
- `fonts/` — locally hosted Playfair Display and Inter (OFL)
- `docs/` — design specs and implementation reports
- `berifors-assets/` — brand assets and tokens
- `berifors-assets.zip` — original archive, retained unchanged
