---
name: Craftopia
colors:
  surface: '#fff8f5'
  surface-dim: '#e1d8d4'
  surface-bright: '#fff8f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fbf2ed'
  surface-container: '#f5ece7'
  surface-container-high: '#efe6e2'
  surface-container-highest: '#e9e1dc'
  on-surface: '#1e1b18'
  on-surface-variant: '#55433e'
  inverse-surface: '#34302c'
  inverse-on-surface: '#f8efea'
  outline: '#88726c'
  outline-variant: '#dbc1ba'
  surface-tint: '#97472e'
  primary: '#94452c'
  on-primary: '#ffffff'
  primary-container: '#b35c41'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb59f'
  secondary: '#526254'
  on-secondary: '#ffffff'
  secondary-container: '#d2e4d2'
  on-secondary-container: '#566758'
  tertiary: '#6d5754'
  on-tertiary: '#ffffff'
  tertiary-container: '#876f6c'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbd0'
  primary-fixed-dim: '#ffb59f'
  on-primary-fixed: '#3a0a00'
  on-primary-fixed-variant: '#793019'
  secondary-fixed: '#d5e7d5'
  secondary-fixed-dim: '#b9cbb9'
  on-secondary-fixed: '#101f13'
  on-secondary-fixed-variant: '#3b4b3d'
  tertiary-fixed: '#fadcd8'
  tertiary-fixed-dim: '#ddc0bc'
  on-tertiary-fixed: '#271715'
  on-tertiary-fixed-variant: '#56423f'
  background: '#fff8f5'
  on-background: '#1e1b18'
  surface-variant: '#e9e1dc'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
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
  title-lg:
    fontFamily: DM Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  title-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-md:
    fontFamily: DM Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.03em
  label-sm:
    fontFamily: DM Sans
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system embodies a tactile, artisanal, and warm aesthetic tailored for makers, hobbyists, and creative learners. The target audience consists of DIY enthusiasts, independent craft shoppers, and workshop attendees seeking inspiration and hands-on creative fulfillment. The interface should evoke the feeling of a sunlit studio—calm, inviting, and thoughtfully curated.

The visual language blends **Minimalism** with **Tactile** warmth. Generous whitespace and unhurried layouts allow handmade products, step-by-step tutorials, and workshop photography to breathe, while soft rounded corners, subtle diffused shadows, and earthy tones create a welcoming, physical-feeling digital space.

## Colors

The palette is rooted in natural, earthy pigments that feel grounded and organic.

- **Backgrounds & Surfaces:** The primary canvas uses a warm cream (`#FAF6F0`), while secondary surfaces, cards, and sidebars use a soft beige (`#F3ECE1`) to create gentle tonal separation without harsh borders.
- **Primary (`#C86D51`):** Terracotta orange serves as the primary action color for main CTAs, active states, and key highlights.
- **Secondary (`#7A8B7B`):** Sage green is used for secondary actions, category badges, and subtle nature-inspired accents.
- **Tertiary (`#F4D6D2`):** Soft pastel pink provides delicate highlights for promotional tags, workshop spots, and gentle hover states.
- **Neutral (`#2D2926`):** Deep brown-charcoal is used for primary typography and high-contrast icons, offering a softer, warmer alternative to pure black.

## Typography

The typographic hierarchy pairs expressive editorial serif headings (**Playfair Display**) with a clean, low-contrast geometric sans-serif (**DM Sans**) for body copy and UI labels. This contrast balances artisanal storytelling with effortless scannability for tutorials, material lists, and product details.

- **Headlines:** Use Playfair Display for hero titles, section headers, and editorial callouts. On mobile viewports, scale down `display-lg` and `headline-lg` to their mobile counterparts to preserve comfortable reading margins.
- **Body & UI:** Use DM Sans for all body copy, navigation, buttons, and metadata. Keep line lengths between 60–75 characters for tutorial steps and product descriptions.

## Layout & Spacing

The layout uses a **12-column fluid grid** with generous whitespace to give craft photography and editorial content room to breathe.

- **Desktop (1024px+):** 12 columns with `24px` (`1.5rem`) gutters and a maximum content width of `1280px`, centered with generous outer margins. Product grids typically use 3 or 4 columns.
- **Tablet (768px–1023px):** 8 columns with `24px` gutters and `24px` outer margins. Product grids reflow to 2 or 3 columns.
- **Mobile (<768px):** 4 columns with `16px` (`1rem`) gutters and `20px` outer margins. Cards stack in a single column or 2-column compact grid.

Maintain consistent vertical rhythm between major page sections using multiples of `space-xl` (`2.5rem` / `40px`).

## Elevation & Depth

Depth is conveyed through **tonal layers** and **soft, ambient shadows** rather than heavy borders.

- **Tonal Layering:** Place beige (`#F3ECE1`) cards and containers directly on the warm cream (`#FAF6F0`) background for subtle, natural separation.
- **Ambient Shadows:** Interactive cards, modals, and floating elements use extra-diffused, low-opacity shadows tinted with the warm charcoal neutral (`rgba(45, 41, 38, 0.06)` to `0.10`), with a large blur radius (`16px–24px`) and minimal vertical offset (`4px–8px`).
- **Hover States:** On hover, product and tutorial cards gently lift (`translateY(-2px)`) with a slightly deeper ambient shadow, creating a tactile, responsive feel.

## Shapes

The shape language is **Rounded** (`roundedness: 2`), softening every digital edge to mirror handmade, organic forms.

- **Standard Elements (`0.5rem` / `8px`):** Used for input fields, small buttons, and inner thumbnails.
- **Large Containers (`1rem` / `16px`):** Used for product cards, tutorial cards, and modal dialogs (`rounded-lg`).
- **Pills & Badges (`9999px`):** Used for category chips, difficulty tags, and primary pill buttons when appropriate.

## Components

- **Buttons:** Primary buttons use the terracotta accent (`#C86D51`) with cream text (`#FAF6F0`), `0.5rem` radius, and a subtle darkened hover state. Secondary buttons use a sage green (`#7A8B7B`) outline or soft beige (`#F3ECE1`) fill with deep charcoal text.
- **Product & Tutorial Cards:** Built on `#F3ECE1` or `#FFFFFF` surfaces with a `16px` (`1rem`) border radius and soft ambient shadow. Include a 4:3 or 1:1 image container with `12px` inner padding or full-bleed top corners, followed by clear Playfair Display titles, DM Sans metadata (price, duration, or skill level), and a subtle hover lift.
- **Chips & Tags:** Pill-shaped (`9999px`) badges using soft pastel pink (`#F4D6D2`) for highlights ("New", "Workshop") or sage green (`#7A8B7B` at 15% opacity) for craft categories ("Pottery", "Embroidery").
- **Input Fields:** Clean `#FFFFFF` or `#FAF6F0` backgrounds with `1px` low-contrast warm borders (`rgba(45, 41, 38, 0.15)`), `0.5rem` radius, and a terracotta focus ring.
- **Checkboxes & Radio Buttons:** Custom-styled with `0.25rem` radius for checkboxes and full circles for radios, filling with terracotta (`#C86D51`) when selected.
- **Lists:** Material lists and tutorial steps use generous vertical spacing (`space-md`), subtle dividers, and clear numbered or icon-led markers.