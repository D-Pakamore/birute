# Multilingual SEO strategy

**Project:** Berifors Redovisning AB (Birute)  
**Status:** Agreed strategic direction — implementation planning pending  
**Scope:** Goals and approach only. This document is a handoff for a separate implementation-planning discussion, not a coding-agent instruction or authorization to change the website.

## 1. Goal

Make the existing Swedish, Lithuanian and English versions independently discoverable and indexable by search engines, with relevant search results for their respective audiences. Preserve the existing one-page design, responsive behavior, branding and centralized content architecture.

The current website uses a single static HTML page with JavaScript-based language switching that intentionally leaves the URL unchanged. That approach does not provide three independently addressable, reliably crawlable language versions. The SEO initiative intentionally revises that aspect of the previous clean-URL decision; ordinary in-page section navigation should remain unchanged.

## 2. Agreed approach

Use one domain, one codebase, shared assets and a centralized source of translations. Publish a distinct, fully rendered static HTML page for each language, preferably generated from a shared template and the centralized content rather than maintaining three independent websites.

Retain static hosting through Nginx. No application backend, database or permanently running build service is required for this initiative.

### Language and URL strategy

| Language | Proposed canonical path | Language/region annotation | Intended audience |
| --- | --- | --- | --- |
| Swedish (SE in the UI, `sv` internally) | `/sv/` | `sv-SE` | Swedish-speaking users in Sweden |
| Lithuanian (LT) | `/lt/` | `lt-LT` | Lithuanian-speaking users, particularly in Lithuania |
| English (EN) | `/en/` | `en` | English-speaking users, including international audiences |

The paths above express the preferred subdirectory strategy, not an already implemented routing contract. Swedish remains the natural default for the existing Swedish business website. The implementation-planning phase must settle the existing root URL's migration and canonical behavior (including whether preserving the root as the Swedish canonical is preferable), and any legacy language-query URLs, without creating duplicate indexable versions or unnecessarily losing existing search signals.

Language switching should navigate to the corresponding stable language URL. This is the intentional exception to the previous requirement that switching languages leave the URL unchanged. Ordinary section navigation should continue to scroll without adding URL fragments or unnecessary history entries. Do not force users or crawlers onto another locale based on inferred location or browser language; explicit language URLs must remain accessible and shareable.

## 3. SEO goals

- **Independent crawlability:** Each language URL returns meaningful, fully translated HTML, including visible content and SEO metadata, without depending on client-side JavaScript for translation.
- **Language relationships:** Use reciprocal, self-inclusive `hreflang` annotations linking equivalent language pages, with an appropriate `x-default` fallback reflecting the agreed default behavior. Use correct language codes (Swedish is `sv`, not `se`).
- **Canonicalization:** Each indexable language page has its own canonical URL. Do not canonicalize all translated pages to the Swedish version.
- **Localized metadata and content:** Provide language-specific titles, descriptions, headings, relevant image alternative text, HTML language declarations and any applicable social metadata or structured data. Preserve factual business information across translations.
- **Discovery:** Include every canonical, indexable language URL in the XML sitemap and ensure robots directives permit crawling. Submit the sitemap and monitor indexing in Google Search Console.
- **Market relevance:** Research search terms and user intent separately for each language rather than mechanically translating keywords. Localize content where appropriate, without inventing addresses, currencies, offices, services or business coverage.
- **Maintainability:** Keep one shared design and one authoritative content source. Future content updates should consistently reach all published language versions.

## 4. Geographic targeting considerations

Multilingual SEO and geographic targeting are related but different. The existing Swedish country-code domain (.se) is a strong signal of relevance to Sweden. Language subdirectories and `hreflang` can help search engines select suitable translated pages, but they do not erase that country signal or guarantee rankings in Lithuania or elsewhere.

Confirm the actual audience and service geography before expanding country-specific marketing. If the Lithuanian version primarily serves Lithuanian speakers in Sweden, a language-only `lt` annotation may be more appropriate than `lt-LT`. The table above reflects the proposed initial targeting, subject to that confirmation.

Keep the existing domain for this initiative. Separate country domains, a generic domain migration and additional regional variants are outside the current scope unless separately approved.

## 5. Desired outcome

A visitor or search engine can open any supported language URL directly and receive the correct localized page. All language versions are discoverable, correctly related and independently eligible for indexing. The website retains its existing appearance and static deployment model, with the language selector as the only intentional change to clean-URL navigation behavior.

Search Console should allow the owner to assess indexing, impressions, clicks and queries by language URL and country. Search rankings and indexing timelines are not guaranteed.

## 6. Handoff

Use this document as the strategic input for the dedicated Birute project chat. That discussion should review the existing repository, confirm the language/market targeting and root URL decision, and prepare separate implementation documentation for the coding agent.

This strategy does not specify a build language or tool, template engine, final directory structure, Nginx configuration, migration rules, exact metadata copy or test procedures. No implementation or deployment is requested by this document.

## References

- [Google Search Central — Managing multi-regional and multilingual sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)
- [Google Search Central — Tell Google about localized versions of your page](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Existing clean URL navigation documentation](CLEAN_URL_NAVIGATION.md)
