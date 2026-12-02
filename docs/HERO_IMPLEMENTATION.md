# Hero and navigation — implementation brief

**Version:** 1.0 · **Status:** Approved desktop visual direction; implementation pending · **Scope:** Header/navigation and hero only

## 1. Visual reference and priority

![Approved Berifors desktop hero mockup](references/hero-approved.png)

[Open the approved full-resolution PNG](references/hero-approved.png) (1672 × 941 pixels).

This is the newly approved design. It replaces the simplified botanical-sprig hero in the older asset preview. Preserve the wider [design system](DESIGN.md), its colour tokens and the static one-page constraints. Where the old preview or general design specification differs on header/hero composition, typography emphasis, width, breakpoints, logo selection or illustration, follow this brief.

The screenshot is a visual reference only; **never use the complete screenshot as a page background, HTML substitute, image map or flattened hero.** Reconstruct the navigation, copy and controls as live, responsive HTML and CSS.

The purpose of the new hero is to visibly honour the client's original artwork while maintaining a clear, modern accounting-company website.

## 2. Scope for the coding agent

Implement the header and hero in the existing `index.html`, `css/style.css`, `js/main.js` files when assigned implementation. Keep the website Swedish, static, mobile-first and framework-free. Do not add a contact form, input fields, backend, database, tracking, cookies, external UI library or build system. Do not implement the other landing-page sections during this hero-only milestone unless assigned separately. Keep the original ZIP and previous artwork variants.

### Required local assets

Paths below are relative to the repository root.

| Purpose | File |
|---|---|
| Approved screenshot (documentation only) | `docs/references/hero-approved.png` |
| **Live hero illustration** | `berifors-assets/assets/illustrations/hero-original-artwork.webp` |
| Client's unmodified original source | `berifors-assets/assets/reference/original-brand-illustration.jpg` |
| Header logo | `berifors-assets/assets/logos/logo-wordmark-primary.svg` |
| Mobile menu | `berifors-assets/assets/icons/copper/menu.svg` |
| Mobile close | `berifors-assets/assets/icons/copper/close.svg` |
| Design tokens | `berifors-assets/design/tokens.css` |
| Browser favicon | `berifors-assets/assets/favicon/favicon.svg` |

The supplied standalone hero WebP was extracted from the approved screenshot, removing the surrounding website interface by cropping and feathering the edges. Dimensions: 835 × 740; transparent outer edge; approximately 144 KB. The book, quill, ink bottle, two large white flowers, olive/rust leaves, steaming coffee cup and lower flourish remain recognisable. No embedded company name, headline or buttons remain in the art. Use this file directly; do not generate a replacement, use the old sprig, or use the full original ornate poster in the hero. The standalone artwork is raster, not an SVG; retain WebP for the detailed illustration and SVG for logos/icons. Confirm publication rights for the source artwork before launch.

[Preview the separate hero artwork](../berifors-assets/assets/illustrations/hero-original-artwork.webp).

The existing outlined wordmark is the closest available SVG approximation to the typographic logo shown in the approved mockup. Its precise letterforms and small decorative rules differ from the rendered mockup. Use it now rather than cropping a raster logo or adding an unrelated symbol. If an exact script wordmark is required later, commission/approve a separate vector-logo refinement. This milestone does not redesign the logo.

## 3. Desktop composition

The reference shows a full-width white header above a warm ivory hero, a two-column split, generous whitespace, dark expressive serif typography and copper calls to action. The artwork occupies approximately the right half and is large enough to be a focal point, not a small icon. It must not compete with legibility or overlap copy.

### Header

- White background `#FFFFFF`, full width. Use a subtle 1px linen separator or very soft shadow, not a thick border.
- Align header and hero content to the same horizontal grid. Use the existing wordmark SVG on the left, right-aligned nav links and contact CTA.
- At wide desktop sizes, start with 84–96px header height, 32–64px responsive horizontal gutters and a maximum content width of 1440px for header/hero. Other sections retain their original 1120/1200px design widths.
- Wordmark rendered approximately 170–205px wide (preserve intrinsic proportions); centered vertically; 12px clear space. Logo links to the real page top.
- Desktop nav: Tjänster, Om oss, then a filled Kontakta oss CTA. Inter 15–16px weight 500–600. Use 24–40px gaps between items. Contact CTA has at least 48px height, 22–26px horizontal padding.
- Keep header in normal document flow for this milestone. Do not introduce a fixed/sticky header, floating menu or additional logo lockup.

### Hero

- Full-width warm ivory background `#FBF3E4`. No visible image rectangle, card, border, pattern or extra stock image. The art already has a feathered perimeter; keep the page background continuous.
- Main grid: maximum 1440px, centered; use roughly 49% text / 51% image, with 24–40px gap. For CSS use flexible columns with min-width: 0 rather than percentages that overflow with a gap. The text is left aligned, vertically centered against the artwork.
- Desktop starting values: 64–80px vertical padding; responsive 32–64px horizontal gutters; image occupies available width, up to 680px, height auto, centered in its column. Avoid forcing 100vh. Let content height and image proportions determine hero height.
- Preserve the generous left/right breathing room shown in the mockup. The artwork should not be cropped, stretched, used as a background behind text, or squeezed into the old 340px artwork limit.
- At the reference's wide proportions the headline reads as two principal lines. On ordinary desktop widths allow the italic phrase to wrap into two lines if needed; readability and zero overlap are more important than exact screenshot line breaks.
- The eyebrow may have a short horizontal linen rule to its right on desktop, as in the mockup. Treat it as decoration; hide the rule when space is limited.

