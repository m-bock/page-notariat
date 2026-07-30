// @ts-check
import { defineConfig } from 'astro/config';

// Project Pages: https://m-bock.github.io/page-notariat/
// For a custom domain later, set site to that domain and base to '/'.
export default defineConfig({
  site: 'https://m-bock.github.io',
  base: '/page-notariat/',
  trailingSlash: 'never',
});
