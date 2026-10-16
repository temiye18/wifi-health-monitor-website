# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page marketing/landing site for **WiFi Health Monitor**, a separate open-source Windows desktop app (repo: `github.com/temiye18/wifi-health-monitor`). This repo has no backend, API routes, or tests: it is purely a static Next.js page.

## Writing style for replies (strict)

Write every reply to the owner in ASD-STE100 Simplified Technical English (STE).

- Write one instruction in each sentence.
- Keep procedural sentences at 20 words or fewer. Keep descriptive sentences at 25 words or fewer.
- Use the imperative for instructions, for example "Open the page."
- Use the active voice. Use the simple present, simple past or simple future tense.
- Do not use "-ing" forms as nouns or adjectives.
- Use one word for one meaning. Use the same word each time.
- Use articles ("the", "a").
- Number the steps in a procedure. Put a WARNING, CAUTION or NOTE before the step it applies to.
- Do not use slang, idioms or long noun clusters.

This rule applies to chat replies. It does not apply to code or to marketing copy on the page.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000 (owner-managed, see below)
npm run build   # production build (also the main type-check)
npm run lint    # ESLint 9 flat config (eslint-config-next)
```

There is no test suite. Use npm (the repo has `package-lock.json`).

## Dev server (owner-managed)

- **Never start, restart or kill the dev server yourself.** The owner runs `npm run dev` manually on `http://localhost:3000`.
- Before any browser verification or screenshot run, check that it is up (`curl -s -o /dev/null -w "%{http_code}" http://localhost:3000`). If it does not respond, stop and ask the owner to start it.
- `npm run build` is fine to run alongside it. Headless Chrome for screenshots is fine too, as long as you close only the instances you launched.

## Golden rules (strict)

1. **No comments in code.** No `//`, no `/* */`, no JSDoc, no TODO. Names document the code. If a line needs a comment, rename or extract until it does not.
2. **One component per file.** Each `.tsx` exports exactly one React component as its default export.
3. **Single Responsibility Principle.** One reason to change per file/function. If describing it needs "and", split it.
4. **No `useEffect` abuse.** Derive in render, react in event handlers, reset with `key`, init at module scope. `useEffect` is only for syncing an external system (scroll listeners, Lenis, timers, media queries), always with correct deps and cleanup.
5. **Server Components by default.** Add `'use client'` only when the file needs state, effects, browser APIs or motion. Keep client islands small: a static section renders on the server and wraps only its animated parts in a client component.
6. **No deprecated APIs.** Check editor/TS deprecation hints and library docs before adopting an API. If only a deprecated route exists, redesign the approach.
7. **Tokens, never literals.** Colors, fonts, radii, shadows and easing live as Tailwind v4 `@theme` tokens in `app/globals.css`. Components use the token utilities, never arbitrary hex/px values.
8. **Content is data.** Copy lists (features, FAQ, steps, links, release info) live in `constants/`, not inline in components.

## Naming

- Files/folders `kebab-case` (`hero-section.tsx`, `i-feature.ts`).
- Components `PascalCase` default export. Hooks `useCamelCase`.
- Interfaces `I<Name>` in `interfaces/i-<name>.ts`, one per file, default-exported. Component-local props stay beside the component as `interface <Name>Props`.
- Type aliases/unions in `types/`. Prefer string-literal unions over `enum`.
- Constants `UPPER_CASE`. Booleans `is/has/can/should`.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript strict · Tailwind CSS v4 (CSS-first `@theme`, no `tailwind.config`) · Path alias `@/*` maps to the repo root.

- **Motion:** `motion/react` (Motion, not `framer-motion`) + Lenis smooth scroll + CSS keyframes in `globals.css`. Always give a `prefers-reduced-motion` path. Reveals enhance an already-visible default: content must be readable with JS disabled.
- **Icons:** Hugeicons only (`@hugeicons/react` + `@hugeicons/core-free-icons`), `currentColor`. No `lucide-react`, no emoji as icons, no mixed icon sets.

## Architecture

- `app/` holds routes only: `layout.tsx` (fonts via `next/font`, all SEO metadata, the `SmoothScroll` Lenis provider), `page.tsx` (composes the sections in order), `globals.css` (all design tokens).
- `components/` holds UI, one component per file. Sections are server components; only motion, scroll and state pieces are client islands (`site-nav`, `hero-product`, `showcase-scroller`, `health-visual`, `smooth-scroll`).
- `constants/` holds every piece of page copy, link and release fact. `interfaces/`, `types/`, `hooks/` and `utils/` hold what their names say.
- **One `index.ts` barrel per top-level folder** (`components`, `constants`, `hooks`, `interfaces`, `types`, `utils`). Barrels re-export directly from source files, with no `export *`. Nested folders have no barrel. Cross-folder imports go through the barrel; same-folder imports go direct to the file.
- Section `id`s are the anchor targets for the nav links (`constants/navigation.ts`).
- **`utils/cn.ts` extends `tailwind-merge` with the custom token names** (`text-hero`, `text-display`, `shadow-card`, `rounded-panel` and so on). When you add a custom `--text-*`, `--shadow-*` or `--radius-*` token, register it there too. If you do not, `cn()` drops the size when a colour class sits beside it.

## Releases / download links

Downloads point to GitHub Releases (`LINKS.release` in `constants/links.ts`), not to a file in `public/`. The release has both a `.zip` and a single `.exe`. The version and release date live in `RELEASE` in `constants/release.ts`. Update both constants when a new app version ships. Do not state a download size on the page (owner decision).

App screenshots (`overview.png`, `analytics*.png`, `prediction_*.png`, `speedtest.png`) live in `public/`.

## Design (non-negotiable)

**`/impeccable` is the design authority. Invoke the `impeccable` skill before ANY UI work**: new sections, components, restyles, motion, layout, copy or review. Do not hand-roll UI decisions. `DESIGN.md` is the source of truth for the visual, motion and interaction DNA; read it every time. `PRODUCT.md` holds product truth; `LANDINGPAGE.md` in the sibling `WiFiHealthMonitor` repo is the owner's content brief.

- **Owner preference:** a conventional, premium, DARK product page at the level of Linear, Stripe/Vercel, Apple and Raycast. No gradients of any kind (aurora, glows, gradient fills). No themed or neo-brutal worlds (one was built and rejected).
- **Type:** Mona Sans (display, `font-display`), Geist (body), Geist Mono (data). **Colour:** near-black `canvas`, dark `surface` panels with hairline `line` borders, solid indigo `brand` (fills) and `brand-ink` (accent text), green `health` and amber `warn` for status only. Proof is real screenshot crops (`ScreenCrop`), never HTML re-creations of app widgets.
- **Motion:** CSS `rise-in` for the hero entrance, CSS scroll-driven `.grow-on-view` (no blanket fade-in on sections), Motion for the hero tilt, the showcase crossfade and the nav. Never branch rendered values on `useReducedMotion()` (it causes hydration mismatches); use `motion-reduce:` classes instead.

- **This must never look AI-generated.** The hardest ban: **no pill-with-a-border-and-a-blinking/pulsing-dot "LIVE/status" badge, in any form.** Also banned: emoji as UI icons, gradient text, default glassmorphism, side-stripe borders, identical card grids, per-section uppercase eyebrows, `01/02/03` scaffolding, the hero-metric template, cream/beige page backgrounds and neon-gamer clichés.

## Definition of done

Builds and lints clean · no comments · one component per file · SRP intact · no new `useEffect` unless it syncs an external system · shared interfaces/types in their folders with barrel exports · colors/spacing/type from tokens, never literals · reduced-motion path present · Hugeicons only.
