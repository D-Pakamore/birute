# Hero & navigation — implementation report

**Branch:** `cursor/hero-navigation-ee65` · **Date:** 2026-12-02 · **Scope:** Header/navigation and hero only

## Changed files

| Path | Change |
|---|---|
| `index.html` | Semantic Swedish page: skip link, header, nav, hero |
| `css/style.css` | Layout, tokens import, local `@font-face`, responsive rules |
| `js/main.js` | Mobile menu toggle, Escape, viewport reset |
| `fonts/playfair-display/` | Local WOFF2 (latin + latin-ext, regular + italic) + OFL |
| `fonts/inter/` | Local WOFF2 (latin + latin-ext, 400/500/600/700) + OFL |
| `README.md` | Run instructions for the static preview |
| `docs/HERO_IMPLEMENTATION_REPORT.md` | This report |
| `docs/references/hero-desktop-implemented.png` | Desktop acceptance screenshot (1440×900) |
| `docs/references/hero-mobile-implemented.png` | Mobile acceptance screenshot (390×844) |

No other landing-page sections were added. The asset ZIP and previous illustrations were left unchanged.

## Fonts

Playfair Display and Inter are hosted locally under `fonts/` (SIL OFL via Fontsource builds). `font-display: swap` is set. Swedish Å/Ä/Ö are covered by the latin subsets. Fallbacks remain Georgia / system-ui per tokens. Browser checks confirmed computed fonts are Playfair Display / Inter (not fallbacks).

## Pending destinations (expected)

No verified contact details or later sections exist yet. Per the brief:

- Nav labels **Tjänster**, **Om oss**, **Kontakta oss** and hero CTAs **Boka ett möte**, **Våra tjänster** are rendered as placeholder `<a>` elements without `href`, with `aria-disabled="true"` and `tabindex="-1"`.
- They keep the approved visual treatment and are not clickable / not in the tab order.
- Wire `#services`, `#about`, `#contact` (and a real booking destination) only after those sections and verified details exist.

## Tests performed

| Check | Result | Notes |
|---|---|---|
| 1440×900 vs `hero-approved.png` | Pass | White nav, ivory hero, left copy, dominant artwork right; H1 italic on its own line |
| 1672×941 wide desktop | Pass | Same composition; generous gutters |
| 1024×768 | Pass | Two-column hero; desktop nav visible; no text/art collision |
| 768 / 390×844 tablet–mobile | Pass | Compact header + menu; stacked order; art visible; left-aligned text |
| 360 / 320×568 | Pass | No horizontal overflow; artwork may sit below the fold (expected) |
| Mobile menu open / Escape / focus return | Pass | Only one icon visible per state after CSS `[hidden]` fix |
| Keyboard: skip link, logo, menu toggle; pending CTAs skipped | Pass | Intentional for pending destinations |
| Assets (logo, WebP, favicon, fonts, tokens) | Pass | No failed requests / console errors |
| Form / backend / empty fake sections | Absent | As required |
| 200% text zoom (spot check) | Pass | Content reflows; no fixed-height text clipping |

Evidence:

- `docs/references/hero-desktop-implemented.png`
- `docs/references/hero-mobile-implemented.png`
- Also captured under `/opt/cursor/artifacts/hero-*.png` during agent testing

## Deviations

1. **Logo letterforms** — Supplied outlined wordmark SVG is used; it is not a pixel match for the script wordmark in the approved mockup (documented in the brief).
2. **Typography metrics** — Fluid sizes follow brief starting values; not forced to PNG line breaks beyond placing the italic sentence on its own block line.
3. **CTA / nav interactivity** — Intentionally non-interactive until destinations exist (brief §4).
4. **Hero height** — Content-driven height (brief: do not force `100vh`); ivory continues below the fold on a hero-only page.
5. **Artwork edge** — Slight feathered rectangle of the WebP may be faintly visible against ivory; art file unchanged.
6. **Services / about / contact / footer** — Not implemented (out of scope).

## Outstanding blockers before publish

- Verified company contact details and CTA destinations
- Company approval of logo SVG vs. final script wordmark
- Confirmation of commercial rights for the hero artwork source
- Review of this hero milestone before building remaining sections
