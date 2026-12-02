# Berifors Redovisning AB

Static Swedish one-page website for Berifors Redovisning AB. Version 1 is plain HTML, CSS and vanilla JavaScript — no form, backend, database, build tooling or npm dependencies.

## Current status

The **header/navigation and hero** are implemented per [docs/HERO_IMPLEMENTATION.md](docs/HERO_IMPLEMENTATION.md) and the approved mockup [docs/references/hero-approved.png](docs/references/hero-approved.png). Remaining landing-page sections (services, about, contact, footer) wait for review of this milestone. See [docs/HERO_IMPLEMENTATION_REPORT.md](docs/HERO_IMPLEMENTATION_REPORT.md).

Nav and hero CTAs are visual placeholders until verified destinations and contact details are supplied.

## Run locally

Any static file server from the repository root works, for example:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765/`.

## Design reference

1. [Hero implementation brief](docs/HERO_IMPLEMENTATION.md) and [approved hero screenshot](docs/references/hero-approved.png)
2. [Website design specification](docs/DESIGN.md)
3. [Design tokens](berifors-assets/design/tokens.css)
4. [Asset pack README](berifors-assets/README.md)

The asset pack’s [preview](berifors-assets/preview.html) is a visual specimen, not the production page.

## Structure

- `index.html` — landing page (header + hero)
- `css/style.css` — website stylesheet
- `js/main.js` — mobile menu interactions
- `fonts/` — locally hosted Playfair Display and Inter (OFL)
- `docs/` — design specs and implementation report
- `berifors-assets/` — brand assets and tokens
- `berifors-assets.zip` — original archive, retained unchanged
