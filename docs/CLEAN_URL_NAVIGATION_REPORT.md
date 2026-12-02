# Clean URL navigation report

**Branch:** `cursor/hero-navigation-ee65`  
**Date:** 2026-12-02  
**Spec:** [CLEAN_URL_NAVIGATION.md](CLEAN_URL_NAVIGATION.md)  
**Baseline reviewed:** `9589446017e1d89fd16138d8c9beaa90bbecd270` (spec); implementation started from `aff8b5ecb6727842a1da0b8519a0de67571952d0`  
**Scope:** Interaction behavior only. No merge or deploy.

## Summary

With JavaScript enabled, in-page section navigation and LT/EN/SE language switching keep the browser address bar and history length unchanged. Native `#…` anchors remain for no-JS fallback. Locale preference is persisted in `berifors.language`; legacy `?lang=` may seed a first visit when nothing is saved, but is never written or cleared by the site. Saved locale takes precedence over a legacy query on reload.

## Changes

| File | Change |
|---|---|
| `js/main.js` | Delegated same-document section-link interception (`preventDefault` + `scrollIntoView` + focus with `preventScroll`); remove `updateQueryLang` / `replaceState` / `popstate`; `resolveInitialLang` = stored \|\| query \|\| `sv`; language click keeps scroll, focus and open mobile menu |
| `index.html` | Asset cache-bust `?v=20261202-clean1` |
| `README.md` | Document clean URLs and revised legacy-query precedence |
| `docs/CLEAN_URL_NAVIGATION_REPORT.md` | This report |

CSS, design tokens, hero artwork, translated copy and compact mobile header (languages inside hamburger) were not changed for this task.

## Behavior notes

- Unmodified primary activations of `#top`, `#main`, `#services`, `#about`, `#contact` are intercepted; modified clicks, `tel:`, `mailto:` and missing targets are left alone.
- Mobile hamburger closes on real section-link activation; language buttons do not close the menu.
- Reduced-motion uses instant `scrollIntoView`; otherwise smooth scrolling is allowed.
- Invalid `?lang=` values are ignored; `se` normalizes to `sv`.

## Actual browser acceptance results

Environment: Chromium via Playwright against `python3 -m http.server 8765 --bind 127.0.0.1` from the repository root. Suite: `/tmp/clean-url-test.mjs` plus a short supplemental script for reduced-motion / modified-click / relative assets.

| Spec item | Result |
|---|---|
| 1 Fresh root visit: URL/history unchanged; default Swedish | Pass |
| 2 Desktop + mobile: every header/footer/logo/hero/skip activation keeps URL/history; mobile menu closes on nav; tel/mailto intact | Pass |
| 2 Skip link via keyboard (focus + Enter) | Pass |
| 3 Six LT/EN/SE transitions: locale, focus, URL/history, scroll within reflow bounds | Pass |
| 3 Persist after reload without URL write | Pass |
| 3 Blocked `localStorage` still switches in place | Pass |
| 3 Mobile language keeps menu open and URL | Pass |
| 4 Inbound `?utm=&lang=#contact` preserved through lang + section nav; saved locale wins over legacy query | Pass |
| 4 `?lang=se` seeds SE and leaves URL; invalid query ignored | Pass |
| 5 No-JS: `#` anchors remain | Pass |
| 5 Reduced motion: instant section scroll, URL/history unchanged | Pass |
| 5 Modified ctrl-click not intercepted | Pass |
| 6 Widths 320 / 390 / 768 / 1099 / 1100 / 1440: no horizontal overflow; languages visible in open menu ≤1099 | Pass |
| 6 Asset URLs relative (subdirectory-hostable) | Pass |
| 7 Section/lang actions add no history; Back leaves the page | Pass |
| Console errors during suite | None |

**SUMMARY:** `fails=0`

Language-scroll checks used in-page `.click()` (not Playwright’s locator scroll-into-view), matching real user activation after focus/`preventScroll` restore in `js/main.js`.

## Limitations

- Full live subdirectory HTTP mount was not spun up; relative asset paths were verified in source.
- Hosted preview / publish was not updated in this task (stop for review only).
- Design/layout visual regression screenshots were not re-captured; CSS was untouched.

## Definition of done

A visitor on the bare root URL can browse sections and switch LT / EN / SE while the browser URL stays exactly the same, without additional history entries or reloads, with accessibility and language persistence preserved — ready for owner review.
