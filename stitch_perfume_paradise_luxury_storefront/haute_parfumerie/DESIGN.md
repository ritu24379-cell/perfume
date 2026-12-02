---
name: Haute Parfumerie
colors:
  surface: '#fcf9f4'
  surface-dim: '#dcdad5'
  surface-bright: '#fcf9f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3ee'
  surface-container: '#f0ede9'
  surface-container-high: '#ebe8e3'
  surface-container-highest: '#e5e2dd'
  on-surface: '#1c1c19'
  on-surface-variant: '#4f4440'
  inverse-surface: '#31302d'
  inverse-on-surface: '#f3f0eb'
  outline: '#817470'
  outline-variant: '#d3c3be'
  surface-tint: '#72594e'
  primary: '#050100'
  on-primary: '#ffffff'
  primary-container: '#2a1810'
  on-primary-container: '#9b7e73'
  inverse-primary: '#e1c0b3'
  secondary: '#775a19'
  on-secondary: '#ffffff'
  secondary-container: '#fed488'
  on-secondary-container: '#785a1a'
  tertiary: '#040200'
  on-tertiary: '#ffffff'
  tertiary-container: '#241b12'
  on-tertiary-container: '#918275'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#fedbce'
  primary-fixed-dim: '#e1c0b3'
  on-primary-fixed: '#29170f'
  on-primary-fixed-variant: '#594238'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e9c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4201'
  tertiary-fixed: '#f1dfd0'
  tertiary-fixed-dim: '#d4c4b5'
  on-tertiary-fixed: '#231a11'
  on-tertiary-fixed-variant: '#504539'
  background: '#fcf9f4'
  on-background: '#1c1c19'
  surface-variant: '#e5e2dd'
typography:
  headline-xl:
    fontFamily: Playfair Display
    fontSize: 56px
    fontWeight: '400'
    lineHeight: 64px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '400'
    lineHeight: 44px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '400'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '400'
    lineHeight: 36px
    letterSpacing: 0em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '500'
    lineHeight: 36px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 22px
    fontWeight: '500'
    lineHeight: 30px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.08em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 10px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.12em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 4rem
  margin-tablet: 2rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.75rem
  space-xl: 3rem
---

## Brand & Style

This design system expresses an opulent yet restrained haute-parfumerie sensibility. Rooted in artisanal craftsmanship, sensory indulgence, and modern luxury, the aesthetic balances editorial poise with tactile digital warmth. 

The visual design combines warm minimalism with subtle classical decadence: generous negative space, immaculate typographic hierarchies, frosted glass surfaces, and hairline antique gold accents. Interfaces must evoke the quiet intimacy of an exclusive Parisian atelier rather than a transactional digital storefront. Every interaction feels deliberate, cushioned, and weightless, prioritizing olfactory storytelling, ingredient provenance, and sensory discovery.

## Colors

The palette is anchored by the sensory warmth of natural perfume architecture: deep aromatic woods, aged parchment, and liquid amber.

- **Primary (`#2A1810`)**: Deep Chocolate Brown serves as the primary anchor for maximum editorial contrast on typography, key icons, and high-emphasis boundaries.
- **Secondary (`#C5A059`)**: Antique Champagne Gold delivers focused warmth on luxury accents, rating indicators, active states, and refined hairlines.
- **Tertiary (`#D8C7B8`)**: Sand / Warm Beige provides delicate tonal stepping between base surfaces, secondary outlines, and subtle container shading.
- **Neutral (`#FAF7F2`)**: Warm Alabaster forms the foundation of all canvases, avoiding clinical pure whites in favor of an organic, creamy tactile backdrop.
- **Surface Elevation (`#F5EFEB`, `#FFFFFF`)**: Used selectively for container layering and frosted glass modal overlays.
- **Text Secondary (`#4A3E39`)**: Muted Warm Charcoal balances contrast across secondary descriptions, metadata, and breadcrumbs without introducing cold greys.

## Typography

Typography establishes tension between high-fashion romance and architectural precision:

- **Display & Headlines**: Set in `Playfair Display` with delicate stroke weight contrast. Headings emphasize olfactory notes, fragrance titles, and editorial narratives. All uppercase usages in headlines are forbidden; natural title casing preserves calligraphic authenticity.
- **Body & Micro-Copy**: Set in `Plus Jakarta Sans` for maximum legibility in product attributes, pricing, ingredient summaries, and body copy.
- **Labels & Overlines**: Rendered in tracked-out, capitalized `Plus Jakarta Sans` (`letter-spacing: 0.08em` to `0.12em`) to introduce architectural structure across badges, section indicators, filter titles, and micro-navigation.

## Layout & Spacing

