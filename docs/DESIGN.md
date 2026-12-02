# Berifors Redovisning AB — Website design specification

**Version:** 1.1 · **Scope:** Static Swedish one-page website · **Status:** Design baseline, implementation not started

This is the project-level design reference for the approved landing page direction. The asset pack remains the source of exact asset files and reusable design tokens. This specification takes precedence over the asset preview for release scope: **no contact form in version 1**. The preview is a visual specimen, not a production template.

**Hero revision:** The user approved the new [hero mockup](references/hero-approved.png) incorporating the original client's illustration. Follow [HERO_IMPLEMENTATION.md](HERO_IMPLEMENTATION.md) for all header/hero-specific requirements. It supersedes the previous botanical sprig, compact hero artwork sizes, hero grid, header width/logo choice and desktop-to-mobile breakpoints. The global palette and other sections remain unchanged.

## 1. Brand direction

Warm Scandinavian minimalism combined with traditional elegance. The website should feel professional, calm, trustworthy and approachable, not like a generic blue corporate accounting template or an ornate café website.

Brand values: **Trygghet · Omtanke · Kvalitet** (security, care, quality). Keep the original illustration's warm palette and botanical personality, but express them with restrained decorative elements, readable typography, clear calls to action and generous whitespace. The user appeal is a design intention, not a measured result of usability testing.

- Use clean flat surfaces, restrained borders, natural tones and simple line icons.
- Avoid busy backgrounds, excessive floral ornaments, ornate script body text, heavy gradients, heavy shadows and seasonal styling.
- The original detailed illustration is supporting artwork only; do not use it as the primary navigation logo. Confirm commercial usage rights before publishing that illustration.
- Use Swedish for all visitor-facing copy and set the page language to Swedish.

## 2. Colour system

Use the exact existing CSS variables in [tokens.css](../berifors-assets/design/tokens.css) and [tokens.json](../berifors-assets/design/tokens.json). Do not invent new brand shades during implementation.

| Name | HEX | CSS token | Role |
|---|---|---|---|
| Dark Chocolate | `#442A1F` | `--brand-chocolate` | Primary logo, headings, main text, dark footer |
| Warm Ivory | `#FBF3E4` | `--brand-ivory` | Main page and hero background |
| Burnt Copper | `#A86134` | `--brand-copper` | Brand illustration, nonessential decorative details |
| Olive Gold | `#82702D` | `--brand-olive` | Botanical details and decorative accents |
| Autumn Rust | `#B83F20` | `--brand-rust` | Sparse ornamental accents |
| Soft Linen | `#E8D9C3` | `--brand-linen` | Alternate section backgrounds, subtle separators |
| Deep Copper | `#92502B` | `--brand-deep-copper` | Main CTA backgrounds, links on light surfaces, meaningful icons |
| Warm Taupe | `#6F5C50` | `--brand-taupe` | Supporting paragraphs, secondary text |
| Pure White | `#FFFFFF` | `--brand-white` | Navigation, service cards and clean surfaces |

### Functional colours

| State | HEX | CSS token |
|---|---|---|
| Primary hover | `#783E20` | `--brand-copper-hover` |
| Primary active | `#633218` | `--brand-copper-active` |
| Decorative border | `#B4A08D` | `--brand-border` |
| Success | `#42613A` | `--brand-success` |
| Error | `#A02E21` | `--brand-error` |
| Focus on light surfaces | `#92502B` | `--brand-focus` |
| Disabled background | `#E8D9C3` | `--brand-disabled-bg` |
| Disabled text | `#6F5C50` | `--brand-disabled-text` |

Success/error colours are reserved functional tokens, not a requirement to add a form or status system.

### Colour balance

Approximate visual distribution (guidance, not a pixel quota): ivory 50%, white 20%, chocolate 15%, linen 10%, deep copper 3%, olive 1%, rust 1%. Original burnt copper may appear within the small accent/illustration allocation. Keep light neutral surfaces dominant. Avoid using olive, rust and copper as competing action colours. Use semantic aliases such as `--color-page`, `--color-text`, `--color-action` and `--color-surface` rather than scattering hex values.

### Accessibility and contrast

The existing [contrast audit](../berifors-assets/design/contrast.md) records calculated colour-pair ratios. Key normal-text pairs:

