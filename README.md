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

## Deploy to GitHub Pages

```bash
npm run deploy
```

This builds the site and pushes `dist/` to the `gh-pages` branch (with `.nojekyll` so Astro’s `_astro` assets are served).

**One-time repo setting:** [Pages settings](https://github.com/m-bock/page-notariat/settings/pages) → **Deploy from a branch** → `gh-pages` / `/ (root)`.

Site URL: https://m-bock.github.io/page-notariat/

### Contact form (Web3Forms)

- Practice data lives in `src/data/site.ts`.
- `public/crest.svg` is a placeholder mark — replace with the official crest/logo when available.
- Impressum and Datenschutz should be reviewed by the notary before go-live.
