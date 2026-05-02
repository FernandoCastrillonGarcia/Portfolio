# Fernando Castrillón — Portfolio

Personal portfolio site built with Next.js 14, Tailwind, next-intl,
and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 — the middleware redirects to `/en` by default.

## i18n

- English: `/en` · Spanish: `/es`
- Strings live in `messages/en.json` and `messages/es.json`
- Toggle in the navbar swaps locales without a page reload

## Placeholders

Before deploying, add these to `/public`:

- `photo.jpg` — profile photo for the Hero
- `cv.pdf` — CV linked from the "Download CV" button

LinkedIn URL is a `TODO` in `components/sections/Contact.tsx`.

## Deploy

Push to a GitHub repo and import into Vercel — no env vars required.
