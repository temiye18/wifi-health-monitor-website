---
name: WiFi Health Monitor
description: A dark, instrument-calm landing page where the real app is the proof.
colors:
  canvas: "#08090c"
  surface: "#101217"
  subtle: "#171a21"
  line: "#22252e"
  line-strong: "#30343e"
  ink: "#f3f4f7"
  ink-2: "#c6cad3"
  ink-3: "#8c92a0"
  on-brand: "#ffffff"
  brand: "#5f57f2"
  brand-strong: "#6e67ff"
  brand-ink: "#a9a4ff"
  brand-soft: "#1b1a37"
  brand-line: "#35316f"
  health: "#34d399"
  health-ink: "#6ee7b7"
  health-soft: "#0f2a21"
  warn: "#fbbf24"
  warn-ink: "#fcd34d"
  warn-soft: "#2c2209"
typography:
  hero:
    fontFamily: "Mona Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 1.2rem + 6vw, 5.75rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.04em"
  display:
    fontFamily: "Mona Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 1.4rem + 2.8vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Mona Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 1.15rem + 0.6vw, 1.625rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Geist, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 0.98rem + 0.4vw, 1.25rem)"
    lineHeight: 1.6
  body:
    fontFamily: "Geist, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
  body-sm:
    fontFamily: "Geist, Segoe UI, system-ui, sans-serif"
    fontSize: "0.9375rem"
  micro:
    fontFamily: "Geist Mono, Cascadia Mono, monospace"
    fontSize: "0.6875rem"
  data:
    fontFamily: "Geist Mono, Cascadia Mono, monospace"
rounded:
  window: "0.875rem"
  card: "1.25rem"
  frame: "1.375rem"
  panel: "1.75rem"
  logo: "0.625rem"
  pill: "9999px"
spacing:
  gutter: "1rem"
  gutter-sm: "1.5rem"
  section-y: "6rem"
  section-y-lg: "8rem"
  container: "72rem"
components:
  button-brand:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.on-brand}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-brand-hover:
    backgroundColor: "{colors.brand-strong}"
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-outline-hover:
    backgroundColor: "{colors.subtle}"
  feature-tile:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "28px"
  app-window:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.frame}"
    padding: "6px"
  section-panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
    padding: "80px 20px"
---

# Design System: WiFi Health Monitor

## Overview

The page is a near-black instrument room. The canvas recedes, cool surfaces sit one step above it, and the only colour that stands out is a single solid indigo. The proof is the shipped app itself: real screenshots in quiet window frames, cropped to the detail that matters. Every surface is solid, and nothing glows.

**The Solid Indigo Rule.** Indigo is the only accent, and it is always a flat fill or a flat tint. Gradients are banned everywhere: text, logo, bars, panels, backgrounds and glows. The alerts marquee fades at its edges with a mask over the content, which adds no colour.

**The Mark.** The logo is a health-score ring around a WiFi signal: an open 270° gauge (a 30% opacity track, about 85% filled) surrounds a two-arc WiFi fan and dot, in white on a solid indigo rounded square (32-unit grid, rx 8). The component is `components/logo-mark.tsx` (token classes `fill-brand`, `stroke-on-brand`). The favicon files reuse the same geometry with literal hex: `app/icon.svg`, `app/apple-icon.png` (180 px, square corners because iOS rounds them) and `app/favicon.ico`. The ICO holds two frames: the 32 px mark, and a hand-tuned 16 px frame (ring, one WiFi arc and a dot, heavier strokes, no faint track) so the tab icon stays legible. Change all of them together.

**The Flat Hero Decision.** On 2026-10-16 the owner approved the shipped page as it stands. The hero has no light of any kind, not even colourless. Depth comes from the solid `.hero-stage` floor (full-bleed surface with hairline edges) under the hero window, which shows the real Analytics screen. Do not add a glow or top-light without asking the owner again.

**The Real Proof Rule.** Every product claim is backed by a real screenshot, either whole (AppWindow) or cropped (ScreenCrop). Never invent metrics, charts or testimonials.

## Colors

The system is dark-only (`color-scheme: dark`).

- **Primary: indigo.** Brand fills primary actions, text selection and the form accent colour, and brand-strong is its hover state. Brand-ink is the indigo for text and icon strokes on dark backgrounds, and it is also the focus-outline colour. Brand-soft and brand-line are the tinted fill and border for indigo-marked containers, such as the ring around the download panel.
- **Status: health and warn.** Green and amber appear only where the app's own readings use them (healthy versus degraded). Each has an ink tone for text and a soft tone for fills. Neither is ever used as decoration.
- **Neutral.** Canvas is the page background. Surface is used for every card, panel and window, and subtle for hover and inset states. Line is the default hairline ring, and line-strong is the emphasised ring. Text colour steps down from ink (headings) to ink-2 (supporting copy) to ink-3 (leads, captions and secondary text).

**The One-Step Rule.** Depth comes from moving from canvas to surface and adding a hairline ring. Never add a new hue for depth.

