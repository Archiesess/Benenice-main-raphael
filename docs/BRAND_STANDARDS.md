# Benenice brand standards

Established December 3, 2026 from the client's supplied brand sheet and Hanzel's approval to prepare exact colors, font files, neutral surfaces and darker supporting shades. Implemented in the homepage, menu/cart, account popup and standalone forms, profile, and three admin screens. The shared foundation owns the active font faces and color tokens.

**For developers and AI agents:** start here and in [shared/brand-tokens.json](../shared/brand-tokens.json). The JSON owns the exact implementation values, typography roles, asset paths, artwork provenance and contrast pairings. Font downloads and SHA-256 fingerprints are recorded in [the font manifest](../shared/assets/fonts/manifest.json). Update the records together when a standard changes.

## Color authority and method

The supplied sheet names the fonts and shows yellow, pink and lavender without printed numeric color specifications. To establish reproducible web values, the flat colors below were sampled from fully opaque pixels in the existing original client artwork. They are exact values from those files, not a claim that the client supplied these hex numbers or that a screenshot was colorimetrically calibrated.

| Color | Exact value | Source | Intended use |
| --- | --- | --- | --- |
| Yellow | `#F8EDAD` | Flat wordmark's yellow fill | Primary action fills and small highlights |
| Pink | `#ED639D` | Original pink sparkle | Small accents and selected decorative details |
| Lavender | `#B494F9` | Original purple sparkle | Brand fields, hero/header backgrounds and supporting panels |
| Ink | `#2D2621` | Flat wordmark's dark outline | Main text, text on brand fills and strong outlines |

Original assets: [flat wordmark](<../Benenice Assets/Typography /Flat.png>), [pink sparkle](<../Benenice Assets/Sparkles/Pink.png>) and [purple sparkle](<../Benenice Assets/Sparkles/Purple.png>). Opaque pixel counts and source hashes are in the token file. Original wordmark gradients and mascot colors remain part of the supplied artwork; do not recolor or recreate those assets to force every pixel into this palette.

## Supporting colors

Neutral surfaces and darker supporting shades are approved for the web design. These are selected implementation colors rather than sampled client swatches.

| Token | Value | Intended use |
| --- | --- | --- |
| Paper | `#FFFAF1` | Warm page and form surfaces |
| White | `#FFFFFF` | Cards and clean reading surfaces |
| Lavender tint | `#F2ECFF` | Quiet supporting panels |
| Deep purple | `#45265F` | Links and focus on light/brand surfaces; inverse panels |
| Muted | `#62564F` | Supporting text on paper or white |
| Control border | `#75675F` | Visible interactive boundaries on paper or white |

Retain the existing semantic feedback colors with explicit text/icons: error `#A52C4A` on `#FFF0F2`, success `#2D6244` on `#EDF6EE`, and pending `#735322` on `#FFF1C4`. Pink decoration must not become the only error signal. Decorative separators may be lighter than control boundaries.

## Readable combinations

| Foreground | Background | Contrast ratio |
| --- | --- | --- |
| Ink | Yellow | 12.55:1 |
| Ink | Pink | 4.87:1 |
| Ink | Lavender | 6.06:1 |
| Ink | Paper | 14.32:1 |
| Muted | Paper | 6.82:1 |
| Deep purple | Lavender | 5.04:1 |
| White | Deep purple | 12.39:1 |
| Control border | Paper | 5.23:1 |

