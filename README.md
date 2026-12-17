# Haroon Badshah — Portfolio (Next.js)

Merged portfolio converted from the single-file build
(`~/workspace/portfolio-merged/index.html`) to Next.js. Content, copy and
design preserved exactly. **Not deployed** — haroonbuilds.com is untouched
until Badshah approves.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4 (via `@tailwindcss/postcss`); the original design CSS is
  carried over 1:1 in `app/globals.css` with brand tokens in `@theme`
- Montserrat via `next/font/google`
- Images in `public/` served through `next/image`

## Run

```bash
npm install
npm run dev     # http://localhost:3000
```

## Build / production

```bash
npm run build
npm run start
```

## Structure

- `app/layout.tsx` — root layout, Montserrat, SEO/OG metadata
- `app/page.tsx` — page composition
- `app/globals.css` — Tailwind + preserved design CSS
- `app/icon.svg` — HB favicon
- `components/` — Nav, Hero, Marquee, About, Projects, Journey, Skills,
  Axon, Watch, Contact, Footer, Reveal (scroll-reveal), SectionHead
- `data/portfolio.ts` — all real data (projects, stats, timeline, skills,
  capabilities, videos, links), typed
- `public/haroon-hero.jpg`, `public/haroon-portrait.jpg` — extracted photos

Data sources and verification notes: see
`~/workspace/portfolio-merged/DATA_SOURCES.md`.
