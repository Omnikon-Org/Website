# Omnikon 2.0 — Phase 0 Baseline Audit

- **Branch**: `omnikon-2-0-redesign`
- **Build Command**: `npm run build` (`node generate-env.js && vite build`, Vite v8.2.0)
- **Build Time**: 567 ms (330 modules transformed)

---

## 1. Bundle Sizes (`dist/assets/`)

- **Total JS**: **212.62 KB** across 26 files (217,726 bytes)
  - Largest chunks:
    - `hero-animation-*.js`: 117.53 KB (45.93 KB gzip) — GSAP + ScrollTrigger
    - `main-*.js`: 73.43 KB (26.22 KB gzip) — `hackathon-window.js` + `motion`
    - `interactivity-*.js`: 10.90 KB (4.04 KB gzip)
    - `particles-*.js`: 3.49 KB (1.40 KB gzip)
    - `leaderboard-*.js`: 3.47 KB (1.32 KB gzip)
    - `r-*.js`: 2.53 KB (1.27 KB gzip)
    - `common-styles-*.js`: 1.97 KB (0.89 KB gzip)
    - `db-*.js`: 1.53 KB (0.74 KB gzip)
- **Total CSS**: **89.25 KB** across 5 files (91,396 bytes)
  - `tailwind-*.css`: 63.03 KB (11.05 KB gzip)
  - `common-styles-*.css`: 11.04 KB (2.72 KB gzip)
  - `r-*.css`: 10.55 KB (3.08 KB gzip)
  - `hero-animation-*.css`: 4.27 KB (1.30 KB gzip)
  - `main-*.css`: 2.48 KB (0.92 KB gzip)

---

## 2. Images Over 100 KB

| File | Size | Notes |
| --- | --- | --- |
| `public/QuizArenaLogo.png` | 2.3 MB (2,423.48 KB in `dist/assets/`) | Unoptimized PNG; convert to WebP/AVIF + explicit dimensions |
| `public/LogoIssueSwipeLight.png` | 2.3 MB (2,393.44 KB in `dist/assets/`) | Unoptimized PNG; convert to WebP/AVIF + explicit dimensions |
| `public/favicon_io/android-chrome-512x512.png` | 125 KB | Manifest icon |

---

## 3. Fonts Loaded (All External CDN)

Loaded via `<link>` from `fonts.googleapis.com` / `fonts.gstatic.com` (not self-hosted or subset):
- **Inter** (`400;600;700`)
- **JetBrains Mono** (`400;500;700` on main pages; `400;500` on secondary/blog pages)
- **Material Symbols Outlined** (`wght,FILL@100..700,0..1`)

---

## 4. Lighthouse Scores (Local `vite preview` on `http://localhost:4174`)

Measured with `lighthouse` CLI against headless Chrome (`--headless=new --no-sandbox`).

| Page | Mode | Perf | A11y | Best Practices | SEO | FCP | LCP | TBT | CLS | Speed Index |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `index.html` | Mobile | **64** | **93** | **100** | **92** | 2.4 s | 2.4 s | 2,870 ms | 0 | 4.2 s |
| `index.html` | Desktop | **100** | **96** | **100** | **92** | 0.7 s | 0.7 s | 0 ms | 0.002 | 0.7 s |
| `contact.html` | Mobile | **95** | **100** | **96** | **100** | 1.6 s | 2.8 s | 0 ms | 0 | 1.6 s |
| `contact.html` | Desktop | **98** | **100** | **96** | **100** | 0.7 s | 1.1 s | 0 ms | 0 | 0.7 s |
| `projects.html` | Mobile | **96** | **96** | **100** | **100** | 1.7 s | 2.7 s | 0 ms | 0 | 1.7 s |
| `projects.html` | Desktop | **78** | **100** | **100** | **100** | 0.6 s | 0.6 s | 0 ms | **0.577** | 0.6 s |

### Key Baseline Observations
- **`index.html` (Mobile)**: Performance is **64** with **2,870 ms TBT** caused by main-thread JS work (GSAP animations, particles canvas, and DOM initialization on throttled mobile CPU).
- **`projects.html` (Desktop)**: Performance is **78** due to **0.577 CLS** when client-side `github_summary.json` populates the projects list after initial render.
- **`index.html` SEO (92)**: Canonical points to non-www `https://omnikonhub.com/`, missing `og:image` / `twitter:image`, and obsolete `meta keywords`.
