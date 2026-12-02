# Berifors Redovisning AB — Complete landing page & multilingual content

**Date:** 2026-12-02  
**Target:** `cursor/hero-navigation-ee65` (current hero implementation; base commit `c5107397ce6e5574b9e54c42175530c2bf35cd2b`)  
**Scope:** Finish the one-page website and add Swedish, Lithuanian and English. Documentation handoff, not a request to redesign the approved hero.

## 1. Context and authority

Read [DESIGN.md](DESIGN.md), [HERO_IMPLEMENTATION.md](HERO_IMPLEMENTATION.md), [HERO_IMPLEMENTATION_REPORT.md](HERO_IMPLEMENTATION_REPORT.md), and the [tokens](../berifors-assets/design/tokens.css). This brief supersedes their placeholder services/contact copy, monolingual assumptions, and pending destination restrictions. Existing palette, typography, artwork, hero composition, responsive approach and no-form constraint remain authoritative.

The client supplied two one-page Swedish profiles:
- A: “Min profil Redovisningsekonom.pdf”, p. 1: personal summary, bookkeeping/accounting, VAT and employer declarations, financial reporting, internal control and risk management, financial management, software, four professional skills, SMEs, contact.
- B: “Min_profile_Redovisning_.pdf”, p. 1: company introduction, personal summary, bookkeeping/accounting, VAT accounting, financial reporting, internal control/risk, financial management, software, contact and portrait.

Use B's company description and grammatical Swedish personal summary, and A's more specific VAT/employer declaration wording and skills. Both give the same contact information (B wraps the email over two lines). Preserve the client's name as supplied; normal capitalization is used below. Do not infer standalone payroll processing, tax planning, statutory audit, certification, years of experience, pricing, opening hours, free consultation or guaranteed outcomes. “Löner” and “Rådgivning” in the old prototype were not verified services; replace those labels. The grouping and short card labels below are editorial adaptations of client competencies, not claims of a broader service scope. Swedish copy is lightly edited for grammar and web readability; Lithuanian and English are draft translations for client review. PDFs are source material, not web assets; do not commit them or extract/publish the client's portrait without separate permission. The supplied profile layout/green palette is not the website design reference.

## 2. Scope and page sequence

Keep one semantic page with the existing header and hero, then:
1. `#services` — three service/competency cards + software strip.
2. `#about` — company introduction, founder profile, professional skills and brand values.
3. `#contact` — contact information and actionable email/telephone links.
4. Footer — reversed logo, slogan, compact navigation and copyright.
5. Header language control (SV / LT / EN); localize the entire website including existing hero and navigation.

No additional pages, backend, database, external scripts, frameworks, tracking, cookies, embedded map, or contact form. Keep vanilla HTML/CSS/JS and locally hosted assets/fonts. Browser localStorage is permitted solely for the selected language; if unavailable continue functioning. Do not alter the client's illustration or existing logo. Do not add a sticky header, hamburger drawer, or carousel.

## 3. Shared layout and visual system

- Import existing tokens; do not introduce new colors or typography. Playfair Display 400 (regular/italic) for headings, Inter 400–700 for text and controls; use the existing Latin and Latin-ext WOFF2 fonts (verify Lithuanian glyphs too).
- Existing hero/header maximum 1440px remains; below-hero content max 1120px, centered. Section gutters 24px desktop, 16px phone; tablet 24px. Use 56–64px vertical section padding desktop and 40px mobile; use existing spacing tokens.
- H2 fluid 28–40px, line-height 1.15; H3 24px, 1.2; body 16px, 1.55–1.65. Avoid fixed height on text. Keep paragraphs readable (roughly 55–75 characters where feasible).
- Colors: ivory #FBF3E4, white #FFFFFF, linen #E8D9C3, chocolate #442A1F, deep copper #92502B, taupe #6F5C50. Chocolate for important text on linen; use deep copper links on white/ivory, chocolate or hover copper on linen. Use white/ivory on dark chocolate. Respect existing contrast audit.
- Native links/buttons with visible focus, 44px minimum hit areas, existing button styles (primary filled, secondary outlined); no SVG button labels in live UI. 6–7px button radius, 10px cards. 150–200ms interaction transitions; respect reduced motion. No new animation or decorative stock imagery.