| Foreground / background | Contrast | Decision |
|---|---:|---|
| Chocolate / ivory | 11.93:1 | Use |
| Chocolate / white | 13.15:1 | Use |
| Chocolate / linen | 9.48:1 | Use |
| White / deep copper | 6.17:1 | Primary CTA |
| Taupe / ivory | 5.73:1 | Supporting copy |
| Taupe / linen | 4.56:1 | Passes, prefer chocolate for important text |
| Deep copper / ivory | 5.59:1 | Link text |
| Deep copper / linen | 4.45:1 | Avoid for normal text; use chocolate or hover copper |
| Burnt copper / ivory | 4.30:1 | Decorative only for small text |
| Olive gold / ivory | 4.42:1 | Decorative only for small text |
| Subtle border / white | 2.51:1 | Not sufficient as sole visible control boundary |

Aim for WCAG AA: at least 4.5:1 for normal text, 3:1 for large text and relevant non-text controls. Ensure focus remains visible on each surface (ivory/white focus on chocolate). Do not rely on colour alone for meaning. These ratios are not a completed accessibility audit.

## 3. Typography

| Role | Family | Fallback | Weight |
|---|---|---|---|
| Hero and section headings | Playfair Display | Georgia, serif | 400; italic 400 for emphasis |
| Body, navigation, buttons, labels | Inter | system-ui, sans-serif | 400 body; 500–600 controls; 700 eyebrow |
| Footer slogan | Playfair Display / Georgia | Georgia, serif | 400 italic |
| Logo | Existing outlined SVG wordmark | None required | Fixed artwork |

The outlined logo uses a Liberation Serif italic drawing as an approximation of the original Georgia-style concept; it is not editable heading text. Do not recreate it using live text or substitute the original script wordmark for UI typography.

### Type scale

The specimen's heading scale is retained. The remaining sizes are proposed implementation defaults, designed to be adjusted if mobile testing requires it.

| Element | Size | Line height | Notes |
|---|---|---|---|
| H1 | `clamp(38px, 5.5vw, 72px)` | 1.15 | Chocolate; letter spacing -0.03em; italic entire second sentence for the revised hero |
| H2 | `clamp(28px, 4vw, 40px)` | 1.15 | Chocolate |
| H3 | 24px | 1.2 | Chocolate; service card title |
| Body | 16px | 1.55–1.65 | Taupe or chocolate |
| Hero description | 16–18px | 1.55 | Taupe |
| Navigation | 15–16px | 1.5 | Inter 500 |
| CTA | 14–16px | 1.4 | Inter 600, minimum 44px hit area |
| Eyebrow | 12px | 1.4 | Inter 700, uppercase, tracking 0.13em |
| Supporting small text | 13–14px | 1.5 | Taupe, not essential tiny copy |

Prefer rem-based equivalents for body and controls, allow text enlargement, and keep paragraphs around 55–75 characters wide where practical. Do not enforce hard line breaks on narrow screens if they cause overflow.

No font binaries are included. Before implementation, obtain appropriately licensed Playfair Display and Inter font files if using them; prefer local WOFF2 hosting, include license notices, use font-display: swap, and verify Swedish Å/Ä/Ö and å/ä/ö. Use the specified fallbacks until fonts are available. No external font service is required by this specification.

## 4. Layout and spacing

The earlier landing-page specimen is [preview.html](../berifors-assets/preview.html); the new approved hero is [hero-approved.png](references/hero-approved.png) and has its own [implementation brief](HERO_IMPLEMENTATION.md). Use a mobile-first responsive layout, generous breathing room and consistent alignment.

| Token / layout measure | Value |
|---|---|
| Spacing scale | 4, 8, 12, 16, 24, 32, 48, 64px |
| Design maximum content width | 1200px (token) |
| Landing page specimen container | 1120px maximum |
| Desktop page gutters | 24px each |
| Mobile page gutters | 16px each |
| Desktop navigation height | 84px minimum |
| Mobile navigation height | 68px minimum |
| Desktop logo height | 48–52px |
| Mobile logo height | 40px |
| Minimum control hit area | 44 × 44px |
| Button radius | 6px |
| Card radius | 10px |
| Desktop hero vertical padding | 78px top, 82px bottom |
| Mobile hero vertical padding | 46px |
| Desktop service section padding | 56px vertical |
| Mobile service section padding | 40px vertical |
| Desktop service card gap / padding | 20px / 24px |

Use 1120px for the remaining landing-page sections to match the specimen; 1200px is the reusable design token. The revised header/hero uses a separate maximum width of 1440px as specified in the hero brief. On smaller screens, content should shrink fluidly without horizontal scrolling.

### Responsive rules

