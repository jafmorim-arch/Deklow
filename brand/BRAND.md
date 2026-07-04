# DEKLOW — Brand Identity

Minimalist, editorial identity for a B2B software studio. Precision over decoration.

## Concept

The mark is a rounded-square monogram built from the letter **D**, with a single
diagonal corner cut in electric blue. The cut is the brand's one recurring motif —
a quiet break in an otherwise perfect geometric form, reading as forward motion /
ascent without resorting to literal rocket or arrow iconography. It repeats,
unchanged, across the icon, the wordmark, the favicon, and stationery — one idea,
used consistently, rather than several competing ones.

## Color

| Role | Name | Hex |
|---|---|---|
| Base (dark) | Deep Navy | `#0B0F19` |
| Base (light) | Warm Off-White | `#F6F5F1` |
| Neutral | Pure White | `#FFFFFF` |
| Accent | Electric Blue | `#2E5EFF` |

The accent is used in one place per composition — the corner cut — never as a
background fill or a secondary text color. No gradients, no tints, no drop shadows
on the mark itself.

## Typography

Geometric grotesk, bold weights, tight tracking: **Inter** (700/800) is used
throughout this concept as a production-available stand-in for a licensed
geometric sans such as Söhne or General Sans. Wordmark is set in all-caps with
negative letter-spacing (~‑1px at logo scale). For final production artwork,
convert the wordmark to outlines so it renders identically regardless of
installed fonts.

## Assets

```
assets/logo/
  icon.svg                    monogram — navy badge, for light backgrounds
  icon-dark-bg-inverted.svg   monogram — off-white badge, for dark backgrounds
  wordmark-light.svg          full lockup, for white/light backgrounds
  wordmark-dark.svg           full lockup, for navy/dark backgrounds
  favicon.svg                 simplified monogram tuned for 16–32px
brand/
  showcase.html               visual reference: lockups, icon, business card, favicon
  BRAND.md                    this file
```

## Usage

- Minimum clear space around the mark: half the badge's width, on all sides.
- Do not recolor the corner cut — it is always `#2E5EFF`.
- Do not place the navy badge on navy, or the off-white badge on light backgrounds —
  use the inverted variant so the badge always has contrast against its surface.
- Do not stretch, rotate, or add effects (gradients, bevels, shadows) to the mark.
- On dark UI surfaces, prefer the off-white wordmark; reserve the blue accent for
  the corner cut only, not for body text or UI chrome, so it stays distinctive.