### Exact Swedish copy and hierarchy

| Element | Text |
|---|---|
| Eyebrow | DIN PERSONLIGA REDOVISNINGSBYRÅ |
| H1 regular | Trygg ekonomi. |
| H1 italic | Mer tid för ditt företag. |
| Description | Personlig redovisning med omtanke, engagemang och kvalitet. |
| Primary hero CTA | Boka ett möte |
| Secondary hero CTA | Våra tjänster |
| Desktop navigation | Tjänster · Om oss · Kontakta oss |

Use a single H1 with the first sentence regular and **the entire second sentence italic**, not merely the last two words. Use real semantic emphasis; do not rasterise the headline. Keep Swedish punctuation and diacritics exactly as listed.

### Type and space

Use the existing design tokens and local fonts. The visual mockup is a generated reference, not a guarantee of exact font metrics. The following CSS-oriented sizes are starting values; the required visual hierarchy and responsive fit take priority.

| Element | Desktop starting size / style | Mobile starting size / style |
|---|---|---|
| Eyebrow | 13–14px, Inter 700, 0.13em tracking, deep copper | 11–12px, same weight; wrap naturally |
| H1 | fluid clamp(42px, 4.7vw, 72px), Playfair Display 400, line-height 1.12–1.18, tracking -0.02em | fluid clamp(32px, 8.5vw, 42px), line-height 1.15 |
| Italic H1 phrase | Playfair Display italic 400, same size and chocolate colour | same; permit natural wrapping |
| Description | 18–22px, Inter 400, line-height 1.5–1.6, warm taupe or chocolate | 16–17px, line-height 1.55 |
| CTA labels | 16px, Inter 600 | 15–16px, Inter 600 |

Use approximately 20–28px between eyebrow and heading, 24–28px between heading and description, and 28–36px between description and CTA row. Keep paragraph width roughly 36–45 characters on desktop; don't force the screenshot's line breaks. Use accessible rem equivalents where appropriate.

Obtain licensed Playfair Display regular/italic and Inter regular/medium/semibold/bold WOFF2 fonts if they are available to the agent, prefer local hosting and include licenses; `font-display: swap`. Existing tokens define Georgia and system-ui fallbacks. If actual font files are unavailable, explicitly report use of fallbacks; do not claim a pixel-identical match. Verify Swedish glyphs. Do not invent file paths for fonts that are not present.

## 4. Colour and buttons

Use the exact existing [tokens.css](../berifors-assets/design/tokens.css), not eyedropped colours from the generated screenshot.

| Role | Value |
|---|---|
| Header surface | #FFFFFF |
| Hero surface | #FBF3E4 |
| Logo and H1 | #442A1F |
| Supporting paragraph | #6F5C50 (or #442A1F for closer reference emphasis) |
| Eyebrow / secondary CTA text | #92502B |
| Primary background / secondary border | #92502B |
| Primary label | #FFFFFF |
| Primary hover / active | #783E20 / #633218 |
| Secondary hover background | #E8D9C3; switch text to #442A1F |
| Focus on light surface | #92502B |

Both hero CTAs are visually substantial, with 48–56px height, 24–30px horizontal padding, 6–8px corner radius and 16–20px gap. The filled button is slightly wider than the outline button as a consequence of its label and padding, not a fixed width. Use 1–2px borders and equal control heights. The outlined button retains deep copper text on ivory (5.59:1); on linen hover use chocolate instead (deep copper/linen is only 4.45:1). Primary white/deep copper is 6.17:1.

Use native anchor elements for actual navigation, native buttons for actions and an accessible name on the menu toggle. Focus-visible: 2px outline with 3px offset; 150–200ms colour transitions; respect reduced motion. No animation beyond subtle interaction feedback. Never use labeled SVG button references as live buttons; use live text and CSS. Do not add CTAs that are not in the reference.

### CTA destinations and no-form constraint

The final one-page nav will link to `#services`, `#about`, `#contact`; “Våra tjänster” leads to services and “Boka ett möte” leads to verified contact information for arranging a meeting. No contact details are yet supplied. Do not invent booking flows, contact information, placeholder email addresses or URLs. A hero-only local visual preview may show the approved labels with explicit non-interactive preview treatment (disabled controls or plain text, no fake href="#", no misleading click handlers). Record pending destinations in the agent report. When real sections/verified contact details are available, wire the labels to working destinations before publishing. Do not create empty sections simply to satisfy anchors.

## 5. Responsive design specification