- Header/hero: follow the dedicated brief (two columns at 1024px and above; stacked at 1023px and below; artwork full-width within responsive limits). Do not apply the old 190/340px artwork caps.
- Services: three equal service cards where readable; at 720px and below use a single column and compact spacing.
- At narrow tablet widths, stack elements sooner or use two service columns if labels become cramped; this is a proposed adaptation, not a mandatory extra breakpoint.
- Test at 320, 360, 390, 768, 1024 and 1440 CSS pixels; verify touch controls, text enlargement and no horizontal overflow.

## 5. Landing page structure

| Order | Section / anchor | Visual direction |
|---|---|---|
| 1 | Header / navigation | White surface, horizontal logo left, Tjänster, Om oss and Kontakta oss right |
| 2 | Hero / top | Ivory, eyebrow, expressive serif H1, short description, two CTA styles, recognisable client-derived floral/book WebP to the right (below text and CTAs on mobile) |
| 3 | Services / #services | Linen band, centered H2, three white cards, consistent icon tiles |
| 4 | About / #about | Ivory, short company introduction and values; optional heart flourish |
| 5 | Contact / #contact | Simple contact-information section, no form; use verified company details only |
| 6 | Footer | Chocolate background, ivory slogan and optional reversed logo |

The specimen contains a combined about/contact section with a non-functional form. For version 1, omit all form fields, submit controls and data handling. About/contact can be separate anchored blocks within the same visual section. The real contact information has not yet been provided. Do not invent an email address, telephone number, location, booking URL or social links; leave contact publication pending until details are supplied. Do not publish a dead or misleading booking CTA: “Boka ett möte” may point to verified contact information for arranging a meeting; if none is available, omit the booking/contact controls until supplied or use a truthful services link.

### Approved prototype copy

- Eyebrow: DIN PERSONLIGA REDOVISNINGSBYRÅ
- Hero heading: Trygg ekonomi. Mer tid för ditt företag.
- Hero description: Personlig redovisning med omtanke, engagemang och kvalitet.
- Navigation: Tjänster · Om oss · Kontakta oss
- Hero CTA labels: Boka ett möte · Våra tjänster
- Services heading: Vi hjälper dig med
- Service cards: Redovisning — Ordning och trygghet; Löner — En enklare vardag; Rådgivning — Stöd för ditt företag.
- About heading: Ekonomi med omtanke.
- Slogan: Trygghet · Omtanke · Kvalitet

The three service names and short phrases are prototype copy; verify actual service offerings and any additional descriptions before production. If service detail content is not present, omit “Läs mer” rather than linking to an unrelated section.

## 6. Components and states

### Header and mobile navigation

Use the existing primary wordmark SVG on white for the revised header; follow the hero brief for exact logo selection and proportions. Keep logo proportions and clear space (proposed minimum 12px around artwork). Suggested minimum horizontal logo width 150px; if needed use the wordmark variant. On mobile, use a real button with menu/close SVG, expanded state, accessible name and keyboard support. A simple vertically stacked menu below the header is the proposed default; close when a link is chosen or Escape is pressed. Keep navigation usable without JavaScript (e.g. visible fallback links). Do not add a separate route for each section.

### Buttons and links

Primary CTA: deep copper background, white text, 1px matching border; hover #783E20; active #633218. Secondary CTA: transparent on ivory, deep copper outline, chocolate text; hover linen with chocolate text. Text links: deep copper on white/ivory; chocolate or darker copper on linen. Underline inline links, and use visible hover/focus treatments for navigation. Use 6px corners, 10–12px vertical and 19–24px horizontal padding, at least 44px hit area. Icon-only controls have a real 44×44px target and an accessible name.

Focus: 2px visible outline, 3px offset on light surfaces; use a contrasting light outline on chocolate. Disabled styling is reserved for genuinely disabled controls, not placeholders for missing information. Use native HTML links for navigation and buttons for actions. The labeled and icon-button SVGs are visual references, not replacements for live controls.

### Service cards

White background on linen, 10px radius, 24px padding, 48×48px icon tile, 16px below icon, serif H3, short Inter description and optional real “Läs mer” link with 18px arrow. Keep cards visually equal in height within each desktop row without truncating content. Avoid making a static card look clickable. No heavy shadow or competing accent colours.

### Imagery and decorative details

Use the new standalone client-derived hero artwork WebP as the main decorative illustration; the older botanical sprig remains an optional secondary asset, not the hero. The heart flourish may support the about section. Use no more than one dominant decorative motif per section. Preserve the SVG viewBox and aspect ratio. Decorative images use empty alt text; logo link has an accessible company name. Use icons from a consistent set, typically 24px outlines or 48px tiles. Fixed copper external SVGs are suitable for img elements; currentColor assets inherit colour only when used inline. Never rely on a decorative icon as the only information.

