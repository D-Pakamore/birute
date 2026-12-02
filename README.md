# Berifors Redovisning AB

Static Swedish single-page website. Project preparation and design documentation are complete; implementation has not started. `index.html`, `css/style.css` and `js/main.js` are intentionally empty. No form, backend, database, build tooling or dependencies.

## Design reference

Read [Website design specification](docs/DESIGN.md) before implementation. For the newly approved hero and navigation, follow [Hero implementation brief](docs/HERO_IMPLEMENTATION.md) and [approved desktop mockup](docs/references/hero-approved.png). This brief supersedes the earlier hero in the asset preview. It documents the approved direction, palette, typography, spacing, responsive layout, component states, SVG asset mapping and version 1 constraints. The asset pack's [preview](berifors-assets/preview.html) is a visual specimen, not the production website; its form is excluded from version 1.

## Structure

- `index.html` — future landing page.
- `css/style.css` — future website stylesheet.
- `js/main.js` — future website interactions.
- `docs/DESIGN.md` — project-level design specification.
- `docs/HERO_IMPLEMENTATION.md` — approved hero/navigation design and implementation acceptance criteria.
- `docs/references/hero-approved.png` — exact approved desktop hero image (documentation only).
- `berifors-assets/` — complete extracted brand asset pack, including SVGs, [design tokens](berifors-assets/design/tokens.css), documentation and original asset preview.
- `berifors-assets.zip` — original archive, retained unchanged.

See [asset usage instructions](berifors-assets/README.md) and [asset inventory](berifors-assets/design/asset-inventory.md). Do not publish the reference gallery or archive as part of the production page unnecessarily.