## 4. Services section

**Background:** linen. Center the H2 and short intro (max 65ch) above three equal white cards. Use CSS Grid, 20px gap, 24px card padding, no heavy shadow. Cards are non-clickable; no fake “read more” links. Align icon tiles/titles across cards; cards stretch naturally in desktop row, without fixed text height. At <=720px stack one column; intermediate widths can use two or one if translations need more space, rather than crowding. Each card contains its icon, H3, and two or one explicit competence items (no extra generic marketing copy).

| Card | Competencies (Swedish) | Existing icon |
|---|---|---|
| Redovisning och rapportering | Bokföring och redovisning; Ekonomisk rapportering | `assets/icons/tiles/accounting.svg` |
| Moms och deklarationer | Moms- och arbetsgivaredeklarationer | `assets/icons/tiles/tax.svg` |
| Ekonomistyrning och internkontroll | Ekonomistyrning; Internkontroll och riskhantering | `assets/icons/tiles/shield-check.svg` |

Asset paths in sections 4–7 are relative to `berifors-assets/`. Use supplied 48px tiles, empty alt for decorative icons. For lists use native ul/li or equivalent semantic grouping and a consistent subtle check/bullet; no decorative icon as sole meaning.

Below cards, show “Systemkompetens” with text labels Visma Spcs, Visma eEkonomi, Pyramid, Fortnox and Excel in a compact wrapping strip, either white surface or plain linen with restrained separators. Plain text, not logos, links, partnership or certification badges. Do not assert expertise level beyond source.

## 5. About section

**Background:** ivory. Desktop two columns (roughly 55/45) with 32–48px gap, stacked at <=767px; on mobile place text first, values/skills after. Section title and intro on left, founder name and professional role below, then first-person summary. Right column: skills as a short semantic list, optional small existing `assets/illustrations/heart-flourish.svg` accent, and brand values as text or compact three-item row. Avoid making this look like a CV, excessive ornament or inventing credentials. Existing brand values are already approved design copy, not a new factual claim.

Use the supplied name and role as text, not a photo placeholder. Profile B includes a portrait; no photo is required for this version because publication permission and preferred portrait have not been established. If the owner later explicitly supplies an approved portrait, handle it as a separate task, preserve proportions, provide localized alt and optimize locally. Do not reuse the PDF's design or expose it.

## 6. Contact section

**Background:** white or ivory with a linen separator; choose white for contrast with the preceding ivory. Desktop two columns, left heading and closing invitation, right a single light/linen contact panel containing three rows; stack on mobile. Show “Boka ett möte” in hero and nav contact CTA leading to this section; no booking system or appointment confirmation. Within contact use actual actions, not a form:
- phone: visible `070 096 3393`, href `tel:+46700963393` (normalized Swedish number);
- email: visible `birute.sofia@beriforsredovisning.se`, href `mailto:birute.sofia@beriforsredovisning.se`;
- visiting address: `Låsfjädersgatan 11`, `Hackefors`, `589 41 Linköping`; semantic address, display as three lines, do not translate street/place names. Optional country omitted since not present in the supplied address.
- use existing `assets/icons/copper/phone.svg`, `mail.svg`, `location.svg` (verify path). Icons decorative; use visible translated labels, readable links, `overflow-wrap:anywhere` for email, 44px touch targets; no map link required.
- Do not invent social accounts, booking URL, organization number, or additional details. No “send message” form, fake success states, or new contact method.

The contacts match both client profiles and are intended as website business contact details; final publication still subject to owner approval.

## 7. Footer