### Motion

Proposed defaults: 150–200ms colour/background transitions for interactive states; no autoplay, parallax or continuous ornamental animation. Optional anchor smooth scrolling only when reduced motion is not requested; honour prefers-reduced-motion. No animation libraries are needed.

## 7. Asset mapping

All paths below are relative to the repository root. See the [complete inventory](../berifors-assets/design/asset-inventory.md) and [manifest](../berifors-assets/design/asset-manifest.json) for additional variants.

| Placement | Asset |
|---|---|
| Primary nav logo | `berifors-assets/assets/logos/logo-wordmark-primary.svg` |
| Compact nav | `berifors-assets/assets/logos/logo-wordmark-primary.svg` |
| Reversed logo | `berifors-assets/assets/logos/logo-horizontal-reversed.svg` |
| Single-colour logo | `berifors-assets/assets/logos/logo-horizontal-mono-dark.svg` |
| Brand monogram | `berifors-assets/assets/logos/monogram.svg` |
| Hero | `berifors-assets/assets/illustrations/hero-original-artwork.webp` |
| About ornament | `berifors-assets/assets/illustrations/heart-flourish.svg` |
| Accounting | `berifors-assets/assets/icons/tiles/accounting.svg` |
| Payroll | `berifors-assets/assets/icons/tiles/payroll.svg` |
| Advisory | `berifors-assets/assets/icons/tiles/advisory.svg` |
| Mobile menu / close | `berifors-assets/assets/icons/copper/menu.svg`, `close.svg` in same directory |
| Text link arrow | `berifors-assets/assets/icons/copper/arrow-right.svg` |
| Contact icons | `berifors-assets/assets/icons/copper/mail.svg`, `phone.svg`, `location.svg` in same directory |
| Browser tab | `berifors-assets/assets/favicon/favicon.svg`; ICO fallback |
| Social sharing | `berifors-assets/assets/social/og-cover.png` |
| Original reference | `berifors-assets/assets/reference/original-brand-illustration.jpg` |

Use SVG for logos, icons and vectors. PNG/ICO browser and social fallbacks and original JPG reference remain raster; do not convert them merely to label them vector. Final logo artwork is a proposed simplified concept awaiting company sign-off.

## 8. Implementation boundary and acceptance

Version 1 will be plain HTML, CSS and vanilla JavaScript, no framework, build tooling, contact form, backend, database, tracking or local storage required. Keep the current three source files empty until explicitly asked to implement. The asset gallery and ZIP are development/reference material and need not be served publicly with the production landing page. Future implementation should import/reuse existing tokens, use local relative asset paths and keep JS limited to necessary interactions.

Before release:
- Confirm logo choice, Swedish copy, real service offerings, contact details and publication rights.
- Confirm web fonts and license notices, or use approved fallbacks.
- Compare desktop/mobile UI against the specimen, respecting the no-form change.
- Verify navigation links, mobile menu, keyboard focus, contrast and reduced motion.
- Verify images, favicon, SVG aspect ratios, text wrapping and no layout overflow.
- Ensure no inactive/false CTA, form, broken link or invented business details.
- Test across desktop/mobile browsers; review with the company. No usability or production browser tests have been completed at this documentation milestone.

## 9. Reference hierarchy

1. [Hero implementation brief](HERO_IMPLEMENTATION.md) and [approved hero screenshot](references/hero-approved.png): latest header/hero design, specific responsive rules and acceptance criteria.
2. This document: version 1 scope, brand direction and general design decisions.
3. [CSS tokens](../berifors-assets/design/tokens.css) and [JSON tokens](../berifors-assets/design/tokens.json): exact reusable values.
4. [Asset pack README](../berifors-assets/README.md), [inventory](../berifors-assets/design/asset-inventory.md), [manifest](../berifors-assets/design/asset-manifest.json): available assets and usage rules.
5. [Preview](../berifors-assets/preview.html): visual reference, not production page; form and gallery excluded from the actual website.
6. [Contrast audit](../berifors-assets/design/contrast.md): colour pair calculations.

New detail choices in this document (type sizes beyond the specimen, mobile menu behaviour, motion duration, test viewport widths, separate contact anchor and logo clear space) are proposed design defaults rather than additional user approvals. Keep the core palette, prototype direction and explicit no-form/empty-files requirements unchanged.
