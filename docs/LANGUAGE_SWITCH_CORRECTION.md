# Landing page review — language switching correction

**Reviewed commit:** `a6a8d093becc06936b1d98993f34eccbb08ba1d5`  
**Branch:** `cursor/hero-navigation-ee65`  
**Date:** 2026-12-02  
**Priority:** Fix owner-reported partial translation before release. This correction supersedes the language control labels and placement in [LANDING_PAGE_IMPLEMENTATION.md](LANDING_PAGE_IMPLEMENTATION.md). Preserve all approved design/content and section work; no unrelated redesign.

**Owner revision — mobile header (2026-12-02):** The owner explicitly supersedes the earlier requirement for permanently visible mobile language buttons. At widths up to 1099px, keep the closed header as the original compact wordmark + hamburger row. Put the single LT | EN | SE group inside the expanded navigation after the contact CTA; no separate row beneath the logo. Desktop buttons stay visible beside navigation. Language selection keeps the open menu open, preserves focus, and continues translating the complete page. The old visibility requirements and screenshots below describe the previous milestone only; all other translation and accessibility requirements remain applicable. Source-level change made; repeat actual browser regression tests for this revised layout before release.

## 1. Review findings (source inspection)

The landing page is structurally complete: header/hero, services, about, contact and footer, with real anchors and contact links. `content/site-content.js` contains 48 nonempty translation keys in each of sv, lt and en; all 47 distinct static HTML translation bindings (51 attribute occurrences) resolve in all three dictionaries. The remaining key is a11y.menuClose, used dynamically in main.js. Footer slogan is derived from translated values. No missing translations were detected in this checked revision. The current report records a successful SV→LT→EN switch and metadata checks, but does not demonstrate a full DOM comparison for every direction, including switching back to Swedish. The owner reports partial functionality; do not dismiss that report on the basis of the earlier tests.

Confirmed defects/requirements:
1. `index.html` language controls currently read SV, LT, EN in that order. The owner now requires **LT, EN, SE**, in that order.
2. The single language group is inside `#site-nav`. At widths <=1099px, `.js .site-nav` is hidden until the menu opens. This makes the language selector invisible on mobile until an extra interaction. Make it directly visible outside the collapsible nav on every supported viewport.
3. `js/main.js` checks `SUPPORTED[lang]` on a plain object. Inherited keys such as `constructor`, `toString`, `__proto__` are treated as truthy valid languages. For example, `?lang=constructor` can set `html.lang` and storage to an invalid code, leave all buttons unpressed and fall back to Swedish strings. Use a strict allowlist or own-property test on every input path.
4. `applyLocale` silently falls back to Swedish per missing key. In the reviewed coherent revision all keys exist, but mismatched cached versions or incomplete future edits could produce mixed-language UI without a diagnostic. Add validation of complete locale coverage and fail coherently, not by silently mixing languages.
5. The inline head script marks the page `js` before main.js/content actually initialize; if either script fails to load, mobile nav can be hidden and controls can appear functional while not actually working. Also when content is absent, click handlers still attach and `applyLocale` can access `content.shared.languages` and throw. Enhancement must happen only after the relevant feature is ready; avoid uncaught errors and preserve Swedish fallback.
6. Existing `popstate` handling only updates for valid query values and does not resolve absent/invalid parameters; use the same normalized resolution as initialization when needed. Simplify the always-true expression `!!queryLang || true` to an explicit intended behavior.

The reported partial translation on the owner's actual served site has not been independently reproduced: no deployed URL or browser session was available in this review. A cached or missing script is a plausible explanation, not a confirmed root cause. Reproduce in a browser before closing. Record which problem was observed, what fixed it and what remains uncertain.

## 2. UI — exactly three permanently accessible buttons