These are calculations for solid, fully opaque colors using WCAG sRGB relative luminance. Text pairings meet at least 4.5:1; essential non-text control boundaries need at least 3:1. The machine-readable record includes all 16 checked pairings and unrounded-threshold validation. This is palette verification, not a completed accessibility audit of the pages. See [W3C text contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

Avoid white text on lavender (2.46:1), yellow text on lavender (2.07:1), and white small text on pink (3.06:1). The lighter lavender cannot inherit the old cream-on-muted-purple text treatment. Check the actual foreground/background combination when changing headers, hero sections, forms, buttons, chart labels and dialog controls. Gradients, transparent patterns, photos and hover/focus states require rendered checks during implementation.

## Typography

| Role | Font and weight | Usage |
| --- | --- | --- |
| Display | Blue Winter, 400 | Short hero headlines, section titles and major dialog titles |
| Body | Poppins, 400 | Descriptions, help text and normal reading |
| Emphasis | Poppins, 500 | Supporting emphasis and short captions |
| Controls | Poppins, 600 | Navigation, buttons and form labels |
| Strong emphasis | Poppins, 700 | Prices, totals and selected headings |

Use Poppins for forms, food names, captions, numbers and admin tables. The new baseline has two families; former Playpen handwritten roles now use Poppins. Keep the supplied logo as artwork.

Blue Winter has one prepared regular face: avoid synthetic bold or italic. The active CSS uses `font-display: swap`, `font-synthesis: none`, `"Blue Winter", "Poppins", system-ui, sans-serif` for display and `"Poppins", system-ui, sans-serif` for reading. Keep text in HTML and use font-relative sizes, unitless line heights and content-driven control heights. Start body text at `1rem`/`1.6` and controls at a unitless `1.5`; verify wrapping at 320px and 200% text enlargement. Existing 800/900 price/stat declarations were normalized to 700 to use the prepared real faces.

### Prepared files

- [Blue Winter regular TTF](../shared/assets/fonts/blue-winter-regular.ttf), unchanged from the author's [DaFont download](https://www.dafont.com/blue-winter.font).
- Poppins WOFF2 files in [shared/assets/fonts/](../shared/assets/fonts/manifest.json), normal 400/500/600/700, each with Latin and Latin Extended subsets. The exact URLs and subset declarations are retained in [the original Google Fonts CSS response](../shared/assets/fonts/Poppins-google-fonts-source.css.txt).
- System fallback fonts handle characters outside the prepared font coverage. Check additional real-language content as it is introduced; the author's free Blue Winter listing notes limited multilingual coverage.
- These files are local project assets, not OS-installed fonts. Application pages load them through the shared foundation. Blue Winter is the original TTF; Poppins is already compressed WOFF2. No package/build dependency was added.

### License and user decision

Poppins uses the [SIL Open Font License 1.1](../shared/assets/fonts/Poppins-OFL.txt), which permits embedding and commercial use. Keep its copyright/license with redistributed fonts. [Official source](https://raw.githubusercontent.com/google/fonts/main/ofl/poppins/OFL.txt).

Blue Winter's bundled [More Info.txt](../shared/assets/fonts/Blue-Winter-More-Info.txt) and [author listing](https://www.dafont.com/blue-winter.font) state free personal/commercial use. The original [Read Me.pdf](../shared/assets/fonts/Blue-Winter-Read-Me.pdf) is preserved. Explicit self-hosted web-embedding permission has not been independently confirmed; no new author permission was obtained. **Hanzel explicitly instructed proceeding on December 3, 2026.** This records that project decision without changing the author's terms or describing the license as verified for web embedding.

## Implemented rollout

1. Integrated the local font faces and semantic colors into `shared/styles/foundation.css`; foregrounds were paired with backgrounds rather than blindly replacing existing tokens.
2. Applied the baseline to the homepage first: Blue Winter titles, Poppins reading/controls, lavender brand fields, yellow primary actions and restrained pink accents.
3. Carried the same roles into menu/cart, login/sign-up/profile, then admin screens. Preserve responsive composition, mascots, food rotation, keyboard navigation and existing behavior.
4. Verification covers affected consumer flows, empty/error/pending states, keyboard focus, forced colors, actual font loading, narrow widths and enlarged text. Results and limits are in [the brand review](../shared/BRAND_REVIEW.md).

This is an approved adaptation of the supplied brand sheet, not a fresh Figma comparison. Backend authentication, email delivery, order/payment rules, persistence and integrations are outside this work.

## Preparation verification

Verified December 3, 2026: all 13 downloaded asset/provenance files match their recorded sizes and SHA-256 hashes; all nine font files return HTTP 200 locally and decode through Chrome's FontFace API. Poppins has four normal weights with two subsets each; Blue Winter has one regular face. The local check needs no external font-service request. All 16 recorded solid-color pairings pass their stated thresholds before rounding. Documentation paths and whitespace were checked.

The preparation above preceded implementation. The rollout changes active frontend styles and HTML font/cache references; the Reports chart color reads the approved deep-purple token. No backend file or business-rule implementation was changed. Rendered checks and remaining limitations are recorded in the brand review. Modern Web Guidance `color` informed explicit contrast pairings and semantic labels; its default dark-mode recommendation is outside this approved light-theme preparation. No skill installation or pins were changed.