The reference is desktop only. The mobile/tablet layouts below are proposed responsive adaptations of that approved design, not additional client-approved screenshots.

| Viewport | Header | Hero layout and artwork |
|---|---|---|
| ≥ 1280px | Full desktop nav, 84–96px height, wordmark 170–205px | Two columns; content max 1440px, image max 680px; 64–80px vertical padding |
| 1024–1279px | Full nav if it fits; otherwise compact nav at the stated breakpoint or earlier if required | Two columns, 24px gap/gutters, smaller fluid H1 and art; preserve separation |
| 768–1023px | Compact wordmark + menu toggle | One-column hero; text then artwork, art centered max 540px; 24–32px gutters |
| ≤ 767px | White compact header, 64–68px min height; wordmark approx 130–155px; 44px menu toggle | One column, 16–20px gutters, 36–44px top padding, 24–32px gap before art; artwork width 100%, max 420px, height auto |

At 1023px and below, hide the full navigation only once the JS-enhanced menu is available; without JS show accessible links (e.g. a wrapped vertical row). Use a simple menu disclosure below the header in normal flow, with white surface and the same labels; not a full-screen drawer. Menu button uses `aria-expanded`, `aria-controls`, visible focus, and appropriate Swedish accessible labels “Öppna meny” / “Stäng meny”. Close on Escape and after a working link is selected; return focus to toggle on Escape. Reset stale open state when viewport returns to desktop. Do not trap focus in a non-modal menu.

### Mobile order and behaviour

1. Compact header with wordmark and menu toggle.
2. Eyebrow (can wrap to two lines).
3. Regular H1 sentence, then italic sentence wrapping naturally.
4. Short description.
5. Primary CTA then secondary CTA.
6. The complete recognisable floral/book artwork, centered.

Text remains left-aligned to match the brand direction. Use side-by-side CTAs only where both fit with their padding and at least 12px gap. Below approximately 420px, or whenever text would wrap awkwardly, stack the CTAs vertically with full available width and at least 12px gap. Keep each label on one line where possible, but never overflow. The artwork must remain visible on phones; do not hide it, replace it with a sprig, crop the coffee cup or overlap the headline to force all content above the fold. Vertical scrolling is expected. No horizontal scrolling at 320px. Reserve image aspect ratio via width/height attributes (835/740) and responsive CSS; do not lazy-load this above-the-fold hero asset. No fixed pixel screenshot positioning.

## 6. Implementation structure and accessibility

- Use semantic header/nav, main, hero section and a single H1. Use `lang="sv"`, viewport metadata, a descriptive page title and a skip link to main content.
- Use project CSS variables; avoid new colours or duplicate token files. Keep styles in `css/style.css` and JS interactions in `js/main.js` (defer load). Relative paths must work under a subdirectory as well as root hosting. No inline screenshot-based interface.
- Mark the decorative art with empty alt text; logo link must have an accessible company name. Use decorative menu icon alt="" and label the button itself.
- The illustration must not steal focus or contain any live controls. Use the provided WebP, preserve proportions, no excessive filters, no background overlays that alter its identity.
- Verify contrast, keyboard focus, readable font sizes, reduced motion and that content can reflow with enlarged text. Keep minimum 44 × 44px hit areas.
- Do not use absolute-positioned copy, fixed min-widths, full-screen overflow hiding, CSS zoom, or image scaling to mask layout problems. Keep headings and controls on top of a clean solid background, not over the artwork.
- Reference screenshot stays in docs, not part of live website markup or production asset downloads. The original source image and old SVG variants remain in the repository as references; do not load them into the hero alongside the new WebP.

## 7. Acceptance criteria and handoff

The coding agent must test and report the following, using actual browser rendering:

- At 1440×900 and 1672×941: clear white nav; typography left; visually dominant artwork right; reference copy, hierarchy, colours and balanced whitespace. Compare side-by-side with the approved PNG. Generated typography and exact pixel boundaries need not match if the intended design is preserved.
- At 1024×768: no collisions between text/image or nav items; either appropriate desktop layout or compact nav where needed.
- At 768×1024, 390×844, 360×800, 320×568: compact nav, natural wrapping, correct mobile order, complete recognizable artwork, legible controls, no horizontal overflow.
- Keyboard: menu toggle accessible; Escape closes; no hidden focusable navigation; focus visible; no broken or misleading CTA behaviour.
- At 200% zoom/enlarged text: layout reflows without clipping; no fixed-height text containers.
- Verify local asset loading, image dimensions, font fallback behaviour and no console errors. Verify all interaction targets and explicitly report pending sections/contact links.
- No form/backend/database; no unrelated redesign; no hardcoded screenshot; no unexpected external dependencies.
- Deliver screenshots for desktop and mobile, and a short implementation report with changed files, tests performed, deviations, font availability, and outstanding blockers. Record actual test results, not assumed passes.

**Definition of done:** the header and hero look recognisably like the approved reference on desktop, preserve the client's artwork, and adapt coherently on phones/tablets. The user must review before extending the rest of the landing page. This is not permission to deploy incomplete navigation or unverified business details.