Single native button group in order **LT | EN | SE**; no flags, no dropdown, no duplicate mobile group. Keep button text visible irrespective of active locale. Use existing copper/ivory/chocolate tokens, Inter, restrained outlines, 44×44px minimum hit areas, active fill + underline or other non-color indicator, visible keyboard focus, and aria-pressed exactly one true. Accessible names use native names, e.g. Lietuvių (LT), English (EN), Svenska (SE). Mark language labels with their native lang attributes where appropriate. Update canonical shared language metadata to match display labels; do not confuse Swedish display code with its internal language identifier.

- Wide desktop: wordmark left; nav links/contact CTA and three buttons aligned right, same overall header visual identity. Position the single selector as a header sibling of the collapsible nav; CSS layout may use grid/flex to group desktop controls.
- Compact/tablet/mobile: show wordmark, menu toggle and language buttons without opening the menu. If all do not fit at 320–767px, put the entire selector on a compact second row beneath logo/toggle, not inside the disclosure; no overflow, no reduced touch areas. Prefer single row when it genuinely fits. Expanded nav must start below the full header, not cover the selector. Do not duplicate DOM nodes or add separate selectors. Keep current nav Escape/resize/link-close behavior, normal document flow, and existing hero. Re-evaluate the 1100px nav breakpoint only if necessary; keep JS/CSS synchronized.
- Language change must keep focus on the pressed button and preserve current scroll/anchor; do not unexpectedly close an already open mobile menu. Menu accessible label must reflect both language and current open state.
- With JS disabled, serve the complete Swedish page, visible usable nav links and contact links. Hide nonfunctional language control and menu toggle. With JS enabled but missing/corrupt translation data, preserve complete Swedish text and working navigation rather than pretending buttons work.

## 3. Locale mapping and strict selection

| Visible button | Canonical locale key | html.lang | Canonical query | Accessible name |
|---|---|---|---|---|
| LT | lt | lt | ?lang=lt | Lietuvių (LT) |
| EN | en | en | ?lang=en | English (EN) |
| SE | sv | sv | ?lang=sv | Svenska (SE) |

Swedish remains default and its internal code is **sv** (language code), not se (country code). The UI label is SE per owner request. Accept `?lang=se` and old stored `se` as convenience aliases, normalized to sv; allow case-insensitive exact language codes if desired, but reject all other inputs. Store canonical code only under `berifors.language`. Use a strict normalizer returning sv/lt/en or null, never accept inherited keys; apply to query, storage, button events and history. Precedence: valid query > valid saved choice > sv. Invalid query falls back via same rule. Preserve other query parameters and hash, use replaceState for locale switching, do not reload or jump to top. If storage/history operations fail, switching in current page still works. On history traversal resolve valid query or fallback using same rule. Do not change business facts, URLs for mailto/tel, anchors or SVG logos by locale.

## 4. Full-page content correctness

Keep `content/site-content.js` the canonical data source for all text. Preserve 48 complete locale keys (or equal expanded keysets if genuinely needed). Swedish HTML is synchronized no-JS fallback, not an independent editable source. Update all visible text, title, description, lang, skip link, nav aria-labels, mobile menu labels, active selector state and footer slogan in one consistent locale operation. Maintain hero regular/italic split and semantic DOM. Use existing data attributes and textContent, not innerHTML, browser auto-translation or three independently maintained pages. Shared company/person/software names, address, email, phone and the three fixed language labels intentionally stay unchanged. Do not translate actual business names or place names. No new claims or copy changes beyond any necessary translation corrections.

Before changing DOM, validate available data and all required nonempty string keys for all locales, shared values and generated slogan dependencies. Resolve the requested language completely before changing active state, document lang, title, text, URL or storage. Report missing keys clearly in development/test diagnostics; no silent per-key fallback. If data cannot support selected language, leave last complete locale intact; if initialization data is missing, retain complete Swedish fallback, hide/disable enhancement until usable, and avoid errors. Only advertise successful selection after rendering. Decouple mobile-nav enhancement from translation readiness, and remove unconditional early `js` class activation; enhance nav only after listeners are installed and i18n control only after content validation. Do not replace entire header or destroy focus.

## 5. Check the owner's actual failure path

