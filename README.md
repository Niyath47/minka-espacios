# Minka Espacios — website

Premium single-page marketing site (Spanish) for **Minka Espacios**, a
made-to-measure furniture workshop/showroom in Albal, Valencia
(mobiliario contract, tapicería y cortinas técnicas).

Research first: see [`docs/business-research.md`](docs/business-research.md)
for verified facts, services, competitors, asset inventory and gaps.
All business data used by the site lives in `src/config.js` — edit there.

## Stack

Vite 8 + React 19 + Tailwind CSS 3 + Framer Motion + Lucide. No backend:
the contact form composes a WhatsApp message to +34 620 300 089.

## Run

```bash
npm install
npm run dev      # local dev
npm run build    # production build -> dist/
npm run preview  # serve dist/ (used for QA screenshots)
```

There is no test/lint script in this project; QA was done with
`scripts/shoot.mjs` (screenshots) and `scripts/verify.mjs` (interaction
checks) against the preview build.

## Deploy

Static `dist/` output. Deploy the `dist/` folder to any static host
(Netlify/Vercel/Cloudflare Pages) and point **minkaespacios.com** at it.
Canonical/OG URLs already assume `https://minkaespacios.com/`.

After deploying, ask Minka to add the website link to their Google
Business Profile ("Add website" is currently empty on the listing) —
that is the biggest local-SEO win available.

## Images

`public/images/minka/` — curated crops of Minka's own Google Maps and
Instagram photography (see research doc for provenance and the
text-baked-graphics caveat). Raw downloads live in `assets-raw/`
(not shipped). `scripts/download-*.mjs` re-fetch them via the locally
installed Chrome + playwright-core; `scripts/curate-crops.ps1` rebuilds
the crops.

## Still needed from the business (see research doc § Missing information)

Original project photos without baked-in text, logo files, founder/team
names and photos, email address, confirmation of the appointment policy
(sign says "cita previa", one IG post says otherwise), and which project
names (Noble, Alice Brunch, Alegal, Home) belong to which photos.
