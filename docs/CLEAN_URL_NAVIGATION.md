# Clean URL navigation and language switching

**Date:** 2026-12-02  
**Branch:** `cursor/hero-navigation-ee65`  
**Reviewed baseline:** `9589446017e1d89fd16138d8c9beaa90bbecd270`  
**Scope:** Interaction behavior only. Preserve the current layout, brand, typography, artwork, translated content and compact mobile header (LT/EN/SE inside hamburger menu). No new routes, backend or dependencies.


## Supersession — multilingual SEO (2026-12-06)

Language switching is no longer required to keep the browser URL unchanged. Per [MULTILINGUAL_SEO_IMPLEMENTATION.md](MULTILINGUAL_SEO_IMPLEMENTATION.md) and [MULTILINGUAL_SEO_STRATEGY.md](MULTILINGUAL_SEO_STRATEGY.md), each locale has a crawlable canonical path (`/`, `/lt/`, `/en/`) and language controls are real navigational links. Ordinary same-document section navigation (no hash/query/history writes with JS) remains in force.

## 1. Owner requirement

This is a one-page website. Using internal navigation, footer links, hero CTAs, logo links or language buttons must not change the browser address bar, append a fragment such as `#services`, add a query parameter such as `?lang=lt`, create a history entry or reload the page. A normal visit to the bare root URL must retain that exact URL throughout all those interactions.

Supersedes URL-writing requirements in LANDING_PAGE_IMPLEMENTATION.md and LANGUAGE_SWITCH_CORRECTION.md. All other multilingual requirements remain in force. Do not restore the superseded permanently visible mobile language row.

## 2. Current source findings

- index.html uses real same-page hrefs for #main, #top, #services, #about and #contact. Without interception, browser navigation adds those fragments.
- js/main.js calls updateQueryLang(), which writes the locale query using history.replaceState() on initialization and language changes. Although replaceState does not create a new history entry, it still changes the visible URL. The current popstate handler also ties locale behavior to query resolution.
- The mobile navigation closes when a real nav link is selected. Keep that behavior; language buttons remain in the open hamburger menu and do not close it.

## 3. Section navigation

Keep meaningful native anchor hrefs and stable section IDs. They provide no-JS fallback, keyboard semantics and compatibility with direct links. With JavaScript available, use one delegated click handler (or equivalent shared helper) for valid same-document section links:
- Header and footer logo links → #top.
- Header/footer Tjänster / Services / Paslaugos → #services; Om oss / About us / Apie mus → #about; contact link → #contact.
- Hero booking CTA → #contact; services CTA → #services.
- Accessibility skip link → #main.

For a normal unmodified primary activation (mouse, touch, keyboard-generated click), resolve a real target on the current document before intercepting. Prevent the default anchor navigation, then scroll to the intended element using scrollIntoView or equivalent without assigning location.hash, location.href, or using history pushState/replaceState. Respect existing prefers-reduced-motion behavior; ordinary smooth scrolling is acceptable, reduced-motion must scroll instantly. Do not hijack modified clicks, context menus, external links, tel:, mailto:, other documents or missing targets. Preserve native fallback if enhancement fails; do not install duplicate competing handlers.

Mobile: close the open hamburger menu on a real section-link activation before scrolling. Ensure focus moves to an appropriate target (heading, main or top landmark; temporary tabindex=-1 if needed) when navigating, with preventScroll where supported so focus does not cause a second scroll. Preserve keyboard access and skip-to-content behavior. Ensure no stranded focus inside hidden navigation. Language selection must not close the menu or move focus away from the selected button.

## 4. Language switching without URL mutation

- Remove updateQueryLang and its callers/options that write the locale query. No URL writes during initialization, click, refresh handling, or popstate. Do not replace hash navigation with history tricks.
- Keep existing canonical locale IDs lt/en/sv, SE display label, strict normalization and validation, default Swedish, complete-page updates, metadata, html.lang, aria state and centralized dictionary. Persist canonical locale in existing localStorage key berifors.language. If storage is unavailable, the current page can still switch languages; Swedish remains fallback on a fresh visit.
- The user chooses a language via LT/EN/SE. Apply it in place, keep current scroll position as far as document reflow permits, retain focus and open menu state; never reload, append ?lang=, or create a history entry.
- Legacy inbound URLs containing ?lang=lt/en/sv/se or #services etc. may still be read for compatibility. Do not generate or automatically remove them. Leave any URL already supplied by the visitor unchanged (including unrelated query parameters and fragments). A valid legacy language query may seed locale on a first visit with no saved preference; an explicitly saved selection takes precedence on reload so selecting a language on a legacy URL does not revert to its old query language. This precedence is an intentional change from the previous spec. Invalid codes are ignored. Remove obsolete popstate logic that re-applies URL-derived language on same-page history navigation; restore saved state when the document is genuinely initialized, rather than coupling locale to hash/back navigation.
- Do not use cookies, storage for section positions, new URL routing or reload-based locale changes.

## 5. Acceptance tests (actual browser)

1. Start a fresh browser context at the bare root (no query or hash), with Swedish selected. Record location.href and history.length. Confirm initialization does not change either.
2. On desktop and mobile, activate every header/footer navigation link, both logos, hero CTAs and skip link by mouse/touch and keyboard as appropriate. Confirm correct section scroll, visible focus, and unchanged location.href and history.length after every activation. Verify mobile menu closes on navigation.
3. Exercise all six LT/EN/SE directed language transitions; verify every localized binding and metadata, active state, focus, menu state, unchanged URL/history length and scroll position within natural layout-reflow bounds. Refresh and verify persisted language without URL mutation. Test blocked localStorage and missing dictionary fallback.
4. Open an existing inbound URL with unrelated query parameters and/or #contact and test normal navigation and language changes without altering the incoming URL. Test legacy ?lang=se / ?lang=lt on a fresh profile and confirm a later explicit choice persists across refresh. Invalid query values must not break translation. Direct inbound anchors should remain usable.
5. Verify phone/email retain their native actions without placing a call or sending email. Modified clicks retain browser default behavior. With JS disabled, real anchors remain functional (native fragments may appear in that exceptional fallback; this is intentional). Check reduced motion and keyboard skip link.
6. Test 320, 390, 768, 1099, 1100 and 1440px widths. Preserve the single-row closed mobile header, language buttons inside the expanded menu, desktop appearance and page sections. No horizontal overflow or new console errors. Check root and subdirectory hosting.
7. Verify browser Back does not step through ordinary section clicks or language changes; no new same-page history entries are created.

## 6. Handoff

Implement only the relevant changes, primarily js/main.js and any narrowly necessary HTML accessibility adjustments. Preserve CSS/design unless a small focus or reduced-motion correction is necessary. Update README and related documentation to reflect clean URLs and the revised legacy-query precedence. Update the release asset version consistently if changed scripts require cache invalidation. Create docs/CLEAN_URL_NAVIGATION_REPORT.md with actual test results, changed files, limitations and commit. Do not claim tests that were not run. Commit to the development branch and stop for review; do not merge or deploy.

**Definition of done:** A visitor on the root URL can browse the entire page and switch among LT, EN and SE while the browser URL stays exactly the same, without additional history entries or page reloads, while preserving accessibility, mobile aesthetics and language persistence.
