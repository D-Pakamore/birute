# Contrast audit

Calculated with WCAG relative luminance from exact hex values; 4.5:1 normal text, 3:1 large text and relevant non-text controls. This does not constitute a full accessibility audit.

| Foreground | Background | Ratio | Normal text |
|---|---|---:|---|
| chocolate | ivory | 11.93:1 | Pass |
| chocolate | white | 13.15:1 | Pass |
| chocolate | linen | 9.48:1 | Pass |
| white | deep-copper | 6.17:1 | Pass |
| white | copper-hover | 8.37:1 | Pass |
| white | copper-active | 10.50:1 | Pass |
| taupe | ivory | 5.73:1 | Pass |
| taupe | white | 6.32:1 | Pass |
| taupe | linen | 4.56:1 | Pass |
| deep-copper | ivory | 5.59:1 | Pass |
| copper | ivory | 4.30:1 | Fail |
| olive | ivory | 4.42:1 | Fail |
| rust | ivory | 5.05:1 | Pass |
| border | white | 2.51:1 | Fail |
| deep-copper | white | 6.17:1 | Pass |
| success | white | 6.99:1 | Pass |
| error | white | 7.22:1 | Pass |

Use deep copper rather than original copper for small interactive text on ivory. Use olive for decorative imagery. Use deep copper for visible form control outlines (not the subtle border token alone). Preserve labels, keyboard focus, and non-color state cues.
