# Notarin Julia Schellenbach – Website

Static multi-page rebuild of [notarin-schellenbach.de](https://www.notarin-schellenbach.de/) with [Astro](https://astro.build/).

## Local development

```bash
npm install
cp .env.example .env   # then add PUBLIC_WEB3FORMS_KEY
npm run dev
```

Build static files to `dist/`:

```bash
npm run build
npm run preview
```

## Contact form (Web3Forms)

1. Create a free key at [web3forms.com](https://web3forms.com) with the inbox `info@notarin-schellenbach.de`.
2. Put the key in `.env` as `PUBLIC_WEB3FORMS_KEY=...`.
3. For GitHub Pages, add the same value as repository secret `PUBLIC_WEB3FORMS_KEY`.

Without a key, the form stays disabled and shows mailto/phone fallback.

## Deploy to GitHub Pages (temporary)

1. Push this repo to GitHub.
2. **Settings → Pages → Source:** GitHub Actions.
3. Add secret `PUBLIC_WEB3FORMS_KEY` (optional but needed for the form).
4. Push to `main` (workflow: `.github/workflows/deploy.yml`).

### Project site vs user site

- **User/org site** (`https://USER.github.io`): in `astro.config.mjs` set `site` to that URL and keep `base: '/'`.
- **Project site** (`https://USER.github.io/REPO/`): set `site: 'https://USER.github.io'` and `base: '/REPO/'`.

Then rebuild / push again.

Later you can point `notarin-schellenbach.de` at any static host and reuse the same `dist/` output.

## Content notes

- Practice data lives in `src/data/site.ts`.
- `public/crest.svg` is a placeholder mark — replace with the official crest/logo when available.
- Impressum and Datenschutz should be reviewed by the notary before go-live.