## Typography

Each of the three faces has one fixed job:

- **Mona Sans** sets h1 to h3, semibold with tight negative tracking and balanced line breaks. Its width axis is loaded (`axes: ['wdth']`), and only the hero-scale statements ("Stop guessing. Start knowing." and "Your data. Your machine. Period.") are set `font-stretch-semi-expanded` (112.5%). That wide cut is the page's typographic signature; every other heading stays at normal width.
- **Geist** sets all running text, with `text-wrap: pretty`.
- **Geist Mono** sets numbers, readings and data captions, with tabular figures.

The type ramp is fluid. Hero is used only for the h1, display for section h2s, and title for tile and card h3s. Lead sets section intros, followed by body and body-sm. Micro is for data captions only, never for a label above a heading.

**The Bare Heading Rule.** A section opens with its h2 and an optional lead (SectionHeading). Nothing sits above the heading.

## Layout

- **Container.** Content sits in a 72rem container with 1rem gutters, widening to 1.5rem from `sm`. The full-bleed privacy and download panels widen to 80rem and nest a 72rem grid inside.
- **Section spacing.** Sections have 6rem of vertical padding, rising to 8rem at `lg`.
- **Grids.** Grids are 12 columns at `lg`. The features bento uses 7/5 spans, 4/4/4 spans and one full-width row, and two-column narrative sections split roughly 5/7. Every grid collapses to a single column on mobile.
- **Anchors.** Anchor scrolling leaves room for the floating nav (6rem scroll padding, and an 88px anchor offset in Lenis).

## Elevation & Depth

Layers are flat and tonal, lifted by restrained shadows. Most shadows combine a faint white inset highlight on the top edge with a dark drop shadow. There are seven: card, card-hover (adds a deep, soft drop), float, window (a crisp 1px white top edge plus a deep drop, used on every AppWindow and ScreenCrop so the light screenshots sit in lit frames), button, button-brand and nav. All are black or faint white, never tinted. On hover, a tile rises 4px and switches to card-hover. Backdrop blur is used only on the scrolled nav and the mobile menu. "See it in action" is the one full-bleed tonal band (full-width surface with hairline top and bottom borders); every other section sits on the canvas.

## Shapes

Radii are soft and nest outward. A screenshot uses the window radius, its frame uses frame, and tiles and large panels use panel. Smaller cards use card. Action links and the nav bar are full pills. Borders are 1px rings in line, never heavy strokes.

## Components

- **ActionLink.** A 48px pill link in a brand or outline variant. It takes an optional leading Hugeicons icon and an optional trailing arrow that shifts 2px on hover. It scales to 98% when pressed.
- **SectionHeading.** An h2 in display with an optional lead in ink-3, either left-aligned or centred.
- **FeatureTile (bento).** A surface panel with a title, a tagline, a ticked list and, when one exists, a real screenshot crop. No icon chips; the heading carries the tile. Anatomy varies within a row: crop-first (`isVisualFirst`), list-then-crop, or a list-only hairline table. Never nest a bordered card inside a tile.
- **AppWindow.** A translucent surface frame around a real screenshot at 17:10, with a configurable focal anchor.
- **ScreenCrop.** A clipped region of a real screenshot that highlights a single detail.
- **Showcase scroller.** A sticky list of steps that switches a crossfading screenshot as the reader scrolls.
- **FAQ.** Native `details` elements that open with an animated block-size and opacity via `::details-content`.
- **Nav.** A floating pill that picks up the surface colour, the nav shadow and a blur once the page scrolls.

### Motion

- **Easing.** ease-out-expo drives almost everything; ease-in-out-soft is for symmetric moves.
- **Hero entrance.** The hero copy enters with the CSS rise-in animation (a fade, a 1rem rise and a clearing blur), staggered from 80ms to 520ms.
- **Scroll motion.** There is no blanket fade-in on sections; content is simply there. `.grow-on-view` (accuracy bars, setup line) is the only CSS scroll-driven animation. It runs only when `prefers-reduced-motion` is `no-preference` and the browser supports `animation-timeline`.
- **Scripted motion.** The Motion library handles the hero window tilt and the showcase crossfade, and Lenis provides smooth wheel scrolling.

**The Reduced Motion Rule.** Reduce motion in CSS, using `motion-safe:` and `motion-reduce:` classes and the media-gated `.grow-on-view`. Never branch rendered layout or content values on `useReducedMotion`. The hook may only soften animation parameters (the showcase falls back to a 0.2s fade) or turn off Lenis smooth wheel scrolling.

## Do's and Don'ts

- Do use solid indigo as the only accent. Don't use any gradient, glow or aurora.
- Do open each section with a bare h2. Don't put an eyebrow, kicker or label above a heading.
- Do prove claims with real screenshot crops. Don't use icon-tile grids as page structure, and don't invent data.
- Do keep green and amber for real status. Don't use them as decoration.
- Do set numbers in Geist Mono with tabular figures. Don't set display text in a system face.