1. Reproduce using actual static server from repo root and, if owner supplies deployment URL, the actual hosted/subdirectory page. Inspect network and console: `content/site-content.js` and `js/main.js` load in dependency order, 200 responses with JS not HTML, UTF-8 content, no stale/missing assets or runtime errors. Ensure deployment includes the new content directory.
2. Test direct URL and click behavior with normal reload and cached revisit. If deployment caching causes version mismatch, use deterministic release-versioned local script URLs (same coherent release for both files), and ensure HTML is revalidated by server; include CSS if changed. No random cache busting per click, no external script service and no instruction to clear cache as the only fix. Record actual network evidence. Don't change production server settings or deploy without permission.
3. Add a repeatable local browser regression check or reproducible script/commands, using existing test environment or temporary browser tooling (no new runtime dependency). It must verify the entire DOM, not merely title or a few sample strings.

## 6. Mandatory acceptance tests

For each of LT, EN and SE:
- Check every `[data-i18n]` text exactly against the selected canonical dictionary (including repeated nav/footer bindings), all localized attributes, computed dynamic open/close menu label, meta description, title, footer slogan and html.lang. For menu label check state-specific key rather than static data-i18n when menu open. Check shared text/lists/links separately against shared data. Assert complete nonempty key parity and Swedish fallback parity, no unbound visitor-facing text, and exactly three buttons with order LT EN SE and exactly one pressed. Check both regular and italic H1 nodes and all headings, services, skills, invitation, labels, footer; no mixed-language residue.
- Exercise all six directed transitions (LT→EN, LT→SE, EN→LT, EN→SE, SE→LT, SE→EN) by clicking actual buttons, plus repeated toggles, not just direct URL loading. Confirm no reload, no focus loss, no jump to top and no broken anchors or CTA/contact links. Verify active state matches content and selection persists after reload, also when starting at #contact.
- Fresh storage/no query defaults to SE; valid query overrides different saved locale; `?lang=sv` and `?lang=se` resolve to SE. Test unsupported `xx`, `constructor`, `toString`, `__proto__`, empty query, corrupt stored values, blocked storage/history, navigation history and simulated missing/mismatched dictionary asset (coherent Swedish fallback or last good locale; no uncaught exceptions). Test no-JS fallback with mobile navigation visible. Check relative paths at root and nested hosting.
- Actual browser at 320, 360, 390, 768, 1024, 1099, 1100, 1440 and 1672px: all 3 controls visible without opening nav; no collisions, clipping or horizontal overflow in any language. Test menu open and closed and keyboard operation, touch targets, responsive resize, 200% zoom. Capture evidence at desktop and mobile in all languages and a mobile open menu screenshot showing selector still accessible. Preserve existing hero/artwork and brand identity.
- Do not claim a browser or deployment test as passed unless performed. Explain owner-reported issue if reproduced; if not, report the exact environments and remaining limitation.

## 7. Handoff

Implement only corrections needed for the above. Update README and [LANDING_PAGE_IMPLEMENTATION_REPORT.md](LANDING_PAGE_IMPLEMENTATION_REPORT.md) with the new label/order, architecture, root cause evidence, real test results and screenshot paths. Add `docs/LANGUAGE_SWITCH_CORRECTION_REPORT.md` or a clearly labeled correction section in the existing report; include commit and files, all acceptance checks and unresolved blockers. No deployment, no merge and no unrelated UI/content change. Commit to the current development branch and stop for owner review.

**Definition of done:** LT, EN and SE buttons are directly visible on every screen, switch every localized string correctly in both directions, keep the correct state and persistence, and remain robust under invalid input/failure conditions while preserving the original Swedish fallback and established website design.

## Supersession — multilingual SEO (2026-12-06)

Runtime DOM language switching and URL-preserving locale buttons are superseded by static per-locale pages and real language links. See [MULTILINGUAL_SEO_IMPLEMENTATION.md](MULTILINGUAL_SEO_IMPLEMENTATION.md). Mobile placement of the single LT|EN|SE group inside the expanded hamburger menu remains applicable.
