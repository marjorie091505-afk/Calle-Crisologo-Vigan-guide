# Vigan Field Guide

Phase 1 scaffold for a multi-page cultural heritage and tourism guide to Vigan City, Ilocos Sur. Built with Astro and Tailwind CSS v4, with the Vercel adapter configured.

## Routes

- `/` — destination hero, overview, and featured highlights
- `/landmarks/` — required heritage-site names
- `/festivals/` — required festival names
- `/visit/` — visitor-guide page shell

Reusable site chrome is in `src/layouts/` and `src/components/`. Theme colors and the dark theme tokens are in `src/styles/global.css`.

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

The catalog data, full visitor information, persistent dark-mode toggle, and GSAP motion are intentionally left for later phases.