Chocolate surface, white/ivory text, 32–48px vertical padding; use `assets/logos/logo-horizontal-reversed.svg` at a restrained width preserving aspect ratio, existing slogan, working text links to services/about/contact and copyright. Desktop compact flex/grid; mobile wrap/stack, maintain touch targets and visible light focus. Use current year dynamically from Date or keep 2026 as explicit release-year default (prefer current year; not a claim about founding date). Do not invent legal pages or social links. Do not add a separate footer language selector unless explicitly requested.

## 8. Multilingual architecture (mandatory)

### Single canonical content source

Create `content/site-content.js` (one local, UTF-8 data-only file). It exports/defines one immutable-by-convention object with `shared` for universal facts (company, founder, software, contact display/hrefs/address) and `locales.sv`, `locales.lt`, `locales.en` with identical keys for every translatable string in section 9. Use a classic deferred script exposing a single namespaced constant/window property (e.g. `window.BERIFORS_CONTENT`) before `js/main.js`, or equivalent native module; no external dependency or fetch needed. Keep data separate from behavior. Do not scatter translations across markup, stylesheets or JS event handlers.

Keep Swedish HTML as the accessible, indexable no-JavaScript fallback, synchronized from the canonical dictionary (a generated or explicitly parity-checked snapshot only, not an independent editable source). All future text edits go to the centralized content source first; regenerate or update the fallback to match. Do not add a mandatory build toolchain; a small optional stdlib synchronization/check helper is acceptable if needed. No-JS navigation and contact links must work and Swedish page must remain complete; hide the language control when JS is unavailable. Use stable `data-i18n` keys on leaf elements and `data-shared` keys where needed; apply `textContent`, never inject HTML or replace entire nav/hero DOM. Mark translated attributes explicitly (e.g. `data-i18n-aria-label`, `data-i18n-alt`). Preserve the regular and italic H1 spans separately and semantic HTML, icon elements, inline links, focus and IDs. A single shared function resolves all locale strings and updates document attributes. Do not leave Swedish strings in behavior: menu open/close labels must resolve from the current locale.

### Language control and persistence

- Codes `sv` (Svenska / SV), `lt` (Lietuvių / LT), `en` (English / EN); use BCP 47 codes, not “se” or flags.
- Default Swedish on first visit, independent of browser language. Explicit valid `?lang=sv|lt|en` wins over saved locale; valid stored locale wins over default. Reject unsupported/invalid codes; fallback to stored valid locale or sv; ignore storage exceptions. Store only selected locale under `berifors.language`; no personal data.
- Use small accessible native button group or native select; preferred compact text button group SV LT EN, each with full native-language accessible name. Visibly mark active state (e.g. filled deep copper + white or underline plus weight), `aria-pressed` for buttons. Do not use disabled state for selected locale. 44px target each. Desktop place adjacent to nav/contact; mobile place group inside expanded menu (always reachable by keyboard) to preserve existing wordmark and toggle. If desktop nav no longer fits near 1024px due to languages, switch to compact menu earlier as needed and keep CSS/JS breakpoint in sync. Preserve mobile menu behavior, Escape focus return, no-JS fallback and icon toggling. Language changes keep menu open if the group is inside it; focus remains on chosen control.
- On change update every translatable node, accessible name, metadata title/description, `html.lang`, menu label according to expanded state and current active indicator. Update URL query with History API replaceState (preserve other parameters/hash; no reload, no scroll to top). Handle URL/history navigation if relevant, avoid throwing when storage/history unavailable. Do not use country flags, translate company/person/system names or change anchors.
- All sections share stable IDs in all languages (`top`, `main`, `services`, `about`, `contact`). Make existing placeholder anchors real hrefs: Tjänster/Våra tjänster → #services; Om oss → #about; Kontakta oss/Boka ett möte → #contact. Remove their aria-disabled, tabindex=-1, pending note and disabled pointer events; verify hover and pointer behavior for real controls. Mobile menu closes on real nav link, not on locale selection. A link to top still works.
- Set one H1, correct heading hierarchy, descriptive localized title and meta description, skip link and nav aria labels. Social metadata if added must follow locale; no invented production canonical URL or hreflang. Existing local Swedish HTML remains search-indexable; JS-switched languages are not guaranteed separately indexed. Separate language URLs/SSR or static per-language pages and hreflang may be a later SEO task; no need to change architecture here.

