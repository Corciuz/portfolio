# Ozan Turp portfolio (Astro)

Run locally: `npm install` then `npm run dev`.

Deploy on Cloudflare: push to GitHub, then Workers & Pages > Create > connect the repo.
Build command: `npm run build`. Output directory: `dist`.

Edit content: `src/data/projects.json` (projects, EN/TR), `src/i18n.ts` (page text, EN/TR).
CV: put your PDF at `public/Ozan-Turp-CV.pdf`.
Mascot: replace `public/mascot.svg` with your own pixel art (keep the file name, or change it in `src/layouts/Layout.astro`).
Domain: Cloudflare dashboard > your project > Custom domains. Update `site` in `astro.config.mjs` to match.
