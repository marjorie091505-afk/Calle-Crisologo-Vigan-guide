# Vigan Field Guide

Multi-page cultural heritage and tourism guide to Vigan City, Ilocos Sur. Built with Astro and Tailwind CSS v4, with the Vercel adapter configured.

## Routes

- `/` — destination hero, overview, and featured highlights
- `/landmarks/` — landmark directory
- `/festivals/` — festival and cultural celebration guide
- `/visit/` — visitor tips and contact form

Landmark and festival content is stored in `src/data/`. Shared page, section, and card components are in `src/components/`. The dark-mode preference is saved in browser `localStorage`.

Landmark photos and the Binatbatan festival photo are stored in `public/images/`; the Raniag Twilight Festival photo loads from Wikimedia Commons. Photo credits and license links are shown when applicable.

The contact form sends inquiries through a server-side Resend API endpoint.

### Configure email delivery

1. Create a Resend API key. For production delivery, verify a sender domain in Resend.
2. Copy `.env.example` to `.env` in the project root (not inside `src/`) and set `RESEND_API_KEY` and `CONTACT_TO_EMAIL`. For a custom sender, set `CONTACT_FROM_EMAIL` to an address at your verified domain. The default Resend test sender is restricted to test recipients.
3. Add the same variables under **Vercel Project Settings → Environment Variables** and redeploy to enable email on the live site.

Never commit `.env` or share the API key. The server endpoint returns an error until `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are configured. Use a verified sender for production.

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

## Deployment and submission

The Astro Vercel adapter is configured in `astro.config.mjs`.

- Live website: https://calle-crisologo-vigan-guide.vercel.app/
- GitHub repository: https://github.com/marjorie091505-afk/Calle-Crisologo-Vigan-guide

The project is deployed from the `master` branch. Set the Resend environment variables in the Vercel project before testing live contact delivery.

Festival dates, opening hours, and visitor arrangements can change; confirm current details with local sources before traveling.