## 9. Canonical content catalogue

**Copy review (2026-12-02):** Swedish, Lithuanian and English wording proofread against the two client profiles; this catalogue is synchronized with the current canonical implementation. The approved Swedish hero wording and all shared business details are unchanged. Final client approval remains pending.

Use the following flat dot keys (or equivalent consistently nested structure); every row maps to the same key in all three languages. Shared data is listed below, so do not duplicate it inside each locale. Swedish is source language; labels and grouping are website adaptations. Existing Swedish hero wording is unchanged. The English/Lithuanian translations and lightly edited Swedish profile copy should be reviewed by client before publication. Use full UTF-8, no ASCII substitutions. Preserve Swedish source professional name, not a reconstructed Lithuanian spelling.

| Key | sv | lt | en |
|---|---|---|---|
| meta.title | Berifors Redovisning AB — Din personliga redovisningsbyrå | Berifors Redovisning AB — Individualiai pritaikytos apskaitos paslaugos | Berifors Redovisning AB — Your personal accounting firm |
| meta.description | Personlig redovisning med omtanke, engagemang och kvalitet. Trygg ekonomi. Mer tid för ditt företag. | Individualiai pritaikytos apskaitos paslaugos, teikiamos rūpestingai, atsakingai ir kokybiškai. Patikimi finansai. Daugiau laiko jūsų verslui. | Personalised accounting services delivered with care, dedication and a focus on quality. Financial peace of mind. More time for your business. |
| a11y.skip | Hoppa till innehåll | Pereiti prie turinio | Skip to content |
| a11y.mainNav | Huvudnavigation | Pagrindinė navigacija | Main navigation |
| a11y.footerNav | Sidfotens navigation | Naršymas puslapio apačioje | Footer navigation |
| a11y.home | Berifors Redovisning AB — till toppen | Berifors Redovisning AB — į puslapio pradžią | Berifors Redovisning AB — back to top |
| a11y.menuOpen | Öppna meny | Atidaryti meniu | Open menu |
| a11y.menuClose | Stäng meny | Uždaryti meniu | Close menu |
| a11y.language | Välj språk | Pasirinkti kalbą | Choose language |
| nav.services | Tjänster | Paslaugos | Services |
| nav.about | Om oss | Apie mus | About us |
| nav.contact | Kontakta oss | Susisiekite | Contact us |
| hero.eyebrow | DIN PERSONLIGA REDOVISNINGSBYRÅ | JŪSŲ APSKAITOS PARTNERIS | YOUR PERSONAL ACCOUNTING FIRM |
| hero.title | Trygg ekonomi. | Patikimi finansai. | Financial peace of mind. |
| hero.titleEm | Mer tid för ditt företag. | Daugiau laiko jūsų verslui. | More time for your business. |
| hero.lead | Personlig redovisning med omtanke, engagemang och kvalitet. | Individualiai pritaikytos apskaitos paslaugos, teikiamos rūpestingai, atsakingai ir kokybiškai. | Personalised accounting services delivered with care, dedication and a focus on quality. |
| hero.book | Boka ett möte | Susitarti dėl susitikimo | Book a meeting |
| hero.services | Våra tjänster | Mūsų paslaugos | Our services |
| services.heading | Vi hjälper dig med | Kuo galime jums padėti | How we can help |
| services.intro | Personlig och professionell service med fokus på kvalitet för framför allt små och medelstora företag. | Individualiai pritaikytos profesionalios paslaugos, daug dėmesio skiriant kokybei. Jos skirtos pirmiausia mažoms ir vidutinėms įmonėms. | Personalised, professional services with a focus on quality, primarily for small and medium-sized businesses. |
| services.accounting.title | Redovisning och rapportering | Apskaita ir finansinės ataskaitos | Accounting and reporting |
| services.accounting.item1 | Bokföring och redovisning | Buhalterinės apskaitos tvarkymas | Bookkeeping and accounting |
| services.accounting.item2 | Ekonomisk rapportering | Finansinių ataskaitų rengimas | Financial reporting |
| services.tax.title | Moms och deklarationer | PVM ir deklaracijos | VAT and tax returns |
| services.tax.item1 | Moms- och arbetsgivaredeklarationer | PVM ir darbdavio mokesčių deklaracijos | VAT and employer tax returns |
| services.control.title | Ekonomistyrning och internkontroll | Finansų valdymas ir vidaus kontrolė | Financial management and internal control |
| services.control.item1 | Ekonomistyrning | Finansų valdymas | Financial management |
| services.control.item2 | Internkontroll och riskhantering | Vidaus kontrolė ir rizikos valdymas | Internal control and risk management |
| services.software | Systemkompetens | Darbas su apskaitos programomis | Software proficiency |
| about.heading | Ekonomi med omtanke. | Dėmesys jūsų finansams. | Finance with a personal touch. |
| about.intro | Berifors Redovisning AB är en nystartad redovisningsbyrå som hjälper främst små och medelstora företag att effektivisera sin ekonomihantering genom personlig och professionell service med fokus på kvalitet. | Berifors Redovisning AB – naujai įsteigta apskaitos įmonė, padedanti verslui efektyviau tvarkyti finansus. Teikiame profesionalias, individualiai pritaikytas paslaugas, daug dėmesio skiriame kokybei ir daugiausia dirbame su mažomis bei vidutinėmis įmonėmis. | Berifors Redovisning AB is a newly established accounting firm helping primarily small and medium-sized businesses manage their finances more efficiently through personalised, professional service with a focus on quality. |
| about.role | Affärsinriktad redovisningsekonom | Į verslo poreikius orientuota apskaitos specialistė | Business-focused accounting professional |
| about.summary | Jag har nyligen startat eget inom redovisning och ekonomi och vill använda mina akademiska kunskaper, färdigheter och erfarenheter för att bidra till effektiva ekonomiska processer och stödja mina kunders mål och tillväxt. | Neseniai pradėjau savarankišką veiklą apskaitos ir finansų srityje. Noriu pritaikyti akademines žinias, įgūdžius ir patirtį, kad padėčiau klientams efektyviau tvarkyti finansus, siekti užsibrėžtų tikslų ir augti. | Having recently started my own business in accounting and finance, I am keen to put my academic knowledge, skills and experience to work, helping clients improve their financial processes, achieve their goals and grow. |
| about.skills | Färdigheter | Įgūdžiai | Skills |
| about.skill1 | Analytiska färdigheter | Analitiniai įgūdžiai | Analytical skills |
| about.skill2 | Noggrannhet | Kruopštumas | Attention to detail |
| about.skill3 | Kommunikation | Bendravimas | Communication |
| about.skill4 | Problemlösning | Problemų sprendimas | Problem-solving |
| values.heading | Våra värderingar | Mūsų vertybės | Our values |
| values.trust | Trygghet | Patikimumas | Trust |
| values.care | Omtanke | Rūpestis | Care |
| values.quality | Kvalitet | Kokybė | Quality |
| contact.heading | Kontakta oss | Susisiekite su mumis | Contact us |
| contact.invitation | Tack för att du överväger att anlita mig! Jag ser fram emot möjligheten att arbeta med dig och hjälpa dig att skapa klarhet, stabilitet och struktur i företagets ekonomi. | Dėkoju, kad svarstote galimybę pasinaudoti mano apskaitos paslaugomis! Tikiuosi, kad turėsime galimybę bendradarbiauti ir kartu užtikrinti daugiau aiškumo, stabilumo bei tvarkos jūsų įmonės finansuose. | Thank you for considering my accounting services! I look forward to the opportunity to work with you and help bring clarity, stability and structure to your business finances. |
| contact.phoneLabel | Telefon | Telefonas | Phone |
| contact.emailLabel | E-post | El. paštas | Email |
| contact.addressLabel | Besöksadress | Adresas | Office address |
| footer.rights | Alla rättigheter förbehållna. | Visos teisės saugomos. | All rights reserved. |

