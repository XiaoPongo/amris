# Amri's — Luxury Fashion House Website

A personal luxury brand experience for **Amri's** — the creative identity of Amritha — celebrating handpicked heirloom textiles transformed into one-of-a-kind creations.

Built with **Next.js 16**, **TypeScript**, **Tailwind CSS 4**, and **Framer Motion**.

## Brand Architecture

```
Amri's
│
├── House of Drupati Vasthra    — Luxury handcrafted customized sarees
│
└── House of Crochet            — Contemporary handcrafted crochet wear (Coming Soon)
```

## Contact

- **Email**: amris.by.amritha@gmail.com
- **Phone / WhatsApp**: +91 70283 33525
- **Instagram**: [@drupati_vasthra](https://www.instagram.com/drupati_vasthra?igsh=MWw1czlxbjMwNnRsYg==)

## Saree Types (House of Drupati Vasthra)

1. **Kanchipuram Silk** — Tamil Nadu
2. **Banarasi** — Varanasi
3. **Pochampally** — Telangana
4. **Kasavu** — Kerala
5. **Pure Cotton** — Handloom
6. **Chikankari** — Lucknow

## Design Language

Extracted directly from the official Amri's and Drupati Vasthra logos:

- **Background**: Deep emerald green (`#0F2E22`) with a subtle woven silk texture
- **Gold**: Antique gold accents (`#B8860B` → `#D4AF37` → `#F0E68C` gradient)
- **Text**: Warm ivory (`#F5F0E6`)
- **Typography**: Cormorant Garamond (serif headings) + Inter (sans body)
- **Decorative motifs**: Cotton blooms, paisley, lotus ornaments, woven borders, tassels, mandala rings
- **Official logos**: Used verbatim — `/public/logo-amris.svg` (wordmark) and `/public/logo-amri-monogram.svg` (ornate "A" monogram)

## Features

- **Cinematic loading screen** — golden thread weaving a circular loom
- **Custom luxury cursor** — antique gold ring + center dot, with floral bloom on links and golden halo on images
- **Slow, silk-like animations** — fade reveals, parallax, headline animations, page transitions
- **Three views** with state-based SPA routing (works in the preview environment AND with static export):
  - `Home` — hero, "Who is Amri's?", "What We Believe", "The Houses of Amri's", footer
  - `Drupathi Vastra` — hero, illustrated 5-step timeline, 9 saree types, 8 customization techniques, 7 promises, CTA
  - `Crochet` — minimal Coming Soon with large image
- **Woven silk texture** background using layered CSS gradients
- **Decorative SVG library** — cotton blooms, paisley motifs, woven borders, gold floral dividers, lotus ornaments, monograms
- **Editorial photography** — 15 AI-generated luxury images for hero, atelier portrait, saree types, and customization
- **Fully responsive** — mobile-first with sticky footer
- **Accessible** — semantic HTML, ARIA labels, keyboard navigation
- **SEO-optimized** — proper meta tags, OpenGraph, Twitter cards

## File Structure

```
src/
├── app/
│   ├── globals.css          # Luxury design system
│   ├── layout.tsx           # Root layout with fonts
│   └── page.tsx             # Single-page app shell with view switching
├── components/
│   ├── luxury/
│   │   ├── CustomCursor.tsx     # Gold ring + dot cursor
│   │   ├── LoadingScreen.tsx    # Weaving thread loader
│   │   ├── LuxuryImage.tsx      # Image with gradient fallback
│   │   ├── Ornaments.tsx        # SVG decorative library
│   │   └── Reveal.tsx           # Framer Motion reveal helpers
│   └── site/
│       ├── Header.tsx           # Sticky header with mobile menu
│       └── Footer.tsx           # Woven border footer
├── store/
│   └── navigation.ts        # Zustand view state
└── views/
    ├── HomeView.tsx
    ├── DrupathiVastraView.tsx
    └── CrochetView.tsx
```

## Deploying to GitHub Pages (Static Export)

This website is **fully static** and ready for GitHub Pages hosting.

### Step 1 — Switch Next.js to static export mode

In `next.config.ts`, change:

```ts
output: "standalone",
```

to:

```ts
output: "export",
```

### Step 2 — Build the static site

```bash
bun run build
```

This will generate a `out/` directory containing the entire static site.

### Step 3 — Configure GitHub Pages

1. Push the repository to GitHub.
2. Go to **Settings → Pages**.
3. Set **Source** to `GitHub Actions` (recommended) or `Deploy from a branch: main / root`.

### Step 4 — (Optional) Add a GitHub Actions workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
      - run: bun install
      - run: bun run build
        env:
          NEXT_OUTPUT: export
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./out

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

> If hosting at a sub-path (e.g. `username.github.io/amris`), also set `basePath: "/amris"` in `next.config.ts`.

## Regenerating Images

All editorial images live in `public/images/`. To regenerate them:

```bash
bun run scripts/generate-images.js
```

This uses the `z-ai-web-dev-sdk` image generation API and writes 15 luxury editorial images. Already-generated images are skipped.

## Brand Philosophy

> *Every piece begins with a journey, is shaped by hand, and exists only once.*

The website celebrates heritage while feeling unmistakably modern. Every page communicates rarity, craftsmanship, heritage, elegance, personalization, slow luxury, and authenticity.
