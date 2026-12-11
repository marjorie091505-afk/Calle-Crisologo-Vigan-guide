# Vigan Field Guide

Multi-page cultural heritage and tourism guide to Vigan City, Ilocos Sur. Built with Astro and Tailwind CSS v4, with the Vercel adapter configured.

## Routes

- `/` — destination hero, overview, and featured highlights
- `/landmarks/` — landmark directory
- `/festivals/` — festival and cultural celebration guide
- `/visit/` — visitor tips and contact form

Landmark and festival content is stored in `src/data/`. Shared page, section, and card components are in `src/components/`. The dark-mode preference is saved in browser `localStorage`.

Landmark photos and the Binatbatan festival photo are stored in `public/images/`; the Raniag Twilight Festival photo loads from Wikimedia Commons. Photo credits and license links are shown when applicable.

The contact form opens an email draft addressed to `c20245680.gonzaga@csav.edu.ph`. Visitors need an email app configured and must review and send the draft themselves.

GSAP powers the homepage intro, inner-page heading and scroll-triggered content reveals, and the scroll-progress bar. Entrance and reveal animations respect the `prefers-reduced-motion` setting.

## Run locally

From the workspace root, use:

```powershell
npm run check
npm run dev
```

Or enter the app folder first:

```powershell
Set-Location .\vigan-guide
npm install
npm run check
npm run dev
```

Use `npm run build` to verify the Vercel production build.

Node.js 22.23.4 or newer is required.

## Deployment

The Astro Vercel adapter is configured in `astro.config.mjs`. Connect the project to a Vercel account and deploy from the `vigan-guide` project directory when ready.

Festival dates, opening hours, and visitor arrangements can change; confirm current details with local sources before traveling.