### Shared fields

| Key | Value |
|---|---|
| company.name | Berifors Redovisning AB |
| founder.name | Birute Sofia Baniene |
| contact.phoneDisplay | 070 096 3393 |
| contact.phoneHref | tel:+46700963393 |
| contact.email | birute.sofia@beriforsredovisning.se |
| contact.emailHref | mailto:birute.sofia@beriforsredovisning.se |
| contact.addressLines | ["Låsfjädersgatan 11", "Hackefors", "589 41 Linköping"] |
| software.names | ["Visma Spcs", "Visma eEkonomi", "Pyramid", "Fortnox", "Excel"] |
| languages | sv: Svenska (SV); lt: Lietuvių (LT); en: English (EN) |

Derive footer slogan from the three values joined with “ · ”; use shared company name as logo alt (identical languages) and copyright company name. Use native language names for accessible language option labels regardless of active language. Use nav keys in footer and the shared names everywhere rather than duplicating content. No hidden debug labels or leftover pending note. If any additional interface text is truly necessary, add all three values to the canonical dictionary and document it.

## 10. Coding-agent execution sequence

1. Confirm current branch contains hero implementation; work on that branch or a follow-up branch based on it, not the empty main files. Do not merge automatically.
2. Add centralized data, markup for sections and language control with Swedish fallback; keep actual contact and anchors working without JS. Reuse existing CSS classes/variables where sensible.
3. Extend CSS and JS for remaining sections, locale switching and responsive behavior; no unrelated refactor. Verify existing hero composition remains recognizable; longer LT/EN strings may wrap naturally and grow vertically, never truncate or reduce to unreadable sizes.
4. Update README/status and produce `docs/LANDING_PAGE_IMPLEMENTATION_REPORT.md` including commit, files, tests, screenshots and deviations. Keep reference PDFs out of repo. Do not deploy or merge without owner review.

