# Kinsena website

The public marketing page for Kinsena: one page, Next.js 16 (App Router), Tailwind CSS 4, Motion and Phosphor icons, Geist fonts through `next/font`. Everything is prerendered at build time, so it needs no server or database.

## Run it locally

```bash
cd website
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, also type-checks
npm run lint
```

## Deploy on Vercel

The site has its own repository (https://github.com/mrqz-rn/kinsena-ph), separate from the app.

1. In Vercel, **Add New, Project**, and import `kinsena-ph`.
2. **Root Directory:** leave it as the repository root. Framework Preset: Next.js (detected). Build command and output: leave the defaults.
3. **Environment Variables** (Production, and Preview if you use it):

   | Name | Value | Used for |
   |---|---|---|
   | `NEXT_PUBLIC_SITE_URL` | `https://your-site-domain` (no trailing slash) | Canonical links, social share card links, `sitemap.xml`, `robots.txt` |
   | `NEXT_PUBLIC_CONTACT_EMAIL` | Optional. Defaults to `contact@kinsenaph.com` | Where clients reach us: "Book a demo" opens an email to it, and the footer, privacy policy and terms show it. |
   | `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional | Google Search Console verification meta tag (`google-site-verification`). |

4. **Deploy.** These values are built into the page: after changing one, redeploy.

To use your own domain, add it under the project's **Settings, Domains**, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

## What is where

- `app/page.tsx` puts the sections in order. Each section is one file in `components/`: hero with a screenshot that flattens on scroll, product facts that count up, a pinned walkthrough of one cutoff (`Walkthrough.tsx`), feature tabs, a payslip explorer that spotlights each part of the slip, government forms, FAQ.
- Motion respects the reader's reduced-motion setting: everything is static for them.
- `app/globals.css` holds the colours and radii, matched to the app (`frontend/src/style.css`, `frontend/DESIGN.md`).
- `lib/site.ts` reads the two environment variables above.
- `app/opengraph-image.tsx` draws the card shown when the link is shared; `app/icon.png` and `app/apple-icon.png` are the Kinsena mark.
- `lib/screens.ts` lists the screenshots. `public/screens/` are real screenshots of the app running on the demo data (fictional companies and people). To refresh them, capture the app at 1440 x 900 at 2x, crop the 280px sidebar (560px at 2x) except on `dashboard.png`, and keep the same file names. If you replace `payslip.png`, check the spotlight boxes in `PayslipExplorer.tsx`, which are percentages of that image.

## Copy rules

Plain sentences, no em dashes, one button label per intent ("Book a demo"). The site has no link to sign in to the app. Describe only what the app does today. Do not call the SSS or PhilHealth upload files certified or ready to upload until their layouts are confirmed (see the main README), and do not add customer logos or quotes that are not real.
