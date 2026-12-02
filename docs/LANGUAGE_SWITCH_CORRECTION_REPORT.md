# Language switch correction report

**Branch:** `cursor/hero-navigation-ee65`  
**Date:** 2026-12-02  
**Spec:** [LANGUAGE_SWITCH_CORRECTION.md](LANGUAGE_SWITCH_CORRECTION.md)  
**Scope:** Fix language control labels/placement and harden complete locale switching. No merge or deploy.

## Root-cause analysis

Owner reported partial translation. Source inspection (pre-fix) found:

1. **Language controls lived inside `#site-nav`**, which is hidden on viewports ≤1099px until the menu opens — so LT/EN/SE were not permanently visible on mobile.
2. **Button labels were SV/LT/EN** (order SV first); owner requires **LT | EN | SE**.
3. **`SUPPORTED[lang]` used inherited object keys**, so values like `constructor` could be treated as valid language codes.
4. **Silent per-key Swedish fallback** could hide incomplete dictionaries as mixed-language UI.
5. **Early unconditional `js` class** could hide mobile nav before scripts were ready.
6. Deployed partial translation was **not reproduced** on the local static server with the coherent repo assets. Network checks showed `content/site-content.js` and `js/main.js` returning **200 `text/javascript`**. A stale/mismatched hosted cache remains a plausible owner-side cause; release-versioned script URLs (`?v=20261202-lang1`) were added so HTML, CSS and JS share one coherent release marker. Hosted URL was not available for direct verification in this run.

## Changes

| File | Change |
|---|---|
| `index.html` | Move language group outside collapsible nav; order LT/EN/SE; remove early `js` script; versioned asset URLs |
| `js/main.js` | Strict `normalizeLang` allowlist (`se`→`sv`); full-locale validation before apply; no silent mixed fallback; enhance nav and i18n separately; keep scroll/focus on switch |
| `css/style.css` | Header grid: permanently visible language controls; compact second-row layout ≤380px; `.js-nav` / `.js-i18n` enhancement classes |
| `content/site-content.js` | Language accessible names: Lietuvių (LT), English (EN), Svenska (SE) |
| `README.md` | Document LT/EN/SE control |
| `docs/LANDING_PAGE_IMPLEMENTATION_REPORT.md` | Note superseding control labels/placement |
| `docs/references/langfix-*.png` | Regression evidence screenshots |

Design, hero artwork, tokens, sections and business copy were preserved.

## Actual browser regression results

Environment: Chromium via Playwright against `python3 -m http.server 8765` from repo root.

| Check | Result |
|---|---|
| Scripts load 200 JS (`site-content.js?v=…`, `main.js?v=…`) | Pass |
| Default visit → SE (internal `sv`), buttons LT/EN/SE, one pressed | Pass |
| Full DOM match for every `[data-i18n]` / aria / title / meta / slogan / H1 split — SE, LT, EN | Pass |
| Six click transitions LT↔EN↔SE, focus retained, no top jump | Pass |
| Persist after reload at `#contact` | Pass |
| `?lang=sv` / `?lang=se` → SE; invalid `xx`, `constructor`, `toString`, `__proto__` rejected | Pass |
| Corrupt storage ignored; blocked storage still switches in-page | Pass |
| Language visible on mobile with menu closed and open; Escape closes menu | Pass |
| Visibility + no overflow at 320/360/390/768/1024/1099/1100/1440/1672 × all locales | Pass |
| No-JS: Swedish page, nav/contact usable, language/toggle hidden | Pass |
| Missing `site-content.js`: Swedish fallback kept, lang control hidden, nav still enhanced | Pass |
| No page/console errors in regression run | Pass |
| 200% zoom / reduced-motion | Not re-run as separate profiles this correction; existing CSS rules unchanged |

### Screenshots

- `docs/references/langfix-desktop-se.png`
- `docs/references/langfix-desktop-lt.png`
- `docs/references/langfix-desktop-en.png`
- `docs/references/langfix-mobile-se.png`
- `docs/references/langfix-mobile-lt.png`
- `docs/references/langfix-mobile-en.png`
- `docs/references/langfix-mobile-menu-open.png`

## Unresolved / owner follow-up

- Confirm the hosted app has picked up the new versioned assets after review/republish (not done in this task).
- Translations still pending client review (unchanged editorial content).

**Definition of done:** LT, EN and SE are permanently visible, switch every localized string in both directions, persist correctly, and degrade safely — ready for owner review.
