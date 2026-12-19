# Omnikon 2.0 — Design System

## 1. Color Tokens (`/src/styles/tokens.css`)
- **Canvas**: `#0A0A0A`
- **Elevated Surface**: `#111111` / `#141414`
- **Subtle Border**: `rgba(255, 255, 255, 0.08)` (hover: `rgba(255, 255, 255, 0.18)`)
- **Primary Text**: `#FAFAFA`
- **Secondary Text**: `#A1A1A1`
- **Primary Accent**: `#DC2626` (hover `#B91C1C`), used for primary CTAs, active indicators, and focus rings.

## 2. Typography
- **Sans (`Inter`)**: Headings and body copy (16–18px base, 1.6 line-height, tight tracking on display headings).
- **Mono (`JetBrains Mono`)**: Labels, navigation items, tags, and code snippets.

## 3. Core Components
- **Button**:
  - Primary: Solid `#DC2626` background, `#FAFAFA` text, `6px` radius, `14px`–`24px` padding, visible focus ring.
  - Secondary: Transparent with `1px solid rgba(255,255,255,0.15)` border, subtle `rgba(255,255,255,0.05)` hover.
- **Card**: `#111111` surface, `1px solid rgba(255,255,255,0.08)`, `12px` radius, subtle hover border-brighten, no heavy drop shadows.
- **Navigation**: Sticky `64px` bar with scroll-activated backdrop blur and sliding/highlighted active link.
- **Accordion (FAQ)**: Native `<details>`/`<summary>` with `+` rotation indicator.

## 4. Motion Principles
- Transform & opacity only; zero layout-shifting animations.
- All animations disabled or simplified under `@media (prefers-reduced-motion: reduce)`.
- Hero headline reveal (`250ms`), single scroll-reveal (`300ms`, `12px` rise, once), proof-strip count-up once.
