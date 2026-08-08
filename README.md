# KINETIQ — Private Performance Studio

A single-page, cinematic luxury performance-training website. Built with React 19, Tailwind CSS and craco (Create React App). Frontend-only — no backend, no database, no authentication.

## Prerequisites

- Node.js 18+ and Yarn 1.x

## Install dependencies

```bash
yarn install
```

## Run locally (development)

```bash
yarn start
```

Opens at http://localhost:3000

## Build for production

```bash
yarn build
```

Outputs an optimized static build to the `build/` directory.

## Deploy to Vercel

1. Import this repository in Vercel.
2. Use these settings (Vercel auto-detects them):
   - Framework preset: **Create React App**
   - Install command: `yarn install`
   - Build command: `yarn build`
   - Output directory: `build`
3. Deploy.

**Environment variables: none required.** The site runs fully static. (If a build ever fails on lint warnings under Vercel's `CI=true`, add an environment variable `CI=false` in the Vercel project settings.)

## Brand assets

All brand assets are committed inside `public/assets/`:

- `kinetiq-logo.png` — official transparent KINETIQ logo
- `kinetiq-hero.mp4` — full 23-second cinematic hero video (primary, H.264)
- `kinetiq-hero.webm` — identical 23-second sequence (VP9 fallback for browsers without H.264)
- `hero-poster.jpg` — static hero frame (mobile / poster)
- `discipline-*.jpg`, `overhead-lift.jpg`, `dumbbell-row.jpg`, `pair-training.jpg` — photography

Nothing needs to be added after cloning — the site is complete as committed.

## Project structure

```
public/assets/        brand + media assets (served at /assets/...)
src/components/kinetiq/  all page sections (Nav, Hero, Philosophy, Disciplines,
                         Studio, Process, Coaches, Access, Consultation, Footer, ...)
src/index.css         design system (brand tokens, glass, motion, reduced-motion)
craco.config.js       build configuration (webpack alias @ -> src)
```

## Placeholder content

Contact details (WhatsApp number, email, location, social handles) and coach profiles are intentional placeholders, marked with `PLACEHOLDER` comments in `src/components/kinetiq/links.js`, `Footer.jsx`, `Coaches.jsx` and `Consultation.jsx`. Replace with real business details before going live. The consultation form is front-end only (no data is transmitted).