The layout employs a responsive 12-column grid on desktop and tablet, shifting to a 4-column structure on mobile devices. 

- **Desktop (1024px+)**: Max-width capped at 1440px with generous `margin` (4rem / 64px) and 1.5rem gutters to maintain an airy, catalogue-like presence.
- **Tablet (768px - 1023px)**: Margins collapse to 2rem; product cards reflow into 2 or 3 columns.
- **Mobile (320px - 767px)**: Margins adapt to 1.25rem. Interfaces transition from horizontal split screens into vertical stacks, supplemented by persistent bottom utilities.
- **Vertical Rhythm**: Generous spacing (`space-xl` and above) separates editorial storytelling sections, ensuring fragrance imagery has space to breathe. Compact spacing (`space-xs` to `space-md`) remains restricted to functional component clusters such as price badges, form controls, and note taxonomies.

## Elevation & Depth

Visual hierarchy rejects high-contrast harsh drops in favor of soft ambient illumination and luminous glassmorphism:

- **Surface Layering**: The primary foundation rests on Warm Alabaster (`#FAF7F2`). Elevated containers utilize Cream (`#F5EFEB`) or frosted pure white translucent layers (`rgba(255, 255, 255, 0.85)` with a 16px blur) to simulate frosted perfume flacons.
- **Subtle Hairlines**: Outlines rely on Antique Champagne Gold at low opacity (`rgba(197, 160, 89, 0.35)`) or muted sand (`#E8DFD8`), creating razor-sharp separation without visual weight.
- **Ambient Diffusion Shadows**: When surfaces float (drawers, modal sheets, hover states), elevation uses an ultra-diffused, warm-tinted shadow: `0 20px 40px -15px rgba(42, 24, 16, 0.07), 0 1px 3px 0 rgba(42, 24, 16, 0.04)`.

## Shapes

The design system maintains an architectural, tailored shape language:

- **Base Radius (`0.25rem` / 4px)**: Primary structural elements—including cards, input frames, modal boxes, and dropdown menus—adhere to crisp, soft corners that reinforce refined, high-end packaging.
- **Specialized Pill Shapes**: Expressly reserved for olfactory fragrance note badges (Top, Heart, Base), category filter capsules, and floating micro-actions (e.g., sticky mobile triggers). This intentional contrast between architectural boxes and organic pills reflects the juxtaposition of sharp flacon glass with soft organic elixirs.

## Components

### Buttons & Interactive Controls
- **Primary Action**: Solid Deep Chocolate Brown (`#2A1810`) fill with crisp Ivory (`#FFFFFF`) text, subtle 0.25rem radius, and uppercase tracked typography (`label-lg`). Hover produces a soft transition to an Antique Champagne Gold border and luminous depth.
- **Secondary Action**: Transparent background with a 1px Antique Champagne Gold hairline border (`#C5A059`) and Deep Chocolate Brown text.
- **Quick-Add & Icon Triggers**: Floating circular or pill-shaped frosted controls (`rgba(255, 255, 255, 0.9)` with backdrop blur) embedded within media containers, visible on hover or persistent on touch devices.

### Fragrance Note Chips & Badges
- Pill-shaped tags (`border-radius: 9999px`) styled according to olfactory hierarchy:
  - **Top Notes**: Pale sand background (`#F5EFEB`) with muted charcoal label (`label-sm`).
  - **Heart Notes**: Frosted gold tint (`rgba(197, 160, 89, 0.12)`) with deep amber-gold text.
  - **Base Notes**: Deep chocolate tint with ivory text for high-potency aromatic grounding.

### Product Display Cards
- Minimalist framed cards using an aspect ratio of 3:4 for bottle photography.
- Transparent or subtle Warm Alabaster container with a 1px soft sand border.
- Hover behavior: smooth 1.03x image zoom with a 400ms cubic-bezier transition, revealing sensory pyramid previews and a secondary quick-select size toggle.

### Input Fields & Filter Controls
- Understated inputs: 1px border in `#D8C7B8`, transitioning on focus to `#C5A059` with zero glow rings. Background set to pure white or alabaster.
- Checkboxes & Radio controls: Custom geometric rings with antique gold dot selection, avoiding default browser primitives.

### Navigation & Drawers
- **Desktop Header**: Minimalist centered logotype, hairline bottom border, and sticky frosted glass blur effect (`backdrop-filter: blur(12px)`).
- **Mobile Bottom Bar**: Persistent bottom utility bar (Home, Explore, Olfactory Quiz, Bag) encapsulated in a floating frosted pill with warm amber active indicators.
- **Filter & Search Drawers**: Smooth off-canvas sheets gliding from screen edges over a warm, tinted backdrop veil (`rgba(42, 24, 16, 0.4)`).