## 11. Acceptance checklist

- All six page areas exist in order; header/hero art and fonts unchanged; no fake placeholder links; all source-backed competencies, skills, systems and business contacts correctly displayed.
- Run a static local server (README command); no 404s, console errors, external font/CDN requests or unexpected dependencies. Works on subdirectory hosting. Check no missing/duplicate locale keys and no untranslated visitor-facing text or accessible labels; confirm Swedish fallback matches canonical copy. Test no JS with real section anchors and contact actions.
- Test first visit defaults to Swedish, all 3 switch directions, persistence after reload, valid/invalid language query, blocked storage, correct lang/title/description, active language state, open/closed menu accessible labels after switching, links and focus preserved. Verify Swedish ÅÄÖ and Lithuanian ĄČĘĖĮŠŲŪŽ plus lowercase; no missing font glyphs.
- At 320, 360, 390, 768, 1024, 1440 and 1672px widths test Swedish plus especially longest LT/EN copy; no horizontal overflow or overlapping nav, artwork or cards. Test 200% zoom, keyboard tab order, menu Escape/resize, reduced motion, link states, active language distinction beyond color, contrast, email wraps, mobile 44px controls. Confirm mobile controls are reachable without mouse/hover. Capture full-page desktop and mobile in all 3 languages (6 screenshots) plus mobile language menu.
- Check tel/mailto hrefs and all anchors; don't actually place a call or send email. Verify no contact form or booking promise. Review actual visual output against approved hero and global spec.
- Document unresolved client review: translations and Swedish editorial copy, exact service scope/labels (competencies are source-backed, not independent evidence of full service packages), final contacts, logo and hero art commercial publication rights. If portrait wanted, obtain separate approval. Note that “newly established” is client-supplied and will need future maintenance. Do not report unperformed tests as passed.

**Definition of done:** A complete, lightweight, mobile-friendly, visually consistent trilingual one-page website, all copy centralized, with functional navigation/contact and no unverified business claims. Owner reviews before release.
