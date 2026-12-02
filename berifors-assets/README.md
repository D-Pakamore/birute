# Berifors Redovisning AB — website & branding assets

Asset coverage package, version 1.0. Based on the approved warm Scandinavian landing-page concept: ivory backgrounds, chocolate typography, deep copper controls, a restrained botanical hero and three main service cards. This is a standalone asset pack, **not an implementation of the website**.

**Project hero revision:** see [the approved hero implementation brief](../docs/HERO_IMPLEMENTATION.md) and [reference screenshot](../docs/references/hero-approved.png). The new `assets/illustrations/hero-original-artwork.webp` is the active hero artwork; the old sprig and preview are preserved as historical references. The original ZIP is unchanged. No contact form in version 1.

## Quick start

1. Extract this ZIP at the desired location in the repository. It contains one top-level `berifors-assets/` folder; no existing code needs replacing.
2. Open `berifors-assets/preview.html` locally in a browser to inspect the proposed landing-page treatment and the complete SVG gallery.
3. See `design/asset-manifest.json` for machine-readable paths and `design/asset-inventory.md` for a human-readable list.
4. Copy or map `assets/` into the website's static asset directory after the project structure is known. Import `design/tokens.css` or map its tokens into the project's CSS.

## What is included

| Directory | Purpose |
|---|---|
| `assets/logos/` | Horizontal, wordmark, stacked and symbol variants (primary, monochrome dark, reversed), plus monograms |
| `assets/illustrations/` | Hero sprig, monochrome sprig, botanical heart, divider and pattern |
| `assets/icons/line/` | 43 reusable 24px outline icons, `currentColor` for inline use |
| `assets/icons/copper/` | Same icons with fixed deep copper, suitable for external `<img>` |
| `assets/icons/tiles/` | 48px ivory service and value icon tiles |
| `assets/buttons/icon/` | 44px icon-button artwork, default/hover/active |
| `assets/buttons/labeled/` | Swedish CTA artwork, default/hover/active/focus/disabled |
| `assets/favicon/` | SVG, PNG and ICO fallbacks for browser and touch icons |
| `assets/social/` | Square avatar and 1200×630 sharing image, SVG and PNG |
| `assets/reference/` | Original supplied JPG illustration, unchanged |
| `design/` | CSS/JSON tokens, contrast audit, inventory and manifest |

## Approved prototype asset map

| Placement | File or token |
|---|---|
| Desktop nav | `assets/logos/logo-wordmark-primary.svg` on white; follow the hero brief |
| Mobile nav | compact primary wordmark; menu icon; follow the hero brief |
| Hero | `assets/illustrations/hero-original-artwork.webp`; ivory background; dark chocolate text; older sprig retained as historical reference |
| Kontakta oss | `assets/buttons/labeled/contact-default.svg` (reference); live primary button |
| Boka ett möte | `assets/buttons/labeled/book-meeting-default.svg` (reference); live primary button |
| Våra tjänster | `assets/buttons/labeled/services-default.svg` (reference); live secondary button |
| Redovisning | `assets/icons/tiles/accounting.svg` or `icons/copper/accounting.svg` |
| Löner | `assets/icons/tiles/payroll.svg` or `icons/copper/payroll.svg` |
| Rådgivning | `assets/icons/tiles/advisory.svg` or `icons/copper/advisory.svg` |
| Löpande redovisning card | `assets/icons/tiles/calculator.svg` |
| Läs mer | `assets/icons/copper/arrow-right.svg` with live text |
| Contact | Verified contact information only in version 1; no form or submit button |
| Footer | Chocolate background, ivory slogan; optional `logo-horizontal-reversed.svg` |
| Browser tab | `assets/favicon/favicon.svg`, fallback `favicon.ico` |
| Social sharing | `assets/social/og-cover.png` (widely supported), SVG source alongside |

## Usage rules

- Use SVG for vectors, at intrinsic aspect ratio. Logo typography is converted to paths so SVGs do not depend on installed fonts. The wordmark uses a Liberation Serif italic drawing as a practical approximation of the Georgia-style prototype, not an exact reproduction of the uploaded ornate artwork. The prototype's suggested web typefaces remain Playfair Display and Inter; this package contains no font binaries.
- Use primary logo on white/ivory; reversed logo on chocolate; monochrome dark for single-colour applications. Preserve clear space, do not stretch, and use the monogram at tiny sizes. Suggested minimum horizontal logo width 150px; use the monogram for favicon sizes.
- `icons/line` uses `currentColor` and can inherit color when inlined. An external SVG `<img>` does not inherit the parent's CSS color; use the fixed copper set or inline SVG where needed. Decorative icons use empty alt text; icon-only controls must have an accessible label in the surrounding HTML.
- Button SVGs are **visual assets**, not functional buttons. Use native HTML `<button>` / `<a>` with live Swedish text, 44px minimum hit area, keyboard focus, hover/active and disabled behavior; optionally use supplied icons. Do not embed text as an image for live UI controls. Use the SVGs for mockups, style references or static artwork.
- Use approximately 70% ivory/white surfaces, with linen section bands and chocolate text. Copper is an action accent, olive and rust are secondary decorative accents; do not make all three compete. See `design/contrast.md` for recalculated ratios.
- Suggested web typography: Playfair Display for headings, Inter for body/controls, Georgia/system fallback. Do not use the script-style logo as body text.
- Keep the original raster reference as supporting artwork; it is not a suitable small navigation logo. Its provenance/licensing is not established by this package; confirm commercial usage rights before publishing. Do not wrap the JPG in SVG and call it vector.
- No real company contact details, service claims beyond the approved prototype, social account URLs, or external dependencies have been invented. Extra icons are optional coverage only; confirm actual services and links before use.

## Preview scope and review

`preview.html` is a local visual specimen and gallery; menu and form are non-functional. It is not a production template. Logo drawings, illustrations and outline icon geometry are newly authored vector concepts based on the conversation, and are proposed for approval. The previous ornate illustration is retained separately. Layout details, optional ornaments and extra icons, spacing and supplemental state colors were chosen to fill asset coverage. Validate the final site on mobile, verify accessibility and confirm company approval before launch.
